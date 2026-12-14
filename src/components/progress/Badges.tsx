import Link from "next/link";
import type { Badge } from "@/lib/progress/badges";

/** Earned badges and the next ones to aim for (student dashboard). */
export default function BadgesCard({ earned, next, count, total, nextLimit = 3 }: { earned: Badge[]; next: Badge[]; count: number; total: number; nextLimit?: number }) {
  return (
    <section className="card" id="badges" data-badges>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="h2 text-2xl">My badges</h2>
        <span className="text-sm font-bold text-mute">{count} of {total} earned</span>
      </div>
      {earned.length ? (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Badges earned">
          {earned.map((b) => (
            <li key={b.id} className={`flex items-center gap-2 rounded-2xl border-2 border-ink px-3 py-2 ${b.tone}`} title={b.how} data-badge-earned={b.id}>
              <span className="text-2xl" aria-hidden="true">{b.emoji}</span>
              <span>
                <span className="block text-sm leading-tight font-extrabold">{b.title}</span>
                {b.tiers > 1 && (
                  <span className="mt-0.5 flex gap-0.5" aria-label={`Step ${b.tier} of ${b.tiers}`}>
                    {Array.from({ length: b.tiers }, (_, i) => (
                      <span key={i} className={`h-1.5 w-3 rounded-full ${i < b.tier ? "bg-ink" : "bg-ink/15"}`} />
                    ))}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-mute">Your first badge is close: check the quiz in any lesson, or save a word to My words.</p>
      )}
      {next.length > 0 && (
        <>
          <h3 className="mt-6 text-sm font-extrabold tracking-wide text-mute uppercase">Next badges</h3>
          <ul className="mt-2 space-y-2.5" aria-label="Next badges">
            {next.slice(0, nextLimit).map((b) => (
              <li key={b.id} className="flex items-center gap-3" data-badge-next={b.id}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-paper-2 text-xl grayscale" aria-hidden="true">{b.emoji}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2 text-sm">
                    <span className="truncate font-bold">{b.title}</span>
                    <span className="shrink-0 text-xs font-bold text-mute">{Math.min(b.have, b.need)}/{b.need}</span>
                  </span>
                  <span className="mt-1 block h-2 overflow-hidden rounded-full border border-line bg-paper">
                    <span className="block h-full bg-tang-500" style={{ width: `${Math.min(100, (b.have / b.need) * 100)}%` }} />
                  </span>
                  <span className="mt-0.5 block text-xs text-mute">{b.how}</span>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
      <Link href="/student/certificate" className="btn-soft mt-5">My level certificate →</Link>
    </section>
  );
}
