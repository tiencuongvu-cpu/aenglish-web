/** Bands over time as a small SVG line chart (oldest → newest). */
export default function BandTrend({ values, label = "Bands over time" }: { values: number[]; label?: string }) {
  const v = values;
  if (v.length < 2) return <p className="text-sm text-mute">Your chart appears after two marked answers.</p>;
  const W = 320, H = 120, P = 14;
  const x = (i: number) => P + (i * (W - P * 2)) / (v.length - 1);
  const y = (b: number) => H - P - ((b - 3) / 6) * (H - P * 2);
  const d = v.map((b, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(Math.max(3, b)).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-32 w-full" role="img" aria-label={`${label}: ${v.join(", ")}`}>
      {[5, 6, 7, 8, 9].map((b) => (
        <g key={b}>
          <line x1={P} x2={W - P} y1={y(b)} y2={y(b)} stroke="#e4e4ea" strokeDasharray="3 4" />
          <text x={W - 2} y={y(b) + 3} fontSize="9" textAnchor="end" fill="#646370">{b}</text>
        </g>
      ))}
      <path d={d} fill="none" stroke="#2643f5" strokeWidth="2.5" strokeLinejoin="round" />
      {v.map((b, i) => <circle key={i} cx={x(i)} cy={y(Math.max(3, b))} r={i === v.length - 1 ? 5 : 3.5} fill={i === v.length - 1 ? "#ffc629" : "#fff"} stroke="#121117" strokeWidth="1.8" />)}
    </svg>
  );
}
