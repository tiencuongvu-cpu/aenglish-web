import Link from "next/link";

/** Small upright bars for an overview: each one is a link to its report on another page or part. Server component. */
export default function LinkColumns({ cols, max, height = 84, className = "" }: { cols: { key: string; value: number; text?: string; label?: string; tip: string; href: string; color?: string }[]; max: number; height?: number; className?: string }) {
  return (
    <div className={`flex items-end gap-1 ${className}`}>
      {cols.map((c, i) => (
        <Link key={c.key} href={c.href} prefetch={false} title={c.tip} aria-label={`${c.tip}. Open the report`} className="rp-mark flex min-w-0 flex-1 flex-col items-center">
          <span className="rp-track flex w-full flex-col items-center justify-end border-b border-line" style={{ height }}>
            {c.text && <span className="mb-0.5 text-[11px] leading-4 font-bold tabular-nums">{c.text}</span>}
            <span className="rp-fill rp-up block w-3/4 max-w-7 rounded-t" style={{ height: `max(3px, ${Math.min(80, (c.value / max) * 80)}%)`, background: c.value ? (c.color ?? "#2643f5") : "#cfcfd9", animationDelay: `${i * 25}ms` }} />
          </span>
          {c.label && <span className="mt-1 text-[11px] leading-3 text-mute">{c.label}</span>}
        </Link>
      ))}
    </div>
  );
}
