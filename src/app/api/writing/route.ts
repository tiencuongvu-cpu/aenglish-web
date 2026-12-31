/**
 * IELTS Writing marking API. Signed-in members send an essay; the server marks it (free AI,
 * or the rule-based estimate) and saves the attempt with the service role, so bands cannot be faked.
 * The marking runs as a job (marking-jobs.ts): POST answers at once with { job }, GET ?job= gives the result.
 * The same answer to the same question is marked once a week at most; sent again, it opens the same attempt.
 */
import { logStudy } from "@/lib/progress/study";
import { NextResponse } from "next/server";
import { findIeltsTask, handIn } from "@/lib/ielts-tasks";
import { refreshSummary } from "@/lib/progress/summary";
import { getPrompt } from "@/lib/writing";
import { markEssay, writingAiEnabled } from "@/lib/writing/marker";
import { queueRemark } from "@/lib/writing/remark";
import { countWords } from "@/lib/writing/types";
import { findJob, JobError, jobKey, runningJobs, sameText, startJob, type JobResult } from "@/lib/ops/marking-jobs";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { loadCustomIelts } from "@/lib/ielts-custom";

export const dynamic = "force-dynamic";
export const maxDuration = 90;

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });
const perDay = () => Math.max(1, Number(process.env.WRITING_DAILY_LIMIT ?? 8) || 8);

type Body = { action?: "mark" | "remark"; promptId?: string; essay?: string; minutes?: number | null; attemptId?: string; assignmentId?: string | null; async?: boolean };
type Admin = ReturnType<typeof createAdminClient>;
const SAME_DAYS = 7;

const attemptKey = (userId: string, promptId: string, essay: string) => jobKey("writing", userId, promptId, essay);
const later = (userId: string) => void refreshSummary(userId).catch((e) => console.error("Summary:", (e as Error).message));

/** The attempt this member already has for exactly this answer (last 7 days), or null. */
async function sameAttempt(admin: Admin, userId: string, promptId: string, essay: string) {
  const since = new Date(Date.now() - SAME_DAYS * 86_400_000).toISOString();
  const { data } = await admin.from("writing_attempts").select("id, essay, engine, overall, assignment_id, feedback").eq("user_id", userId).eq("prompt_id", promptId).gte("created_at", since).order("created_at", { ascending: false }).limit(30);
  return (data ?? []).find((a) => sameText(String(a.essay)) === sameText(essay)) ?? null;
}

/** Answer now with the job's number, or (pages opened before this release) wait for the result. */
async function answer(key: string, job: ReturnType<typeof startJob>, wait: boolean) {
  if (!wait && !job.done && !job.error) return NextResponse.json({ job: key }, { status: 202 });
  try {
    return NextResponse.json(await job.result);
  } catch {
    // job.error is set by startJob before this runs
    return bad(job.error?.message ?? "Marking failed. Please try again.", job.error?.status ?? 500);
  }
}

/** The result of a marking job, for the page that is waiting. */
export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get("job") ?? "";
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return bad("Please sign in to submit your writing.", 401);
  const job = findJob(key, user.id);
  if (job && !job.done && !job.error) return NextResponse.json({ state: "running" });
  if (job) return answer(key, job, true);
  // The server restarted: the attempt may have been saved just before.
  const since = new Date(Date.now() - 3600_000).toISOString();
  const { data } = await createAdminClient().from("writing_attempts").select("id, prompt_id, essay, engine, overall").eq("user_id", user.id).gte("created_at", since).order("created_at", { ascending: false }).limit(20);
  const a = (data ?? []).find((x) => attemptKey(user.id, x.prompt_id, String(x.essay)) === key);
  return NextResponse.json(a ? { id: a.id, engine: a.engine, overall: a.overall == null ? null : Number(a.overall) } : { state: "unknown" });
}

export async function POST(req: Request) {
  await loadCustomIelts();
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return bad("Bad request.");
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return bad("Please sign in to submit your writing.", 401);
  const { data: me } = await supabase.from("profiles").select("id, role, status").eq("id", user.id).single();
  if (!me) return bad("Please sign in to submit your writing.", 401);
  if (me.status !== "active") return bad("Your account is waiting for your teacher's approval. You can submit writing once it is approved.", 403);

  const admin = createAdminClient();

  // Fair use: a few markings per member per day (Vietnam time) keeps the free AI quota for everyone.
  const vnMidnight = new Date(Date.now() + 7 * 3600_000);
  vnMidnight.setUTCHours(0, 0, 0, 0);
  const since = new Date(vnMidnight.getTime() - 7 * 3600_000).toISOString();
  const { data: today } = await admin.from("writing_attempts").select("id, created_at").eq("user_id", user.id);
  const usedToday = (today ?? []).filter((r) => String(r.created_at) >= since).length;

  if (body.action === "remark") {
    const { data: att } = await admin.from("writing_attempts").select("*").eq("id", String(body.attemptId ?? "")).maybeSingle();
    if (!att || att.user_id !== user.id) return bad("Attempt not found.", 404);
    if (att.engine === "ai" && att.feedback?.notes_pending) {
      queueRemark(att.id);
      return bad("Your bands are final. The full teaching notes are in the queue and will appear on this page by themselves within the hour.", 503);
    }
    // Already done (a second press, or the queue was faster): the page reloads and shows it.
    if (att.engine === "ai") return NextResponse.json({ id: att.id, engine: att.engine, overall: Number(att.overall) });
    const p = getPrompt(att.prompt_id);
    if (!p) return bad("Question not found.", 404);
    if (!writingAiEnabled()) return bad("AI marking is not switched on yet. Your quick estimate is saved.", 503);
    const key = jobKey("writing-remark", user.id, att.id);
    const job = startJob(key, user.id, "writing-remark", async () => {
      const r = await markEssay(p, att.essay, att.minutes);
      if (r.engine !== "ai") {
        queueRemark(att.id);
        throw new JobError("The AI examiners are busy right now. Your essay is in the queue and will be marked in full automatically within the next hour; this page will show it.", 503);
      }
      await admin
        .from("writing_attempts")
        .update({ ...r.bands, overall: r.overall, feedback: r.feedback, engine: r.engine, model: r.model ?? null })
        .eq("id", att.id);
      later(user.id);
      if (r.feedback.notes_pending) queueRemark(att.id);
      return { id: att.id, engine: r.engine, overall: r.overall };
    });
    return answer(key, job, !body.async);
  }

  const p = getPrompt(String(body.promptId ?? ""));
  if (!p) return bad("Question not found.", 404);
  const essay = String(body.essay ?? "").replace(/\r\n/g, "\n").trim().slice(0, 15000);
  const words = countWords(essay);
  if (words < 20) return bad("Write at least a few sentences before submitting.");
  if (words > 1200) return bad("That is much longer than an IELTS answer. Please keep it under 1,200 words.");
  const minutes = body.minutes == null ? null : Math.max(0, Math.min(600, Math.round(Number(body.minutes) || 0)));

  const key = attemptKey(user.id, p.id, essay);
  const running = findJob(key, user.id);
  if (running && !running.endedAt) return answer(key, running, !body.async);

  const assignmentId = await findIeltsTask(admin, user.id, body.assignmentId, "writing", p.id);
  const reuse = async (): Promise<JobResult | null> => {
    const a = await sameAttempt(admin, user.id, p.id, essay);
    if (!a) return null;
    const overall = a.overall == null ? null : Number(a.overall);
    // Marked before in free practice, now sent for a class task: hand in that marking.
    if (assignmentId && a.assignment_id !== assignmentId) {
      if (!a.assignment_id) await admin.from("writing_attempts").update({ assignment_id: assignmentId }).eq("id", a.id);
      if (overall != null) await handIn(admin, { assignmentId, userId: user.id, path: `/writing/attempts/${a.id}`, overall, text: essay });
    }
    if (a.engine === "estimate" || a.feedback?.notes_pending) queueRemark(a.id);
    return { id: a.id, engine: a.engine, overall, same: true };
  };
  const before = await reuse();
  if (before) return NextResponse.json(before);

  if (usedToday + runningJobs(user.id, "writing") >= perDay()) return bad(`You have used today's ${perDay()} markings. Come back tomorrow, or read the Band 9 samples meanwhile.`, 429);

  const job = startJob(key, user.id, "writing", async () => {
    const r = await markEssay(p, essay, minutes);
    const { data: row, error } = await admin
      .from("writing_attempts")
      .insert({
        user_id: user.id,
        task: p.task,
        prompt_id: p.id,
        essay,
        word_count: words,
        minutes,
        ...r.bands,
        overall: r.overall,
        feedback: r.feedback,
        engine: r.engine,
        model: r.model ?? null,
        ...(assignmentId ? { assignment_id: assignmentId } : {}),
      })
      .select("id")
      .single();
    if (error || !row) {
      console.error("Saving writing attempt failed:", error?.message);
      throw new JobError("Your essay was marked but could not be saved. Please try again.", 500);
    }
    // The attempt is saved: a problem below must not make the student send it again.
    try {
      await logStudy(admin, user.id, "writing", row.id);
      if (assignmentId) await handIn(admin, { assignmentId, userId: user.id, path: `/writing/attempts/${row.id}`, overall: r.overall, text: essay });
    } catch (e) {
      console.error("Writing hand-in:", (e as Error).message);
    }
    later(user.id);
    // Examiners busy: the full AI marking follows by itself (src/lib/writing/remark.ts).
    if (r.engine === "estimate" || r.feedback.notes_pending) queueRemark(row.id);
    return { id: row.id, engine: r.engine, overall: r.overall };
  });
  return answer(key, job, !body.async);
}
