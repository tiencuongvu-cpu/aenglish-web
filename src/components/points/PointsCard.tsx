import Link from "next/link";
import { POINTS_PER_PERCENT, RULES, type PointsSummary } from "@/lib/points";

/** A student's Aenglish points: balance, the % off it gives now, progress to the next 1%, and where the points came from. */
export default function PointsCard({ s, title = "Your Aenglish points", detail = true, link = true }: { s: PointsSummary; title?: string; detail?: boolean; link?: boolean }) {
  const capped = s.percent >= s.max;
  const into = capped ? POINTS_PER_PERCENT : POINTS_PER_PERCENT - s.next;
  const byRule = new Map(s.rows.map((r) => [r.rule, r]));
  return (
    <section className="card space-y-4" aria-label={title}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">{title}</p>
          <p className="mt-1 font-display text-4xl font-bold">{s.balance.toLocaleString("en-US")} <span className="text-lg font-semibold text-mute">points</span></p>
        </div>
        <div className="rounded-2xl border-2 border-ink bg-tang-100 px-4 py-2 text-center">
          <p className="font-display text-3xl font-bold">{s.percent}%</p>
          <p className="text-xs font-bold">extra off a course</p>
        </div>
      </div>
      <div>
        <div className="h-3 overflow-hidden rounded-full border-2 border-ink bg-paper-2" role="progressbar" aria-valuemin={0} aria-valuemax={POINTS_PER_PERCENT} aria-valuenow={into} aria-label="Progress to the next 1% off">
          <div className="h-full bg-lime-300" style={{ width: `${(into / POINTS_PER_PERCENT) * 100}%` }} />
        </div>
        <p className="mt-1 text-sm text-ink-2">
          {capped ? (s.max > 0 ? `You have reached the top discount of ${s.max}%. Well done!` : "Points discounts are paused at the moment. Keep earning: your points stay with you.") : `${s.next} more points for ${s.percent + 1}% off.`}
          {s.spent > 0 && ` You have used ${s.spent.toLocaleString("en-US")} points on fees so far.`}
        </p>
      </div>
      {detail && (
        <ul className="grid gap-2 sm:grid-cols-2">
          {RULES.map((r) => {
            const row = byRule.get(r.key);
            return (
              <li key={r.key} className="flex items-center justify-between gap-2 rounded-xl bg-paper-2 px-3 py-2 text-sm">
                <span>
                  <span aria-hidden="true">{r.icon}</span> {r.label}
                  {row?.times ? <span className="text-mute"> × {row.times}</span> : null}
                </span>
                <span className="font-bold">{row?.points ?? 0}</span>
              </li>
            );
          })}
        </ul>
      )}
      {link && (
        <p className="text-sm">
          <Link href="/points" className="font-bold text-brand-600 hover:underline">How points work and the points board →</Link>
        </p>
      )}
    </section>
  );
}
