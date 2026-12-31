/**
 * IELTS Reading and Listening tests: the server marks the answers (never the browser), sends back
 * explanations and, for Listening, the script; then saves the attempt with the service role.
 * GET lists the member's own attempts, or one attempt's answers for review (?attempt=<id>).
 * Until migration 014 is run, saving fails quietly and the page keeps the attempt on the device.
 */
import { NextResponse } from "next/server";
import { getTest } from "@/lib/ielts-tests";
import { markTest, sliceTest } from "@/lib/ielts-tests/marking";
import type { TestResult } from "@/lib/ielts-tests/result";
import type { Answers, Skill } from "@/lib/ielts-tests/types";
import { jobKey } from "@/lib/ops/marking-jobs";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { findIeltsTask, handIn } from "@/lib/ielts-tasks";

export const dynamic = "force-dynamic";

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });

async function member() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { supabase, user: null, error: bad("Please sign in to take the tests.", 401) };
  const { data: me } = await supabase.from("profiles").select("id, status").eq("id", user.id).single();
  if (!me || me.status !== "active") return { supabase, user: null, error: bad("Your account is waiting for your teacher's approval. The tests open once it is approved.", 403) };
  return { supabase, user, error: null };
}

function cleanAnswers(raw: unknown): Answers {
  const out: Answers = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const n = Number(k);
    if (Number.isInteger(n) && n >= 1 && n <= 40 && typeof v === "string") out[n] = v.slice(0, 60);
  }
  return out;
}

const saves = new Map<string, Promise<{ attemptId: string | null; handedIn: boolean }>>();

async function saveAttempt(userId: string, skill: Skill, test: NonNullable<ReturnType<typeof getTest>>, answers: Answers, r: ReturnType<typeof markTest>, seconds: number | null, task: string | null) {
  let attemptId: string | null = null;
  let handedIn = false;
  try {
    const admin = createAdminClient();
    const { data, error: e } = await admin
      .from("test_attempts")
      .insert({ user_id: userId, skill, test_id: test.id, answers, score: r.score, total: r.total, band: r.band, by_type: r.byType, seconds })
      .select("id")
      .single();
    if (e) console.error("Test attempt:", e.message);
    else attemptId = data.id as string;
    // A full test opened from a class task: hand in the band (out of 9) with a link to the marked attempt.
    if (attemptId && task) {
      const taskId = await findIeltsTask(admin, userId, task, skill, test.id);
      if (taskId) {
        const pct = r.total ? Math.round((r.score / r.total) * 100) : 0;
        const text = `${test.title} (${skill === "reading" ? "Reading" : "Listening"})\nScore: ${r.score}/${r.total} (${pct}%), band ${r.band}${seconds != null ? `\nTime: ${Math.round(seconds / 60)} minutes` : ""}`;
        await handIn(admin, { assignmentId: taskId, userId, path: `/tests/${skill}/${test.id}?review=${attemptId}`, overall: r.band, text });
        handedIn = true;
      }
    }
  } catch (e) {
    console.error("Test attempt:", (e as Error).message);
  }
  return { attemptId, handedIn };
}

export async function POST(req: Request) {
  let body: { skill?: string; id?: string; answers?: unknown; seconds?: number; save?: boolean; practice?: unknown; task?: unknown };
  try {
    body = await req.json();
  } catch {
    return bad("Bad request.");
  }
  const skill = body.skill === "reading" || body.skill === "listening" ? (body.skill as Skill) : null;
  const full = skill ? getTest(skill, String(body.id ?? "")) : undefined;
  // Practice: one passage or part only, marked but never saved as a test attempt.
  const practice = Number.isInteger(body.practice) ? Number(body.practice) : null;
  const test = full && practice != null ? sliceTest(full, practice) : full;
  if (!skill || !test) return bad("Test not found.", 404);
  if (practice != null) body.save = false;

  const { user, error } = await member();
  if (error) return error;

  const answers = cleanAnswers(body.answers);
  const r = markTest(test, answers);
  const seconds = Number.isFinite(body.seconds) ? Math.max(0, Math.min(14400, Math.round(Number(body.seconds)))) : null;

  let attemptId: string | null = null;
  let handedIn = false;
  if (body.save !== false) {
    // Pressed twice, or sent again after a lost connection: the same answers are saved once (10 minutes).
    const task = typeof body.task === "string" ? body.task : null;
    const key = jobKey(user!.id, skill, test.id, task ?? "", JSON.stringify(answers));
    const save = saves.get(key) ?? saveAttempt(user!.id, skill, test, answers, r, seconds, task);
    if (!saves.has(key)) {
      saves.set(key, save);
      setTimeout(() => saves.delete(key), 10 * 60_000).unref();
    }
    const saved = await save;
    if (!saved.attemptId) saves.delete(key);
    attemptId = saved.attemptId;
    handedIn = saved.handedIn;
  }

  const result: TestResult = {
    skill,
    testId: test.id,
    score: r.score,
    total: r.total,
    band: r.band,
    questions: r.questions,
    byType: r.byType,
    transcript: test.skill === "listening" ? test.parts.map((p) => p.script.map((l) => ({ who: l.who, text: l.text, accent: p.speakers.find((s) => s.name === l.who)?.accent }))) : undefined,
    attemptId,
    saved: !!attemptId,
    handedIn,
  };
  return NextResponse.json(result);
}

export async function GET(req: Request) {
  const { supabase, user, error } = await member();
  if (error) return error;
  const id = new URL(req.url).searchParams.get("attempt");
  if (id) {
    const { data } = await supabase.from("test_attempts").select("id, skill, test_id, answers, seconds, created_at").eq("id", id).maybeSingle();
    if (!data) return bad("Attempt not found.", 404);
    return NextResponse.json({ attempt: data });
  }
  const { data, error: e } = await supabase
    .from("test_attempts")
    .select("id, skill, test_id, score, total, band, by_type, seconds, created_at")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false })
    .limit(200);
  return NextResponse.json({ attempts: e ? [] : (data ?? []), db: !e });
}
