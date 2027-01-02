"use server";

import { revalidatePath } from "next/cache";
import { addExistingStudents, addStudent } from "@/app/teacher/actions";
import { addStudentNote } from "@/app/teacher/ielts-actions";
import { joinClass } from "@/app/student/actions";
import { emailGraded, emailWork } from "@/lib/andsat/send-work";
import { classDsat } from "@/lib/andsat/site";
import { BOOKS, Content, Eng, readItem, SKILLS, skillName } from "@/lib/andsat/engine";
import { SITE } from "@/lib/mail";
import { requireAdsat } from "@/lib/andsat/site";
import { canManage, classRole } from "@/lib/class-access";
import { isDsat } from "@/lib/class-course";
import { fromVn } from "@/lib/schedule";
import { createAdminClient } from "@/lib/supabase/server";
import { myStudent, teacherCtx, type TeacherCtx } from "@/lib/teacher-ctx";

export type VState = { ok?: string; error?: string } | undefined;
const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const refresh = () => revalidatePath("/andsat", "layout");

async function managed(ctx: TeacherCtx, classId: string) {
  const { data } = await ctx.supabase.from("classes").select("*").eq("id", classId).maybeSingle();
  return data && canManage(await classRole(ctx.supabase, classId)) ? (data as { id: string; name: string; course: string | null; course_request?: string | null }) : null;
}

/** Open an ADSAT class. The admin's choice counts at once; a teacher's waits for the admin to confirm the course. */
export async function createDsatClass(_prev: VState, f: FormData): Promise<VState> {
  const ctx = await teacherCtx();
  const name = str(f, "name").slice(0, 120), course = str(f, "course");
  if (!name) return { error: "Hãy đặt tên lớp." };
  if (!isDsat(course)) return { error: "Hãy chọn khóa cho lớp." };
  let teacher = ctx.userId;
  if (ctx.isAdmin && str(f, "teacher_id") && str(f, "teacher_id") !== ctx.userId) {
    const { data: t } = await ctx.supabase.from("profiles").select("id").eq("id", str(f, "teacher_id")).in("role", ["teacher", "admin"]).eq("status", "active").maybeSingle();
    if (!t) return { error: "Giáo viên này chưa được duyệt." };
    teacher = t.id as string;
  }
  if (!ctx.isAdmin) {
    const { data: me } = await ctx.supabase.from("profiles").select("can_create_classes").eq("id", ctx.userId).maybeSingle();
    if (me && me.can_create_classes === false) return { error: "Tài khoản của bạn chưa được mở lớp. Hãy nhắn quản trị." };
  }
  const { data: twin } = await ctx.supabase.from("classes").select("id").eq("teacher_id", teacher).eq("name", name).gte("created_at", new Date(Date.now() - 600_000).toISOString()).limit(1);
  if (twin?.length) return { ok: `Lớp "${name}" vừa được tạo rồi, không tạo thêm lớp thứ hai.` };
  const { error } = await ctx.supabase.from("classes").insert({ teacher_id: teacher, name, level: course === "S16" ? "C1" : "B2", description: str(f, "description").slice(0, 500), ...(ctx.isAdmin ? { course } : { course_request: course }) });
  if (error) return { error: /check constraint/.test(error.message) ? "Cơ sở dữ liệu cần bản cập nhật 039 trước khi mở lớp ADSAT." : "Chưa mở được lớp. Hãy thử lại." };
  refresh();
  return { ok: `Đã mở lớp "${name}".` };
}

const VI: [RegExp, string][] = [
  [/^Student added\. Add/, "Đã thêm học sinh. Học sinh đăng nhập bằng tên đăng nhập và mật khẩu này."],
  [/^Student added/, "Đã thêm học sinh."],
  [/can only use lowercase/, "Tên đăng nhập chỉ dùng chữ thường không dấu, số, dấu chấm, gạch ngang (3 tới 30 ký tự)."],
  [/password/i, "Mật khẩu cần ít nhất 6 ký tự."],
  [/taken|already|exists/i, "Tên đăng nhập này đã có người dùng. Hãy chọn tên khác, hoặc cho học sinh nhập mã lớp."],
];
const vi = (t: string | undefined, fallback: string) => (t ? (VI.find(([r]) => r.test(t))?.[1] ?? fallback) : undefined);

export async function addDsatStudent(classId: string, _prev: VState, f: FormData): Promise<VState> {
  const r = await addStudent(classId, undefined, f);
  refresh();
  return { ok: r.ok ? vi(r.ok, "Đã thêm học sinh.") : undefined, error: vi(r.error, "Chưa thêm được học sinh. Hãy kiểm tra lại thông tin.") };
}

/** A whole list at once, one student per line. Each line gets its own answer, so a wrong line never stops the others. */
export async function importDsat(classId: string, _prev: VState, f: FormData): Promise<VState> {
  const lines = str(f, "csv").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return { error: "Hãy dán danh sách." };
  if (lines.length > 60) return { error: "Mỗi lần tối đa 60 em." };
  let n = 0;
  const bad: string[] = [];
  for (const line of lines) {
    const [full_name = "", username = "", password = "", email = ""] = line.split(/[,;\t]/).map((x) => x.trim());
    const g = new FormData();
    for (const [k, v] of Object.entries({ full_name, username, password, contact_email: email })) g.set(k, v);
    const r = full_name && username && password.length >= 6 ? await addStudent(classId, undefined, g) : { error: "thiếu" };
    if (r.ok) n++;
    else bad.push(full_name || line.slice(0, 40));
  }
  refresh();
  return { ok: n ? `Đã thêm ${n} em.` : undefined, error: bad.length ? `Chưa thêm được: ${bad.join(", ")}. Xem lại tên đăng nhập (có thể đã có người dùng) và mật khẩu từ 6 ký tự.` : undefined };
}

/** Class materials: links here; files go from the browser to storage first, then are recorded here. */
export async function addDoc(classId: string, title: string, o: { url?: string; path?: string }): Promise<VState> {
  const ctx = await teacherCtx();
  const name = title.trim().slice(0, 200), url = (o.url ?? "").trim();
  if (!canManage(await classRole(ctx.supabase, classId))) return { error: "Bạn không thêm tài liệu cho lớp này được." };
  if (!name) return { error: "Hãy đặt tên tài liệu." };
  if (url && !/^https:\/\/[^\s]+$/.test(url)) return { error: "Đường dẫn phải bắt đầu bằng https://" };
  if (!url && !o.path?.startsWith(`${classId}/`)) return { error: "Hãy chọn tệp hoặc dán đường dẫn." };
  const row = url ? { kind: /youtube\.com|youtu\.be/.test(url) ? "video" : "link", url } : { kind: "file", storage_path: o.path };
  const { error } = await ctx.supabase.from("materials").insert({ class_id: classId, title: name, ...row });
  refresh();
  return error ? { error: "Chưa lưu được tài liệu. Hãy thử lại." } : { ok: "Đã thêm. Học sinh thấy ở trang lớp." };
}
export async function removeDoc(classId: string, id: string): Promise<VState> {
  const ctx = await teacherCtx();
  if (!canManage(await classRole(ctx.supabase, classId))) return { error: "Bạn không xóa được tài liệu này." };
  const { data } = await ctx.supabase.from("materials").select("storage_path").eq("id", id).eq("class_id", classId).maybeSingle();
  if (!data) return { error: "Không tìm thấy tài liệu." };
  const { error } = await ctx.supabase.from("materials").delete().eq("id", id).eq("class_id", classId);
  if (error) return { error: "Chưa xóa được. Hãy thử lại." };
  if (data.storage_path) await ctx.supabase.storage.from("materials").remove([data.storage_path as string]);
  refresh();
  return { ok: "Đã xóa." };
}

/** Students who already have an account (from the search list on the class page). */
export async function addOldStudents(classId: string, _prev: VState, f: FormData): Promise<VState> {
  const n = f.getAll("student_id").length;
  if (!n) return { error: "Hãy chọn ít nhất một em." };
  const r = await addExistingStudents(classId, undefined, f);
  refresh();
  return r.error ? { error: "Chưa thêm được. Hãy tải lại trang rồi thử lần nữa." } : { ok: `Đã thêm ${n} em vào lớp.` };
}

type NewTask = { title: string; item: string; note: string };
async function addTasks(ctx: TeacherCtx, classId: string, list: NewTask[], due: string | null): Promise<{ ok?: string; error?: string; ids?: string[] }> {
  const { data: have } = await ctx.supabase.from("assignments").select("title").eq("class_id", classId).eq("ielts_kind", "dsat");
  const titles = new Set((have ?? []).map((a) => a.title as string));
  const rows = list.filter((t) => !titles.has(t.title)).map((t) => {
    const x = readItem(t.item)!;
    return { class_id: classId, title: t.title.slice(0, 200), instructions: t.note.slice(0, 4000), skill: "reading", max_score: x.max, due_at: due, ielts_kind: "dsat", ielts_item: t.item };
  });
  if (!rows.length) return { error: "Các bài này đã giao cho lớp rồi." };
  const { data: made, error } = await ctx.supabase.from("assignments").insert(rows).select("id");
  if (error) return { error: /check constraint/.test(error.message) ? "Cơ sở dữ liệu cần bản cập nhật 039 trước khi giao bài ADSAT." : "Chưa giao được bài. Hãy thử lại." };
  return { ok: `Đã giao ${rows.length} bài. Học sinh thấy ngay ở mục Bài thầy cô giao.`, ids: (made ?? []).map((x) => x.id as string) };
}
const setItem = (skills: string[], diff: string, n: number) => {
  const o = { skills, diff, n, seed: 100 + Math.floor(Math.random() * 899_000) };
  const got = Eng.pick(o).length;
  return got ? `set:${Eng.codeOf({ ...o, n: got })}` : null;
};

/** Set work: one week of the class's course, a set on chosen skills, or a test. */
export async function assignDsat(classId: string, _prev: VState, f: FormData): Promise<VState> {
  const ctx = await teacherCtx();
  const cls = await managed(ctx, classId);
  if (!cls) return { error: "Bạn không giao bài được cho lớp này." };
  const d = str(f, "due_date");
  const due = d ? fromVn(d, str(f, "due_time") || "21:00") : null;
  if (d && !due) return { error: "Hạn nộp chưa đúng." };
  let note = str(f, "note");
  const chapter = str(f, "chapter");
  if (chapter) {
    const b = BOOKS.find((x) => x.chapters.some((c) => c.value === chapter)), ch = b?.chapters.find((c) => c.value === chapter);
    if (!b || !ch) return { error: "Hãy chọn lại chương sách." };
    note = `${note ? `${note}\n\n` : ""}Đọc trước: ${b.name}, chương ${Number(chapter.split("-")[1])}: ${ch.name}\n${SITE}/andsat/index.html#sach-${chapter}`;
  }
  const mode = str(f, "mode");
  const tasks: NewTask[] = [];
  if (mode === "week") {
    const course = classDsat(cls), i = Number(str(f, "week"));
    const w = (course === "S16" ? Content.COURSE : Content.COURSE15).weeks[i];
    if (!w) return { error: "Hãy chọn tuần." };
    const hard = course === "S16", tag = w.t.split(":")[0];
    const rw = setItem(w.rw, w.lv, hard ? 10 : 15), m = setItem(w.m, hard ? "X" : w.lv, hard ? 10 : 15), rev = w.rev ? setItem(w.rev, w.lv, 10) : null;
    if (rw) tasks.push({ title: `${tag} · Reading and Writing: ${w.rw.map(skillName).join(", ")}`, item: rw, note });
    if (m) tasks.push({ title: `${tag} · Math: ${w.m.map(skillName).join(", ")}`, item: m, note });
    if (rev) tasks.push({ title: `${tag} · Ôn Math: ${w.rev!.map(skillName).join(", ")}`, item: rev, note });
    if (w.mock) tasks.push({ title: `${tag} · ${w.mock.startsWith("full") ? "Mock test" : w.mock.startsWith("rw") ? "Reading and Writing" : "Đề Toán"} ${w.mock.split(":")[1]}`, item: w.mock, note });
  } else if (mode === "skills") {
    const skills = f.getAll("skill").map(String).filter((s) => SKILLS[s]);
    const diff = str(f, "diff"), n = Number(str(f, "n"));
    if (!skills.length) return { error: "Hãy chọn ít nhất một kỹ năng." };
    if (!["MIX", "E", "M", "H", "X", "HX"].includes(diff) || ![5, 10, 15, 20, 30].includes(n)) return { error: "Hãy chọn độ khó và số câu." };
    const item = setItem(skills, diff, n);
    if (!item) return { error: "Mức này chưa có câu cho kỹ năng đã chọn." };
    if (item.length > 200) return { error: "Hãy chọn ít kỹ năng hơn." };
    const code = Eng.readCode(item.slice(4)); // the code can end in a bank version, so never cut it by hand
    const names = skills.length > 3 ? `${skills.length} kỹ năng` : skills.map(skillName).join(", ");
    tasks.push({ title: str(f, "title") || `${names} · ${code?.n ?? n} câu · ${d ? d.split("-").reverse().slice(0, 2).join("/") : `bộ ${code?.seed ?? 1}`}`, item, note });
  } else if (mode === "own") {
    const title = str(f, "own_title").slice(0, 200), body = str(f, "own_body").slice(0, 3000);
    if (!title || !body) return { error: "Hãy đặt tên bài và ghi yêu cầu." };
    tasks.push({ title, item: "own", note: [body, note].filter(Boolean).join("\n\n") });
  } else {
    const item = str(f, "test"), x = readItem(item);
    if (!x) return { error: "Hãy chọn đề." };
    tasks.push({ title: x.text.split(":")[0], item, note });
  }
  const r = await addTasks(ctx, classId, tasks, due);
  refresh();
  if (r.error || f.get("email") !== "on") return { ok: r.ok, error: r.error };
  const m = await emailWork(ctx, classId, r.ids ?? [], false);
  return { ok: `${r.ok} ${m.ok ?? m.error}` };
}

/** Email the students who have not handed in one task. */
export async function remindDsat(classId: string, id: string): Promise<VState> {
  const ctx = await teacherCtx();
  if (!(await managed(ctx, classId))) return { error: "Bạn không nhắc bài được cho lớp này." };
  return emailWork(ctx, classId, [id], true);
}

export async function deleteDsatTask(classId: string, id: string) {
  const ctx = await teacherCtx();
  if (!(await managed(ctx, classId))) return { error: "Bạn không xóa được bài này." };
  const { error } = await ctx.supabase.from("assignments").delete().eq("id", id).eq("class_id", classId).eq("ielts_kind", "dsat");
  refresh();
  return error ? { error: "Chưa xóa được bài." } : undefined;
}

/** The student's answer to a teacher's own task. Files are already in the student's own folder; can be sent again until it is marked. */
export async function handInOwn(taskId: string, text: string, paths: string[]): Promise<VState> {
  const { supabase, user } = await requireAdsat("student");
  const [{ data: t }, { data: old }] = await Promise.all([
    supabase.from("assignments").select("id, class_id, ielts_kind, ielts_item").eq("id", taskId).maybeSingle(),
    supabase.from("submissions").select("id, file_path, graded_at").eq("assignment_id", taskId).eq("student_id", user.id).maybeSingle(),
  ]);
  if (!t || t.ielts_kind !== "dsat" || t.ielts_item !== "own") return { error: "Không tìm thấy bài này." };
  if (old?.graded_at) return { error: "Bài này đã được chấm, không nộp lại được." };
  const files = paths.filter((p) => p.startsWith(`${user.id}/${taskId}/`)).slice(0, 6);
  const answer = text.trim().slice(0, 20000);
  if (!answer && !files.length && !old?.file_path) return { error: "Hãy viết bài làm hoặc chọn ảnh." };
  const row = { text_answer: answer || null, submitted_at: new Date().toISOString(), ...(files.length ? { file_path: files.join("\n") } : {}) };
  const { error } = old ? await supabase.from("submissions").update(row).eq("id", old.id) : await supabase.from("submissions").insert({ assignment_id: taskId, student_id: user.id, ...row });
  refresh();
  return error ? { error: "Chưa nộp được. Hãy bấm nộp lại." } : { ok: "Đã nộp. Thầy cô chấm xong, điểm và nhận xét hiện ở trang này." };
}

/** Mark one hand-in of a teacher's own task: the mark, the corrections, and an email to the student when there is one. */
export async function gradeDsat(id: string, _prev: VState, f: FormData): Promise<VState> {
  const ctx = await teacherCtx();
  const { data: s } = await ctx.supabase.from("submissions").select("id, student_id, graded_at, assignment_id, assignments(title, max_score, class_id, ielts_kind, ielts_item)").eq("id", id).maybeSingle();
  const t = s?.assignments as unknown as { title: string; max_score: number; class_id: string; ielts_kind: string; ielts_item: string } | null;
  if (!s || !t || t.ielts_kind !== "dsat" || t.ielts_item !== "own" || !(await classRole(ctx.supabase, t.class_id))) return { error: "Bạn không chấm được bài này." };
  const raw = str(f, "score").replace(",", "."), score = raw ? Number(raw) : null, feedback = str(f, "feedback").slice(0, 5000);
  if (score !== null && !(score >= 0 && score <= t.max_score)) return { error: `Điểm từ 0 tới ${t.max_score}.` };
  if (score === null && !feedback) return { error: "Hãy cho điểm hoặc viết nhận xét." };
  const { data, error } = await ctx.supabase.from("submissions").update({ score, feedback, graded_at: new Date().toISOString() }).eq("id", id).select("id");
  if (error || !data?.length) return { error: "Chưa lưu được. Hãy thử lại." };
  refresh();
  if (!s.graded_at) await emailGraded(ctx, { studentId: s.student_id as string, taskId: s.assignment_id as string, title: t.title, score: score === null ? null : `${score}/${t.max_score}`, feedback });
  return { ok: "Đã lưu. Học sinh thấy điểm và nhận xét ngay." };
}

/** A teacher's comment on one mistake; the student sees it in the error log, on that question. */
export async function commentMistake(studentId: string, qid: string, _prev: VState, f: FormData): Promise<VState> {
  const ctx = await teacherCtx();
  const body = str(f, "body").slice(0, 2000);
  if (!body) return { error: "Hãy viết nhận xét." };
  if (!Eng.get(qid) || !(await myStudent(ctx, studentId))) return { error: "Bạn không nhận xét được câu này." };
  const { error } = await createAdminClient().from("andsat_comments").insert({ student_id: studentId, qid, author_id: ctx.userId, author_name: ctx.name.slice(0, 120), body });
  refresh();
  return error ? { error: "Chưa lưu được nhận xét." } : { ok: "Đã gửi. Học sinh thấy ngay trong sổ lỗi." };
}
export async function deleteMistakeComment(id: string) {
  const ctx = await teacherCtx();
  let q = createAdminClient().from("andsat_comments").delete().eq("id", id);
  if (!ctx.isAdmin) q = q.eq("author_id", ctx.userId);
  await q;
  refresh();
}

export async function noteDsat(studentId: string, _prev: VState, f: FormData): Promise<VState> {
  const r = await addStudentNote(studentId, undefined, f);
  refresh();
  return r?.error ? { error: "Chưa lưu được nhận xét." } : { ok: "Đã gửi nhận xét cho học sinh." };
}
export async function joinDsat(_prev: VState, f: FormData): Promise<VState> {
  const r = await joinClass(undefined, f);
  refresh();
  return r.error ? { error: "Không tìm thấy lớp có mã này. Hãy hỏi lại thầy cô." } : { ok: "Bạn đã vào lớp." };
}
