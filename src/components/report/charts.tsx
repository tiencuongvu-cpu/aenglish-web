"use client";

/**
 * The chart marks of the live reports. Plain HTML and a little SVG, no chart library: every bar, dot and day
 * is a real button, so it works with a mouse, a finger and a keyboard, and it opens its own report.
 */
import type { ReactNode } from "react";

export type Tip = [strong: string, rest?: string];

/** One clickable mark with its hover text. `x` (0–100) keeps the text inside the card near the edges. */
export function Mark({ tip, onOpen, x = 50, className = "", style, children }: { tip: Tip; onOpen: () => void; x?: number; className?: string; style?: React.CSSProperties; children?: ReactNode }) {
  return (
    <button type="button" onClick={onOpen} className={`rp-mark ${className}`} style={style} aria-label={`${tip[0]}${tip[1] ? `, ${tip[1]}` : ""}. Open the report`}>
      {children}
      <span className="rp-tip" data-side={x < 34 ? "start" : x > 66 ? "end" : undefined} aria-hidden="true">
        <b className="block text-sm">{tip[0]}</b>
        {tip[1]}
      </span>
    </button>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-xl bg-paper-2 px-4 py-6 text-center text-sm text-mute">{children}</p>;
}

export function Legend({ items, line }: { items: [string, string][]; line?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-ink-2">
      {items.map(([label, color]) => (
        <li key={label} className="flex items-center gap-1.5">
          <span className={line ? "h-0.5 w-4" : "h-2.5 w-2.5 rounded-[3px]"} style={{ background: color }} aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  );
}

export type Col = { key: string; label?: string; value: number | null; text?: string; color: string; tip: Tip; onOpen: () => void };

/** Upright bars. `guide` draws a named dashed line (an average or a goal). */
export function Columns({ cols, max, height = 150, guide, ticks }: { cols: Col[]; max: number; height?: number; guide?: { at: number; name: string }; ticks?: number[] }) {
  const y = (v: number) => `${(Math.min(v, max) / max) * 100}%`;
  return (
    <div className="flex gap-2">
      {ticks && (
        <div className="relative w-7 shrink-0 text-right text-[11px] text-mute tabular-nums" style={{ height }} aria-hidden="true">
          {ticks.map((t) => <span key={t} className="absolute right-0 translate-y-1/2 leading-none" style={{ bottom: y(t) }}>{t}</span>)}
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="relative" style={{ height }}>
          {(ticks ?? [0]).map((t) => <span key={t} className="absolute inset-x-0 h-px bg-line" style={{ bottom: y(t) }} aria-hidden="true" />)}
          <div className="absolute inset-0 flex items-stretch justify-around gap-0.5">
            {cols.map((c, i) => (
              <Mark key={c.key} tip={c.tip} onOpen={c.onOpen} x={((i + 0.5) / cols.length) * 100} className="rp-track flex min-w-0 flex-1 flex-col items-center justify-end">
                {c.text && <span className="relative z-10 mb-1 rounded bg-white/90 px-0.5 text-xs leading-4 font-bold tabular-nums">{c.text}</span>}
                <span
                  className="rp-fill rp-up block w-full max-w-6 rounded-t"
                  style={{ height: c.value == null ? 3 : `max(3px, ${y(c.value)})`, background: !c.value ? "#cfcfd9" : c.color, animationDelay: `${i * 25}ms`, width: "72%" }}
                />
              </Mark>
            ))}
          </div>
          {guide && (
            <span className="pointer-events-none absolute inset-x-0 border-t-[1.5px] border-dashed border-mute" style={{ bottom: y(guide.at) }}>
              <span className="absolute right-0 bottom-0.5 rounded bg-white/90 px-1 text-[11px] font-semibold text-ink-2">{guide.name}</span>
            </span>
          )}
        </div>
        {cols.some((c) => c.label) && (
          <div className="mt-1.5 flex justify-around gap-0.5 text-center text-[11px] leading-3 text-mute" aria-hidden="true">
            {cols.map((c) => <span key={c.key} className="min-w-0 flex-1">{c.label}</span>)}
          </div>
        )}
      </div>
    </div>
  );
}

export type Bar = { key: string; label: string; value: number | null; text: string; color: string; note?: string; onOpen?: () => void };

/** Lying bars with the name above and the number at the end. Without `onOpen` a row is only read. */
export function Bars({ rows, max = 100 }: { rows: Bar[]; max?: number }) {
  return (
    <ul className="space-y-1">
      {rows.map((r, i) => {
        const inner = (
          <>
            <span className="flex items-baseline justify-between gap-3 text-sm">
              <span className="min-w-0 truncate font-semibold">{r.label}{r.note && <span className="ml-2 text-xs font-medium text-mute">{r.note}</span>}</span>
              <span className={`shrink-0 tabular-nums ${r.value == null ? "text-xs text-mute" : "font-bold"}`}>{r.text}</span>
            </span>
            <span className="mt-1 block h-2.5 overflow-hidden rounded-r-full bg-paper-2">
              <span className="rp-fill rp-right block h-full rounded-r-full" style={{ width: `${Math.min(100, ((r.value ?? 0) / max) * 100)}%`, background: r.color, animationDelay: `${i * 50}ms` }} />
            </span>
          </>
        );
        return (
          <li key={r.key}>
            {r.onOpen ? <button type="button" onClick={r.onOpen} className="rp-mark rp-track block w-full px-2 py-1 text-left hover:bg-paper-2">{inner}</button> : <div className="px-2 py-1">{inner}</div>}
          </li>
        );
      })}
    </ul>
  );
}

export type Point = { key: string; value: number; tip: Tip; onOpen: () => void };

/** A line with clickable dots, oldest on the left. */
export function DotLine({ points, min, max, color, target, ticks, height = 96, unit = "" }: { points: Point[]; min: number; max: number; color: string; target?: number; ticks: number[]; height?: number; unit?: string }) {
  const y = (v: number) => 100 - ((Math.max(min, Math.min(max, v)) - min) / (max - min)) * 100;
  const x = (i: number) => (points.length === 1 ? 50 : 3 + (i * 94) / (points.length - 1));
  return (
    <div className="flex gap-2">
      <div className="relative w-7 shrink-0 text-right text-[11px] text-mute tabular-nums" style={{ height }} aria-hidden="true">
        {ticks.map((t) => <span key={t} className="absolute right-0 -translate-y-1/2 leading-none" style={{ top: `${y(t)}%` }}>{t}{unit}</span>)}
      </div>
      <div className="relative min-w-0 flex-1" style={{ height }}>
        {ticks.map((t) => <span key={t} className="absolute inset-x-0 h-px bg-line" style={{ top: `${y(t)}%` }} aria-hidden="true" />)}
        {target != null && <span className="absolute inset-x-0 border-t-[1.5px] border-dashed border-mute" style={{ top: `${y(target)}%` }} aria-hidden="true" />}
        {points.length > 1 && (
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="rp-draw absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <polyline points={points.map((p, i) => `${x(i)},${y(p.value)}`).join(" ")} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
        )}
        {points.map((p, i) => (
          <Mark key={p.key} tip={p.tip} onOpen={p.onOpen} x={x(i)} className="!absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center !rounded-full" style={{ left: `${x(i)}%`, top: `${y(p.value)}%` }}>
            <span className={`rp-fill rp-pop block rounded-full ring-2 ring-white ${i === points.length - 1 ? "h-3.5 w-3.5" : "h-2.5 w-2.5"}`} style={{ background: color, animationDelay: `${200 + i * 40}ms` }} />
          </Mark>
        ))}
      </div>
    </div>
  );
}

/** One whole split into parts; each part is a button. */
export function Split({ parts, onOpen }: { parts: { key: string; name: string; n: number; color: string }[]; onOpen: (key: string) => void }) {
  const shown = parts.filter((p) => p.n > 0);
  const total = shown.reduce((t, p) => t + p.n, 0);
  return (
    <div className="space-y-2.5">
      <div className="flex h-7 gap-0.5">
        {shown.map((p, i) => (
          <Mark key={p.key} tip={[`${p.n} of ${total}`, p.name]} onOpen={() => onOpen(p.key)} x={shown.length === 1 ? 50 : (i / (shown.length - 1)) * 100} style={{ flex: `${p.n} 1 0`, minWidth: 8 }}>
            <span className="rp-fill rp-right block h-full w-full rounded" style={{ background: p.color }} />
          </Mark>
        ))}
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-ink-2">
        {parts.map((p) => (
          <li key={p.key} className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: p.color }} aria-hidden="true" />
            {p.name} <b className="text-ink tabular-nums">{p.n}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

const HEAT = ["#f0f0f4", "#bdc9ff", "#7d92ff", "#3d5dff", "#1b33c9"];
export const heat = (n: number, top: number) => (n <= 0 ? HEAT[0] : HEAT[Math.min(4, Math.max(1, Math.ceil((n / Math.max(1, top)) * 4)))]);

/** Weeks across, Monday to Sunday down. Darker = more. Days after `today` are left empty. */
export function Calendar({ days, today, top, tip, onOpen, weekdays = ["Mon", "", "Wed", "", "Fri", "", "Sun"], less = "Less", more = "More" }: { weekdays?: string[]; less?: string; more?: string; days: { day: string; n: number; month: string | null }[]; today: string; top: number; tip: (day: string, n: number) => Tip; onOpen: (day: string) => void }) {
  const weeks = Math.ceil(days.length / 7);
  return (
    <div>
      <div className="flex gap-1.5">
        <div className="grid shrink-0 grid-rows-7 gap-[3px] pt-4 text-[11px] leading-none text-mute" aria-hidden="true">
          {weekdays.map((d, i) => <span key={i} className="flex items-center">{d}</span>)}
        </div>
        <div className="grid min-w-0 flex-1 gap-[3px]" style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}>
          {Array.from({ length: weeks }, (_, w) => (
            <div key={w} className="grid gap-[3px]">
              <span className="h-[13px] text-[11px] leading-none whitespace-nowrap text-mute" aria-hidden="true">{days[w * 7].month}</span>
              {days.slice(w * 7, w * 7 + 7).map((d) =>
                d.day > today ? (
                  <span key={d.day} className="aspect-square max-h-4 w-full" />
                ) : (
                  <Mark key={d.day} tip={tip(d.day, d.n)} onOpen={() => onOpen(d.day)} x={((w + 0.5) / weeks) * 100} className="aspect-square max-h-4 w-full !rounded">
                    <span className={`rp-fill block h-full w-full rounded ${d.day === today ? "outline-2 -outline-offset-2 outline-ink" : ""}`} style={{ background: heat(d.n, top) }} />
                  </Mark>
                ),
              )}
            </div>
          ))}
        </div>
      </div>
      <p className="mt-2 flex items-center justify-end gap-1 text-[11px] text-mute" aria-hidden="true">
        {less} {HEAT.map((c) => <span key={c} className="h-2.5 w-2.5 rounded-[3px]" style={{ background: c }} />)} {more}
      </p>
    </div>
  );
}

/** Each student is a dot in the column of their mark or band, so the whole class shows at once. */
export function PeopleDots({ groups, onOpen }: { groups: { label: string; people: { id: string; initials: string; tip: Tip; flag?: boolean }[] }[]; onOpen: (id: string) => void }) {
  return (
    <div className="flex min-h-32 items-end">
      {groups.map((g, i) => (
        <div key={g.label} className="min-w-0 flex-1">
          <div className="flex flex-wrap-reverse content-start justify-center gap-1 border-b border-line px-0.5 pb-1.5">
            {g.people.map((p, k) => (
              <Mark key={p.id} tip={p.tip} onOpen={() => onOpen(p.id)} x={((i + 0.5) / groups.length) * 100} className="!rounded-full">
                <span className="rp-fill rp-pop relative flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-[11px] font-bold text-white" style={{ animationDelay: `${i * 40 + k * 30}ms` }}>
                  {p.initials}
                  {p.flag && <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-rose-500 ring-2 ring-white" />}
                </span>
              </Mark>
            ))}
          </div>
          <p className="h-8 pt-1 text-center text-[11px] leading-3 text-mute">{g.label}</p>
        </div>
      ))}
    </div>
  );
}
