/**
 * IELTS Speaking marking API. Signed-in members send what they said (as text from the browser's
 * speech-to-text, with timing); the server marks it (free AI, or the rule-based estimate) and
 * saves the attempt with the service role, so bands cannot be faked. Marking runs as a job, once per
 * answer (marking-jobs.ts): POST answers at once with { job }, GET ?job= gives the result.
 */
import { logStudy } from "@/lib/progress/study";
import { NextResponse } from "next/server";
import { z } from "zod";
import { findIeltsTask, handIn } from "@/lib/ielts-tasks";
import { refreshSummary } from "@/lib/progress/summary";
import { questionsFor } from "@/lib/speaking";
import { markSpeaking, speakingAiEnabled } from "@/lib/speaking/marker";
import { wordCount, type SpeakMode, type SpokenAnswer } from "@/lib/speaking/types";
import { findJob, JobError, jobKey, runningJobs, sameText, startJob } from "@/lib/ops/marking-jobs";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { loadCustomIelts } from "@/lib/ielts-custom";

export const dynamic = "force-dynamic";
export const maxDuration = 90;

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });
const perDay = () => Math.max(1, Number(process.env.SPEAKING_DAILY_LIMIT ?? 10) || 10);

const Answer = z.object({
  transcript: z.string().max(6000).catch(""),
  seconds: z.coerce.number().catch(0),
  long_pauses: z.coerce.number().catch(0),
  conf: z.coerce.number().nullable().catch(null),
  typed: z.coerce.boolean().catch(false),
});
const Body = z.object({
  action: z.enum(["mark", "remark"]).catch("mark"),
  mode: z.enum(["part1", "part23", "mock"]).optional(),
  setId: z.string().max(80).optional(),
  answers: z.array(Answer).max(12).optional(),
  attemptId: z.string().max(40).optional(),
  assignmentId: z.string().max(40).nullable().optional(),
  async: z.boolean().optional().catch(false),
});

const said = (answers: { transcript?: string }[]) => answers.map((a, i) => `${i + 1}. ${sameText(a.transcript ?? "")}`).join("\n");
const attemptKey = (userId: string, mode: string, setId: string, answers: { transcript?: string }[]) => jobKey("speaking", userId, mode, setId, said(answers));
const later = (userId: string) => void refreshSummary(userId).catch((e) => console.error("Summary:", (e as Error).message));

/** Answer now with the job's number, or (pages opened before this release) wait for the result. */
async function answer(key: string, job: ReturnType<typeof startJob>, wait: boolean) {
  if (!wait && !job.done && !job.error) return NextResponse.json({ job: key }, { status: 202 });
  try {
    return NextResponse.json(await job.result);
  } catch {
    return bad(job.error?.message ?? "Marking failed. Please try again.", job.error?.status ?? 500);
  }
}

/** The member's attempt from the last hour with exactly these answers. */
async function sameAttempt(userId: string, key: string) {
  const since = new Date(Date.now() - 3600_000).toISOString();
  const { data } = await createAdminClient().from("speaking_attempts").select("id, mode, set_id, answers, engine, overall").eq("user_id", userId).gte("created_at", since).order("created_at", { ascending: false }).limit(20);
  const a = (data ?? []).find((x) => attemptKey(userId, x.mode, x.set_id, (x.answers ?? []) as SpokenAnswer[]) === key);
  return a ? { id: a.id as string, engine: a.engine as "ai" | "estimate", overall: a.overall == null ? null : Number(a.overall), same: true } : null;
}

/** The result of a marking job, for the page that is waiting. */
export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get("job") ?? "";
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return bad("Please sign in to get your speaking marked.", 401);
  const job = findJob(key, user.id);
  if (job && !job.done && !job.error) return NextResponse.json({ state: "running" });
  if (job) return answer(key, job, true);
  return NextResponse.json((await sameAttempt(user.id, key)) ?? { state: "unknown" });
}

export async function POST(req: Request) {
  await loadCustomIelts();
  let body: z.infer<typeof Body>;
  try {
    body = Body.parse(await req.json());
  } catch {
    return bad("Bad request.");
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return bad("Please sign in to get your speaking marked.", 401);
  const { data: me } = await supabase.from("profiles").select("status").eq("id", user.id).maybeSingle();
  if (me?.status !== "active") return bad("Your account is waiting for your teacher's approval. You can get speaking marked once it is approved.", 403);
  const admin = createAdminClient();

  if (body.action === "remark") {
    const { data: att } = await admin.from("speaking_attempts").select("*").eq("id", String(body.attemptId ?? "")).maybeSingle();
    if (!att || att.user_id !== user.id) return bad("Attempt not found.", 404);
    // Already done (a second press, or the queue was faster): the page reloads and shows it.
    if (att.engine === "ai") return NextResponse.json({ id: att.id, engine: att.engine, overall: Number(att.overall) });
    if (!speakingAiEnabled()) return bad("AI marking is not switched on yet. Your quick estimate is saved.", 503);
    const key = jobKey("speaking-remark", user.id, att.id);
    const job = startJob(key, user.id, "speaking-remark", async () => {
      const r = await markSpeaking(att.mode as SpeakMode, att.set_id, att.answers as SpokenAnswer[]);
      if (r.engine !== "ai") throw new JobError("The AI examiners are still busy. Please try again in a few minutes.", 503);
      await admin.from("speaking_attempts").update({ ...r.bands, overall: r.overall, feedback: r.feedback, engine: r.engine, model: r.model ?? null }).eq("id", att.id);
      later(user.id);
      return { id: att.id, engine: r.engine, overall: r.overall };
    });
    return answer(key, job, !body.async);
  }

  const mode = body.mode;
  const setId = String(body.setId ?? "");
  const qs = mode ? questionsFor(mode, setId) : null;
  if (!mode || !qs) return bad("Practice not found.", 404);
  const sent = body.answers ?? [];
  if (sent.length !== qs.length) return bad("Some answers are missing. Please reload the page and try again.");

  // The server uses its own questions and recounts the words; timing is clamped to sensible values.
  const answers: SpokenAnswer[] = qs.map((q, i) => {
    const a = sent[i];
    const transcript = a.transcript.replace(/\s+/g, " ").trim();
    const max = q.part === 2 ? 240 : 150;
    return {
      part: q.part,
      q: q.q,
      transcript,
      seconds: a.typed ? 0 : Math.max(0, Math.min(max, Math.round(a.seconds))),
      words: wordCount(transcript),
      long_pauses: Math.max(0, Math.min(30, Math.round(a.long_pauses))),
      conf: a.conf == null || a.typed ? null : Math.max(0, Math.min(1, a.conf)),
      typed: a.typed,
    };
  });
  const total = answers.reduce((t, a) => t + a.words, 0);
  if (answers.filter((a) => a.words >= 3).length < Math.ceil(qs.length / 2) || total < 25) return bad("Answer at least half of the questions (a few sentences each) before asking for marking.");

  // Pressed twice, or sent again after a lost connection: the same marking, not a second attempt.
  const key = attemptKey(user.id, mode, setId, answers);
  const running = findJob(key, user.id);
  if (running && !running.endedAt) return answer(key, running, !body.async);
  const before = await sameAttempt(user.id, key);
  if (before) return NextResponse.json(before);

  // Fair use: a few markings per member per day (Vietnam time) keeps the free AI quota for everyone.
  const vnMidnight = new Date(Date.now() + 7 * 3600_000);
  vnMidnight.setUTCHours(0, 0, 0, 0);
  const since = new Date(vnMidnight.getTime() - 7 * 3600_000).toISOString();
  const { data: today } = await admin.from("speaking_attempts").select("id, created_at").eq("user_id", user.id);
  if ((today ?? []).filter((r) => String(r.created_at) >= since).length + runningJobs(user.id, "speaking") >= perDay())
    return bad(`You have used today's ${perDay()} speaking markings. Come back tomorrow, or listen to the Band 9 answers meanwhile.`, 429);

  const assignmentId = await findIeltsTask(admin, user.id, body.assignmentId, "speaking", setId);
  const job = startJob(key, user.id, "speaking", async () => {
    const r = await markSpeaking(mode, setId, answers);
    const { data: row, error } = await admin
      .from("speaking_attempts")
      .insert({
        user_id: user.id,
        mode,
        set_id: setId,
        answers,
        word_count: total,
        seconds: answers.reduce((t, a) => t + a.seconds, 0),
        ...r.bands,
        overall: r.overall,
        feedback: r.feedback,
        engine: r.engine,
        model: r.model ?? null,
        assignment_id: assignmentId,
      })
      .select("id")
      .single();
    if (error || !row) {
      console.error("Saving speaking attempt failed:", error?.message);
      throw new JobError("Your speaking was marked but could not be saved. Please try again.", 500);
    }
    // The attempt is saved: a problem below must not make the student send it again.
    try {
      await logStudy(admin, user.id, "speaking", row.id);
      if (assignmentId)
        await handIn(admin, { assignmentId, userId: user.id, path: `/speaking/attempts/${row.id}`, overall: r.overall, text: answers.map((a, i) => `${i + 1}. ${a.q}\n${a.transcript}`).join("\n\n") });
    } catch (e) {
      console.error("Speaking hand-in:", (e as Error).message);
    }
    later(user.id);
    return { id: row.id, engine: r.engine, overall: r.overall };
  });
  return answer(key, job, !body.async);
}
