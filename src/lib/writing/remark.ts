/**
 * Automatic AI re-marking of quick estimates (server only). Vu, 25 Dec 2026: two essays got only the thin
 * rule-based estimate because the free AI examiners were busy. Now an essay marked by the estimate is
 * marked again by the AI examiners by itself, a few minutes later and then at growing gaps, and the
 * attempt page shows the full feedback as soon as it is ready. A sweep every 30 minutes picks up essays
 * that a server restart left waiting. Only essays sent from this release on (REMARK_SINCE), and only
 * within 3 days; the student can still press "Mark again with AI" at any time.
 * The same queue writes the teaching notes for an AI-marked essay whose notes could not be written at
 * marking time (feedback.notes_pending): the bands stay, the full notes replace the examiners' reasons.
 */
import { handIn } from "@/lib/ielts-tasks";
import { loadCustomIelts } from "@/lib/ielts-custom";
import { refreshSummary } from "@/lib/progress/summary";
import { createAdminClient } from "@/lib/supabase/server";
import { getPrompt } from "@/lib/writing";
import { aiMarkEssay, writePendingNotes, writingAiEnabled } from "@/lib/writing/marker";
import type { Feedback } from "@/lib/writing/types";

export const REMARK_SINCE = "2026-12-25T00:00:00Z";
const WAITS_MIN = [3, 7, 15, 30, 60, 120, 240];
const queued = new Set<string>();
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Mark one estimate attempt with the AI examiners and save it. True when there is nothing left to do
 * (saved, already AI-marked or gone); false when the examiners are still busy.
 */
export async function remarkWithAi(id: string): Promise<boolean> {
  const admin = createAdminClient();
  const { data: a } = await admin.from("writing_attempts").select("id, user_id, prompt_id, essay, minutes, engine, assignment_id, feedback").eq("id", id).maybeSingle();
  if (!a) return true;
  const fb = a.feedback as Feedback | null;
  if (a.engine === "ai" && !fb?.notes_pending) return true;
  await loadCustomIelts();
  const p = getPrompt(a.prompt_id);
  if (!p) return true;
  if (a.engine === "ai" && fb) {
    const notes = await writePendingNotes(p, a.essay, a.minutes, fb);
    if (!notes) return false;
    const { data: done } = await admin.from("writing_attempts").update({ feedback: notes }).eq("id", a.id).eq("feedback->>notes_pending", "true").select("id");
    if (done?.length) await refreshSummary(a.user_id).catch((e) => console.error("Summary:", (e as Error).message));
    return true;
  }
  let r: Awaited<ReturnType<typeof aiMarkEssay>>;
  try {
    r = await aiMarkEssay(p, a.essay, a.minutes);
  } catch (e) {
    console.error("Writing re-mark:", (e as Error).message);
    return false;
  }
  // Only replace an estimate: a teacher or the student's own "Mark again" may have finished first.
  const { data: saved } = await admin
    .from("writing_attempts")
    .update({ ...r.bands, overall: r.overall, feedback: r.feedback, engine: r.engine, model: r.model ?? null })
    .eq("id", a.id)
    .eq("engine", "estimate")
    .select("id");
  if (saved?.length && a.assignment_id) await handIn(admin, { assignmentId: a.assignment_id, userId: a.user_id, path: `/writing/attempts/${a.id}`, overall: r.overall, text: a.essay });
  if (saved?.length) await refreshSummary(a.user_id).catch((e) => console.error("Summary:", (e as Error).message));
  return true;
}

/** Re-mark this estimate in the background: a few minutes from now, then at growing gaps. */
export function queueRemark(id: string) {
  if (queued.has(id) || !writingAiEnabled()) return;
  queued.add(id);
  void (async () => {
    try {
      for (const m of WAITS_MIN) {
        await sleep(m * 60_000);
        if (await remarkWithAi(id)) return;
      }
    } finally {
      queued.delete(id);
    }
  })();
}

let sweeping = false;
/** Every 30 minutes, queue the recent estimates that are not waiting already (after a restart). */
export function startRemarkSweep() {
  if (sweeping || process.env.NEXT_PUBLIC_DEMO_MODE === "1" || !process.env.SUPABASE_SERVICE_ROLE_KEY) return;
  sweeping = true;
  const run = async () => {
    try {
      if (!writingAiEnabled()) return;
      const since = new Date(Math.max(Date.parse(REMARK_SINCE), Date.now() - 3 * 86_400_000)).toISOString();
      const { data } = await createAdminClient().from("writing_attempts").select("id").or("engine.eq.estimate,feedback->>notes_pending.eq.true").gte("created_at", since).order("created_at").limit(10);
      for (const r of data ?? []) queueRemark(r.id as string);
    } catch (e) {
      console.error("Writing re-mark sweep:", (e as Error).message);
    }
  };
  setTimeout(run, 5 * 60_000);
  setInterval(run, 30 * 60_000);
}
