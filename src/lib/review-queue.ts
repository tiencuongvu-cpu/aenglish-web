import type { createClient } from "@/lib/supabase/server";
import { DEMO } from "@/lib/demo/mode";

export type ReviewItem = { kind: "writing" | "speaking"; id: string; user_id: string; student: string; item: string; overall: number | null; marks: number[]; created_at: string };
type Db = Awaited<ReturnType<typeof createClient>>;
type Check = { review?: boolean; marks?: { overall: number }[] };
type Row = { id: string; user_id: string; overall: number | null; created_at: string; mark_check?: Check | null; feedback?: { check?: Check } | null; teacher_feedback_at?: string | null; prompt_id?: string; set_id?: string };

/**
 * AI marks the two examiners disagreed on (feedback.check.review) that no teacher has answered yet, for the
 * students this teacher can see (Row Level Security: their classes' students; the admin sees everyone).
 */
export async function loadReviewQueue(supabase: Db, me: string, limit = 300): Promise<ReviewItem[]> {
  // On the live database only the flagged answers and the small "check" part of their feedback are read.
  const q = (table: string, extra: string) => {
    let b = supabase.from(table).select(DEMO ? `id, user_id, overall, created_at, feedback, teacher_feedback_at, ${extra}` : `id, user_id, overall, created_at, mark_check:feedback->check, teacher_feedback_at, ${extra}`).neq("user_id", me);
    if (!DEMO) b = b.eq("feedback->check->>review", "true").is("teacher_feedback_at", null);
    return b.order("created_at", { ascending: false }).limit(limit);
  };
  const [w, s] = await Promise.all([q("writing_attempts", "prompt_id"), q("speaking_attempts", "set_id")]);
  const pick = (rows: unknown, kind: ReviewItem["kind"]) =>
    ((rows ?? []) as Row[])
      .map((r) => ({ ...r, check: r.mark_check ?? r.feedback?.check ?? null }))
      .filter((r) => r.check?.review && !r.teacher_feedback_at)
      .map((r) => ({ kind, id: r.id, user_id: r.user_id, student: "", item: String(kind === "writing" ? r.prompt_id : r.set_id), overall: r.overall == null ? null : Number(r.overall), marks: (r.check?.marks ?? []).map((m) => m.overall), created_at: r.created_at }));
  const items = [...pick(w.data, "writing"), ...pick(s.data, "speaking")].sort((a, b) => b.created_at.localeCompare(a.created_at));
  const ids = [...new Set(items.map((x) => x.user_id))];
  if (ids.length) {
    const { data } = await supabase.from("profiles").select("id, full_name, role").in("id", ids);
    const students = new Map(((data ?? []) as { id: string; full_name: string; role: string }[]).filter((p) => p.role === "student").map((p) => [p.id, p.full_name]));
    return items.filter((x) => students.has(x.user_id)).map((x) => ({ ...x, student: students.get(x.user_id)! }));
  }
  return items;
}
