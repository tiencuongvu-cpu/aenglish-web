/**
 * Draws a Task 1 visual (line, bar, pie, table, process or map) as plain SVG/HTML.
 * Server component: no JavaScript is sent to the browser.
 */
import type { BarChart, LineChart, MapFeature, MapVisual, PieChart, ProcessVisual, TableVisual, Visual } from "@/lib/writing/types";

const COLORS = ["#2643f5", "#e83d72", "#22b573", "#f08c00", "#7a1fa2", "#1e9be8", "#b58200", "#646370"];
const DASH = ["", "6 4", "2 3", "10 4 2 4", "", "6 4", "2 3", ""];
const fmt = (n: number) => (Number.isInteger(n) ? n.toLocaleString("en-GB") : n.toLocaleString("en-GB", { maximumFractionDigits: 2 }));

function niceMax(v: number) {
  if (v <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * p >= v) return m * p;
  return 10 * p;
}
function ticks(max: number) {
  const step = max / 5;
  return Array.from({ length: 6 }, (_, i) => +(i * step).toFixed(6));
}

function Legend({ names }: { names: string[] }) {
  if (names.length < 2) return null;
  return (
    <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs font-semibold text-ink-2">
      {names.map((n, i) => (
        <li key={n} className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: COLORS[i % COLORS.length] }} aria-hidden="true" />
          {n}
        </li>
      ))}
    </ul>
  );
}

function Frame({ title, children, wide }: { title: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <figure className="rounded-2xl border border-line bg-white p-4 sm:p-5">
      <figcaption className="mb-3 text-center text-sm font-extrabold text-ink">{title}</figcaption>
      {wide ? (
        <>
          {/* Charts keep a readable size on phones: scroll sideways instead of shrinking the labels. */}
          <div className="-mx-1 overflow-x-auto px-1">{children}</div>
          <p className="mt-1 text-center text-xs text-mute sm:hidden">Swipe the chart sideways to see all of it.</p>
        </>
      ) : (
        children
      )}
    </figure>
  );
}

function Line({ v }: { v: LineChart }) {
  const W = 640, H = 340, L = 56, R = 16, T = 14, B = 44;
  const max = v.yMax ?? niceMax(Math.max(...v.series.flatMap((s) => s.values)));
  const tk = ticks(max);
  const x = (i: number) => L + (i * (W - L - R)) / Math.max(1, v.x.length - 1);
  const y = (n: number) => T + (1 - n / max) * (H - T - B);
  const every = Math.ceil(v.x.length / 12);
  return (
    <Frame title={v.title} wide>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[560px]" role="img" aria-label={`${v.title}. ${v.series.map((s) => `${s.name}: ${s.values.map((n, i) => `${v.x[i]} ${fmt(n)}`).join(", ")}`).join(". ")}`}>
        {tk.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="#e4e4ea" />
            <text x={L - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#646370">{fmt(t)}</text>
          </g>
        ))}
        {v.x.map((lab, i) => (i % every === 0 || i === v.x.length - 1 ? <text key={lab + i} x={x(i)} y={H - B + 18} textAnchor="middle" fontSize="11" fill="#646370">{lab}</text> : null))}
        <text x={14} y={T + (H - T - B) / 2} transform={`rotate(-90 14 ${T + (H - T - B) / 2})`} textAnchor="middle" fontSize="11" fontWeight="700" fill="#2d2c36">{v.yLabel ?? v.unit}</text>
        {v.series.map((s, si) => (
          <g key={s.name}>
            <path d={s.values.map((n, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(n).toFixed(1)}`).join(" ")} fill="none" stroke={COLORS[si % COLORS.length]} strokeWidth="2.6" strokeDasharray={DASH[si]} strokeLinejoin="round" />
            {s.values.map((n, i) => (
              <circle key={i} cx={x(i)} cy={y(n)} r="3.4" fill="#fff" stroke={COLORS[si % COLORS.length]} strokeWidth="2" />
            ))}
          </g>
        ))}
        <line x1={L} x2={W - R} y1={H - B} y2={H - B} stroke="#121117" />
      </svg>
      <Legend names={v.series.map((s) => s.name)} />
    </Frame>
  );
}

function Bar({ v }: { v: BarChart }) {
  const max = v.yMax ?? niceMax(Math.max(...v.series.flatMap((s) => s.values)));
  const tk = ticks(max);
  const n = v.series.length;
  if (v.horizontal) {
    const rowH = Math.max(26, 12 * n + 12);
    const L = 150, R = 30, T = 8, B = 30, W = 640;
    const H = T + B + rowH * v.categories.length;
    const xs = (val: number) => L + (val / max) * (W - L - R);
    return (
      <Frame title={v.title} wide>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[520px]" role="img" aria-label={`${v.title}. ${v.categories.map((c, ci) => `${c}: ${v.series.map((s) => `${n > 1 ? s.name + " " : ""}${fmt(s.values[ci])}`).join(", ")}`).join(". ")}`}>
          {tk.map((t) => (
            <g key={t}>
              <line y1={T} y2={H - B} x1={xs(t)} x2={xs(t)} stroke="#e4e4ea" />
              <text y={H - B + 16} x={xs(t)} textAnchor="middle" fontSize="11" fill="#646370">{fmt(t)}</text>
            </g>
          ))}
          {v.categories.map((c, ci) => (
            <g key={c}>
              <text x={L - 8} y={T + ci * rowH + rowH / 2 + 4} textAnchor="end" fontSize="11.5" fill="#2d2c36" fontWeight="600">{c}</text>
              {v.series.map((s, si) => {
                const bh = (rowH - 10) / n;
                return <rect key={s.name} x={L} y={T + ci * rowH + 5 + si * bh} width={Math.max(0, xs(s.values[ci]) - L)} height={bh - 2} rx="2" fill={COLORS[si % COLORS.length]} />;
              })}
            </g>
          ))}
          <text x={W - R} y={H - 2} textAnchor="end" fontSize="11" fontWeight="700" fill="#2d2c36">{v.yLabel ?? v.unit}</text>
        </svg>
        <Legend names={v.series.map((s) => s.name)} />
      </Frame>
    );
  }
  const W = 640, H = 340, L = 56, R = 12, T = 14, B = 54;
  const band = (W - L - R) / v.categories.length;
  const bw = Math.min(34, (band - 12) / n);
  const y = (val: number) => T + (1 - val / max) * (H - T - B);
  const long = v.categories.some((c) => c.length > 10);
  return (
    <Frame title={v.title} wide>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[560px]" role="img" aria-label={`${v.title}. ${v.categories.map((c, ci) => `${c}: ${v.series.map((s) => `${n > 1 ? s.name + " " : ""}${fmt(s.values[ci])}`).join(", ")}`).join(". ")}`}>
        {tk.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="#e4e4ea" />
            <text x={L - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#646370">{fmt(t)}</text>
          </g>
        ))}
        <text x={14} y={T + (H - T - B) / 2} transform={`rotate(-90 14 ${T + (H - T - B) / 2})`} textAnchor="middle" fontSize="11" fontWeight="700" fill="#2d2c36">{v.yLabel ?? v.unit}</text>
        {v.categories.map((c, ci) => {
          const cx = L + band * ci + band / 2;
          return (
            <g key={c}>
              {v.series.map((s, si) => {
                const bx = cx - (bw * n) / 2 + si * bw;
                return <rect key={s.name} x={bx + 1} y={y(s.values[ci])} width={bw - 2} height={Math.max(0, H - B - y(s.values[ci]))} rx="2" fill={COLORS[si % COLORS.length]} />;
              })}
              <text x={cx} y={H - B + 16} textAnchor={long ? "end" : "middle"} fontSize="11" fill="#2d2c36" fontWeight="600" transform={long ? `rotate(-25 ${cx} ${H - B + 16})` : undefined}>{c}</text>
            </g>
          );
        })}
        <line x1={L} x2={W - R} y1={H - B} y2={H - B} stroke="#121117" />
      </svg>
      <Legend names={v.series.map((s) => s.name)} />
    </Frame>
  );
}

function Pie({ v }: { v: PieChart }) {
  const names = [...new Set(v.pies.flatMap((p) => p.slices.map((s) => s.name)))];
  const color = (name: string) => COLORS[names.indexOf(name) % COLORS.length];
  return (
    <Frame title={v.title}>
      <div className={`grid gap-4 ${v.pies.length > 1 ? "sm:grid-cols-2" : ""} ${v.pies.length > 2 ? "lg:grid-cols-3" : ""}`}>
        {v.pies.map((p) => {
          const total = p.slices.reduce((a, s) => a + s.value, 0);
          let a0 = -Math.PI / 2;
          return (
            <div key={p.label} className="text-center">
              <svg viewBox="-110 -110 220 220" className="mx-auto w-full max-w-[260px]" role="img" aria-label={`${p.label}: ${p.slices.map((s) => `${s.name} ${fmt(s.value)}%`).join(", ")}`}>
                {p.slices.map((s) => {
                  const a1 = a0 + (s.value / total) * Math.PI * 2;
                  const mid = (a0 + a1) / 2;
                  const large = a1 - a0 > Math.PI ? 1 : 0;
                  const d = `M0 0 L${90 * Math.cos(a0)} ${90 * Math.sin(a0)} A90 90 0 ${large} 1 ${90 * Math.cos(a1)} ${90 * Math.sin(a1)} Z`;
                  const lx = 62 * Math.cos(mid), ly = 62 * Math.sin(mid);
                  a0 = a1;
                  return (
                    <g key={s.name}>
                      <path d={d} fill={color(s.name)} stroke="#fff" strokeWidth="2" />
                      {s.value >= 5 && <text x={lx} y={ly + 4} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff" stroke="#121117" strokeWidth="0.6" paintOrder="stroke">{fmt(s.value)}%</text>}
                    </g>
                  );
                })}
              </svg>
              <p className="mt-1 text-sm font-bold">{p.label}</p>
              {p.slices.some((s) => s.value < 5) && (
                <p className="text-xs text-mute">{p.slices.filter((s) => s.value < 5).map((s) => `${s.name} ${fmt(s.value)}%`).join(" · ")}</p>
              )}
            </div>
          );
        })}
      </div>
      <Legend names={names} />
    </Frame>
  );
}

function Table({ v }: { v: TableVisual }) {
  return (
    <Frame title={v.title}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead>
            <tr>
              {v.columns.map((c, i) => (
                <th key={c + i} className={`border border-line bg-paper-2 px-3 py-2 font-extrabold ${i ? "text-right" : "text-left"}`}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {v.rows.map((r, ri) => (
              <tr key={ri}>
                {r.map((c, ci) => (
                  <td key={ci} className={`border border-line px-3 py-2 ${ci ? "text-right tabular-nums" : "font-semibold"}`}>{typeof c === "number" ? fmt(c) : c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {v.note && <p className="mt-2 text-xs text-mute">{v.note}</p>}
    </Frame>
  );
}

function Process({ v }: { v: ProcessVisual }) {
  return (
    <Frame title={v.title}>
      <ol className="grid gap-x-2 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        {v.steps.map((s, i) => (
          <li key={i} className="relative flex gap-3 rounded-xl border border-line bg-paper-2 p-3">
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${v.natural ? "bg-lime-300" : "bg-sky-300"}`}>{i + 1}</span>
            <span className="min-w-0">
              <span className="block text-sm font-extrabold">{s.label}</span>
              {s.note && <span className="mt-0.5 block text-xs leading-5 text-ink-2">{s.note}</span>}
            </span>
            {i < v.steps.length - 1 && <span className="absolute -bottom-3 left-6 text-mute sm:hidden" aria-hidden="true">↓</span>}
          </li>
        ))}
      </ol>
      <p className="mt-3 text-center text-xs font-bold text-mute">
        {v.cycle ? "↻ The process is a cycle: after the last stage it begins again at stage 1." : `Stages run in order from 1 to ${v.steps.length}.`}
      </p>
    </Frame>
  );
}

const FILL: Record<MapFeature["type"], [string, string]> = {
  building: ["#cbc2ff", "#2d2c36"],
  area: ["#f5f5f8", "#646370"],
  trees: ["#a6ebc9", "#0f7446"],
  water: ["#9fd3ff", "#075d93"],
  road: ["#d9d9e0", "#646370"],
  path: ["#ffe28a", "#b58200"],
  field: ["#e6f8ef", "#22b573"],
  car: ["#e4e4ea", "#2d2c36"],
  sport: ["#ffe8ef", "#e83d72"],
};

function OneMap({ label, features }: { label: string; features: MapFeature[] }) {
  return (
    <div>
      <p className="mb-1 text-center text-sm font-extrabold">{label}</p>
      <svg viewBox="-2 -2 104 74" className="w-full rounded-xl border border-line bg-[#fbfbf6]" role="img" aria-label={`${label}: ${features.filter((f) => f.label).map((f) => f.label).join(", ")}`}>
        {features.map((f, i) => {
          const [fill, stroke] = FILL[f.type];
          const r = f.type === "trees" || f.type === "water" ? 4 : f.type === "road" || f.type === "path" ? 0.6 : 1.2;
          return (
            <g key={i}>
              <rect x={f.x} y={f.y} width={f.w} height={f.h} rx={r} fill={fill} stroke={stroke} strokeWidth={f.type === "road" ? 0 : 0.35} strokeDasharray={f.type === "path" ? "1 0.6" : undefined} />
              {f.type === "trees" &&
                Array.from({ length: Math.max(1, Math.floor((f.w * f.h) / 60)) }, (_, k) => (
                  <circle key={k} cx={f.x + ((k * 7.3) % Math.max(1, f.w - 3)) + 1.8} cy={f.y + ((k * 4.1) % Math.max(1, f.h - 3)) + 1.8} r="1.3" fill="#22b573" opacity="0.7" />
                ))}
              {f.label && (
                <text
                  x={f.x + f.w / 2}
                  y={f.y + f.h / 2 + 1.1}
                  textAnchor="middle"
                  fontSize={f.h > f.w * 3 ? 2.4 : f.w < 14 || f.h < 5 ? 2.4 : 2.9}
                  fontWeight="700"
                  fill="#121117"
                  transform={f.h > f.w * 3 ? `rotate(-90 ${f.x + f.w / 2} ${f.y + f.h / 2})` : undefined}
                >
                  {f.label}
                </text>
              )}
            </g>
          );
        })}
        <g transform="translate(95 6)">
          <path d="M0 -4 L2 2 L0 1 L-2 2 Z" fill="#121117" />
          <text y="-5" textAnchor="middle" fontSize="3" fontWeight="800">N</text>
        </g>
      </svg>
    </div>
  );
}

function Maps({ v }: { v: MapVisual }) {
  return (
    <Frame title={v.title}>
      <div className={`grid gap-4 ${v.maps.length > 1 ? "md:grid-cols-2" : ""}`}>
        {v.maps.map((m) => (
          <OneMap key={m.label} {...m} />
        ))}
      </div>
    </Frame>
  );
}

export default function TaskVisual({ visual }: { visual: Visual }) {
  switch (visual.kind) {
    case "line":
      return <Line v={visual} />;
    case "bar":
      return <Bar v={visual} />;
    case "pie":
      return <Pie v={visual} />;
    case "table":
      return <Table v={visual} />;
    case "process":
      return <Process v={visual} />;
    case "map":
      return <Maps v={visual} />;
  }
}
