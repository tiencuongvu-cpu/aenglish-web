"use client";

/**
 * Contents of an online book, on every page of it: a list beside the page on a computer, a "Contents" button
 * with a side sheet on a phone. Under the open page it lists that page's own parts and marks the one being read.
 */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Toc, TocLink } from "@/lib/book/toc";

type Head = { id: string; label: string; depth: number };

/** What counts as a heading in the printed book's parts, biggest first. */
const RANKS: string[] = [
  ".bk-unit-title, .bk-ch-title-plain",
  ".bk-sec",
  ".bk-h3, .cb-script-head",
  ".bk-unit > .bk-panel > .bk-panel-h, .bk-sample-head",
];

const labelOf = (e: HTMLElement) => {
  const inner = e.querySelector<HTMLElement>(".bk-sec-title, .bk-sample-tag, :scope > .bk-panel-icon + span");
  return (e.dataset.toc || inner?.textContent || e.textContent || "").replace(/\s+/g, " ").trim();
};

/** Reads the headings of the open page and gives an id to those without one. */
function readHeads(): Head[] {
  const all = [...document.querySelectorAll<HTMLElement>(RANKS.map((r) => r.split(", ").map((s) => `.bkw .bk-sheet ${s}`).join(", ")).join(", "))].map((e) => ({ e, rank: RANKS.findIndex((r) => e.matches(r)) }));
  // One big title is the page's own name, so it is not a part of the page.
  const many = all.filter((x) => x.rank === 0).length > 1;
  const list = all.filter((x) => many || x.rank > 0);
  const found = [...new Set(list.map((x) => x.rank))].sort();
  // The coloured boxes ("The plan", "Model answer") count only on pages that have no other parts.
  const ranks = (found.some((r) => r < 3) ? found.filter((r) => r < 3) : found).slice(0, 2);
  const used = new Set<string>();
  return list
    .filter((x) => ranks.includes(x.rank))
    .map(({ e, rank }) => {
      const label = labelOf(e);
      const holder = rank === 0 ? (e.closest<HTMLElement>(".bk-unit-head[id]") ?? e) : e;
      if (!holder.id) {
        const base = `part-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "x"}`;
        let id = base;
        for (let n = 2; document.getElementById(id) || used.has(id); n++) id = `${base}-${n}`;
        holder.id = id;
      }
      used.add(holder.id);
      return { id: holder.id, label, depth: ranks.indexOf(rank) };
    })
    .filter((h) => h.label);
}

export default function BookToc({ toc }: { toc: Toc }) {
  const [heads, setHeads] = useState<Head[]>([]);
  const [now, setNow] = useState("");
  const sheet = useRef<HTMLDialogElement>(null);
  const side = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = readHeads();
    setHeads(list);
    // A link to a part that had no id until now, or that arrived after the browser had looked for it.
    const target = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    if (target && Math.abs(target.getBoundingClientRect().top - 120) > 120) target.scrollIntoView({ behavior: "instant" });
    let frame = 0;
    const look = () => {
      frame = 0;
      let at = "";
      for (const h of list) {
        const e = document.getElementById(h.id);
        if (e && e.getBoundingClientRect().top < 160) at = h.id;
      }
      setNow(at);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(look);
    };
    look();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Keep the line of the part being read in view inside the list, without moving the page.
  useEffect(() => {
    const box = side.current;
    const line = box?.querySelector<HTMLElement>("[aria-current='location']") ?? box?.querySelector<HTMLElement>("[aria-current='page']");
    if (!box || !line) return;
    const a = line.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    if (a.top < b.top + 40 || a.bottom > b.bottom - 40) box.scrollTop += a.top - b.top - b.height / 3;
  }, [now, heads]);

  const open = () => {
    const d = sheet.current;
    if (!d) return;
    d.showModal();
    (d.querySelector("[aria-current='location']") ?? d.querySelector("[aria-current='page']"))?.scrollIntoView({ block: "center", behavior: "instant" });
  };
  const close = () => sheet.current?.close();

  const group = heads.findLastIndex((h, i) => h.depth === 0 && i <= heads.findIndex((x) => x.id === now));
  const inPage = heads.length > 1 && (
    <ul className="mt-1 mb-2 ml-3 border-l-2 border-line" data-toc-page>
      {heads.map((h, i) => {
        // Long pages: the small parts show only under the big part being read.
        if (h.depth > 0 && heads[0].depth === 0 && heads.slice(0, i).findLastIndex((x) => x.depth === 0) !== group) return null;
        return (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              onClick={close}
              aria-current={h.id === now ? "location" : undefined}
              className={`-ml-0.5 block border-l-2 py-1.5 pr-2 leading-snug ${h.depth ? "pl-6 text-[13px]" : "pl-3 text-sm"} ${h.id === now ? "border-tang-500 font-bold text-ink" : "border-transparent text-ink-2 hover:text-brand-600"}`}
            >
              {h.label}
            </a>
          </li>
        );
      })}
    </ul>
  );

  const line = (x: TocLink, small = false) => (
    <Link
      href={x.href}
      prefetch={false}
      onClick={close}
      aria-current={x.here ? "page" : undefined}
      className={`flex gap-2 rounded-lg px-2 py-1.5 leading-snug ${small ? "text-[13px]" : "text-sm font-semibold"} ${x.here ? "bg-brand-600 font-bold text-white" : "hover:bg-paper-2"}`}
    >
      {x.code && <span className={`shrink-0 font-bold ${small ? "min-w-12" : "min-w-6"} ${x.here ? "" : "text-brand-600"}`}>{x.code}</span>}
      <span>{x.label}</span>
    </Link>
  );

  const list = (
    <>
      <Link href={toc.href} prefetch={false} onClick={close} className="block px-2 font-display text-lg leading-tight font-bold hover:text-brand-600">
        {toc.title}
      </Link>
      {toc.groups.map((g, i) => (
        <div key={i} className="mt-3">
          {g.title && <p className="px-2 pb-1 text-xs font-extrabold text-mute">{g.title}</p>}
          <ul>
            {g.items.map((it) => (
              <li key={it.href}>
                {line(it)}
                {it.here && inPage}
                {it.subs && (
                  <ul className="mb-2 ml-3 border-l-2 border-line pl-1">
                    {it.subs.map((s) => (
                      <li key={s.href}>
                        {line(s, true)}
                        {s.here && inPage}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );

  return (
    <div className="print:hidden" data-book-toc>
      <nav aria-label="Contents" className="sticky top-20 hidden xl:block">
        <div ref={side} className="max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-3xl border border-line bg-white px-3 py-4" style={{ scrollbarWidth: "thin" }}>
          {list}
        </div>
      </nav>
      <button type="button" onClick={open} className="fixed bottom-4 left-4 z-40 flex min-h-12 items-center gap-2 rounded-full border-2 border-ink bg-tang-500 px-4 font-bold shadow-[2px_2px_0_var(--color-ink)] sm:bottom-6 sm:left-6 xl:hidden" aria-haspopup="dialog">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M2 4h.01M6 4h10M2 9h.01M6 9h10M2 14h.01M6 14h10" />
        </svg>
        Contents
      </button>
      <dialog
        ref={sheet}
        aria-label="Contents"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-0 h-dvh max-h-dvh w-[min(22rem,88vw)] max-w-none border-r-2 border-ink bg-white p-0 backdrop:bg-ink/50 xl:hidden"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line px-4 pt-[calc(env(safe-area-inset-top)+0.5rem)] pb-2">
            <p className="font-display text-xl font-bold">Contents</p>
            <button type="button" onClick={close} className="btn-soft">
              Close
            </button>
          </div>
          <nav aria-label="Contents" className="flex-1 overflow-y-auto overscroll-contain px-3 pt-3 pb-[calc(env(safe-area-inset-bottom)+1.5rem)]">
            {list}
          </nav>
        </div>
      </dialog>
    </div>
  );
}
