/**
 * IELTS Speaking marking API. Signed-in members send what they said (as text from the browser's
 * speech-to-text, with timing); the server marks it (free AI, or the rule-based estimate) and
 * saves the attempt with the service role, so bands cannot be faked.
 */
import { logStudy } from "@/lib/progress/study";
import { after, NextResponse } from "next/server";
import { z } from "zod";
import { findIeltsTask, handIn } from "@/lib/ielts-tasks";
import { refreshSummary } from "@/lib/progress/summary";
import { questionsFor } from "@/lib/speaking";
import { markSpeaking, speakingAiEnabled } from "@/lib/speaking/marker";
import { wordCount, type SpeakMode, type SpokenAnswer } from "@/lib/speaking/types";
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
});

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
    if (att.engine === "ai") return bad("This attempt already has full AI feedback.");
    if (!speakingAiEnabled()) return bad("AI marking is not switched on yet. Your quick estimate is saved.", 503);
    const r = await markSpeaking(att.mode as SpeakMode, att.set_id, att.answers as SpokenAnswer[]);
    if (r.engine !== "ai") return bad("The AI examiners are still busy. Please try again in a few minutes.", 503);
    await admin.from("speaking_attempts").update({ ...r.bands, overall: r.overall, feedback: r.feedback, engine: r.engine, model: r.model ?? null }).eq("id", att.id);
    after(() => refreshSummary(user.id).catch((e) => console.error("Summary:", (e as Error).message)));
    return NextResponse.json({ id: att.id, engine: r.engine, overall: r.overall });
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

  // Fair use: a few markings per member per day (Vietnam time) keeps the free AI quota for everyone.
  const vnMidnight = new Date(Date.now() + 7 * 3600_000);
  vnMidnight.setUTCHours(0, 0, 0, 0);
  const since = new Date(vnMidnight.getTime() - 7 * 3600_000).toISOString();
  const { data: today } = await admin.from("speaking_attempts").select("id, created_at").eq("user_id", user.id);
  if ((today ?? []).filter((r) => String(r.created_at) >= since).length >= perDay())
    return bad(`You have used today's ${perDay()} speaking markings. Come back tomorrow, or listen to the Band 9 answers meanwhile.`, 429);

  const assignmentId = await findIeltsTask(admin, user.id, body.assignmentId, "speaking", setId);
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
    return bad("Your speaking was marked but could not be saved. Please try again.", 500);
  }
  await logStudy(admin, user.id, "speaking", row.id);
  if (assignmentId)
    await handIn(admin, { assignmentId, userId: user.id, path: `/speaking/attempts/${row.id}`, overall: r.overall, text: answers.map((a, i) => `${i + 1}. ${a.q}\n${a.transcript}`).join("\n\n") });
  after(() => refreshSummary(user.id).catch((e) => console.error("Summary:", (e as Error).message)));
  return NextResponse.json({ id: row.id, engine: r.engine, overall: r.overall });
}
