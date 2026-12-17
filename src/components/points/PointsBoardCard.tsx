import Link from "next/link";
import PointsBoard from "@/components/points/PointsBoard";
import { createClient } from "@/lib/supabase/server";
import { loadBoard } from "@/lib/points-data";

/** The month's points board for teacher and admin dashboards. Hidden until update 020 has run. */
export default async function PointsBoardCard() {
  const board = await loadBoard(await createClient(), "month", 10);
  if (!board) return null;
  return (
    <div className="space-y-2">
      <PointsBoard rows={board} title="Aenglish points: this month's top students" note="Given names only. Give points to a student from their progress page (Students → a name → Give points)." />
      <p className="text-sm"><Link href="/points" className="font-bold text-brand-600 hover:underline">How points work →</Link></p>
    </div>
  );
}
