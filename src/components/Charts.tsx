import { SKILLS, SKILL_COLOR, SKILL_LABEL } from "@/lib/format";

/** Line of recent results (0–100), drawn as simple SVG. */
export function Sparkline({ values, className = "" }: { values: number[]; className?: string }) {
  if (values.length < 2) return <p className="text-sm text-mute">Your chart appears after two marked tasks.</p>;
  const w = 300;
  const h = 90;
  const pad = 8;
  const pts = values.map((v, i) => [pad + (i * (w - pad * 2)) / (values.length - 1), h - pad - (v / 100) * (h - pad * 2)]);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={`h-24 w-full overflow-visible ${className}`} role="img" aria-label={`Recent results: ${values.join("%, ")}%`}>
      {[25, 50, 75].map((g) => (
        <line key={g} x1={pad} x2={w - pad} y1={h - pad - (g / 100) * (h - pad * 2)} y2={h - pad - (g / 100) * (h - pad * 2)} stroke="#e7dfcf" strokeDasharray="3 4" />
      ))}
      <path d={`${d} L${pts[pts.length - 1][0]} ${h - pad} L${pts[0][0]} ${h - pad} Z`} fill="#d6f57d" opacity="0.5" />
      <path d={d} fill="none" stroke="#17152b" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === pts.length - 1 ? 5 : 3.5} fill={i === pts.length - 1 ? "#ff6b2c" : "#fff"} stroke="#17152b" strokeWidth="2" />
      ))}
    </svg>
  );
}

/** Four skill bars with strongest / needs-work labels. */
export function SkillBars({ data }: { data: Record<string, number | null> }) {
  const scored = SKILLS.filter((s) => data[s] != null);
  const best = scored.length > 1 ? scored.reduce((a, b) => (data[a]! >= data[b]! ? a : b)) : null;
  const worst = scored.length > 1 ? scored.reduce((a, b) => (data[a]! <= data[b]! ? a : b)) : null;
  return (
    <ul className="space-y-4">
      {SKILLS.map((s) => {
        const v = data[s];
        return (
          <li key={s}>
            <div className="mb-1.5 flex items-center justify-between gap-2 text-sm font-bold">
              <span className="flex items-center gap-2">
                {SKILL_LABEL[s]}
                {s === best && <span className="badge bg-lime-300">Strongest</span>}
                {s === worst && <span className="badge bg-tang-100 text-tang-600">Focus next</span>}
              </span>
              <span>{v == null ? <span className="font-semibold text-mute">No marks yet</span> : `${v}%`}</span>
            </div>
            <div className="h-3.5 overflow-hidden rounded-full border border-line bg-paper">
              <div className={`h-full ${SKILL_COLOR[s][0]}`} style={{ width: `${v ?? 0}%` }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Circular progress (0–100). */
export function Ring({ value, label, color = "#a3dc2f" }: { value: number; label: string; color?: string }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-24 w-24 shrink-0">
      <svg viewBox="0 0 80 80" className="h-24 w-24 -rotate-90" aria-hidden="true">
        <circle cx="40" cy="40" r={r} fill="none" stroke="#f3ecdd" strokeWidth="9" />
        <circle cx="40" cy="40" r={r} fill="none" stroke={color} strokeWidth="9" strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(value, 100) / 100)} strokeLinecap="round" />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-xl font-bold">{label}</span>
      </span>
    </div>
  );
}

/** Bars per day (e.g. lesson views), with the members' share drawn darker inside each bar. */
export function DayBars({ data, label = "views" }: { data: { day: string; views: number; members: number }[]; label?: string }) {
  const w = 600;
  const h = 160;
  const top = 12;
  const bottom = 22;
  const max = Math.max(1, ...data.map((d) => d.views));
  const step = w / Math.max(1, data.length);
  const bar = Math.max(2, step * 0.7);
  const y = (v: number) => h - bottom - (v / max) * (h - top - bottom);
  const short = (day: string) => `${Number(day.slice(8))}/${Number(day.slice(5, 7))}`;
  const total = data.reduce((t, d) => t + d.views, 0);
  return (
    <figure>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-44 w-full" role="img" aria-label={`${total} ${label} in the last ${data.length} days`}>
        {[0.5, 1].map((g) => (
          <g key={g}>
            <line x1={0} x2={w} y1={y(max * g)} y2={y(max * g)} stroke="#e4e4ea" strokeDasharray="3 4" />
            <text x={2} y={y(max * g) - 3} fontSize="10" fill="#646370">{Math.round(max * g)}</text>
          </g>
        ))}
        <line x1={0} x2={w} y1={h - bottom} y2={h - bottom} stroke="#121117" strokeWidth="1.5" />
        {data.map((d, i) => {
          const x = i * step + (step - bar) / 2;
          return (
            <g key={d.day}>
              <title>{`${short(d.day)}: ${d.views} ${label}, ${d.members} by members`}</title>
              {d.views > 0 && <rect x={x} y={y(d.views)} width={bar} height={h - bottom - y(d.views)} rx="2" fill="#bdc9ff" />}
              {d.members > 0 && <rect x={x} y={y(d.members)} width={bar} height={h - bottom - y(d.members)} rx="2" fill="#2643f5" />}
              {(i % 7 === 0 || i === data.length - 1) && (
                <text x={x + bar / 2} y={h - 6} fontSize="10" textAnchor="middle" fill="#646370">{short(d.day)}</text>
              )}
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 flex flex-wrap gap-4 text-xs font-semibold text-mute">
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-brand-200" aria-hidden="true" /> All {label}</span>
        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-brand-600" aria-hidden="true" /> By signed-in members</span>
      </figcaption>
    </figure>
  );
}
