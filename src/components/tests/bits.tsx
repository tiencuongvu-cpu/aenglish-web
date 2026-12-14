import { TYPE_LABEL } from "@/lib/ielts-tests/marking";

export function BandBadge({ band, small = false }: { band: number; small?: boolean }) {
  const tone = band >= 8 ? "bg-lime-300" : band >= 7 ? "bg-sky-300" : band >= 6 ? "bg-tang-400" : band >= 5 ? "bg-butter-300" : "bg-rose-100 text-rose-500";
  return (
    <span className={`inline-flex shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-ink font-display font-extrabold ${tone} ${small ? "h-11 min-w-11 px-1.5 text-lg" : "h-24 w-24 text-4xl"}`}>
      {band.toFixed(band % 1 ? 1 : 0)}
      {!small && <span className="font-sans text-[11px] font-bold tracking-wide uppercase">Band</span>}
    </span>
  );
}

export function TypeBars({ byType }: { byType: Record<string, { right: number; total: number }> }) {
  const rows = Object.entries(byType).sort((a, b) => a[1].right / a[1].total - b[1].right / b[1].total);
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {rows.map(([k, v]) => {
        const pct = Math.round((v.right / Math.max(v.total, 1)) * 100);
        return (
          <li key={k}>
            <div className="flex justify-between text-sm font-semibold">
              <span>{TYPE_LABEL[k] ?? k}</span>
              <span className="tabular-nums text-ink-2">{v.right}/{v.total}</span>
            </div>
            <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-paper-2">
              <div className={`h-full rounded-full ${pct >= 75 ? "bg-lime-500" : pct >= 50 ? "bg-tang-500" : "bg-rose-500"}`} style={{ width: `${pct}%` }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
