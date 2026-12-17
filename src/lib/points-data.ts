/** Server-side loading of Aenglish points (migration 020). The database works the points out; see src/lib/points.ts. */
import type { createClient } from "@/lib/supabase/server";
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
  const { data, error } = await supabase.rpc("points_board", { since: boardSince(range), lim });
  if (error || !Array.isArray(data)) return null;
  return (data as BoardRow[]).map((r) => ({ ...r, points: Number(r.points) || 0 }));
}
