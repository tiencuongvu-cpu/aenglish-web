/** Server-side loading of Aenglish points (migration 020). The database works the points out; see src/lib/points.ts. */
import { createAdminClient, type createClient } from "@/lib/supabase/server";
import { boardSince, summarise, type PointsRow, type PointsSummary } from "@/lib/points";
import { getPricing } from "@/lib/course/pricing-server";

type Supa = Awaited<ReturnType<typeof createClient>>;
export type BoardRow = { student_id: string; display_name: string; points: number };

/** One student's points (own, or a student the signed-in teacher teaches). null = update 020 not run yet. */
export async function loadPoints(supabase: Supa, studentId?: string): Promise<PointsSummary | null> {
  const { data, error } = await supabase.rpc("student_points", studentId ? { sid: studentId } : {});
  if (error || !Array.isArray(data)) return null;
  const { pointsMax } = await getPricing();
  return summarise((data as PointsRow[]).map((r) => ({ rule: r.rule, times: Number(r.times) || 0, points: Number(r.points) || 0 })), pointsMax);
}

/** The points board (given names only; students who left it are not shown). */
export async function loadBoard(supabase: Supa, range: "month" | "week" | "all" = "month", lim = 10): Promise<BoardRow[] | null> {
  // The database function knows nothing about schools: ask for more, then leave ADSAT's students out.
  const { data, error } = await supabase.rpc("points_board", { since: boardSince(range), lim: 100 });
  if (error || !Array.isArray(data)) return null;
  const rows = data as BoardRow[];
  const { data: who } = rows.length ? await createAdminClient().from("profiles").select("*").in("id", rows.map((r) => r.student_id)) : { data: [] };
  const other = new Set(((who ?? []) as { id: string; school?: string | null }[]).filter((p) => p.school === "adsat").map((p) => p.id));
  return rows.filter((r) => !other.has(r.student_id)).slice(0, lim).map((r) => ({ ...r, points: Number(r.points) || 0 }));
}
