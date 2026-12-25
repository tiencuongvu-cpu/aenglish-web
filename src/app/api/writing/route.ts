/**
 * IELTS Writing marking API. Signed-in members send an essay; the server marks it (free AI,
 * or the rule-based estimate) and saves the attempt with the service role, so bands cannot be faked.
 */
import { logStudy } from "@/lib/progress/study";
import { after, NextResponse } from "next/server";
import { findIeltsTask, handIn } from "@/lib/ielts-tasks";
import { refreshSummary } from "@/lib/progress/summary";
import { getPrompt } from "@/lib/writing";
import { markEssay, writingAiEnabled } from "@/lib/writing/marker";
import { queueRemark } from "@/lib/writing/remark";
import { countWords } from "@/lib/writing/types";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { loadCustomIelts } from "@/lib/ielts-custom";

export const dynamic = "force-dynamic";
export const maxDuration = 90;

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });
const perDay = () => Math.max(1, Number(process.env.WRITING_DAILY_LIMIT ?? 8) || 8);

type Body = { action?: "mark" | "remark"; promptId?: string; essay?: string; minutes?: number | null; attemptId?: string; assignmentId?: string | null };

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
    if (att.engine === "ai") return bad("This attempt already has full AI feedback.");
    const p = getPrompt(att.prompt_id);
    if (!p) return bad("Question not found.", 404);
    if (!writingAiEnabled()) return bad("AI marking is not switched on yet. Your quick estimate is saved.", 503);
    const r = await markEssay(p, att.essay, att.minutes);
    if (r.engine !== "ai") {
      queueRemark(att.id);
      return bad("The AI examiners are busy right now. Your essay is in the queue and will be marked in full automatically within the next hour; this page will show it.", 503);
    }
    await admin
      .from("writing_attempts")
      .update({ ...r.bands, overall: r.overall, feedback: r.feedback, engine: r.engine, model: r.model ?? null })
      .eq("id", att.id);
    after(() => refreshSummary(user.id).catch((e) => console.error("Summary:", (e as Error).message)));
    if (r.feedback.notes_pending) queueRemark(att.id);
    return NextResponse.json({ id: att.id, engine: r.engine, overall: r.overall });
  }

  const p = getPrompt(String(body.promptId ?? ""));
  if (!p) return bad("Question not found.", 404);
  const essay = String(body.essay ?? "").replace(/\r\n/g, "\n").trim().slice(0, 15000);
  const words = countWords(essay);
  if (words < 20) return bad("Write at least a few sentences before submitting.");
  if (words > 1200) return bad("That is much longer than an IELTS answer. Please keep it under 1,200 words.");
  if (usedToday >= perDay()) return bad(`You have used today's ${perDay()} markings. Come back tomorrow, or read the Band 9 samples meanwhile.`, 429);
  const minutes = body.minutes == null ? null : Math.max(0, Math.min(600, Math.round(Number(body.minutes) || 0)));

  const assignmentId = await findIeltsTask(admin, user.id, body.assignmentId, "writing", p.id);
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
    return bad("Your essay was marked but could not be saved. Please try again.", 500);
  }
  await logStudy(admin, user.id, "writing", row.id);
  if (assignmentId) await handIn(admin, { assignmentId, userId: user.id, path: `/writing/attempts/${row.id}`, overall: r.overall, text: essay });
  after(() => refreshSummary(user.id).catch((e) => console.error("Summary:", (e as Error).message)));
  // Examiners busy: the full AI marking follows by itself (src/lib/writing/remark.ts).
  if (r.engine === "estimate" || r.feedback.notes_pending) queueRemark(row.id);
  return NextResponse.json({ id: row.id, engine: r.engine, overall: r.overall });
}
