/**
 * The short "My progress" summary on each student's dashboard (server only).
 * Built from the student's IELTS Writing and Speaking results: band averages per criterion,
 * the trend, and the weaknesses the marker found most recently. A free AI model turns that into
 * 2–3 strengths, 2–3 things to fix and 3 next steps; without AI a rule-based summary is used.
 * Saved in progress_summaries with the service role (students cannot edit it).
 */
import { z } from "zod";
import { aiProviders, askJson, takeBudget } from "@/lib/ai/chat";
import { createAdminClient } from "@/lib/supabase/server";
import { BAND9_HABITS } from "@/lib/speaking/rubric";
import { SPEAK_LABEL } from "@/lib/speaking/types";

export type ProgressSummary = {
  headline: string;
  strengths: string[];
  weaknesses: string[];
  next_steps: string[];
  writing: { n: number; latest: number | null; avg: number | null; trend: number | null } | null;
  speaking: { n: number; latest: number | null; avg: number | null; trend: number | null } | null;
};

type WRow = { overall: number | null; ta: number | null; cc: number | null; lr: number | null; gra: number | null; task: number; feedback: { criteria?: Record<string, { weaknesses?: string[] }>; action_plan?: string[] } | null; created_at: string };
type SRow = { overall: number | null; fc: number | null; lr: number | null; gra: number | null; pr: number | null; mode: string; feedback: { criteria?: Record<string, { weaknesses?: string[] }>; action_plan?: string[] } | null; created_at: string };

const avg = (v: (number | null)[]) => {
  const n = v.filter((x): x is number => x != null).map(Number);
  return n.length ? Math.round((n.reduce((a, b) => a + b, 0) / n.length) * 10) / 10 : null;
};
const half = (n: number | null) => (n == null ? null : Math.round(n * 2) / 2);

function stats<T extends { overall: number | null }>(rows: T[]) {
  if (!rows.length) return null;
  const last5 = rows.slice(0, 5);
  const prev5 = rows.slice(5, 10);
  const a = avg(last5.map((r) => r.overall));
  const b = avg(prev5.map((r) => r.overall));
  return { n: rows.length, latest: rows[0].overall == null ? null : Number(rows[0].overall), avg: half(a), trend: a != null && b != null ? Math.round((a - b) * 10) / 10 : null };
}

const WLABEL: Record<string, string> = { ta: "Task Achievement/Response", cc: "Coherence & Cohesion", lr: "Lexical Resource", gra: "Grammar" };

async function load(studentId: string) {
  const admin = createAdminClient();
  const [{ data: w }, { data: s }] = await Promise.all([
    admin.from("writing_attempts").select("overall, ta, cc, lr, gra, task, feedback, created_at").eq("user_id", studentId).order("created_at", { ascending: false }).limit(20),
    admin.from("speaking_attempts").select("overall, fc, lr, gra, pr, mode, feedback, created_at").eq("user_id", studentId).order("created_at", { ascending: false }).limit(20),
  ]);
  return { admin, writing: (w ?? []) as WRow[], speaking: (s ?? []) as SRow[] };
}

function facts(writing: WRow[], speaking: SRow[]) {
  const wCrit = Object.fromEntries((["ta", "cc", "lr", "gra"] as const).map((c) => [c, avg(writing.slice(0, 5).map((r) => r[c]))]));
  const sCrit = Object.fromEntries((["fc", "lr", "gra", "pr"] as const).map((c) => [c, avg(speaking.slice(0, 5).map((r) => r[c]))]));
  const recentWeak = [
    ...writing.slice(0, 3).flatMap((r) => Object.values(r.feedback?.criteria ?? {}).flatMap((c) => c.weaknesses ?? [])),
    ...speaking.slice(0, 3).flatMap((r) => Object.values(r.feedback?.criteria ?? {}).flatMap((c) => c.weaknesses ?? [])),
  ].slice(0, 12);
  return { wCrit, sCrit, recentWeak };
}

function ruleSummary(writing: WRow[], speaking: SRow[]): Omit<ProgressSummary, "writing" | "speaking"> {
  const { wCrit, sCrit } = facts(writing, speaking);
  const all: [string, number][] = [
    ...Object.entries(wCrit).filter(([, v]) => v != null).map(([k, v]) => [`Writing: ${WLABEL[k]}`, v as number] as [string, number]),
    ...Object.entries(sCrit).filter(([, v]) => v != null).map(([k, v]) => [`Speaking: ${SPEAK_LABEL[k as keyof typeof SPEAK_LABEL]}`, v as number] as [string, number]),
  ].sort((a, b) => b[1] - a[1]);
  const best = all.slice(0, 2);
  const worst = all.slice(-2).reverse();
  const weakS = Object.entries(sCrit).filter(([, v]) => v != null).sort((a, b) => (a[1] as number) - (b[1] as number))[0]?.[0] as keyof typeof BAND9_HABITS | undefined;
  return {
    headline: all.length
      ? `You have ${writing.length} writing and ${speaking.length} speaking result${writing.length + speaking.length === 1 ? "" : "s"}. Your strongest area is ${best[0][0]} (about Band ${best[0][1].toFixed(1)}); focus next on ${worst[0][0]}.`
      : "Do one IELTS Writing or Speaking practice and your personal summary will appear here.",
    strengths: best.map(([k, v]) => `${k} is your strongest area so far (average about ${v.toFixed(1)}).`),
    weaknesses: all.length > 2 ? worst.map(([k, v]) => `${k} is holding your score back (average about ${v.toFixed(1)}).`) : [],
    next_steps: [
      weakS ? BAND9_HABITS[weakS][0] : "Practise one Part 1 topic a day: answer, reason, example.",
      writing.length ? "Before you write, plan ONE main idea per body paragraph and develop it: explain, example, result." : "Try one IELTS Writing question this week and read both Band 9 answers afterwards.",
      "Read the feedback on your latest result again and redo the weakest answer.",
    ],
  };
}

const AiReply = z.object({
  headline: z.coerce.string(),
  strengths: z.array(z.coerce.string()).catch([]),
  weaknesses: z.array(z.coerce.string()).catch([]),
  next_steps: z.array(z.coerce.string()).catch([]),
});

const SYSTEM = `You are a warm, honest IELTS teacher writing a very short progress summary for one student's dashboard. You receive their recent IELTS Writing and Speaking band averages per criterion, the trend, and weaknesses found by the marker in their latest work.
Rules:
- Simple English a B1 learner understands. Talk to the student as "you". Be specific and encouraging, never vague.
- headline: ONE sentence (max 30 words) about their current level and direction.
- strengths: 2–3 short items, each naming a skill and the evidence (a band or a pattern).
- weaknesses: 2–3 short items: the patterns that hold the score back most, merged from the marker's comments (no duplicates).
- next_steps: exactly 3 concrete actions for this week, most important first (each under 25 words).
- Only use the information given. Do not invent results. If there is little data, say so kindly.
Reply with ONE JSON object only: {"headline":string,"strengths":[string],"weaknesses":[string],"next_steps":[string,string,string]}`;

/** Recompute and save one student's summary. Safe to call after every marking. */
export async function refreshSummary(studentId: string, opts: { useAi?: boolean } = {}) {
  const { admin, writing, speaking } = await load(studentId);
  const base = { writing: stats(writing), speaking: stats(speaking) };
  let body = ruleSummary(writing, speaking);
  let engine: "ai" | "estimate" = "estimate";
  const providers = aiProviders({ gemini: 2000, groq: 1200 });
  if (opts.useAi !== false && writing.length + speaking.length > 0 && providers.length && takeBudget("summary", Number(process.env.SUMMARY_AI_DAILY_LIMIT ?? 300) || 0)) {
    const { wCrit, sCrit, recentWeak } = facts(writing, speaking);
    const user = `WRITING: ${base.writing ? `${base.writing.n} results, average of last 5 = ${base.writing.avg}, latest = ${base.writing.latest}, change vs previous 5 = ${base.writing.trend ?? "n/a"}. Criterion averages: ${Object.entries(wCrit).map(([k, v]) => `${WLABEL[k]} ${v ?? "n/a"}`).join(", ")}` : "no results yet"}
SPEAKING: ${base.speaking ? `${base.speaking.n} results, average of last 5 = ${base.speaking.avg}, latest = ${base.speaking.latest}, change vs previous 5 = ${base.speaking.trend ?? "n/a"}. Criterion averages: ${Object.entries(sCrit).map(([k, v]) => `${SPEAK_LABEL[k as keyof typeof SPEAK_LABEL]} ${v ?? "n/a"}`).join(", ")}` : "no results yet"}
RECENT WEAKNESSES FOUND BY THE MARKER:
${recentWeak.map((w) => `- ${w.slice(0, 220)}`).join("\n") || "- none recorded"}`;
    const r = await askJson({ feature: "summary", system: SYSTEM, user, schema: AiReply, providers, timeoutMs: 40_000 });
    if (r && r.data.headline) {
      body = { headline: r.data.headline, strengths: r.data.strengths.slice(0, 3), weaknesses: r.data.weaknesses.slice(0, 3), next_steps: r.data.next_steps.slice(0, 3) };
      engine = "ai";
    }
  }
  const summary: ProgressSummary = { ...body, ...base };
  await admin.from("progress_summaries").upsert({ student_id: studentId, summary, engine, based_on: writing.length + speaking.length, updated_at: new Date().toISOString() });
  return { summary, engine };
}
