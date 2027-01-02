"use client";

import Link from "next/link";
import type { ReactNode } from "react";

/** A dashboard card with a chart. The heading opens the full report, like every mark inside. */
export function ChartCard({ title, sub, onOpen, children, className = "", side, wide = false, more = "Report" }: { title: string; /** the side buttons get their own line under the title */ wide?: boolean; sub?: string; onOpen?: () => void; children: ReactNode; className?: string; side?: ReactNode; /** the words that open the report */ more?: string }) {
  return (
    <section className={`card min-w-0 space-y-3 !p-4 ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
        <div className="min-w-0 flex-1 basis-32">
          <h3 className="font-display text-base leading-5 font-bold">{title}</h3>
          {sub && <p className="mt-0.5 text-xs text-mute">{sub}</p>}
        </div>
        {!wide && side}
        {onOpen && <button type="button" onClick={onOpen} className="rp-mark shrink-0 px-1 text-sm font-bold text-brand-600 hover:underline" aria-label={`${title}: ${more}`}>{more} ›</button>}
        {wide && side && <div className="basis-full">{side}</div>}
      </div>
      {children}
    </section>
  );
}

export function Tile({ label, value, sub, onOpen }: { label: string; value: string; sub: string; onOpen: () => void }) {
  return (
    <button type="button" onClick={onOpen} className="rp-mark group min-w-0 !rounded-xl border border-line bg-white px-3.5 py-2.5 text-left transition hover:border-ink">
      <span className="block text-xs font-bold text-ink-2">{label}</span>
      <span className="mt-0.5 block font-display text-2xl leading-7 font-extrabold">{value}</span>
      <span className="line-clamp-2 text-xs text-mute" title={sub}>{sub}</span>
    </button>
  );
}

export function Part({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <div>
        <h3 className="font-display text-base font-bold">{title}</h3>
        {note && <p className="text-sm text-mute">{note}</p>}
      </div>
      {children}
    </section>
  );
}

/** Two to four numbers in a row at the top of a report. */
export function Facts({ items }: { items: [value: string, label: string][] }) {
  return (
    <dl className="grid gap-2" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
      {items.map(([v, l]) => (
        <div key={l} className="flex flex-col-reverse justify-end rounded-xl bg-paper-2 px-3 py-2.5">
          <dt className="text-xs text-mute">{l}</dt>
          <dd className="font-display text-xl font-extrabold break-words sm:text-2xl">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export type Line = { key: string; title: string; sub?: string; value?: string; color?: string; href?: string | null; onOpen?: () => void };
/** The list under a chart: the same numbers in words, each line opening its report or page. */
export function Lines({ rows, empty = "Nothing here yet." }: { rows: Line[]; empty?: string }) {
  if (!rows.length) return <p className="text-sm text-mute">{empty}</p>;
  const cls = "flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left text-sm";
  return (
    <ul className="divide-y divide-line">
      {rows.map((r) => {
        const inner = (
          <>
            {r.color && <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: r.color }} aria-hidden="true" />}
            <span className="min-w-0 flex-1">
              <span className="block font-semibold break-words">{r.title}</span>
              {r.sub && <span className="block text-xs text-mute">{r.sub}</span>}
            </span>
            {r.value && <span className="shrink-0 font-bold tabular-nums">{r.value}</span>}
            {(r.onOpen || r.href) && <span className="shrink-0 text-mute" aria-hidden="true">›</span>}
          </>
        );
        return (
          <li key={r.key}>
            {r.onOpen ? <button type="button" onClick={r.onOpen} className={`${cls} rp-mark hover:bg-paper-2`}>{inner}</button> : r.href ? <Link href={r.href} prefetch={false} className={`${cls} hover:bg-paper-2`}>{inner}</Link> : <div className={cls}>{inner}</div>}
          </li>
        );
      })}
    </ul>
  );
}

export function Advice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-xl bg-butter-100 p-4">
      <p className="font-bold">{title}</p>
      <p className="mt-1 text-sm text-ink-2">{children}</p>
    </div>
  );
}

export function Go({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} prefetch={false} className="btn w-full sm:w-auto">{children}</Link>;
}
