import type { PlanShape, PlanSpec } from "@/lib/ielts-tests/types";

/**
 * Map or plan for IELTS labelling questions, drawn the way exam papers draw them:
 * plain outlines, a few named places, circled letters on the places to find,
 * roads and paths, entrances and a north arrow. Pure SVG, so it scales on phones.
 * `Diagram` (below) uses the same drawing for "Label the diagram" questions: black outlines on
 * white, thin lines, named parts and leader lines to boxed question numbers, as on the exam paper.
 */

const FILL: Record<NonNullable<PlanShape["look"]>, string> = {
  building: "#ffffff",
  room: "#ffffff",
  green: "#e6f2df",
  field: "#f1f5e4",
  water: "#dcecf7",
  parking: "#f3f1ec",
  part: "#ffffff",
  solid: "#d9d6cf",
};
const INK = "#1d1b17";

function wrap(text: string, width: number, size: number): string[] {
  const max = Math.max(4, Math.floor(width / (size * 0.56)));
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if (!cur) cur = w;
    else if ((cur + " " + w).length <= max) cur += " " + w;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function Shape({ s, id }: { s: PlanShape; id: string }) {
  const look = s.look ?? "building";
  const cx = s.x + s.w / 2;
  const cy = s.y + s.h / 2;
  const size = 12;
  const lines = s.name ? wrap(s.name, s.w - 8, size) : [];
  const round = look === "green" || look === "field" || look === "water" ? 10 : look === "part" || look === "solid" ? 0 : 2;
  const stroke = look === "building" || look === "room" ? 1.8 : look === "part" || look === "solid" ? 1.5 : 1.2;
  const outline = (fill: string, withStroke: boolean) =>
    s.shape === "ellipse" ? (
      <ellipse cx={cx} cy={cy} rx={s.w / 2} ry={s.h / 2} fill={fill} stroke={withStroke ? INK : "none"} strokeWidth={stroke} />
    ) : (
      <rect x={s.x} y={s.y} width={s.w} height={s.h} rx={round} fill={fill} stroke={withStroke ? INK : "none"} strokeWidth={stroke} />
    );
  return (
    <g>
      {outline(FILL[look], true)}
      {look === "green" && outline(`url(#${id}-trees)`, false)}
      {look === "water" && outline(`url(#${id}-waves)`, false)}
      {look === "parking" && !s.name && !s.key && (
        <text x={cx} y={cy + 6} textAnchor="middle" fontSize={18} fontWeight={800} fill="#1d1b17">P</text>
      )}
      {s.key && (
        <g>
          <circle cx={cx} cy={cy} r={12} fill="#ffffff" stroke="#1d1b17" strokeWidth={2} />
          <text x={cx} y={cy + 5} textAnchor="middle" fontSize={14} fontWeight={800} fill="#1d1b17">{s.key}</text>
        </g>
      )}
      {lines.length > 0 && (
        <text textAnchor="middle" fontSize={size} fontWeight={600} fill="#1d1b17" stroke="#ffffff" strokeWidth={3} paintOrder="stroke">
          {lines.map((l, i) => (
            <tspan key={i} x={cx} y={cy + (i - (lines.length - 1) / 2) * (size + 2) + 4}>{l}</tspan>
          ))}
        </text>
      )}
    </g>
  );
}

function Drawing({ plan, id, diagram }: { plan: PlanSpec; id: string; diagram: boolean }) {
  return (
    <>
      <defs>
        <pattern id={`${id}-trees`} width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="7" r="3" fill="none" stroke="#5c8a4a" strokeWidth="1" />
          <circle cx="17" cy="17" r="3" fill="none" stroke="#5c8a4a" strokeWidth="1" />
        </pattern>
        <pattern id={`${id}-waves`} width="24" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 6 q6 -4 12 0 t12 0" fill="none" stroke="#6f9cc0" strokeWidth="1" />
        </pattern>
      </defs>
      {diagram ? <rect x={0} y={0} width={plan.w} height={plan.h} fill="#ffffff" /> : <rect x={0} y={0} width={plan.w} height={plan.h} fill="#fbfaf6" stroke={INK} strokeWidth={1.2} />}
      {(plan.roads ?? []).map((r, i) => (
        <g key={i}>
          <path d={r.d} fill="none" stroke={INK} strokeWidth={r.wide ? 26 : 14} strokeLinecap="round" strokeLinejoin="round" />
          <path d={r.d} fill="none" stroke="#ffffff" strokeWidth={r.wide ? 23 : 11} strokeLinecap="round" strokeLinejoin="round" />
          {r.wide && <path d={r.d} fill="none" stroke="#9a968c" strokeWidth={1} strokeDasharray="8 7" />}
        </g>
      ))}
      {(plan.roads ?? []).map((r, i) =>
        r.name && r.x !== undefined && r.y !== undefined ? (
          <text key={`n${i}`} x={r.x} y={r.y} textAnchor="middle" fontSize={11} fontStyle="italic" fill="#4a463e" transform={r.angle ? `rotate(${r.angle} ${r.x} ${r.y})` : undefined}>
            {r.name}
          </text>
        ) : null,
      )}
      {plan.shapes.map((s, i) => <Shape key={i} s={s} id={id} />)}
      {(plan.paths ?? []).map((p, i) => (
        <path key={`p${i}`} d={p.d} fill="none" stroke={INK} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={p.dashed ? "5 4" : undefined} />
      ))}
      {(plan.marks ?? []).map((m, i) => (
        <g key={i}>
          <path d={`M${m.x - 7} ${m.y + 6} L${m.x} ${m.y - 8} L${m.x + 7} ${m.y + 6} Z`} fill={INK} />
          <text x={m.x} y={m.y + 20} textAnchor="middle" fontSize={11} fontWeight={700} fill={INK} stroke="#ffffff" strokeWidth={3} paintOrder="stroke">{m.text}</text>
        </g>
      ))}
      {(plan.captions ?? []).map((c, i) => (
        <g key={`c${i}`}>
          <line x1={c.x} y1={c.y} x2={c.tx} y2={c.ty} stroke={INK} strokeWidth={0.9} />
          <circle cx={c.x} cy={c.y} r={1.8} fill={INK} />
          <text x={c.tx + (c.tx >= c.x ? 3 : -3)} y={c.ty + 4} textAnchor={c.tx >= c.x ? "start" : "end"} fontSize={12} fill={INK} stroke="#ffffff" strokeWidth={3} paintOrder="stroke">{c.text}</text>
        </g>
      ))}
      {(plan.labels ?? []).map((l) => {
        const w = l.n >= 10 ? 26 : 20;
        return (
          <g key={`l${l.n}`}>
            <line x1={l.x} y1={l.y} x2={l.tx} y2={l.ty} stroke={INK} strokeWidth={0.9} />
            <circle cx={l.x} cy={l.y} r={1.8} fill={INK} />
            <rect x={l.tx - w / 2} y={l.ty - 10} width={w} height={20} fill="#ffffff" stroke={INK} strokeWidth={1.4} />
            <text x={l.tx} y={l.ty + 4.5} textAnchor="middle" fontSize={13} fontWeight={800} fill={INK}>{l.n}</text>
          </g>
        );
      })}
      {(diagram ? plan.north === true : plan.north !== false) && (
        <g transform={`translate(${plan.w - 22} 26)`}>
          <path d="M0 -16 L7 6 L0 1 L-7 6 Z" fill={INK} />
          <text x={0} y={-20} textAnchor="middle" fontSize={11} fontWeight={800} fill={INK}>N</text>
        </g>
      )}
    </>
  );
}

export default function PlanMap({ plan, id = "plan" }: { plan: PlanSpec; id?: string }) {
  const pad = 6;
  return (
    <figure className="rounded-2xl border-2 border-ink bg-white p-2">
      <figcaption className="mb-1 text-center text-[length:calc(14px*var(--ts,1))] font-extrabold">{plan.title}</figcaption>
      <svg viewBox={`${-pad} ${-pad} ${plan.w + pad * 2} ${plan.h + pad * 2}`} className="h-auto w-full" role="img" aria-label={`Map: ${plan.title}`}>
        <Drawing plan={plan} id={id} diagram={false} />
      </svg>
    </figure>
  );
}

/** "Label the diagram below": the drawing with numbered boxes for the blanks, which are typed in the lines under it. */
export function Diagram({ plan, id = "diagram" }: { plan: PlanSpec; id?: string }) {
  const pad = 6;
  const ns = (plan.labels ?? []).map((l) => l.n).sort((a, b) => a - b);
  return (
    <figure className="rounded-2xl border-2 border-ink bg-white p-2">
      <figcaption className="mb-1 text-center text-[length:calc(14px*var(--ts,1))] font-extrabold">{plan.title}</figcaption>
      <svg viewBox={`${-pad} ${-pad} ${plan.w + pad * 2} ${plan.h + pad * 2}`} className="mx-auto h-auto w-full max-w-2xl" role="img" aria-label={`Diagram: ${plan.title}${ns.length ? `, with blanks for questions ${ns.join(", ")}` : ""}`}>
        <Drawing plan={plan} id={id} diagram />
      </svg>
    </figure>
  );
}
