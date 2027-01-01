"use server";

/** Parent letters, points, the class board and the honour roll of ADSAT. Every action checks who is asking first. */
import { revalidatePath, revalidateTag } from "next/cache";
import { awardPoints, setBoardVisible, spendPointsOnBill } from "@/app/points/actions";
import type { VState } from "@/app/andsat/actions";
import { adsatMail, parentFoot, sendAdsat } from "@/lib/andsat/mail";
import { mergeAdsat, type Star } from "@/lib/andsat/settings";
import { requireAdsat } from "@/lib/andsat/site";
import { BI_MAX, joinBi, sortBi, viPeriod, type Bi } from "@/lib/bilingual";
import { emailDailyLimit } from "@/lib/class-work";
import { SETTINGS_TAG } from "@/lib/content/cache";
import { DEMO } from "@/lib/demo/mode";
import { mailReady, SITE } from "@/lib/mail";
import { isPeriod, monthName } from "@/lib/parent-report";
import { belongs } from "@/lib/school";
import { createAdminClient } from "@/lib/supabase/server";
import { emailsSentToday, logEmail, myStudent, replyToOf, teacherCtx } from "@/lib/teacher-ctx";
import { translateText } from "@/lib/translate";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const refresh = () => revalidatePath("/andsat", "layout");

/** An ADSAT student the caller teaches (or any ADSAT student, for the admin). */
async function mine(studentId: string) {
  const ctx = await teacherCtx();
  const st = await myStudent(ctx, studentId);
  if (!st) return null;
  const { data: p } = await createAdminClient().from("profiles").select("*").eq("id", studentId).maybeSingle();
  return p && belongs(p as { role: string; school?: "aenglish" | "adsat" | null }, "adsat") ? { ctx, st } : null;
}
const NOT_MINE = "Em này không ở trong lớp của bạn.";

// ---------------------------------------------------------------- monthly letter
/** Saves the letter; with send = 1 it also emails it. A missing language is translated first and never sent unread. */
export async function saveLetter(studentId: string, period: string, typed: Bi, send: boolean): Promise<{ ok?: string; error?: string } & Partial<Bi>> {
  const me = await mine(studentId);
  if (!me) return { error: NOT_MINE };
  if (!isPeriod(period)) return { error: "Hãy chọn tháng." };
  const { ctx, st } = me, b = sortBi({ en: String(typed?.en ?? ""), vi: String(typed?.vi ?? "") }), long = Math.max(b.en.length, b.vi.length);
  if (long < 30) return { error: "Hãy viết thư trước, hoặc bấm Soạn từ số liệu." };
  if (long > BI_MAX) return { error: `Thư dài quá. Mỗi thứ tiếng tối đa ${BI_MAX} ký tự.` };
  const missing = !b.vi ? "vi" : !b.en ? "en" : null, tr = missing ? await translateText(b.en || b.vi, missing) : null;
  const fits = !!tr && tr.text.length <= BI_MAX, letter: Bi = missing && fits ? { ...b, [missing]: tr!.text } : b;
  const db = createAdminClient();
  const { data: old } = await db.from("parent_reports").select("body").eq("student_id", studentId).eq("period", period).maybeSingle();
  const body = joinBi(letter);
  const { error } = await db.from("parent_reports").upsert({ student_id: studentId, period, body, author_id: ctx.userId, updated_at: new Date().toISOString(), ...(old && old.body !== body ? { sent_at: null, sent_to: null } : {}) }, { onConflict: "student_id,period" });
  if (error) return { error: "Chưa lưu được thư. Hãy thử lần nữa." };
  refresh();
  const lang = missing === "vi" ? "tiếng Việt" : "tiếng Anh";
  if (missing) return fits ? { ...letter, ok: `Đã lưu và dịch phần ${lang}. Hãy đọc lại bản dịch${send ? ", rồi bấm gửi lần nữa" : ""}.` } : { ...letter, error: `Đã lưu, nhưng chưa dịch được phần ${lang}. Hãy thử lại sau một phút hoặc tự viết.` };
  if (!send) return { ok: "Đã lưu. Thư hiện trên trang phụ huynh, chưa gửi email." };
  const to = st.parent_email;
  if (!to) return { ok: "Đã lưu. Thêm email phụ huynh ở mục Liên hệ rồi mới gửi email được." };
  if (st.is_test) return { ok: "Đã lưu. Đây là tài khoản thử nên không gửi email." };
  if (DEMO || !mailReady()) return { ok: `Đã lưu. ${DEMO ? "Bản thử" : "Máy chủ chưa cài email"} nên chưa gửi tới ${to}.` };
  if ((await emailsSentToday(ctx.userId)) >= emailDailyLimit()) return { error: "Đã lưu, nhưng hôm nay đã gửi đủ số email cho phép. Mai gửi tiếp." };
  const { data: link } = await db.from("parent_links").select("token").eq("student_id", studentId).maybeSingle();
  const paras = (x: string) => x.split(/\n+/).filter(Boolean), vi = `Thư ${viPeriod(period)} về ${st.full_name}`, en = `${monthName(period)} letter about ${st.full_name}`;
  const r = await sendAdsat(to, adsatMail({ subject: `${vi} | ${en}`, title: vi, lead: paras(letter.vi), en: { title: en, lead: paras(letter.en) }, ...(link?.token ? { button: ["Xem báo cáo đầy đủ · Full report", `${SITE}/andsat/phu-huynh/${link.token}`] as [string, string], foot: parentFoot(link.token as string) } : {}) }), await replyToOf(ctx));
  if (!r.sent) return { error: "Đã lưu, nhưng email chưa gửi được. Hãy thử lại." };
  await db.from("parent_reports").update({ sent_to: to, sent_at: new Date().toISOString() }).eq("student_id", studentId).eq("period", period);
  await logEmail({ sender_id: ctx.userId, student_id: studentId, kind: "feedback", subject: vi });
  refresh();
  return { ok: `Đã gửi tới ${to}.` };
}

// ---------------------------------------------------------------- points
export async function givePoints(studentId: string, _p: VState, f: FormData): Promise<VState> {
  if (!(await mine(studentId))) return { error: NOT_MINE };
  const n = Number(str(f, "points"));
  if (!Number.isInteger(n) || n < 1 || n > 100) return { error: "Tặng từ 1 tới 100 điểm." };
  if (!str(f, "reason")) return { error: "Hãy viết lý do. Học sinh sẽ đọc." };
  const r = await awardPoints(studentId, f);
  refresh();
  return r.error ? { error: "Chưa tặng được điểm." } : { ok: `Đã tặng ${n} điểm.` };
}
export async function usePoints(feeId: string): Promise<VState> {
  await requireAdsat("student");
  const r = await spendPointsOnBill(feeId);
  refresh();
  return r.error ? { error: /before any payment/.test(r.error) ? "Khoản này đã đóng một phần nên không dùng điểm được." : /already been used/.test(r.error) ? "Khoản này đã dùng điểm rồi." : /at least 100/.test(r.error) ? "Cần ít nhất 100 điểm." : "Chưa dùng điểm được. Hãy hỏi thầy cô." } : { ok: "Đã trừ vào học phí." };
}
export async function showOnBoard(show: boolean): Promise<VState> {
  await requireAdsat("student");
  const r = await setBoardVisible(show);
  refresh();
  return r.error ? { error: "Chưa lưu được." } : { ok: show ? "Tên bạn hiện trên bảng của lớp." : "Tên bạn không còn trên bảng của lớp." };
}

// ---------------------------------------------------------------- honour roll
async function saveStars(change: (l: Star[]) => Star[]): Promise<VState> {
  const { supabase } = await requireAdsat("admin");
  const { data, error: e1 } = await supabase.from("site_settings").select("value").eq("key", "adsat").maybeSingle();
  const now = mergeAdsat(data?.value);
  const { error } = e1 ? { error: e1 } : await supabase.from("site_settings").upsert({ key: "adsat", value: { ...now, stars: { list: change(now.stars.list).slice(0, 100) } }, updated_at: new Date().toISOString() }, { onConflict: "key" });
  if (error) return { error: "Chưa lưu được. Hãy tải lại trang rồi thử lần nữa." };
  revalidateTag(SETTINGS_TAG);
  refresh();
  return { ok: "Đã lưu." };
}
export async function addStar(_p: VState, f: FormData): Promise<VState> {
  const star: Star = { id: crypto.randomUUID(), name: str(f, "name").slice(0, 60), what: str(f, "what").slice(0, 120), note: str(f, "note").slice(0, 300), on: new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10) };
  if (!star.name || !star.what) return { error: "Hãy điền tên và thành tích." };
  if (f.get("agree") !== "on") return { error: "Hãy hỏi gia đình trước, rồi đánh dấu vào ô đồng ý." };
  return saveStars((l) => [star, ...l]);
}
export async function removeStar(id: string): Promise<VState> {
  return saveStars((l) => l.filter((x) => x.id !== id));
}
