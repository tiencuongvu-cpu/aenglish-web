"use server";

/**
 * Monthly report for parents (Vu, 14 Dec 2026): the teacher saves the parent's email, drafts the
 * month's letter with AI, edits it, and sends it only by pressing Send. Never sent automatically.
 */
import { revalidatePath } from "next/cache";
import { BI_MAX, joinBi, sortBi, type Bi } from "@/lib/bilingual";
import { cleanEmail } from "@/lib/contact-email";
import { emailDailyLimit } from "@/lib/class-work";
import { DEMO } from "@/lib/demo/mode";
import { mailReady, sendMail } from "@/lib/mail";
import { draftParentReport, isPeriod, monthFacts, monthName, parentReportEmail } from "@/lib/parent-report";
import { createAdminClient } from "@/lib/supabase/server";
import { emailsSentToday, logEmail, myStudent, replyToOf, teacherCtx } from "@/lib/teacher-ctx";
import { translateText } from "@/lib/translate";

/** en/vi come back when the site filled in a missing language, so the page can show it. */
type Result = ({ ok?: string; error?: string } & Partial<Bi>) | undefined;
const MIGRATION = "This needs the database update first: run supabase/migrations/011-five-improvements.sql in Supabase.";
const page = (id: string) => `/teacher/students/${id}`;

/** Save the parent's email address (empty clears it). */
export async function setParentEmail(studentId: string, _prev: unknown, formData: FormData): Promise<{ ok?: string; error?: string; value?: string }> {
  const ctx = await teacherCtx();
  if (!(await myStudent(ctx, studentId))) return { error: "This student is not in your classes." };
  const c = cleanEmail(formData.get("email"));
  if (c.error) return { error: c.error };
  const { error } = await createAdminClient().from("profiles").update({ parent_email: c.email }).eq("id", studentId).eq("role", "student");
  if (error) return { error: /parent_email/.test(error.message) ? MIGRATION : error.message };
  revalidatePath(page(studentId));
  return { ok: c.email ? "Saved." : "Removed.", value: c.email ?? "" };
}

/** An AI draft of the month's letter, from the student's saved work. */
export async function aiParentReport(studentId: string, period: string, current: Bi): Promise<Partial<Bi> & { notes?: string[]; error?: string }> {
  const ctx = await teacherCtx();
  const st = await myStudent(ctx, studentId);
  if (!st) return { error: "This student is not in your classes." };
  if (!isPeriod(period)) return { error: "Pick a month." };
  const facts = await monthFacts(studentId, st.full_name, period);
  return draftParentReport(facts, ctx.name, { en: String(current?.en ?? ""), vi: String(current?.vi ?? "") });
}

async function save(ctx: Awaited<ReturnType<typeof teacherCtx>>, studentId: string, period: string, body: string) {
  return createAdminClient()
    .from("parent_reports")
    .upsert({ student_id: studentId, period, body, author_id: ctx.userId, updated_at: new Date().toISOString() }, { onConflict: "student_id,period" })
    .select("id, sent_at")
    .single();
}

/**
 * Save the letter as a draft, or (send=1) save and email it to the parent. Letters go out in English and
 * Vietnamese: a missing language is translated and saved first, and an email waits until the teacher has
 * read that translation and pressed Send again.
 */
export async function saveParentReport(studentId: string, _prev: unknown, formData: FormData): Promise<Result> {
  const ctx = await teacherCtx();
  const st = await myStudent(ctx, studentId);
  if (!st) return { error: "This student is not in your classes." };
  const period = String(formData.get("period") ?? "");
  if (!isPeriod(period)) return { error: "Pick a month." };
  const typed = sortBi({ en: String(formData.get("body_en") ?? ""), vi: String(formData.get("body_vi") ?? "") });
  if (Math.max(typed.en.length, typed.vi.length) < 30) return { error: "Write the report first (or press Draft with AI), then save it." };
  if (Math.max(typed.en.length, typed.vi.length) > BI_MAX) return { error: `The report is too long: the most is ${BI_MAX} characters in each language.` };
  const send = formData.get("send") === "1";

  const missing = !typed.vi ? "vi" : !typed.en ? "en" : null;
  const tr = missing ? await translateText(typed.en || typed.vi, missing) : null;
  const fits = !!tr && tr.text.length <= BI_MAX;
  const letter: Bi = missing && fits ? { ...typed, [missing]: tr.text } : typed;
  const saved = await save(ctx, studentId, period, joinBi(letter));
  if (saved.error) return { error: /parent_reports/.test(saved.error.message) ? MIGRATION : saved.error.message };
  revalidatePath(page(studentId));
  if (missing) {
    const lang = missing === "vi" ? "Vietnamese" : "English";
    if (!fits) {
      const why = `the ${lang} part is still missing because the AI is busy. Press Translate into ${lang} in a minute, or write it yourself.`;
      return send ? { ...letter, error: `Draft saved, but not sent: ${why}` } : { ...letter, ok: `Draft saved, but ${why}` };
    }
    return { ...letter, ok: [`Draft saved with an AI translation into ${lang}. Nothing has been sent. Read the translation${send ? ", then press Send again" : ""}.`, ...tr.notes].join(" ") };
  }
  if (!send) return { ok: "Draft saved. Nothing has been sent." };

  const to = st.parent_email;
  if (!to) return { ok: "Draft saved. Add the parent's email above to send it." };
  if (st.is_test) return { ok: "Draft saved. This is a test account, so nothing was sent." };
  if (DEMO || !mailReady()) return { ok: `Draft saved. ${DEMO ? "Demo mode" : "Email is not set up on the server"}: it would be sent to ${to}.` };
  if ((await emailsSentToday(ctx.userId)) >= emailDailyLimit()) return { error: `Draft saved, but today's limit of ${emailDailyLimit()} emails is reached. Send it tomorrow.` };
  const m = parentReportEmail({ student: st.full_name, month: monthName(period), ...letter });
  const r = await sendMail(to, m.subject, m.text, m.html, await replyToOf(ctx));
  if (!r.sent) return { error: `Draft saved, but the email could not be sent: ${r.reason}` };
  await createAdminClient().from("parent_reports").update({ sent_to: to, sent_at: new Date().toISOString() }).eq("student_id", studentId).eq("period", period);
  await logEmail({ sender_id: ctx.userId, student_id: studentId, kind: "feedback", subject: m.subject });
  revalidatePath(page(studentId));
  return { ok: `Sent to ${to}.` };
}
