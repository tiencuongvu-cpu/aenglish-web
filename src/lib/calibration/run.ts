/**
 * Marker calibration check (server only). Marks the calibration set (writing-set.ts,
 * speaking-set.ts) with the live AI examiner, one answer at a time, and saves intended vs given
 * bands in calibration_runs / calibration_results (migration 016). Shown in /admin/calibration.
 *
 * A run starts by itself once after each deploy whose CALIBRATION_VERSION is new (see
 * instrumentation.ts), and the admin can start one by hand. It never uses the students' daily
 * AI budget and never falls back to the rule-based estimate: a failed answer is recorded as failed.
 */
import { getSet } from "@/lib/speaking/index";
import { aiMarkSpeaking } from "@/lib/speaking/marker";
import { speakBand, type SpeakCriterion, type SpokenAnswer } from "@/lib/speaking/types";
import { createAdminClient } from "@/lib/supabase/server";
import { getPrompt } from "@/lib/writing/index";
import { aiMarkEssay, writingAiEnabled } from "@/lib/writing/marker";
import { taskBand, type Criterion } from "@/lib/writing/types";
import { SPEAKING_SAMPLES } from "./speaking-set";
import { WRITING_SAMPLES } from "./writing-set";

/** Change this whenever the examiner instructions change: the next deploy then re-checks itself. */
export const CALIBRATION_VERSION = "2026-12-15-baseline";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, process.env.CALIBRATION_FAST === "1" ? Math.min(ms, 50) : ms));
const round = (n: number) => Math.round(n * 2) / 2;

function bankEssay(promptId: string, ref: string) {
  const p = getPrompt(promptId);
  const i = Number(ref.split(":")[1] ?? 0);
  return p?.samples[i]?.text ?? "";
}

function bankSpeech(setId: string, ref: string) {
  const s = getSet(setId);
  if (!s || s.part !== 2) return "";
  const [, where, n] = ref.split(":");
  return where === "part2" ? s.samples[Number(n)]?.text ?? "" : s.part3[Number(n)]?.sample ?? "";
}

export function resolvedWriting() {
  return WRITING_SAMPLES.map((w) => ({ ...w, text: w.text.startsWith("@bank") ? bankEssay(w.promptId, w.text) : w.text }));
}

export function resolvedSpeaking() {
  return SPEAKING_SAMPLES.map((s) => ({
    ...s,
    answers: s.answers.map((a): SpokenAnswer => {
      if (!a.transcript.startsWith("@bank")) return a;
      const t = bankSpeech(s.setId, a.transcript);
      return { ...a, transcript: t, words: (t.match(/[A-Za-z0-9][A-Za-z0-9'’\-%.,]*/g) ?? []).length };
    }),
  }));
}

export type Summary = {
  marked: number;
  failed: number;
  /** Mean absolute difference between intended and given overall band. */
  mae: number;
  /** Mean of (given − intended): below 0 means the marker is too harsh, above 0 too generous. */
  bias: number;
  within05: number;
  within1: number;
  byCriterion: Record<string, { mae: number; bias: number }>;
  byKind: Record<string, { mae: number; bias: number; n: number }>;
};

type Row = { kind: string; intended: Record<string, number>; given: Record<string, number> | null; intended_overall: number; given_overall: number | null };

export function summarise(rows: Row[]): Summary {
  const ok = rows.filter((r) => r.given && r.given_overall != null);
  const diffs = ok.map((r) => Number(r.given_overall) - Number(r.intended_overall));
  const mean = (xs: number[]) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 100) / 100 : 0);
  const byCriterion: Summary["byCriterion"] = {};
  for (const k of ["ta", "cc", "lr", "gra", "fc", "pr"]) {
    const d = ok.filter((r) => r.intended[k] != null && r.given![k] != null).map((r) => r.given![k] - r.intended[k]);
    if (d.length) byCriterion[k] = { mae: mean(d.map(Math.abs)), bias: mean(d) };
  }
  const byKind: Summary["byKind"] = {};
  for (const kind of ["writing", "speaking"]) {
    const d = ok.filter((r) => r.kind === kind).map((r) => Number(r.given_overall) - Number(r.intended_overall));
    if (d.length) byKind[kind] = { mae: mean(d.map(Math.abs)), bias: mean(d), n: d.length };
  }
  return {
    marked: ok.length,
    failed: rows.length - ok.length,
    mae: mean(diffs.map(Math.abs)),
    bias: mean(diffs),
    within05: ok.length ? Math.round((diffs.filter((d) => Math.abs(d) <= 0.5).length / ok.length) * 100) : 0,
    within1: ok.length ? Math.round((diffs.filter((d) => Math.abs(d) <= 1).length / ok.length) * 100) : 0,
    byCriterion,
    byKind,
  };
}

/** Try one marking up to 3 times, waiting between tries (free tiers allow only a few calls a minute). */
async function withRetry<T>(fn: () => Promise<T | null>): Promise<{ value: T | null; error: string | null }> {
  let error = "";
  for (let i = 0; i < 3; i++) {
    try {
      const v = await fn();
      if (v) return { value: v, error: null };
      error = "No AI provider answered.";
    } catch (e) {
      error = (e as Error).message;
    }
    await sleep(75_000);
  }
  return { value: null, error: error.slice(0, 480) };
}

let running = false;

/** Start a run in the background. Returns false if this version has already run or one is running. */
export async function startCalibration(version: string): Promise<{ started: boolean; reason?: string }> {
  if (running) return { started: false, reason: "A check is already running." };
  if (!writingAiEnabled()) return { started: false, reason: "No AI examiner key is set up on the server." };
  const db = createAdminClient();
  const { data: run, error } = await db.from("calibration_runs").insert({ version, status: "running", started_at: new Date().toISOString() }).select("id").single();
  if (error || !run) return { started: false, reason: error?.code === "23505" ? "This version has already been checked." : error?.message ?? "Could not start." };
  running = true;
  void (async () => {
    const rows: Row[] = [];
    let model: string | null = null;
    try {
      for (const w of resolvedWriting()) {
        const p = getPrompt(w.promptId);
        if (!p || !w.text) continue;
        const { value, error: err } = await withRetry(() => aiMarkEssay(p, w.text, null, { ignorePause: true }));
        const row: Row = { kind: "writing", intended: w.intended, given: value?.bands ?? null, intended_overall: taskBand(w.intended as Record<Criterion, number>)!, given_overall: value?.overall ?? null };
        rows.push(row);
        model = value?.model ?? model;
        await db.from("calibration_results").insert({ run_id: run.id, sample_id: w.id, ...row, model: value?.model ?? null, error: err, feedback: value?.feedback ?? null });
        await sleep(8_000);
      }
      for (const s of resolvedSpeaking()) {
        const mode = "part23" as const;
        const { value, error: err } = await withRetry(() => aiMarkSpeaking(mode, s.setId, s.answers));
        const row: Row = { kind: "speaking", intended: s.intended, given: value?.bands ?? null, intended_overall: speakBand(s.intended as Record<SpeakCriterion, number>)!, given_overall: value?.overall ?? null };
        rows.push(row);
        model = value?.model ?? model;
        await db.from("calibration_results").insert({ run_id: run.id, sample_id: s.id, ...row, model: value?.model ?? null, error: err, feedback: value?.feedback ?? null });
        await sleep(8_000);
      }
      await db.from("calibration_runs").update({ status: "done", model, summary: summarise(rows), finished_at: new Date().toISOString() }).eq("id", run.id);
    } catch (e) {
      await db.from("calibration_runs").update({ status: "failed", model, summary: { ...summarise(rows), error: (e as Error).message.slice(0, 300) }, finished_at: new Date().toISOString() }).eq("id", run.id);
    } finally {
      running = false;
    }
  })();
  return { started: true };
}

/** Called once when the server starts: check this version of the examiner if it has not been checked yet. */
export async function calibrateOnBoot() {
  if (process.env.NEXT_PUBLIC_DEMO_MODE === "1" || !process.env.SUPABASE_SERVICE_ROLE_KEY) return;
  if (process.env.CALIBRATION_ON_BOOT === "0") return;
  await sleep(90_000);
  try {
    await startCalibration(CALIBRATION_VERSION);
  } catch (e) {
    console.error("Calibration:", (e as Error).message);
  }
}

export { round as roundBand };
