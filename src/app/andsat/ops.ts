"use server";

/**
 * Running an ADSAT class in Vietnamese: timetable, register, fees, people, parents, messages, my account.
 * The rules live in Aenglish's own actions (one set of checks for both schools); this file only says the answers in Vietnamese.
 */
import { revalidatePath } from "next/cache";
import { backupNow, testRestore } from "@/app/admin/backup-actions";
import { noticeAction, saveNotices } from "@/app/admin/notice-actions";
import { setParentNotices } from "@/app/parent/notice-actions";
import { setNotices } from "@/app/student/email-actions";
import { adsatMail, sendAdsat } from "@/lib/andsat/mail";
import { sampleAdsatNotices } from "@/lib/notices";
import { saveMyEmail } from "@/app/account/actions";
import { approveStudent, rejectStudent, setMessageHandled, setTeacherStatus } from "@/app/admin/actions";
import { addClassTeacher, addTeacher, removeClassTeacher, setCanCreateClasses } from "@/app/admin/teacher-actions";
import { createBills, deletePayment, markReminded, recordPayment, recordPayout, setBillStatus, setClassPlan, setDiscount, setTeacherShare } from "@/app/fees/actions";
import { saveClassRoom } from "@/app/lesson/actions";
import { addSessions, deleteSession, saveAttendance, updateSession } from "@/app/teacher/schedule-actions";
import { makeParentLink, removeParentLink } from "@/app/teacher/parent-link-actions";
import type { VState } from "@/app/andsat/actions";
import { classDsat } from "@/lib/andsat/site";
import { canManage, classRole } from "@/lib/class-access";
import { DSAT_COURSES, isDsat } from "@/lib/class-course";
import { cleanEmail, contactEmailFor } from "@/lib/contact-email";
import { DEMO } from "@/lib/demo/mode";
import { approvalEmail, esc, layout, mailReady, sendMail, SITE } from "@/lib/mail";
import { allowForm, HOUR } from "@/lib/ops/rate-limit";
import { checkParentForm, normalizePhone } from "@/lib/parent-details";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { myStudent, teacherCtx, type TeacherCtx } from "@/lib/teacher-ctx";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const refresh = () => revalidatePath("/andsat", "layout");
const VI: [RegExp, string][] = [
  [/not signed in|sign in again/i, "Phiên đăng nhập đã hết. Hãy đăng nhập lại."],
  [/Only a lead teacher|not manage|manage\.|row-level|your classes|class's teachers/i, "Chỉ giáo viên chính của lớp hoặc quản trị làm được việc này."],
  [/Only the admin/i, "Chỉ quản trị làm được việc này."],
  [/date|day to register|Pick the/i, "Hãy kiểm tra lại ngày và giờ."],
  [/already has a bill/i, "Các em này đã có khoản thu cùng tên rồi."],
  [/no students in this class/i, "Lớp chưa có học sinh."],
  [/fee plan first/i, "Hãy đặt học phí của lớp trước, hoặc ghi số tiền."],
  [/đồng|amount|percentage/i, "Hãy kiểm tra lại số tiền hoặc phần trăm."],
  [/already closed/i, "Khoản này đã đóng xong hoặc đã miễn."],
  [/Google Meet, Zoom/i, "Hãy dán link Google Meet, Zoom, Microsoft Teams hoặc Jitsi, bắt đầu bằng https://"],
  [/already has an Aenglish account/i, "Email này đã có tài khoản. Tài khoản ADSAT và Aenglish tách riêng, nên hãy dùng một email khác."],
  [/username .* is already taken/i, "Tên đăng nhập này đã có người dùng. Hãy chọn tên khác."],
  [/already the first lead/i, "Người này đang là giáo viên chính của lớp."],
  [/real email/i, "Email chưa đúng."],
];
const say = (r: { ok?: unknown; error?: string } | undefined | void, ok: string): VState => {
  refresh();
  return r?.error ? { error: VI.find(([x]) => x.test(r.error!))?.[1] ?? "Chưa lưu được. Hãy kiểm tra lại rồi thử lần nữa." } : { ok };
};

/** The signed-in person leads at least one of this student's classes, or is the admin. */
async function leads(ctx: TeacherCtx, studentId: string) {
  if (!(await myStudent(ctx, studentId))) return false;
  if (ctx.isAdmin) return true;
  const { data } = await ctx.supabase.from("class_members").select("class_id").eq("student_id", studentId);
  return (await Promise.all((data ?? []).map((m) => classRole(ctx.supabase, m.class_id as string)))).some(canManage);
}
const NO: VState = { error: "Chỉ giáo viên chính của lớp hoặc quản trị làm được việc này." };

// ---------------------------------------------------------------- timetable
export async function addLessons(classId: string, _p: VState, f: FormData): Promise<VState> {
  const weeks = Number(str(f, "weeks")) || 1;
  const r = await addSessions(classId, { date: str(f, "date"), time: str(f, "time"), minutes: Number(str(f, "minutes")), topic: str(f, "topic"), place: str(f, "place"), weeks });
  return say(r, weeks > 1 ? `Đã thêm ${weeks} buổi, mỗi tuần một buổi.` : "Đã thêm buổi học.");
}
export async function editLesson(classId: string, id: string, _p: VState, f: FormData): Promise<VState> {
  return say(await updateSession(classId, id, { topic: str(f, "topic"), place: str(f, "place") }), "Đã lưu.");
}
export async function removeLesson(classId: string, id: string): Promise<VState> {
  return say(await deleteSession(classId, id), "Đã xóa buổi học.");
}
export async function saveRegister(classId: string, id: string, marks: { student_id: string; status: string; note?: string }[]): Promise<VState> {
  return say(await saveAttendance(classId, id, marks), `Đã lưu điểm danh ${marks.length} em.`);
}
export async function saveRoom(classId: string, _p: VState, f: FormData): Promise<VState> {
  const url = str(f, "url");
  return say(await saveClassRoom(classId, url), url ? "Đã lưu. Mỗi buổi học giờ có nút vào lớp." : "Đã bỏ link phòng học.");
}

// ---------------------------------------------------------------- class
export async function editClass(classId: string, _p: VState, f: FormData): Promise<VState> {
  const ctx = await teacherCtx();
  if (!canManage(await classRole(ctx.supabase, classId))) return NO;
  const name = str(f, "name").slice(0, 120), course = str(f, "course"), teacher = str(f, "teacher_id");
  if (!name) return { error: "Hãy đặt tên lớp." };
  const row: Record<string, unknown> = { name, description: str(f, "description").slice(0, 500) };
  if (ctx.isAdmin && isDsat(course)) Object.assign(row, { course, course_request: null });
  if (ctx.isAdmin && teacher) {
    const { data: t } = await ctx.supabase.from("profiles").select("id").eq("id", teacher).in("role", ["teacher", "admin"]).eq("status", "active").maybeSingle();
    if (!t) return { error: "Giáo viên này chưa được duyệt." };
    row.teacher_id = teacher;
  }
  const { data, error } = await ctx.supabase.from("classes").update(row).eq("id", classId).select("id");
  if (!error && row.teacher_id) await ctx.supabase.from("class_teachers").delete().eq("class_id", classId).eq("teacher_id", teacher);
  return say(error || !data?.length ? { error: "x" } : undefined, "Đã lưu.");
}
export async function deleteDsatClass(classId: string): Promise<VState> {
  const ctx = await teacherCtx();
  const { data: c } = await ctx.supabase.from("classes").select("course, course_request, teacher_id").eq("id", classId).maybeSingle();
  if (!c || !classDsat(c) || (!ctx.isAdmin && c.teacher_id !== ctx.userId)) return NO;
  const { data, error } = await ctx.supabase.from("classes").delete().eq("id", classId).select("id");
  return say(error || !data?.length ? { error: "x" } : undefined, "Đã xóa lớp.");
}
export async function addTeam(classId: string, _p: VState, f: FormData): Promise<VState> {
  return say(await addClassTeacher(classId, undefined, f), "Đã thêm vào lớp.");
}
export async function removeTeam(classId: string, teacherId: string): Promise<VState> {
  await removeClassTeacher(classId, teacherId);
  return say(undefined, "Đã bỏ khỏi lớp.");
}
export async function removeStudent(classId: string, studentId: string): Promise<VState> {
  const ctx = await teacherCtx();
  if (!canManage(await classRole(ctx.supabase, classId))) return NO;
  const { error } = await ctx.supabase.from("class_members").delete().eq("class_id", classId).eq("student_id", studentId);
  return say(error ? { error: "x" } : undefined, "Đã đưa em ra khỏi lớp. Tài khoản và tiến độ của em vẫn còn.");
}

// ---------------------------------------------------------------- fees
export async function savePlan(classId: string, _p: VState, f: FormData): Promise<VState> {
  return say(await setClassPlan(classId, { amount: str(f, "amount"), cycle: str(f, "cycle"), dueDay: str(f, "dueDay"), earlyPercent: str(f, "earlyPercent"), earlyUntil: str(f, "earlyUntil") }), "Đã lưu học phí của lớp.");
}
export async function saveShare(classId: string, _p: VState, f: FormData): Promise<VState> {
  return say(await setTeacherShare(classId, str(f, "share")), "Đã lưu phần trả giáo viên.");
}
export async function saveDiscount(classId: string, studentId: string, _p: VState, f: FormData): Promise<VState> {
  return say(await setDiscount(classId, studentId, { kind: str(f, "kind"), value: str(f, "value"), reason: str(f, "reason") }), "Đã lưu. Mức giảm áp dụng cho các khoản thu mới.");
}
export async function makeBills(classId: string, _p: VState, f: FormData): Promise<VState> {
  const r = await createBills(classId, { period: str(f, "period"), due: str(f, "due"), amount: str(f, "amount"), studentIds: [], note: "" });
  return say(r, `Đã tạo khoản thu cho ${/^(\d+)/.exec(r.ok ?? "")?.[1] ?? ""} em. Em nào đã có khoản cùng tên thì không tạo lại.`);
}
export async function payBill(id: string, _p: VState, f: FormData): Promise<VState> {
  const r = await recordPayment(id, { amount: str(f, "amount"), paidOn: str(f, "paidOn"), method: str(f, "method"), note: str(f, "note") });
  return say(r, /still to pay/.test(r.ok ?? "") ? "Đã ghi nhận một phần học phí." : "Đã ghi nhận. Khoản này đã đóng đủ.");
}
export async function waiveBill(id: string, status: "due" | "waived"): Promise<VState> {
  return say(await setBillStatus(id, status), status === "waived" ? "Đã miễn khoản này." : "Đã mở lại khoản này.");
}
export async function undoPayment(id: string): Promise<VState> {
  return say(await deletePayment(id), "Đã xóa lần đóng tiền ghi nhầm.");
}
export async function reminded(ids: string[]): Promise<VState> {
  return say(await markReminded(ids), "Đã ghi ngày nhắc.");
}
export async function payTeacher(_p: VState, f: FormData): Promise<VState> {
  return say(await recordPayout({ teacherId: str(f, "teacherId"), month: str(f, "month"), amount: str(f, "amount"), paidOn: str(f, "paidOn"), method: str(f, "method"), note: str(f, "note") }), "Đã ghi khoản trả giáo viên.");
}

// ---------------------------------------------------------------- people (admin)
export async function approve(studentId: string, _p: VState, f: FormData): Promise<VState> {
  try {
    await approveStudent(studentId, f);
  } catch {
    return { error: "Chưa duyệt được. Hãy tải lại trang rồi thử lần nữa." };
  }
  return say(undefined, "Đã duyệt.");
}
export async function decline(id: string, role: string): Promise<VState> {
  if (role === "teacher") await setTeacherStatus(id, "rejected");
  else await rejectStudent(id);
  return say(undefined, "Đã từ chối.");
}
export async function approveTeacher(id: string): Promise<VState> {
  await setTeacherStatus(id, "active");
  return say(undefined, "Đã duyệt giáo viên.");
}
export async function inviteTeacher(_p: VState, f: FormData): Promise<VState> {
  const r = await addTeacher(undefined, f);
  return say(r, /could not be sent/.test(r?.ok ?? "") ? "Đã tạo tài khoản nhưng chưa gửi được email. Nhờ thầy cô vào mục Quên mật khẩu để tự đặt mật khẩu." : "Đã tạo tài khoản. Thầy cô nhận email để tự đặt mật khẩu.");
}
export async function allowClasses(id: string, on: boolean): Promise<VState> {
  await setCanCreateClasses(id, on);
  return say(undefined, "Đã lưu.");
}
export async function markMessage(id: string, done: boolean): Promise<VState> {
  await setMessageHandled(id, done);
  return say(undefined, "Đã lưu.");
}

// ---------------------------------------------------------------- one student (lead teacher or admin)
export async function newPassword(studentId: string, _p: VState, f: FormData): Promise<VState> {
  const ctx = await teacherCtx();
  if (!(await leads(ctx, studentId))) return NO;
  const password = str(f, "password");
  if (password.length < 6) return { error: "Mật khẩu cần ít nhất 6 ký tự." };
  const { error } = await createAdminClient().auth.admin.updateUserById(studentId, { password });
  return say(error ? { error: "x" } : undefined, "Đã đổi mật khẩu. Hãy báo mật khẩu mới cho em.");
}
export async function saveContacts(studentId: string, _p: VState, f: FormData): Promise<VState> {
  const ctx = await teacherCtx();
  if (!(await leads(ctx, studentId))) return NO;
  const mine = cleanEmail(f.get("contact_email")), parent = cleanEmail(f.get("parent_email"));
  if (mine.error !== undefined || parent.error !== undefined) return { error: "Email chưa đúng." };
  const raw = str(f, "parent_phone"), phone = raw ? normalizePhone(raw) : null;
  if (raw && !phone) return { error: "Số di động chưa đúng, ví dụ 0912 345 678." };
  const { error } = await createAdminClient().from("profiles").update({ contact_email: mine.email, parent_email: parent.email, parent_name: str(f, "parent_name").slice(0, 120) || null, parent_phone: phone }).eq("id", studentId).eq("role", "student");
  return say(error ? { error: "x" } : undefined, "Đã lưu.");
}
export async function parentLink(studentId: string, on: boolean): Promise<VState> {
  const ctx = await teacherCtx();
  if (!(await leads(ctx, studentId))) return NO;
  return say(on ? await makeParentLink(studentId) : await removeParentLink(studentId), on ? "Đã tạo link." : "Đã tắt link. Link cũ không mở được nữa.");
}

// ---------------------------------------------------------------- my own account
export async function saveParents(_p: VState, f: FormData): Promise<VState> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Phiên đăng nhập đã hết. Hãy đăng nhập lại." };
  const c = checkParentForm({ birth: str(f, "birth_date"), name: str(f, "parent_name"), email: str(f, "parent_email"), phone: str(f, "parent_phone") }, await contactEmailFor(user.id));
  if ("error" in c) return { error: c.error.split(" / ")[1] ?? "Hãy kiểm tra lại thông tin." };
  const { error } = await supabase.from("profiles").update({ ...c.ok, parent_details_at: new Date().toISOString() }).eq("id", user.id).eq("role", "student");
  return say(error ? { error: "x" } : undefined, "Đã lưu. Cảm ơn bạn!");
}
export async function saveEmail(_p: VState, f: FormData): Promise<VState> {
  return say(await saveMyEmail("account", undefined, f), "Đã lưu email.");
}
export async function changePassword(_p: VState, f: FormData): Promise<VState> {
  const now = String(f.get("now") ?? ""), next = String(f.get("next") ?? "");
  if (next.length < 8) return { error: "Mật khẩu mới cần ít nhất 8 ký tự." };
  if (next !== String(f.get("again") ?? "")) return { error: "Hai lần nhập mật khẩu mới chưa giống nhau." };
  if (DEMO) return { ok: "Bản thử không đổi mật khẩu thật." };
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.email) return { error: "Phiên đăng nhập đã hết. Hãy đăng nhập lại." };
  if (!(await allowForm("change-password", 8, HOUR))) return { error: "Bạn đã thử quá nhiều lần. Hãy thử lại sau một giờ." };
  const { error: wrong } = await supabase.auth.signInWithPassword({ email: user.email, password: now });
  if (wrong) return { error: "Mật khẩu hiện tại chưa đúng." };
  const { error } = await supabase.auth.updateUser({ password: next });
  return error ? { error: "Chưa đổi được mật khẩu. Hãy chọn mật khẩu khác." } : { ok: "Đã đổi mật khẩu." };
}

// ---------------------------------------------------------------- public registration
export async function registerDsat(_p: VState, f: FormData): Promise<VState> {
  if (str(f, "website")) return { ok: "Cảm ơn bạn!" };
  const course = str(f, "course"), name = str(f, "name").slice(0, 120), email = str(f, "email").slice(0, 200), learner = str(f, "learner").slice(0, 120), times = str(f, "times").slice(0, 300);
  const phone = normalizePhone(str(f, "phone"));
  if (!isDsat(course)) return { error: "Hãy chọn khóa học." };
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "Hãy điền họ tên và email đúng." };
  if (!phone) return { error: "Số di động chưa đúng, ví dụ 0912 345 678." };
  const body = [`[ADSAT] Đăng ký khóa ${DSAT_COURSES[course]}`, `Người học: ${learner || name}`, `Điểm hiện tại: ${str(f, "score").slice(0, 80) || "chưa thi"}`, `Dự định thi: ${str(f, "exam").slice(0, 80) || "chưa rõ"}`, `Giờ học được: ${times || "chưa ghi"}`, ...(str(f, "note") ? ["", str(f, "note").slice(0, 1500)] : [])].join("\n");
  if (DEMO) return { ok: "Cảm ơn bạn! Bản thử không lưu đăng ký." };
  if (!(await allowForm("course-register", 5, HOUR))) return { error: "Bạn vừa gửi nhiều đăng ký. Hãy thử lại sau một giờ." };
  const { error } = await createAdminClient().from("messages").insert({ name, email, topic: "course", body, phone, details: { kind: "adsat-registration", course, learner: learner || null, registeredAt: new Date().toISOString() } });
  if (error) return { error: "Chưa gửi được đăng ký. Hãy thử lại." };
  if (mailReady() && approvalEmail()) {
    const url = `${SITE}/andsat/admin/dang-ky-hoc`;
    await sendMail(approvalEmail(), `ADSAT: ${learner || name} đăng ký ${DSAT_COURSES[course]}`, `${body}\n${phone}\n${email}\n\n${url}`, layout("Đăng ký khóa ADSAT", `<p style="white-space:pre-wrap">${esc(body)}</p><p>${esc(phone)}, ${esc(email)}</p>`, ["Mở trong ADSAT", url]), email);
  }
  return { ok: `Cảm ơn ${name.split(" ").pop()}! ADSAT sẽ liên hệ qua số ${phone} trong một ngày làm việc.` };
}
export async function contactDsat(_p: VState, f: FormData): Promise<VState> {
  const thanks = { ok: "Cảm ơn bạn! ADSAT đã nhận được tin và sẽ trả lời qua email." };
  if (str(f, "website")) return thanks;
  const name = str(f, "name").slice(0, 120), email = str(f, "email").slice(0, 200), text = str(f, "body").slice(0, 3000), raw = str(f, "phone"), phone = raw ? normalizePhone(raw) : null;
  if (!name || !text || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "Hãy điền họ tên, email đúng và nội dung." };
  if (raw && !phone) return { error: "Số di động chưa đúng, ví dụ 0912 345 678." };
  if (!(await allowForm("adsat-contact", 5, HOUR))) return { error: "Bạn vừa gửi nhiều tin. Hãy thử lại sau một giờ." };
  const { error } = await createAdminClient().from("messages").insert({ name, email, topic: "general", body: `[ADSAT] ${text}`, phone });
  if (error) return { error: "Chưa gửi được tin. Hãy thử lại." };
  if (mailReady() && approvalEmail()) await sendAdsat(approvalEmail(), adsatMail({ subject: `ADSAT: tin nhắn từ ${name}`, title: `Tin nhắn từ ${name}`, lead: [`${email}${phone ? `, ${phone}` : ""}`, ...text.split(/\n+/).filter(Boolean)], button: ["Mở trong ADSAT", `${SITE}/andsat/admin/messages`] }), email);
  return thanks;
}

// ---------------------------------------------------------------- emails and backups

export async function saveNoticeSettings(_p: VState, f: FormData): Promise<VState> {
  return say(await saveNotices(undefined, f), f.get("enabled") === "on" ? "Đã lưu. Email đi mỗi giờ một lượt, từ 8 giờ tới 20 giờ." : "Đã lưu. Email tự động đang tắt.");
}
export async function sendDueNotices(): Promise<VState> {
  const f = new FormData();
  f.set("do", "send");
  return say(await noticeAction(undefined, f), "Đã gửi.");
}
export async function testNotices(): Promise<VState> {
  const ctx = await teacherCtx();
  if (!ctx.isAdmin) return { error: "Chỉ quản trị làm được việc này." };
  const to = await contactEmailFor(ctx.userId);
  if (!to) return { error: "Hãy lưu email của bạn ở mục Tài khoản trước." };
  if (DEMO || !mailReady()) return { ok: `Bản thử không gửi thật. Bốn email mẫu sẽ tới ${to}.` };
  let n = 0;
  for (const m of sampleAdsatNotices()) if ((await sendAdsat(to, { ...m, subject: `[Thử] ${m.subject}` })).sent) n++;
  return n ? { ok: `Đã gửi ${n} email mẫu tới ${to}.` } : { error: "Máy chủ email chưa gửi được. Hãy thử lại sau." };
}
export async function makeBackup(): Promise<VState> {
  const r = await backupNow();
  refresh();
  return r.ok ? { ok: "Đã sao lưu xong." } : { error: /6 backups/.test(r.error ?? "") ? "Hôm nay đã sao lưu tay 6 lần. Bản tự động vẫn chạy hằng ngày." : "Chưa sao lưu được. Xem lý do ở danh sách bên dưới." };
}
export async function checkBackup(): Promise<VState> {
  const r = await testRestore();
  refresh();
  return r.ok ? { ok: "Bản mới nhất khôi phục được." } : { error: "Bản mới nhất chưa khôi phục được. Hãy tạo bản mới rồi kiểm tra lại." };
}
export async function switchNotices(on: boolean): Promise<VState> {
  const r = await setNotices(on);
  refresh();
  return r.error ? { error: "Chưa lưu được. Hãy thử lại." } : { ok: "Đã lưu." };
}
export async function switchParentNotices(token: string, on: boolean): Promise<VState> {
  const r = await setParentNotices(token, on);
  refresh();
  return r.error ? { error: "Chưa lưu được, vui lòng thử lại. · Could not save, please try again." } : { ok: "OK" };
}
