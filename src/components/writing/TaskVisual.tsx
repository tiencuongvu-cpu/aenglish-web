/**
 * Draws a Task 1 visual (line, bar, pie, table, process or map) as plain SVG/HTML.
 * Server component: no JavaScript is sent to the browser.
 */
import { IconAt, type ProcessIcon } from "./process-icons";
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
  // A column of years (e.g. "Year opened") is written 1927, never 1,927.
  const yearCol = v.columns.map((_, ci) => v.rows.every((r) => typeof r[ci] === "number" && Number.isInteger(r[ci]) && (r[ci] as number) >= 1800 && (r[ci] as number) <= 2100));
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
                  <td key={ci} className={`border border-line px-3 py-2 ${ci ? "text-right tabular-nums" : "font-semibold"}`}>{typeof c === "number" ? (yearCol[ci] ? String(c) : fmt(c)) : c}</td>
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

/** Splits text into lines of at most `max` characters, at spaces. */
function wrap(text: string, max: number): string[] {
  const out: string[] = [];
  let line = "";
  for (const w of text.split(/\s+/)) {
    if (line && (line + " " + w).length > max) {
      out.push(line);
      line = w;
    } else line = line ? `${line} ${w}` : w;
  }
  if (line) out.push(line);
  return out;
}

const PINK = "#2d2c36";
function iconOf(s: { label: string; icon?: string }): ProcessIcon {
  return (s.icon as ProcessIcon) || "step";
}

/** One stage: picture, number + name, short note. (x, y) is the top-left of a w-wide cell. */
function Stage({ s, i, x, y, w, natural, notes }: { s: ProcessVisual["steps"][number]; i: number; x: number; y: number; w: number; natural?: boolean; notes: number }) {
  const cx = x + w / 2;
  const label = wrap(s.label, 22);
  const note = s.note ? wrap(s.note, notes) : [];
  return (
    <g>
      <rect x={cx - 46} y={y} width="92" height="84" rx="14" fill="#fff" stroke={PINK} strokeWidth="1.6" />
      <IconAt name={iconOf(s)} x={cx - 34} y={y + 8} s={68} />
      <circle cx={cx - 44} cy={y + 4} r="13" fill={natural ? "#c6f07a" : "#9fd3ff"} stroke={PINK} strokeWidth="1.6" />
      <text x={cx - 44} y={y + 9} textAnchor="middle" fontSize="14" fontWeight="800" fill={PINK}>{i + 1}</text>
      {label.map((l, k) => (
        <text key={k} x={cx} y={y + 106 + k * 18} textAnchor="middle" fontSize="15" fontWeight="800" fill={PINK}>{l}</text>
      ))}
      {note.map((l, k) => (
        <text key={k} x={cx} y={y + 108 + label.length * 18 + k * 16} textAnchor="middle" fontSize="12.5" fill="#4a4955">{l}</text>
      ))}
    </g>
  );
}

function Arrow({ d, id }: { d: string; id: string }) {
  return <path d={d} fill="none" stroke={PINK} strokeWidth="2.4" markerEnd={`url(#${id})`} />;
}

function hashId(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return `pa${(h >>> 0).toString(36)}`;
}

function Marker({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill={PINK} />
      </marker>
    </defs>
  );
}

/** Linear process on wide screens: stages in rows, snaking left to right, then right to left. */
function SnakeDiagram({ v, id }: { v: ProcessVisual; id: string }) {
  const n = v.steps.length;
  const cols = n <= 6 ? 3 : 4;
  const W = 240;
  const H = 200;
  const rows = Math.ceil(n / cols);
  const width = cols * W;
  const height = rows * H + 10;
  const pos = (i: number) => {
    const r = Math.floor(i / cols);
    const c = r % 2 === 0 ? i % cols : cols - 1 - (i % cols);
    return { x: c * W, y: r * H + 16, r, c };
  };
  return (
    <svg viewBox={`-16 0 ${width + 32} ${height}`} className="h-auto w-full" role="img" aria-label={`${v.title}: ${v.steps.map((s, i) => `${i + 1} ${s.label}`).join(", ")}`}>
      <Marker id={id} />
      {v.steps.slice(0, -1).map((_, i) => {
        const a = pos(i);
        const b = pos(i + 1);
        if (a.r === b.r) {
          const dir = b.x > a.x ? 1 : -1;
          const y = a.y + 42;
          return <Arrow key={i} id={id} d={`M${a.x + W / 2 + dir * 54} ${y} L${b.x + W / 2 - dir * 58} ${y}`} />;
        }
        const side = a.c === cols - 1 ? 1 : -1;
        const x = a.x + W / 2 + side * (W / 2 + 6);
        return <Arrow key={i} id={id} d={`M${a.x + W / 2 + side * 50} ${a.y + 42} H${x} V${b.y + 42} H${b.x + W / 2 + side * 52}`} />;
      })}
      {v.steps.map((s, i) => {
        const p = pos(i);
        return <Stage key={i} s={s} i={i} x={p.x} y={p.y} w={W} natural={v.natural} notes={28} />;
      })}
    </svg>
  );
}

/** A cycle on wide screens: stages round a circle, clockwise from the top, with curved arrows. */
function CycleDiagram({ v, id }: { v: ProcessVisual; id: string }) {
  const n = v.steps.length;
  const R = Math.max(230, Math.round((n * 240) / (2 * Math.PI)));
  const W = 220;
  const cx = R + W / 2 + 10;
  const cy = R + 84;
  const width = cx * 2;
  const height = cy + R + 120;
  const ang = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / n;
  const rIn = R - 140;
  const gap = ((2 * Math.PI) / n) * 0.2;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label={`${v.title}, a cycle: ${v.steps.map((s, i) => `${i + 1} ${s.label}`).join(", ")}`}>
      <Marker id={id} />
      <circle cx={cx} cy={cy} r={rIn} fill="none" stroke="#eceaf2" strokeWidth="10" />
      {v.steps.map((_, i) => {
        const a0 = ang(i) + gap;
        const a1 = ang(i + 1) - gap;
        const p0 = { x: cx + rIn * Math.cos(a0), y: cy + rIn * Math.sin(a0) };
        const p1 = { x: cx + rIn * Math.cos(a1), y: cy + rIn * Math.sin(a1) };
        return <Arrow key={i} id={id} d={`M${p0.x.toFixed(1)} ${p0.y.toFixed(1)} A${rIn} ${rIn} 0 0 1 ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`} />;
      })}
      {v.steps.map((s, i) => {
        const bx = cx + R * Math.cos(ang(i));
        const by = cy + R * Math.sin(ang(i));
        return <Stage key={i} s={s} i={i} x={bx - W / 2} y={by - 70} w={W} natural={v.natural} notes={28} />;
      })}
    </svg>
  );
}

/** Phones: one column, picture on the left, arrows down; a cycle gets a return arrow. */
function ColumnDiagram({ v, id }: { v: ProcessVisual; id: string }) {
  const rows = v.steps.map((s) => ({ s, note: s.note ? wrap(s.note, 34) : [], label: wrap(s.label, 26) }));
  const hs = rows.map((r) => Math.max(84, 14 + r.label.length * 19 + r.note.length * 17)) ;
  const GAP = 30;
  const ys: number[] = [];
  let y = 8;
  for (const h of hs) {
    ys.push(y);
    y += h + GAP;
  }
  const width = 360;
  const height = y - GAP + 10;
  const left = v.cycle ? 26 : 8;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label={`${v.title}${v.cycle ? ", a cycle" : ""}: ${v.steps.map((s, i) => `${i + 1} ${s.label}`).join(", ")}`}>
      <Marker id={id} />
      {rows.map((r, i) => (
        <g key={i}>
          <rect x={left} y={ys[i]} width="80" height="76" rx="12" fill="#fff" stroke={PINK} strokeWidth="1.6" />
          <IconAt name={iconOf(r.s)} x={left + 10} y={ys[i] + 6} s={60} />
          <circle cx={left + 4} cy={ys[i] + 4} r="11" fill={v.natural ? "#c6f07a" : "#9fd3ff"} stroke={PINK} strokeWidth="1.4" />
          <text x={left + 4} y={ys[i] + 8.5} textAnchor="middle" fontSize="12" fontWeight="800" fill={PINK}>{i + 1}</text>
          {r.label.map((l, k) => (
            <text key={k} x={left + 94} y={ys[i] + 18 + k * 19} fontSize="15" fontWeight="800" fill={PINK}>{l}</text>
          ))}
          {r.note.map((l, k) => (
            <text key={k} x={left + 94} y={ys[i] + 22 + r.label.length * 19 + k * 17} fontSize="13" fill="#4a4955">{l}</text>
          ))}
          {i < rows.length - 1 && <Arrow id={id} d={`M${left + 40} ${ys[i] + 80} V${ys[i + 1] - 6}`} />}
        </g>
      ))}
      {v.cycle && <Arrow id={id} d={`M${left - 2} ${ys[rows.length - 1] + 40} H8 V${ys[0] + 40} H${left - 6}`} />}
    </svg>
  );
}

function Process({ v }: { v: ProcessVisual }) {
  const id = hashId(v.title + v.steps.length);
  return (
    <Frame title={v.title}>
      <div className="hidden sm:block">{v.cycle ? <CycleDiagram v={v} id={`${id}w`} /> : <SnakeDiagram v={v} id={`${id}w`} />}</div>
      <div className="sm:hidden">
        <ColumnDiagram v={v} id={`${id}n`} />
      </div>
      <ol className="sr-only">
        {v.steps.map((s, i) => (
          <li key={i}>{s.label}{s.note ? `: ${s.note}` : ""}</li>
        ))}
      </ol>
      {v.cycle && <p className="mt-2 text-center text-xs font-bold text-mute">↻ A cycle: after the last stage it begins again at stage 1.</p>}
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

/** Fits a label inside its box: one line if it fits, else two lines, shrinking the size down to a floor. */
function fitLabel(text: string, w: number, h: number): { lines: string[]; size: number } {
  const room = w - 1.6;
  const width = (t: string, size: number) => t.length * size * 0.56;
  for (const size of [2.9, 2.6, 2.3, 2.05, 1.85]) {
    if (width(text, size) <= room && size + 0.6 <= h) return { lines: [text], size };
    const words = text.split(" ");
    if (words.length > 1 && h >= size * 2.3 + 0.6) {
      let best: string[] | null = null;
      for (let k = 1; k < words.length; k++) {
        const two = [words.slice(0, k).join(" "), words.slice(k).join(" ")];
        if (two.every((l) => width(l, size) <= room) && (!best || Math.max(...two.map((l) => l.length)) < Math.max(...best.map((l) => l.length)))) best = two;
      }
      if (best) return { lines: best, size };
    }
  }
  return { lines: [text], size: 1.85 };
}

/** Small tree crowns on a grid, leaving the middle band free for the label. */
function treeDots(f: MapFeature) {
  const out: { x: number; y: number }[] = [];
  const step = 4.2;
  const cols = Math.max(1, Math.floor((f.w - 2) / step));
  const rows = Math.max(1, Math.floor((f.h - 2) / step));
  const ox = f.x + (f.w - (cols - 1) * step) / 2;
  const oy = f.y + (f.h - (rows - 1) * step) / 2;
  const midY = f.y + f.h / 2;
  const fit = f.label ? fitLabel(f.label, f.w, f.h) : null;
  const labelHalf = fit ? (Math.max(...fit.lines.map((l) => l.length)) * fit.size * 0.64) / 2 : 0;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const x = ox + c * step + (r % 2 ? step / 2 : 0);
      const y = oy + r * step;
      if (x > f.x + f.w - 1.6) continue;
      if (fit && Math.abs(y - midY) < fit.lines.length * fit.size * 0.6 + 1.6 && Math.abs(x - (f.x + f.w / 2)) < labelHalf + 2.4) continue;
      out.push({ x, y });
    }
  return out;
}

const KEY: { type: MapFeature["type"]; name: string }[] = [
  { type: "building", name: "Building" },
  { type: "trees", name: "Trees" },
  { type: "water", name: "Water" },
  { type: "road", name: "Road" },
  { type: "path", name: "Footpath / cycle path" },
  { type: "field", name: "Field / open land" },
  { type: "sport", name: "Sports area" },
  { type: "car", name: "Car park" },
  { type: "area", name: "Other area" },
];

function OneMap({ label, features }: { label: string; features: MapFeature[] }) {
  return (
    <div>
      <p className="mb-1 text-center text-sm font-extrabold">{label}</p>
      <svg viewBox="-2 -2 112 74" className="w-full rounded-xl border border-line bg-[#fbfbf6]" role="img" aria-label={`${label}: ${features.filter((f) => f.label).map((f) => f.label).join(", ")}`}>
        {features.map((f, i) => {
          const [fill, stroke] = FILL[f.type];
          const r = f.type === "water" ? 4 : f.type === "trees" ? 3 : f.type === "road" || f.type === "path" ? 0.6 : 1.2;
          return (
            <g key={i}>
              <rect x={f.x} y={f.y} width={f.w} height={f.h} rx={r} fill={fill} stroke={stroke} strokeWidth={f.type === "road" ? 0 : 0.35} strokeDasharray={f.type === "path" ? "1 0.6" : undefined} />
              {f.type === "trees" &&
                treeDots(f).map((d, k) => <circle key={k} cx={d.x} cy={d.y} r="1.35" fill="#22b573" stroke="#0f7446" strokeWidth="0.25" />)}
            </g>
          );
        })}
        {features.map((f, i) => {
          if (!f.label) return null;
          const vertical = f.h > f.w * 3;
          const fit = vertical ? fitLabel(f.label, f.h, f.w) : fitLabel(f.label, f.w, f.h);
          const cx = f.x + f.w / 2;
          const cy = f.y + f.h / 2;
          const lh = fit.size * 1.15;
          const top = cy - ((fit.lines.length - 1) * lh) / 2 + fit.size * 0.36;
          return (
            <text
              key={`l${i}`}
              textAnchor="middle"
              fontSize={fit.size}
              fontWeight="700"
              fill="#121117"
              stroke={FILL[f.type][0]}
              strokeWidth={0.7}
              paintOrder="stroke"
              strokeLinejoin="round"
              transform={vertical ? `rotate(-90 ${cx} ${cy})` : undefined}
            >
              {fit.lines.map((l, k) => (
                <tspan key={k} x={cx} y={top + k * lh}>
                  {l}
                </tspan>
              ))}
            </text>
          );
        })}
        <g transform="translate(105 8)">
          <path d="M0 -4 L2.2 2.4 L0 1.2 L-2.2 2.4 Z" fill="#121117" />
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
      <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs font-bold text-mute" aria-label="Key">
        {KEY.filter((k) => v.maps.some((m) => m.features.some((f) => f.type === k.type))).map((k) => (
          <li key={k.type} className="flex items-center gap-1.5">
            <svg viewBox="0 0 14 9" className="h-3 w-5" aria-hidden="true">
              <rect x="0.5" y="0.5" width="13" height="8" rx="1.5" fill={FILL[k.type][0]} stroke={FILL[k.type][1]} strokeWidth="0.8" strokeDasharray={k.type === "path" ? "2 1" : undefined} />
              {k.type === "trees" && <circle cx="7" cy="4.5" r="2.2" fill="#22b573" />}
            </svg>
            {k.name}
          </li>
        ))}
      </ul>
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
