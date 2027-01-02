"use server";

/** The admin's own ADSAT steps: registrations, prices, site words, teachers, cleaning up. Answers are in Vietnamese. */
import { revalidatePath, revalidateTag } from "next/cache";
import { deleteEmptyClass, deleteUnusedStudent } from "@/app/admin/cleanup-actions";
import { setTeacherStatus } from "@/app/admin/actions";
import type { VState } from "@/app/andsat/actions";
import { addStudent } from "@/app/teacher/actions";
import { adsatDecision } from "@/lib/andsat/mail";
import { mergeAdsat, type AdsatSettings } from "@/lib/andsat/settings";
import { classDsat, requireAdsat } from "@/lib/andsat/site";
import { contactEmailFor } from "@/lib/contact-email";
import { SETTINGS_TAG } from "@/lib/content/cache";
import { vndVi } from "@/lib/fees";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const isDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s);
const money = (s: string) => (/^\d+$/.test(s.replace(/[.,\s]|đ$/gi, "")) ? Number(s.replace(/[.,\s]|đ$/gi, "")) : s ? NaN : 0);
const refresh = () => revalidatePath("/andsat", "layout");
const FAIL: VState = { error: "Chưa lưu được. Hãy tải lại trang rồi thử lần nữa." };

// ---------------------------------------------------------------- site words and prices
async function save(part: Partial<AdsatSettings>): Promise<VState> {
  const { supabase } = await requireAdsat("admin");
  const { data, error: e1 } = await supabase.from("site_settings").select("value").eq("key", "adsat").maybeSingle();
  if (e1) return FAIL;
  const { error } = await supabase.from("site_settings").upsert({ key: "adsat", value: { ...mergeAdsat(data?.value), ...part }, updated_at: new Date().toISOString() }, { onConflict: "key" });
  if (error) return FAIL;
  revalidateTag(SETTINGS_TAG);
  refresh();
  return { ok: "Đã lưu. Trang hiện nội dung mới trong vài phút." };
}
export async function saveWords(_p: VState, f: FormData): Promise<VState> {
  const until = str(f, "news_until"), link = str(f, "news_link");
  if (until && !isDate(until)) return { error: "Ngày cuối hiện thông báo chưa đúng." };
  if (link && !/^(https:\/\/|#|\/andsat)/.test(link)) return { error: "Link phải bắt đầu bằng https://, hoặc #ten-trang của ADSAT, ví dụ #khoa-1450." };
  const d = mergeAdsat(null);
  return save({
    news: { text: str(f, "news_text").slice(0, 200), link: link.slice(0, 300), until },
    home: { title: str(f, "home_title").slice(0, 120) || d.home.title, lead: str(f, "home_lead").slice(0, 400) || d.home.lead },
    contact: { hours: str(f, "hours").slice(0, 200), reply: str(f, "reply").slice(0, 300) || d.contact.reply },
    pay: { how: str(f, "pay").slice(0, 600) || d.pay.how },
  });
}
export async function savePrices(_p: VState, f: FormData): Promise<VState> {
  const S15 = money(str(f, "S15")), S16 = money(str(f, "S16")), pct = Number(str(f, "pct") || 0), until = str(f, "until");
  if (![S15, S16].every((n) => Number.isFinite(n) && n >= 0 && n <= 500_000_000)) return { error: "Hãy kiểm tra lại số tiền, ví dụ 6.000.000." };
  if (!Number.isInteger(pct) || pct < 0 || pct > 90) return { error: "Phần trăm giảm là số nguyên từ 0 tới 90." };
  if (until && !isDate(until)) return { error: "Ngày hết ưu đãi chưa đúng." };
  return save({ price: { S15, S16, pct, offer: str(f, "offer").slice(0, 80), until } });
}

// ---------------------------------------------------------------- registrations
export async function regStatus(id: string, status: "new" | "contacted" | "declined"): Promise<VState> {
  const { supabase } = await requireAdsat("admin");
  const { data, error } = await supabase.from("messages").update({ status, handled: status === "declined" }).eq("id", id).ilike("body", "[ADSAT]%").neq("status", "placed").select("id");
  refresh();
  return error || !data?.length ? FAIL : { ok: "Đã lưu." };
}

/** One step: account (found, or made here), class, first bill. Trying again after a failure never makes a second account or bill. */
export async function placeDsat(id: string, _p: VState, f: FormData): Promise<VState> {
  const { supabase, user } = await requireAdsat("admin");
  const classId = str(f, "class_id"), due = str(f, "due"), amount = money(str(f, "amount"));
  const username = str(f, "username").toLowerCase(), password = str(f, "password");
  let studentId = str(f, "student_id");
  if (!classId) return { error: "Hãy chọn lớp." };
  if (!Number.isFinite(amount) || amount < 0) return { error: "Hãy kiểm tra lại học phí." };
  if (amount > 0 && !isDate(due)) return { error: "Hãy chọn hạn đóng học phí." };
  const [{ data: m, error: e1 }, { data: cls }] = await Promise.all([
    supabase.from("messages").select("id, name, email, phone, details, status, created_at").eq("id", id).ilike("body", "[ADSAT]%").maybeSingle(),
    supabase.from("classes").select("id, name, course, course_request").eq("id", classId).maybeSingle(),
  ]);
  if (e1 || !m) return FAIL;
  if (m.status === "placed") return { error: "Đơn này đã xếp lớp rồi." };
  if (!cls || !classDsat(cls)) return { error: "Không tìm thấy lớp ADSAT này." };
  const d = (m.details ?? {}) as { learner?: string | null; registeredAt?: string };
  if (!studentId) {
    if (!username) return { error: "Hãy chọn tài khoản có sẵn, hoặc đặt tên đăng nhập và mật khẩu để tạo tài khoản mới." };
    const find = async () => (await supabase.from("profiles").select("id").eq("role", "student").eq("username", username).maybeSingle()).data?.id as string | undefined;
    const had = await find();
    if (had && password) return { error: "Tên đăng nhập này đã có người dùng. Hãy chọn tên khác, hoặc để trống mật khẩu nếu đúng là em này." };
    if (!had) {
      if (password.length < 6) return { error: "Mật khẩu cần ít nhất 6 ký tự." };
      const nf = new FormData();
      nf.set("full_name", d.learner || (m.name as string)); nf.set("username", username); nf.set("password", password);
      const r = await addStudent(classId, undefined, nf);
      if (r.error) return { error: /lowercase/.test(r.error) ? "Tên đăng nhập chỉ dùng chữ thường không dấu, số, dấu chấm, gạch ngang (3 tới 30 ký tự)." : "Chưa tạo được tài khoản. Hãy thử tên đăng nhập khác." };
    }
    studentId = had ?? (await find()) ?? "";
  }
  const { data: p } = await supabase.from("profiles").select("id, full_name, role, status").eq("id", studentId).eq("role", "student").maybeSingle();
  if (!p) return { error: "Không tìm thấy tài khoản học sinh ADSAT này." };
  const { error: e2 } = await supabase.from("class_members").upsert({ class_id: cls.id, student_id: p.id });
  if (e2) return { error: "Chưa thêm được em vào lớp. Hãy thử lại." };
  if (p.status !== "active") {
    const { error } = await supabase.from("profiles").update({ status: "active" }).eq("id", p.id).eq("role", "student");
    if (error) return { error: "Em đã vào lớp nhưng tài khoản chưa được duyệt. Hãy duyệt ở mục Chờ duyệt." };
    if (p.status === "pending") await adsatDecision({ full_name: p.full_name as string, email: (await contactEmailFor(p.id as string)) ?? "" }, "student", true, cls.name as string);
  }
  let fee: string | null = null;
  if (amount > 0) {
    const period = `Học phí ${cls.name}`.slice(0, 40);
    const { data: had } = await supabase.from("fee_records").select("id").eq("student_id", p.id).eq("class_id", cls.id).eq("period", period).limit(1).maybeSingle();
    const { data: bill, error } = had ? { data: had, error: null } : await supabase.from("fee_records").insert({ student_id: p.id, class_id: cls.id, period, amount, due_date: due, status: "due", note: "Từ đơn đăng ký học", created_by: user.id }).select("id").single();
    if (error || !bill) return { error: "Em đã vào lớp, nhưng chưa tạo được khoản học phí. Hãy bấm lại, hoặc tạo trong trang Học phí của lớp." };
    fee = bill.id as string;
  }
  const { error: e3 } = await supabase.from("messages").update({ status: "placed", handled: true, placed_class: cls.id, placed_student: p.id, fee_id: fee, placed_at: new Date().toISOString(), placed_by: user.id }).eq("id", id);
  refresh();
  if (e3) return { error: "Em đã vào lớp, nhưng đơn chưa được đánh dấu. Hãy bấm lại." };
  return { ok: `${p.full_name} đã vào lớp ${cls.name}.${amount ? ` Học phí ${vndVi(amount)}, hạn ${due.split("-").reverse().join("/")}.` : ""}` };
}

// ---------------------------------------------------------------- teachers and cleaning up
export async function teacherAccess(id: string, on: boolean): Promise<VState> {
  await requireAdsat("admin");
  await setTeacherStatus(id, on ? "active" : "rejected");
  refresh();
  return { ok: "Đã lưu." };
}
export async function cleanClass(id: string): Promise<VState> {
  const r = await deleteEmptyClass(id, "adsat");
  refresh();
  return r.error ? { error: "Lớp này không còn trống nên được giữ lại." } : { ok: "Đã xóa." };
}
export async function cleanStudent(id: string): Promise<VState> {
  const r = await deleteUnusedStudent(id, "adsat");
  refresh();
  return r.error ? { error: "Tài khoản này đã được dùng nên được giữ lại." } : { ok: "Đã xóa." };
}
