/** A ring that fills to `pct` (0–100), with the number in the middle. Server component, plain SVG. */
export default function ProgressRing({ pct, size = 88, stroke = 10, color = "var(--color-lime-500)", label }: { pct: number; size?: number; stroke?: number; color?: string; label?: string }) {
  const r = (size - stroke) / 2;
  const len = 2 * Math.PI * r;
  const p = Math.max(0, Math.min(100, pct));
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${label ? `${label}: ` : ""}${p}%`} className="shrink-0">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-line)" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${(len * p) / 100} ${len}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" className="fill-ink font-display font-bold" style={{ fontSize: size * 0.24 }}>
        {p}%
      </text>
    </svg>
  );
}

/** A thin bar for "120 of 200". */
export function Bar({ value, max, color = "bg-brand-600" }: { value: number; max: number; color?: string }) {
  const p = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className="h-3 w-full overflow-hidden rounded-full border-2 border-ink bg-white" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
      <div className={`h-full ${color}`} style={{ width: `${p}%` }} />
    </div>
  );
}
