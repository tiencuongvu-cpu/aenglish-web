"use server";

/** Inline marking on a student's IELTS Writing practice: the teacher highlights words and adds short notes (Vu, 14 Dec 2026). */
import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/server";
import { myStudent, teacherCtx } from "@/lib/teacher-ctx";

const KINDS = ["grammar", "vocab", "idea", "good", "other"] as const;
type Mark = { start: number; end: number; kind: (typeof KINDS)[number]; note: string; quote: string };

export async function saveInlineMarks(id: string, marks: { start: number; end: number; kind: string; note: string }[]): Promise<{ ok?: string; error?: string }> {
  try {
    const ctx = await teacherCtx();
    const { data } = await ctx.supabase.from("writing_attempts").select("id, user_id, essay").eq("id", id).maybeSingle();
    const student = data ? await myStudent(ctx, String(data.user_id)) : null;
    if (!data || !student) return { error: "This essay is not by one of your students." };
    const essay = String(data.essay ?? "");
    if (!Array.isArray(marks) || marks.length > 150) return { error: "Too many marks (150 at most)." };
    const clean: Mark[] = [];
    for (const m of [...marks].sort((a, b) => a.start - b.start)) {
      const start = Math.floor(Number(m.start));
      const end = Math.floor(Number(m.end));
      if (!(start >= 0 && end > start && end <= essay.length)) return { error: "One mark no longer matches the essay. Reload the page and try again." };
      if (clean.length && start < clean[clean.length - 1].end) return { error: "Two marks overlap. Remove one and try again." };
      const kind = (KINDS as readonly string[]).includes(m.kind) ? (m.kind as Mark["kind"]) : "other";
      clean.push({ start, end, kind, note: String(m.note ?? "").trim().slice(0, 500), quote: essay.slice(start, end).slice(0, 300) });
    }
    // Written by the server after the check above (students can't change this column).
    const { error } = await createAdminClient()
      .from("writing_attempts")
      .update({ teacher_marks: clean.length ? clean : null, teacher_marks_at: clean.length ? new Date().toISOString() : null })
      .eq("id", id);
    if (error) return { error: /teacher_marks/.test(error.message) ? "Marking on the essay is not switched on yet (database update 015)." : error.message };
    revalidatePath(`/writing/attempts/${id}`);
    return { ok: clean.length ? `Saved ${clean.length} mark${clean.length === 1 ? "" : "s"}. The student sees them on this page.` : "All marks removed." };
  } catch (e) {
    return { error: (e as Error).message };
  }
}
