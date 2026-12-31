"use server";

/**
 * Teacher feedback on a student's own IELTS Writing and Speaking practice (not a class task),
 * Vu, 14 Dec 2026. The teacher drafts with AI, edits, saves; the student sees it on the attempt page
 * and in My work. Optional email to the student.
 */
import { criteriaBand } from "@/lib/ielts-rounding";
import { revalidatePath } from "next/cache";
import { DEMO } from "@/lib/demo/mode";
import { draftFeedback, emailDailyLimit, practiceFeedbackEmail, sendClassEmail } from "@/lib/class-work";
import { contactEmailFor } from "@/lib/contact-email";
import { loadCustomIelts } from "@/lib/ielts-custom";
import { mailReady } from "@/lib/mail";
import { setTitle } from "@/lib/speaking";
import { createAdminClient } from "@/lib/supabase/server";
import { emailsSentToday, logEmail, myStudent, replyToOf, teacherCtx } from "@/lib/teacher-ctx";
import { getPrompt } from "@/lib/writing";

type Kind = "writing" | "speaking";
const TABLE: Record<Kind, string> = { writing: "writing_attempts", speaking: "speaking_attempts" };
const isKind = (k: string): k is Kind => k === "writing" || k === "speaking";
type Result = { ok?: string; error?: string } | undefined;

/** The attempt, if the caller teaches its owner (RLS shows taught students' attempts only). */
async function load(kind: string, id: string) {
  if (!isKind(kind)) throw new Error("Unknown kind of practice.");
  const ctx = await teacherCtx();
  const { data } = await ctx.supabase.from(TABLE[kind]).select("*").eq("id", id).maybeSingle();
  const a = data as Record<string, unknown> | null;
  const student = a ? await myStudent(ctx, String(a.user_id)) : null;
  return { ctx, kind, a: a && student ? a : null, student };
}

async function titleOf(kind: Kind, a: Record<string, unknown>) {
  await loadCustomIelts();
  if (kind === "writing") {
    const p = getPrompt(String(a.prompt_id));
    return { title: p ? `IELTS Writing Task ${p.task}: ${p.title}` : "IELTS Writing practice", what: p ? `Academic IELTS Writing Task ${p.task}. ${p.prompt}` : "IELTS Writing practice" };
  }
  const t = setTitle(String(a.set_id));
  return { title: `IELTS Speaking: ${t}`, what: `IELTS Speaking practice: ${t}.` };
}

function answerText(kind: Kind, a: Record<string, unknown>) {
  if (kind === "writing") return String(a.essay ?? "");
  const answers = (a.answers ?? []) as { q?: string; question?: string; transcript?: string; text?: string }[];
  return answers.map((x) => `${x.q ?? x.question ?? ""}\n${x.transcript ?? x.text ?? ""}`).join("\n").trim();
}

function examinerText(kind: Kind, a: Record<string, unknown>) {
  const f = a.feedback as { summary?: string; criteria?: Record<string, { weaknesses?: string[] }>; action_plan?: string[] } | null;
  const bands = kind === "writing" ? `TA/TR ${a.ta}, CC ${a.cc}, LR ${a.lr}, GRA ${a.gra}` : `FC ${a.fc}, LR ${a.lr}, GRA ${a.gra}, P ${a.pr}`;
  return `Band ${a.overall ?? "?"} (${bands}). ${f?.summary ?? ""} Main weaknesses: ${Object.values(f?.criteria ?? {}).flatMap((c) => c.weaknesses?.slice(0, 1) ?? []).join(" ")} Plan: ${(f?.action_plan ?? []).join(" ")}`;
}

/** An AI draft of the teacher's comment (the teacher edits it before saving). */
export async function aiPracticeFeedback(kind: string, id: string, current: string): Promise<{ text?: string; ai?: boolean; error?: string }> {
  const { kind: k, a, student } = await load(kind, id);
  if (!a || !student) return { error: "This practice is not by one of your students." };
  const t = await titleOf(k as Kind, a);
  return draftFeedback({
    task: { kind: k as Kind, title: t.title, what: t.what, href: null, level: null },
    student: student.full_name,
    score: a.overall == null ? null : Number(a.overall),
    max: 9,
    answer: answerText(k as Kind, a),
    examiner: examinerText(k as Kind, a),
    current,
  });
}

/** Save (or clear) the teacher's comment; optionally email it to the student. */
export async function savePracticeFeedback(kind: string, id: string, _prev: unknown, formData: FormData): Promise<Result> {
  const { ctx, kind: k, a, student } = await load(kind, id);
  if (!a || !student) return { error: "This practice is not by one of your students." };
  const text = String(formData.get("feedback") ?? "").trim().slice(0, 4000);
  const now = new Date().toISOString();
  // Written by the server after the check above (students can't change these columns).
  const { error } = await createAdminClient()
    .from(TABLE[k as Kind])
    .update({ teacher_feedback: text || null, teacher_feedback_by: text ? ctx.userId : null, teacher_feedback_at: text ? now : null })
    .eq("id", id);
  if (error) return { error: /teacher_feedback/.test(error.message) ? "Saving needs the database update first: run supabase/migrations/011-five-improvements.sql in Supabase." : error.message };
  const path = `/${k}/attempts/${id}`;
  revalidatePath(path);
  if (!text) return { ok: "Feedback removed." };
  if (formData.get("email") !== "on") return { ok: "Saved. The student sees it on this page and in My work." };

  const to = await contactEmailFor(student.id);
  if (!to) return { ok: "Saved. This student has no email yet, so they see it on the website only." };
  if (student.is_test) return { ok: "Saved. This is a test account, so no email was sent." };
  if (DEMO || !mailReady()) return { ok: `Saved. ${DEMO ? "Demo mode" : "Email is not set up on the server"}: it would be emailed to ${to}.` };
  if ((await emailsSentToday(ctx.userId)) >= emailDailyLimit()) return { ok: `Saved, but today's limit of ${emailDailyLimit()} emails is reached, so it was not emailed.` };
  const t = await titleOf(k as Kind, a);
  const m = practiceFeedbackEmail({ student: student.full_name, teacher: ctx.name, title: t.title, band: a.overall == null ? null : Number(a.overall), feedback: text, path });
  const r = await sendClassEmail(to, m, await replyToOf(ctx));
  if (!r.sent) return { ok: `Saved, but the email could not be sent: ${r.reason}` };
  await logEmail({ sender_id: ctx.userId, student_id: student.id, kind: "feedback", subject: m.subject });
  return { ok: `Saved and emailed to ${to}.` };
}

/** From the review list: the teacher checked an AI mark the AI examiners disagreed on and keeps it. */
export async function confirmAiMark(kind: string, id: string) {
  const fd = new FormData();
  fd.set("feedback", "I checked this mark myself and it stands.");
  const r = await savePracticeFeedback(kind, id, undefined, fd);
  if (r?.error) throw new Error(r.error);
  revalidatePath("/teacher/review");
  revalidatePath("/teacher");
}

const KEYS: Record<Kind, string[]> = { writing: ["ta", "cc", "lr", "gra"], speaking: ["fc", "lr", "gra", "pr"] };

/**
 * The teacher's own band for each criterion (Round 3, Vu 17 Dec 2026). Whole bands 0–9; the overall is
 * the mean rounded down to the half band, the same rule the AI examiner uses. Empty clears them.
 */
export async function saveTeacherScores(kind: string, id: string, _prev: unknown, formData: FormData): Promise<Result> {
  const { ctx, kind: k, a, student } = await load(kind, id);
  if (!a || !student) return { error: "This practice is not by one of your students." };
  const keys = KEYS[k as Kind];
  const raw = keys.map((c) => String(formData.get(c) ?? "").trim());
  const clear = raw.every((x) => x === "");
  if (!clear && raw.some((x) => x === "")) return { error: "Give a band for all four criteria, or leave all four empty to remove your bands." };
  const vals = raw.map(Number);
  if (!clear && vals.some((v) => !Number.isInteger(v) || v < 0 || v > 9)) return { error: "Each band is a whole number from 0 to 9." };
  const scores = clear
    ? null
    : { ...Object.fromEntries(keys.map((c, i) => [c, vals[i]])), overall: criteriaBand(vals) };
  const { error } = await createAdminClient()
    .from(TABLE[k as Kind])
    .update({ teacher_scores: scores, teacher_scores_by: scores ? ctx.userId : null, teacher_scores_at: scores ? new Date().toISOString() : null })
    .eq("id", id);
  if (error) return { error: /teacher_scores/.test(error.message) ? "Your own bands need database update 024 first." : error.message };
  revalidatePath(`/${k}/attempts/${id}`);
  revalidatePath("/admin/calibration");
  return { ok: scores ? `Saved: Band ${(scores as { overall: number }).overall}. The student sees your bands above the AI estimate.` : "Your bands are removed." };
}
