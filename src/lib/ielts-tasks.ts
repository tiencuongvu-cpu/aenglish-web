/**
 * IELTS tasks set by a teacher (server only): when a student finishes an IELTS Writing question
 * or Speaking set that was set as a class task, their marked answer is handed in automatically.
 * The AI band becomes the provisional score (out of 9); the teacher can still add feedback and
 * change the score on the usual task page.
 */
import type { createAdminClient } from "@/lib/supabase/server";

type Admin = ReturnType<typeof createAdminClient>;

/** The class task this attempt answers, if the student really belongs to that class and the item matches. */
export async function findIeltsTask(admin: Admin, userId: string, assignmentId: string | null | undefined, kind: "writing" | "speaking", itemId: string) {
  if (!assignmentId || !/^[0-9a-f-]{36}$/i.test(assignmentId)) return null;
  const { data: a } = await admin.from("assignments").select("id, class_id, ielts_kind, ielts_item").eq("id", assignmentId).maybeSingle();
  if (!a || a.ielts_kind !== kind || a.ielts_item !== itemId) return null;
  const { data: m } = await admin.from("class_members").select("student_id").eq("class_id", a.class_id).eq("student_id", userId).maybeSingle();
  return m ? (a.id as string) : null;
}

/** Hand in (or update) the student's submission with a link to the marked attempt. Marked work stays as it is. */
export async function handIn(admin: Admin, opts: { assignmentId: string; userId: string; path: string; overall: number; text: string }) {
  const { data: existing } = await admin.from("submissions").select("id, graded_at").eq("assignment_id", opts.assignmentId).eq("student_id", opts.userId).maybeSingle();
  if (existing?.graded_at) return;
  const row = { text_answer: opts.text.slice(0, 20000), attempt_path: opts.path, score: opts.overall, submitted_at: new Date().toISOString() };
  if (existing) await admin.from("submissions").update(row).eq("id", existing.id);
  else await admin.from("submissions").insert({ assignment_id: opts.assignmentId, student_id: opts.userId, ...row });
}
