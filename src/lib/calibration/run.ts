/**
 * Marker calibration check (server only). Marks the calibration set (writing-set.ts,
 * speaking-set.ts) with the live AI examiner, one answer at a time, and saves intended vs given
 * bands in calibration_runs / calibration_results (migration 016). Shown in /admin/calibration.
 *
 * A run starts by itself once after each deploy whose CALIBRATION_VERSION is new (see
 * instrumentation.ts), and the admin can start one by hand. It never uses the students' daily
 * AI budget and never falls back to the rule-based estimate: a failed answer is recorded as failed.
 *
 * Students first (Vu, 25 Dec 2026): on 24 Dec the checks used up the free AI quota and two students got
 * only the quick estimate. So a check now marks only at night, Vietnam time (00:00–06:00), at most
 * CALIBRATION_PER_NIGHT answers a night (default 12), never while a student was marked in the last
 * 10 minutes, and it waits for busy examiners instead of pushing past them. CALIBRATION_ANYTIME=1
 * lifts the night rule (for a quiet test day).
 */
import { getSet } from "@/lib/speaking/index";
import { aiScoreSpeaking } from "@/lib/speaking/marker";
import { speakBand, type SpeakCriterion, type SpokenAnswer } from "@/lib/speaking/types";
import { createAdminClient } from "@/lib/supabase/server";
import { getPrompt } from "@/lib/writing/index";
import { aiMarkEssay, aiScoreEssay, writePendingNotes, writingAiEnabled } from "@/lib/writing/marker";
import { lastStudentMark } from "@/lib/ai/examiner";
import { taskBand, type Criterion } from "@/lib/writing/types";
import { ALL_SPEAKING_SAMPLES } from "./speaking-set";
import { WRITING_SAMPLES } from "./writing-set";

/** Change this whenever the examiner instructions change: the next deploy then re-checks itself. */
export const CALIBRATION_VERSION = "2026-12-31-v13-overall-from-shown";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, process.env.CALIBRATION_FAST === "1" ? Math.min(ms, 50) : ms));
const round = (n: number) => Math.round(n * 2) / 2;

const night = { day: "", used: 0 };
const vnNow = () => new Date(Date.now() + 7 * 3600_000);
/** True when a calibration answer may be marked now without taking AI quota from students. */
export function calibrationMayRun() {
  const now = vnNow();
  const day = now.toISOString().slice(0, 10);
  if (night.day !== day) Object.assign(night, { day, used: 0 });
  const perNight = Math.max(0, Number(process.env.CALIBRATION_PER_NIGHT ?? 12) || 0);
  const hour = now.getUTCHours();
  if (process.env.CALIBRATION_ANYTIME !== "1" && hour >= 6) return false;
  if (night.used >= perNight) return false;
  return Date.now() - lastStudentMark() > 10 * 60_000;
}
/** Wait (checking every 10 minutes) until a calibration answer may be marked, then count it. */
async function studentsFirst() {
  while (!calibrationMayRun()) await sleep(10 * 60_000);
  night.used++;
}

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
  return ALL_SPEAKING_SAMPLES.map((s) => ({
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
  /** Share of answers given exactly the intended overall band (added in v5). */
  exact?: number;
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
    exact: ok.length ? Math.round((diffs.filter((d) => d === 0).length / ok.length) * 100) : 0,
    byCriterion,
    byKind,
  };
}

/** Try one marking up to 3 times, waiting between tries (free tiers allow only a few calls a minute). */
/**
 * Try a marking call up to 3 times. When the free AI says its quota is used up ("busy"), wait 10 minutes
 * and try again without counting it as a failure, for up to 8 hours, so a run pauses until the quota
 * comes back instead of filling the report with errors.
 */
async function withRetry<T>(fn: () => Promise<T | null>): Promise<{ value: T | null; error: string | null }> {
  let error = "";
  let fails = 0;
  let waits = 0;
  while (fails < 3) {
    await studentsFirst();
    try {
      const v = await fn();
      if (v) return { value: v, error: null };
      error = "No AI provider answered.";
    } catch (e) {
      error = (e as Error).message;
    }
    if (/busy|429|quota|available/i.test(error) && waits < 48) {
      // Give the quota back to students: try again later (studentsFirst also waits for the night).
      waits++;
      await sleep(30 * 60_000);
      continue;
    }
    fails++;
    await sleep(75_000);
  }
  return { value: null, error: error.slice(0, 480) };
}

let running = false;

type StoredRow = Row & { sample_id: string; error: string | null };

/**
 * Start a run in the background. With resume, a run of this version that was cut off (for example by a
 * site update restarting the server) carries on where it stopped instead of starting again.
 */
export async function startCalibration(version: string, opts: { resume?: boolean } = {}): Promise<{ started: boolean; reason?: string }> {
  if (running) return { started: false, reason: "A check is already running." };
  if (!writingAiEnabled()) return { started: false, reason: "No AI examiner key is set up on the server." };
  const db = createAdminClient();
  let runId: string | null = null;
  if (opts.resume) {
    const { data: old } = await db.from("calibration_runs").select("id, status").eq("version", version).maybeSingle();
    if (old?.status === "done") return { started: false, reason: "This version has already been checked." };
    if (old) {
      runId = old.id as string;
      await db.from("calibration_runs").update({ status: "running", finished_at: null }).eq("id", runId);
    }
  }
  if (!runId) {
    const { data: run, error } = await db.from("calibration_runs").insert({ version, status: "running", started_at: new Date().toISOString() }).select("id").single();
    if (error || !run) return { started: false, reason: error?.code === "23505" ? "This version has already been checked." : error?.message ?? "Could not start." };
    runId = run.id as string;
  }
  const id = runId;
  running = true;
  void (async () => {
    const { data: prev } = await db.from("calibration_results").select("sample_id, kind, intended, given, intended_overall, given_overall, error").eq("run_id", id);
    const kept = ((prev ?? []) as StoredRow[]).filter((r) => !r.error && r.given);
    const done = new Set(kept.map((r) => r.sample_id));
    const rows: Row[] = kept.map((r) => ({ ...r, intended_overall: Number(r.intended_overall), given_overall: r.given_overall == null ? null : Number(r.given_overall) }));
    let model: string | null = null;
    // The host can run two copies of the server for a while after a deploy, and both resume the run.
    // So check the database before marking a sample, and never let an error replace a saved result.
    const doneElsewhere = async (sample: string) => {
      const { data } = await db.from("calibration_results").select("given").eq("run_id", id).eq("sample_id", sample).maybeSingle();
      return !!(data as { given: unknown } | null)?.given;
    };
    const save = async (sample: string, row: Row, value: { model?: string; feedback?: unknown } | null, err: string | null) => {
      if (err && (await doneElsewhere(sample))) return;
      rows.push(row);
      model = value?.model ?? model;
      await db.from("calibration_results").upsert({ run_id: id, sample_id: sample, ...row, model: value?.model ?? null, error: err, feedback: value?.feedback ?? null }, { onConflict: "run_id,sample_id" });
    };
    try {
      // Writing and Speaking samples take turns, so a free quota that runs out part-way still leaves results for both.
      type Job = { id: string; run: () => Promise<{ value: { bands: Record<string, number>; overall: number; check: unknown } | null; error: string | null }>; row: (v: { bands: Record<string, number>; overall: number } | null) => Row };
      const writing: Job[] = resolvedWriting().flatMap((w) => {
        const p = getPrompt(w.promptId);
        if (!p || !w.text) return [];
        return [{ id: w.id, run: () => withRetry(() => aiScoreEssay(p, w.text, null, { wait: true, collectAll: true })), row: (v) => ({ kind: "writing", intended: w.intended, given: v?.bands ?? null, intended_overall: taskBand(w.intended as Record<Criterion, number>)!, given_overall: v?.overall ?? null }) }];
      });
      const speaking: Job[] = resolvedSpeaking().map((s) => ({ id: s.id, run: () => withRetry(() => aiScoreSpeaking("part23", s.setId, s.answers, { wait: true, collectAll: true })), row: (v) => ({ kind: "speaking", intended: s.intended, given: v?.bands ?? null, intended_overall: speakBand(s.intended as Record<SpeakCriterion, number>)!, given_overall: v?.overall ?? null }) }));
      const jobs: Job[] = [];
      for (let i = 0; i < Math.max(writing.length, speaking.length); i++) {
        if (writing[i]) jobs.push(writing[i]);
        if (i % 2 === 1 && speaking[(i - 1) / 2]) jobs.push(speaking[(i - 1) / 2]);
      }
      for (const s of speaking.slice(Math.ceil(writing.length / 2))) if (!jobs.includes(s)) jobs.push(s);
      for (const j of jobs) {
        if (done.has(j.id) || (await doneElsewhere(j.id))) continue;
        const { value, error: err } = await j.run();
        const models = (value?.check as { marks?: { model: string }[] } | undefined)?.marks?.map((m) => m.model).join(" + ");
        await save(j.id, j.row(value), value ? { model: models, feedback: { check: value.check } } : null, err);
        await sleep(8_000);
      }
      // Summarise from the database, which also holds results saved by another copy of the server.
      const { data: all } = await db.from("calibration_results").select("sample_id, kind, intended, given, intended_overall, given_overall, error").eq("run_id", id);
      const final: Row[] = ((all ?? []) as StoredRow[]).map((r) => ({ ...r, intended_overall: Number(r.intended_overall), given_overall: r.given_overall == null ? null : Number(r.given_overall) }));
      await db.from("calibration_runs").update({ status: "done", model, summary: summarise(final.length ? final : rows), finished_at: new Date().toISOString() }).eq("id", id);
    } catch (e) {
      await db.from("calibration_runs").update({ status: "failed", model, summary: { ...summarise(rows), error: (e as Error).message.slice(0, 300) }, finished_at: new Date().toISOString() }).eq("id", id);
    } finally {
      running = false;
    }
  })();
  return { started: true };
}

/** Called once when the server starts: check this version of the examiner, or finish its check if a restart cut it off. */
export async function calibrateOnBoot() {
  if (process.env.NEXT_PUBLIC_DEMO_MODE === "1" || !process.env.SUPABASE_SERVICE_ROLE_KEY) return;
  if (process.env.CALIBRATION_ON_BOOT === "0") return;
  await sleep(90_000);
  try {
    // Older versions still marked "running" were cut off by a restart and will not be finished: close them.
    await createAdminClient().from("calibration_runs").update({ status: "failed", finished_at: new Date().toISOString() }).eq("status", "running").neq("version", CALIBRATION_VERSION);
    await startCalibration(CALIBRATION_VERSION, { resume: true });
  } catch (e) {
    console.error("Calibration:", (e as Error).message);
  }
}

/**
 * Full-feedback test (Vu, 25 Dec 2026: "chấm thật chi tiết ... đâu đúng, đâu sai, improve như nào để đạt
 * band 9"). Once per PROBE_VERSION, after a deploy, two calibration essays (one Task 1, one Task 2, around
 * Band 6) get the whole student marking, feedback included, and the result is saved as its own small run,
 * so the admin can read exactly what a student would see. Uses the calibration set, never a student's essay.
 */
export const PROBE_VERSION = "2026-12-25-feedback-probe-2";
export async function probeFeedbackOnBoot() {
  if (process.env.NEXT_PUBLIC_DEMO_MODE === "1" || !process.env.SUPABASE_SERVICE_ROLE_KEY || !writingAiEnabled()) return;
  await sleep(120_000);
  const db = createAdminClient();
  const { data: old } = await db.from("calibration_runs").select("id, status").eq("version", PROBE_VERSION).maybeSingle();
  if (old?.status === "done") return;
  let id = old?.id as string | undefined;
  if (!id) {
    const { data: run, error } = await db.from("calibration_runs").insert({ version: PROBE_VERSION, status: "running", started_at: new Date().toISOString() }).select("id").single();
    if (error || !run) return;
    id = run.id as string;
  }
  const near6 = (t: 1 | 2) =>
    resolvedWriting()
      .filter((w) => getPrompt(w.promptId)?.task === t && w.text)
      .sort((a, b) => Math.abs(taskBand(a.intended as Record<Criterion, number>)! - 6) - Math.abs(taskBand(b.intended as Record<Criterion, number>)! - 6))[0];
  const rows: Row[] = [];
  for (const w of [near6(1), near6(2)].filter(Boolean)) {
    const p = getPrompt(w.promptId)!;
    let err: string | null = null;
    let r: Awaited<ReturnType<typeof aiMarkEssay>> | null = null;
    for (let i = 0; i < 4 && !r; i++) {
      try {
        r = await aiMarkEssay(p, w.text, null);
      } catch (e) {
        err = (e as Error).message.slice(0, 480);
        await sleep(15 * 60_000);
      }
    }
    // Notes not written at marking time: the same later tries as a student's essay (remark.ts).
    for (const m of [3, 7, 15]) {
      if (!r?.feedback.notes_pending) break;
      await sleep(m * 60_000);
      const notes = await writePendingNotes(p, w.text, null, r.feedback);
      if (notes) r = { ...r, feedback: notes };
    }
    const row: Row = { kind: "writing", intended: w.intended, given: r?.bands ?? null, intended_overall: taskBand(w.intended as Record<Criterion, number>)!, given_overall: r?.overall ?? null };
    rows.push(row);
    await sleep(90_000); // a little room for the free per-minute limits before the next essay
    await db.from("calibration_results").upsert({ run_id: id, sample_id: `probe:${w.id}`.slice(0, 60), ...row, model: r?.model ?? null, error: r ? null : err, feedback: r?.feedback ?? null }, { onConflict: "run_id,sample_id" });
  }
  await db.from("calibration_runs").update({ status: "done", summary: summarise(rows), finished_at: new Date().toISOString() }).eq("id", id);
}

export { round as roundBand };
