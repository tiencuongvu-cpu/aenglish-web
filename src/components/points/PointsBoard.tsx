import type { BoardRow } from "@/lib/points-data";

const MEDAL = ["🥇", "🥈", "🥉"];

/** The points board: given names only. `me` highlights the signed-in student's own row. */
export default function PointsBoard({ rows, me, title, note }: { rows: BoardRow[]; me?: string | null; title: string; note?: string }) {
  return (
    <section className="card" aria-label={title}>
      <h2 className="h2 text-2xl">{title}</h2>
      {rows.length ? (
        <ol className="mt-3 divide-y divide-line">
          {rows.map((r, i) => (
            <li key={r.student_id} className={`flex items-center gap-3 py-2 ${r.student_id === me ? "rounded-xl bg-lime-100 px-2 font-bold" : ""}`}>
              <span className="w-8 text-center font-display text-lg font-bold">{MEDAL[i] ?? i + 1}</span>
              <span className="flex-1">{r.display_name}{r.student_id === me ? " (you)" : ""}</span>
              <span className="font-bold">{r.points.toLocaleString("en-US")}</span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-3 text-mute">No points yet. The first study day puts you on the board.</p>
      )}
      {note && <p className="mt-3 text-xs text-mute">{note}</p>}
    </section>
  );
}
