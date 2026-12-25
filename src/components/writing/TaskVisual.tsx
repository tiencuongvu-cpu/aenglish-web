/**
 * Draws a Task 1 visual (line, bar, pie, table, process or map) as plain SVG/HTML.
 * Server component: no JavaScript is sent to the browser.
 */
import { IconAt, isProcessIcon, type ProcessIcon } from "./process-icons";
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
      <div className={`tv-pies grid gap-4 ${v.pies.length > 1 ? "sm:grid-cols-2" : ""} ${v.pies.length > 2 ? "lg:grid-cols-3" : ""}`}>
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
                      {s.value >= 5 && (
                        <>
                          <text x={lx} y={ly + 4} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff" stroke="#fff" strokeWidth="3" strokeLinejoin="round">{fmt(s.value)}%</text>
                          <text x={lx} y={ly + 4} textAnchor="middle" fontSize="13" fontWeight="800" fill="#121117">{fmt(s.value)}%</text>
                        </>
                      )}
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

/**
 * Fits a map label inside its area: wraps it onto as many lines as the width allows,
 * then shrinks the type until every line fits across and the block fits top to bottom.
 */
export function fitMapLabel(label: string, across: number, tall: number, start: number): { fontSize: number; lines: string[] } {
  const room = across - 2;
  let fontSize = start;
  for (;;) {
    const per = Math.max(4, Math.floor(room / (fontSize * 0.56)));
    const lines = label.length > per ? wrap(label, per) : [label];
    const widest = Math.max(...lines.map((l) => l.length)) * fontSize * 0.56;
    const height = lines.length * fontSize * 1.1;
    if ((widest <= room && height <= tall - 1) || fontSize <= 2.0 || tall < 6) return { fontSize: Math.round(fontSize * 100) / 100, lines };
    fontSize -= 0.1;
  }
}

/** Splits text into lines of at most `max` characters (whole words). */
function wrap(text: string, max: number): string[] {
  const out: string[] = [];
  let line = "";
  for (const w of text.split(/\s+/).filter(Boolean)) {
    if (line && (line + " " + w).length > max) {
      out.push(line);
      line = w;
    } else line = line ? line + " " + w : w;
  }
  if (line) out.push(line);
  return out;
}

type Pt = { x: number; y: number };
type Card = { x: number; y: number; w: number; h: number };
const INK = "#121117";

function Arrow({ pts, dashed }: { pts: Pt[]; dashed?: boolean }) {
  if (pts.length < 2) return null;
  const a = pts[pts.length - 2], b = pts[pts.length - 1];
  const ang = Math.atan2(b.y - a.y, b.x - a.x);
  const s = 9;
  const head = `${b.x},${b.y} ${b.x - s * Math.cos(ang - 0.42)},${b.y - s * Math.sin(ang - 0.42)} ${b.x - s * Math.cos(ang + 0.42)},${b.y - s * Math.sin(ang + 0.42)}`;
  return (
    <g>
      <polyline points={pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")} fill="none" stroke={INK} strokeWidth="2" strokeDasharray={dashed ? "6 4" : undefined} strokeLinejoin="round" />
      <polygon points={head} fill={INK} />
    </g>
  );
}

const iconOf = (name: string | undefined): ProcessIcon => (isProcessIcon(name) ? name : "step");

/** One stage: the drawing, its label and its short note. */
function Stage({ c, label, note, icon, iconSize, labelMax, noteMax, natural }: { c: Card; label: string; note?: string; icon: ProcessIcon; iconSize: number; labelMax: number; noteMax: number; natural?: boolean }) {
  const lab = wrap(label, labelMax);
  const nt = note ? wrap(note, noteMax) : [];
  const sc = iconSize / 64;
  return (
    <g>
      <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="10" fill="#fff" stroke={INK} strokeWidth="1.3" />
      <g transform={`translate(${c.x + (c.w - iconSize) / 2} ${c.y + 8}) scale(${sc})`}>
        <rect x="2" y="2" width="60" height="60" rx="14" fill={natural ? "#f2f8f0" : "#f4f5f9"} />
        <IconAt name={icon} x={0} y={0} s={64} />
      </g>
      {lab.map((l, k) => (
        <text key={k} x={c.x + c.w / 2} y={c.y + 8 + iconSize + 16 + k * 15} textAnchor="middle" fontSize="12.5" fontWeight="800" fill={INK}>{l}</text>
      ))}
      {nt.map((l, k) => (
        <text key={k} x={c.x + c.w / 2} y={c.y + 8 + iconSize + 16 + lab.length * 15 + 2 + k * 13} textAnchor="middle" fontSize="10.5" fill="#3d3c46">{l}</text>
      ))}
    </g>
  );
}

const stageH = (label: string, note: string | undefined, iconSize: number, labelMax: number, noteMax: number) =>
  8 + iconSize + 16 + wrap(label, labelMax).length * 15 + (note ? wrap(note, noteMax).length * 13 + 2 : 0) + 2;

/** Where a straight line from the centre of `c` towards `p` leaves the card (plus a small gap). */
function edge(c: Card, p: Pt, gap = 4): Pt {
  const cx = c.x + c.w / 2, cy = c.y + c.h / 2;
  const dx = p.x - cx, dy = p.y - cy;
  const t = Math.min(Math.abs((c.w / 2 + gap) / (dx || 1e-9)), Math.abs((c.h / 2 + gap) / (dy || 1e-9)));
  return { x: cx + dx * t, y: cy + dy * t };
}

function CycleDiagram({ v }: { v: ProcessVisual }) {
  const n = v.steps.length;
  const W = 760, bw = n > 8 ? 150 : 168, icon = 50, labelMax = 20, noteMax = 27;
  const hs = v.steps.map((s) => stageH(s.label, s.note, icon, labelMax, noteMax));
  const bh = Math.max(...hs);
  const rx = W / 2 - bw / 2 - 8;
  const ry = Math.max(170, n * 30);
  const cy0 = ry + bh / 2 + 10;
  const H = cy0 + ry + bh / 2 + 10;
  const cards: Card[] = v.steps.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    const cx = W / 2 + rx * Math.cos(a), cy = cy0 + ry * Math.sin(a);
    return { x: cx - bw / 2, y: cy - bh / 2, w: bw, h: bh };
  });
  const inside = (p: Pt, c: Card) => p.x > c.x - 6 && p.x < c.x + c.w + 6 && p.y > c.y - 6 && p.y < c.y + c.h + 6;
  const arcs = cards.map((_, i) => {
    const j = (i + 1) % n;
    const a0 = -Math.PI / 2 + (i * 2 * Math.PI) / n, a1 = a0 + (2 * Math.PI) / n;
    const pts: Pt[] = [];
    for (let k = 0; k <= 60; k++) {
      const a = a0 + ((a1 - a0) * k) / 60;
      const p = { x: W / 2 + rx * 0.86 * Math.cos(a), y: cy0 + ry * 0.86 * Math.sin(a) };
      if (!inside(p, cards[i]) && !inside(p, cards[j])) pts.push(p);
    }
    return pts;
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`${v.title}. A cycle: ${v.steps.map((s) => s.label + (s.note ? ` (${s.note})` : "")).join(", then ")}, then back to ${v.steps[0].label}.`}>
      {arcs.map((p, i) => (p.length > 2 ? <Arrow key={i} pts={p} /> : null))}
      {v.steps.map((s, i) => (
        <Stage key={i} c={cards[i]} label={s.label} note={s.note} icon={iconOf(s.icon)} iconSize={icon} labelMax={labelMax} noteMax={noteMax} natural={v.natural} />
      ))}
    </svg>
  );
}

function FlowDiagram({ v }: { v: ProcessVisual }) {
  const n = v.steps.length;
  const W = 760, pad = 6;
  const cols = n <= 4 ? n : n <= 6 ? 3 : 4;
  const cellW = (W - pad * 2) / cols;
  const bw = Math.min(200, cellW - 40);
  const icon = 56, labelMax = Math.round(bw / 8.2), noteMax = Math.round(bw / 6.1);
  const altH = (s: ProcessVisual["steps"][number]) => (s.alt ? stageH(s.alt.label, s.alt.note, 44, labelMax, noteMax) + 26 : 0);
  const rows = Math.ceil(n / cols);
  const rowTop: number[] = [];
  const rowH: number[] = [];
  let y = 8;
  for (let r = 0; r < rows; r++) {
    const idx = v.steps.map((_, i) => i).filter((i) => Math.floor(i / cols) === r);
    const h = Math.max(...idx.map((i) => stageH(v.steps[i].label, v.steps[i].note, icon, labelMax, noteMax)));
    const extra = Math.max(0, ...idx.map((i) => altH(v.steps[i])));
    rowTop.push(y);
    rowH.push(h);
    y += h + extra + 46;
  }
  const loopSpace = v.loop ? 34 : 0;
  const H = y - 46 + 12 + loopSpace;
  const cards: Card[] = v.steps.map((s, i) => {
    const r = Math.floor(i / cols), k = i % cols;
    const col = r % 2 ? cols - 1 - k : k;
    return { x: pad + col * cellW + (cellW - bw) / 2, y: rowTop[r], w: bw, h: rowH[r] };
  });
  const alts: (Card | null)[] = v.steps.map((s, i) => {
    if (!s.alt) return null;
    const c = cards[i];
    return { x: c.x + 12, y: c.y + c.h + 26, w: c.w - 24, h: stageH(s.alt.label, s.alt.note, 44, labelMax, noteMax) };
  });
  const links: { pts: Pt[]; dashed?: boolean }[] = [];
  for (let i = 0; i < n - 1; i++) {
    const a = cards[i], b = cards[i + 1];
    const sameRow = Math.abs(a.y - b.y) < 1;
    if (sameRow) {
      const yy = a.y + 8 + icon / 2;
      const right = b.x > a.x;
      links.push({ pts: [{ x: right ? a.x + a.w + 3 : a.x - 3, y: yy }, { x: right ? b.x - 3 : b.x + b.w + 3, y: yy }] });
    } else {
      const from = alts[i] ?? a;
      const x = a.x + a.w / 2 + (alts[i] ? a.w / 2 + 10 : 0);
      const start = alts[i] ? { x: a.x + a.w + 3, y: a.y + a.h / 2 } : { x, y: a.y + a.h + 3 };
      void from;
      links.push({ pts: alts[i] ? [start, { x: a.x + a.w + 12, y: start.y }, { x: a.x + a.w + 12, y: b.y - 14 }, { x: b.x + b.w / 2, y: b.y - 14 }, { x: b.x + b.w / 2, y: b.y - 3 }] : [start, { x, y: b.y - 3 }] });
    }
  }
  v.steps.forEach((s, i) => {
    const alt = alts[i];
    if (!alt || i === 0) return;
    const prev = cards[i - 1];
    const p0 = edge(prev, { x: alt.x + alt.w / 2, y: alt.y + alt.h / 2 });
    links.push({ pts: [p0, edge(alt, { x: prev.x + prev.w / 2, y: prev.y + prev.h / 2 })] });
  });
  if (v.loop) {
    const f = cards[v.loop.from - 1], t = cards[v.loop.to - 1];
    if (f && t) {
      const yy = Math.max(f.y + f.h, t.y + t.h) + 22;
      links.push({ dashed: true, pts: [{ x: f.x + f.w / 2, y: f.y + f.h + 3 }, { x: f.x + f.w / 2, y: yy }, { x: t.x + t.w / 2, y: yy }, { x: t.x + t.w / 2, y: t.y + t.h + 3 }] });
    }
  }
  const loopLabel = v.loop?.label && cards[v.loop.from - 1] && cards[v.loop.to - 1] ? v.loop : null;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`${v.title}. ${v.steps.map((s) => s.label + (s.note ? ` (${s.note})` : "") + (s.alt ? `; at the same point, ${s.alt.label}${s.alt.note ? ` (${s.alt.note})` : ""}` : "")).join(", then ")}.${v.loop ? ` Stage ${v.loop.from} can send items back to stage ${v.loop.to}${v.loop.label ? `: ${v.loop.label}` : ""}.` : ""}`}>
      {links.map((l, i) => (
        <Arrow key={i} pts={l.pts} dashed={l.dashed} />
      ))}
      {loopLabel && (() => {
        const f = cards[loopLabel.from - 1], t = cards[loopLabel.to - 1];
        const yy = Math.max(f.y + f.h, t.y + t.h) + 22;
        return (
          <text x={(f.x + f.w / 2 + t.x + t.w / 2) / 2} y={yy + 16} textAnchor="middle" fontSize="11" fontStyle="italic" fill={INK}>{loopLabel.label}</text>
        );
      })()}
      {v.steps.map((s, i) => (
        <Stage key={i} c={cards[i]} label={s.label} note={s.note} icon={iconOf(s.icon)} iconSize={icon} labelMax={labelMax} noteMax={noteMax} natural={v.natural} />
      ))}
      {v.steps.map((s, i) =>
        s.alt && alts[i] ? (
          <Stage key={"a" + i} c={alts[i]!} label={s.alt.label} note={s.alt.note} icon={iconOf(s.alt.icon)} iconSize={44} labelMax={labelMax} noteMax={noteMax} natural={v.natural} />
        ) : null,
      )}
    </svg>
  );
}

/** Phones: one column, drawing on the left, arrows down; a branch sits beside its stage, a cycle or loop gets a return arrow. */
function ColumnDiagram({ v }: { v: ProcessVisual }) {
  type Row = { label: string[]; note: string[]; icon: ProcessIcon; alt?: boolean };
  const rows: Row[] = [];
  v.steps.forEach((s) => {
    rows.push({ label: wrap(s.label, 24), note: s.note ? wrap(s.note, 32) : [], icon: iconOf(s.icon) });
    if (s.alt) rows.push({ label: wrap("Also: " + s.alt.label, 24), note: s.alt.note ? wrap(s.alt.note, 32) : [], icon: iconOf(s.alt.icon), alt: true });
  });
  const hs = rows.map((r) => Math.max(76, 10 + r.label.length * 18 + r.note.length * 16));
  const GAP = 28;
  const ys: number[] = [];
  let y = 6;
  for (const h of hs) {
    ys.push(y);
    y += h + GAP;
  }
  const back = v.cycle || v.loop;
  const left = back ? 28 : 8;
  const main = rows.map((r, i) => (r.alt ? -1 : i)).filter((i) => i >= 0);
  const stepRow = (n: number) => main[n - 1];
  return (
    <svg viewBox={`0 0 360 ${y - GAP + 8}`} className="h-auto w-full" role="img" aria-label={`${v.title}${v.cycle ? ", a cycle" : ""}: ${v.steps.map((s) => s.label).join(", then ")}`}>
      {rows.map((r, i) => (
        <g key={i}>
          <rect x={left} y={ys[i]} width="76" height="72" rx="10" fill={r.alt ? "#fbfbf6" : "#fff"} stroke={INK} strokeWidth="1.3" strokeDasharray={r.alt ? "4 3" : undefined} />
          <IconAt name={r.icon} x={left + 8} y={ys[i] + 6} s={60} />
          {r.label.map((l, k) => (
            <text key={k} x={left + 90} y={ys[i] + 17 + k * 18} fontSize="14.5" fontWeight="800" fill={INK}>{l}</text>
          ))}
          {r.note.map((l, k) => (
            <text key={k} x={left + 90} y={ys[i] + 20 + r.label.length * 18 + k * 16} fontSize="12.5" fill="#3d3c46">{l}</text>
          ))}
        </g>
      ))}
      {main.slice(0, -1).map((ri, k) => {
        const next = main[k + 1];
        return <Arrow key={"m" + k} pts={[{ x: left + 38, y: ys[ri] + 74 }, { x: left + 38, y: ys[next] - 4 }]} />;
      })}
      {rows.map((r, i) =>
        r.alt ? <Arrow key={"a" + i} dashed pts={[{ x: left + 78, y: ys[i - 1] + 36 }, { x: left + 84, y: ys[i - 1] + 36 }, { x: left + 84, y: ys[i] + 36 }, { x: left + 80, y: ys[i] + 36 }]} /> : null,
      )}
      {v.cycle && <Arrow pts={[{ x: left - 2, y: ys[main[main.length - 1]] + 36 }, { x: 10, y: ys[main[main.length - 1]] + 36 }, { x: 10, y: ys[0] + 36 }, { x: left - 3, y: ys[0] + 36 }]} />}
      {v.loop && stepRow(v.loop.from) !== undefined && stepRow(v.loop.to) !== undefined && (
        <Arrow dashed pts={[{ x: left - 2, y: ys[stepRow(v.loop.from)] + 36 }, { x: 10, y: ys[stepRow(v.loop.from)] + 36 }, { x: 10, y: ys[stepRow(v.loop.to)] + 36 }, { x: left - 3, y: ys[stepRow(v.loop.to)] + 36 }]} />
      )}
    </svg>
  );
}

function Process({ v }: { v: ProcessVisual }) {
  return (
    <Frame title={v.title}>
      <div className="tv-wide hidden sm:block">{v.cycle ? <CycleDiagram v={v} /> : <FlowDiagram v={v} />}</div>
      <div className="tv-narrow sm:hidden">
        <ColumnDiagram v={v} />
      </div>
      {v.loop?.label && <p className="tv-narrow mt-2 text-center text-xs italic text-mute sm:hidden">Dashed arrow: {v.loop.label}.</p>}
      {v.cycle && <p className="tv-narrow mt-2 text-center text-xs font-bold text-mute sm:hidden">A cycle: after the last stage it begins again.</p>}
    </Frame>
  );
}

const FILL: Record<MapFeature["type"], string> = {
  building: "#e4e4ea",
  area: "#f7f7f4",
  trees: "#eaf5e6",
  water: "#d7ebfa",
  road: "#cfcfd6",
  path: "#fbf3d9",
  field: "#f1f7e6",
  car: "#f1f1f4",
  sport: "#fbecef",
};

/** The texture inside each kind of feature, drawn with plain lines so it prints the same everywhere. */
function Texture({ f }: { f: MapFeature }) {
  const lines: React.ReactNode[] = [];
  const { x, y, w, h } = f;
  if (f.type === "trees") {
    const n = Math.max(2, Math.min(18, Math.floor((w * h) / 40)));
    for (let k = 0; k < n; k++) {
      const cx = x + 2 + ((k * 7.3) % Math.max(1, w - 4));
      const cy = y + 2 + ((k * 4.7 + (k % 3) * 1.3) % Math.max(1, h - 4));
      lines.push(<circle key={k} cx={cx} cy={cy} r="1.5" fill="#fff" stroke="#2f6b3a" strokeWidth="0.35" />);
    }
  } else if (f.type === "water") {
    for (let yy = y + 2.5; yy < y + h - 1; yy += 3.2)
      for (let xx = x + 1.5; xx < x + w - 4; xx += 7) lines.push(<path key={`${xx}-${yy}`} d={`M${xx} ${yy}q1 -1 2 0t2 0`} fill="none" stroke="#3b7fb3" strokeWidth="0.3" />);
  } else if (f.type === "road") {
    const horiz = w >= h;
    lines.push(horiz ? <line key="c" x1={x + 1} x2={x + w - 1} y1={y + h / 2} y2={y + h / 2} stroke="#fff" strokeWidth="0.4" strokeDasharray="2 1.5" /> : <line key="c" y1={y + 1} y2={y + h - 1} x1={x + w / 2} x2={x + w / 2} stroke="#fff" strokeWidth="0.4" strokeDasharray="2 1.5" />);
  } else if (f.type === "field") {
    for (let xx = x + 2; xx < x + w - 1; xx += 3) lines.push(<line key={xx} x1={xx} x2={xx} y1={y + 1} y2={y + h - 1} stroke="#9bbf73" strokeWidth="0.3" />);
  } else if (f.type === "car") {
    for (let xx = x + 3; xx < x + w - 1; xx += 3) lines.push(<line key={xx} x1={xx} x2={xx} y1={y + 0.6} y2={y + Math.min(h / 2 - 0.5, 4)} stroke="#646370" strokeWidth="0.3" />);
  } else if (f.type === "sport") {
    lines.push(<rect key="c" x={x + 1.2} y={y + 1.2} width={Math.max(0, w - 2.4)} height={Math.max(0, h - 2.4)} fill="none" stroke="#c23f63" strokeWidth="0.3" />);
    lines.push(<line key="m" x1={x + w / 2} x2={x + w / 2} y1={y + 1.2} y2={y + h - 1.2} stroke="#c23f63" strokeWidth="0.3" />);
  } else if (f.type === "building") {
    for (let k = -h; k < w; k += 2.4) {
      const x1 = x + Math.max(0, k), y1 = y + Math.max(0, -k);
      const len = Math.min(w - Math.max(0, k), h - Math.max(0, -k));
      if (len > 0.5) lines.push(<line key={k} x1={x1} y1={y1 + len} x2={x1 + len} y2={y1} stroke="#b9b9c4" strokeWidth="0.22" />);
    }
  }
  return <>{lines}</>;
}

function OneMap({ label, features }: { label: string; features: MapFeature[] }) {
  return (
    <div>
      <p className="mb-1 text-center text-sm font-extrabold">{label}</p>
      <svg viewBox="-2 -2 104 80" className="w-full rounded-xl border border-line bg-white" role="img" aria-label={`${label}: ${features.filter((f) => f.label).map((f) => f.label).join(", ")}`}>
        <rect x="-1" y="-1" width="102" height="72" fill="#fff" stroke="#121117" strokeWidth="0.4" />
        {features.map((f, i) => (
          <g key={i}>
            <rect x={f.x} y={f.y} width={f.w} height={f.h} rx={f.type === "water" || f.type === "trees" ? 2.5 : f.type === "road" || f.type === "path" ? 0.3 : 0.6} fill={FILL[f.type]} stroke={f.type === "road" ? "#8d8d99" : "#121117"} strokeWidth={f.type === "road" ? 0.25 : 0.35} strokeDasharray={f.type === "path" ? "1 0.6" : undefined} />
            <Texture f={f} />
          </g>
        ))}
        {features.map((f, i) => {
          if (!f.label) return null;
          const vert = f.h > f.w * 3;
          const { fontSize, lines } = fitMapLabel(f.label, vert ? f.h : f.w, vert ? f.w : f.h, vert ? 2.4 : f.w < 14 || f.h < 5 ? 2.4 : 2.8);
          const p = {
            x: f.x + f.w / 2,
            y: f.y + f.h / 2 + 1,
            textAnchor: "middle" as const,
            fontSize,
            fontWeight: 700,
            transform: vert ? `rotate(-90 ${f.x + f.w / 2} ${f.y + f.h / 2})` : undefined,
          };
          const lh = p.fontSize * 1.1;
          const tsp = lines.map((ln, k) => (
            <tspan key={k} x={p.x} dy={k === 0 ? -((lines.length - 1) * lh) / 2 : lh}>{ln}</tspan>
          ));
          // A white halo drawn first (as its own text, so every PDF renderer shows it) keeps the label readable.
          return (
            <g key={"t" + i}>
              <text {...p} fill="#fff" stroke="#fff" strokeWidth="0.8" strokeLinejoin="round">{tsp}</text>
              <text {...p} fill="#121117">{tsp}</text>
            </g>
          );
        })}
        <g transform="translate(95 7)">
          <circle r="4.6" fill="#fff" stroke="#121117" strokeWidth="0.3" />
          <path d="M0 -3.6 L1.6 1.6 L0 0.6 L-1.6 1.6 Z" fill="#121117" />
          <text y="-5.4" textAnchor="middle" fontSize="2.8" fontWeight="800">N</text>
        </g>
        <g transform="translate(0 74)">
          <rect x="0" y="-1" width="10" height="1.4" fill="#121117" />
          <rect x="10" y="-1" width="10" height="1.4" fill="#fff" stroke="#121117" strokeWidth="0.25" />
          <text x="0" y="3.6" fontSize="2.3" fill="#121117">0</text>
          <text x="20" y="3.6" fontSize="2.3" fill="#121117" textAnchor="middle">100 m</text>
        </g>
      </svg>
    </div>
  );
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

function Maps({ v }: { v: MapVisual }) {
  return (
    <Frame title={v.title}>
      <div className={`tv-maps grid gap-4 ${v.maps.length > 1 ? "md:grid-cols-2" : ""}`}>
        {v.maps.map((m) => (
          <OneMap key={m.label} {...m} />
        ))}
      </div>
      <ul className="tv-key mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs font-bold text-mute" aria-label="Key">
        {KEY.filter((k) => v.maps.some((m) => m.features.some((f) => f.type === k.type))).map((k) => (
          <li key={k.type} className="flex items-center gap-1.5">
            <svg viewBox="0 0 20 13" width="20" height="13" aria-hidden="true">
              <rect x="0.5" y="0.5" width="19" height="12" rx="1.5" fill={FILL[k.type]} stroke={k.type === "road" ? "#8d8d99" : INK} strokeWidth="0.8" strokeDasharray={k.type === "path" ? "2 1" : undefined} />
              <Texture f={{ type: k.type, x: 0.5, y: 0.5, w: 19, h: 12 } as MapFeature} />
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
