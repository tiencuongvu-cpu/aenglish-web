/**
 * IELTS tasks set by a teacher (server only): when a student finishes an IELTS Writing question
 * or Speaking set that was set as a class task, their marked answer is handed in automatically.
 * The AI band becomes the provisional score (out of 9); the teacher can still add feedback and
 * change the score on the usual task page.
 */
import type { createAdminClient } from "@/lib/supabase/server";
import { lessonHref } from "@/lib/course/online";

type Admin = ReturnType<typeof createAdminClient>;

/** The class task this attempt answers, if the student really belongs to that class and the item matches. */
export async function findIeltsTask(admin: Admin, userId: string, assignmentId: string | null | undefined, kind: "writing" | "speaking" | "reading" | "listening", itemId: string) {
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

/**
 * A Library lesson set as a class task (assignments.ielts_kind = 'lesson', ielts_item = slug):
 * every time the student checks an exercise, their best lesson score is handed in (or updated)
 * as a % of the task's marks, until the teacher marks it. Never throws.
 */
export async function handInLesson(admin: Admin, userId: string, slug: string, r: { score: number; total: number; done_parts: number; all_parts: number; title: string }) {
  try {
    const { data: tasks } = await admin.from("assignments").select("id, class_id, max_score").eq("ielts_kind", "lesson").eq("ielts_item", slug);
    if (!tasks?.length) return;
    const { data: mem } = await admin.from("class_members").select("class_id").eq("student_id", userId).in("class_id", tasks.map((t) => t.class_id));
    const mine = new Set((mem ?? []).map((m) => m.class_id));
    for (const t of tasks.filter((x) => mine.has(x.class_id))) {
      const score = r.total ? Math.round((r.score / r.total) * Number(t.max_score) * 2) / 2 : 0;
      const text = `Lesson: ${r.title}\nBest score so far: ${r.score}/${r.total} (${r.total ? Math.round((r.score / r.total) * 100) : 0}%)\nExercises checked: ${r.done_parts} of ${r.all_parts}${r.done_parts >= r.all_parts ? " (all done)" : ""}`;
      await handIn(admin, { assignmentId: t.id, userId, path: lessonHref(slug), overall: score, text });
    }
  } catch (e) {
    console.error("Lesson hand-in:", (e as Error).message);
  }
}
