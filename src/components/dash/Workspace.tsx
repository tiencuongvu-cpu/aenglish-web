"use client";

/**
 * The frame of every dashboard (Vu, 2 Jan 2027): like a good business system, one part of the work on the screen
 * at a time, and a menu that shows every other part with its count. All parts arrive with the page, so changing
 * part is instant. The open part is in the address (#tasks): links from other pages and emails to anything
 * inside a part still work, and Back goes to the part before.
 */
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

export type Section = { id: string; label: string; vi?: string; icon: string; badge?: number | string | null; body: ReactNode };
export type PageLink = { href: string; label: string; icon: string; badge?: number | null; active?: boolean };

/** The part that holds the address's target: the part itself, something inside it, or the charts for a report. */
function target(hash: string): { section: string; inside: HTMLElement | null } | null {
  let id = hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {}
  if (!id) return null;
  const el = id.startsWith("report=") ? document.querySelector<HTMLElement>(id.startsWith("report=rec.") ? '[data-live-report="rec"]' : '[data-live-report]:not([data-live-report="rec"])') : document.getElementById(id);
  const part = el?.closest<HTMLElement>("[data-part]");
  return part ? { section: part.dataset.part!, inside: el === part || id.startsWith("report=") ? null : el } : null;
}

const useEarly = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function Workspace({ head, pages = [], sections, label, side = true }: { head?: ReactNode; pages?: PageLink[]; sections: Section[]; label: string; /** false: the parts in a row above, for pages that already have a menu at the side. */ side?: boolean }) {
  const [now, setNow] = useState<string | undefined>(sections[0]?.id);
  const top = useRef<HTMLDivElement>(null);
  const shown = sections.some((s) => s.id === now) ? now : sections[0]?.id;

  const follow = useCallback((first?: boolean) => {
    const t = target(location.hash);
    if (!t) {
      if (!location.hash) setNow(undefined);
      return;
    }
    setNow(t.section);
    if (t.inside || first) setTimeout(() => {
      const fold = t.inside?.closest("details");
      if (fold) fold.open = true;
      t.inside?.scrollIntoView({ block: "start" });
    }, 60);
  }, []);
  useEarly(() => {
    follow(true);
    const moved = () => follow();
    // next/link changes the address without an event, so a press on a link to a part is followed here.
    const pressed = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href*="#"]');
      if (a && a.pathname === location.pathname && a.search === location.search && !e.metaKey && !e.ctrlKey) setTimeout(moved, 30);
    };
    window.addEventListener("hashchange", moved);
    window.addEventListener("popstate", moved);
    document.addEventListener("click", pressed);
    return () => {
      window.removeEventListener("hashchange", moved);
      window.removeEventListener("popstate", moved);
      document.removeEventListener("click", pressed);
    };
  }, [follow]);

  // On a phone the menu is a row: keep the open part in sight.
  useEffect(() => {
    for (const row of top.current?.querySelectorAll<HTMLElement>("nav .dash-row") ?? []) {
      const on = row.querySelector<HTMLElement>(":scope > li > [aria-current]");
      if (on && row.scrollWidth > row.clientWidth) row.scrollLeft += on.getBoundingClientRect().left - row.getBoundingClientRect().left - 16;
    }
  }, [shown]);

  function go(e: React.MouseEvent, id: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    e.stopPropagation();
    if (id !== shown) history.pushState(null, "", `#${id}`);
    setNow(id);
    const y = (top.current?.getBoundingClientRect().top ?? 0) + window.scrollY - 80;
    if (window.scrollY > y) window.scrollTo({ top: Math.max(0, y) });
  }

  const parts = (
    <ul className="dash-row" aria-label={label}>
      {sections.map((s) => (
        <li key={s.id} className="shrink-0">
          <a href={`#${s.id}`} onClick={(e) => go(e, s.id)} aria-current={shown === s.id ? "true" : undefined} className="dash-item" data-go={s.id}>
            <span aria-hidden="true">{s.icon}</span>
            <span className="min-w-0 flex-1">{s.label}{s.vi && <span lang="vi" className="block text-xs font-medium opacity-80">{s.vi}</span>}</span>
            {!!s.badge && <span className="dash-badge">{s.badge}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
  const open = pages.findIndex((p) => p.active);
  return (
    <div className="dash space-y-4">
      {head && side && <div className="space-y-3">{head}</div>}
      <div ref={top} className={side ? "grid grid-cols-1 gap-4 lg:grid-cols-[196px_minmax(0,1fr)] lg:gap-6" : "space-y-4"}>
        <nav aria-label={label} className={side ? "min-w-0 space-y-2 lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:self-start lg:overflow-y-auto" : "flex min-w-0 flex-wrap items-center gap-x-6 gap-y-2"} data-side={side || undefined}>
          {!side && <div>{head}</div>}
          {pages.length > 0 && (
            <ul className="dash-row dash-pages">
              {pages.map((p, i) => (
                <li key={p.href} className="shrink-0">
                  <Link href={p.href} aria-current={p.active ? "page" : undefined} className="dash-page">
                    <span aria-hidden="true">{p.icon}</span>
                    <span className="flex-1">{p.label}</span>
                    {!!p.badge && <span className="dash-badge">{p.badge}</span>}
                  </Link>
                  {/* On a computer the parts of the open page sit under its name. */}
                  {side && i === open && sections.length > 1 && <div className="dash-under">{parts}</div>}
                </li>
              ))}
            </ul>
          )}
          {sections.length > 1 && <div className={side && open >= 0 ? "min-w-0 lg:hidden" : "max-w-full min-w-0"}>{parts}</div>}
        </nav>
        <div className="min-w-0">
          {sections.map((s) => (
            <div key={s.id} id={s.id} data-part={s.id} hidden={shown !== s.id} className="dash-part">{s.body}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** A number at the top of a dashboard: what it is, how much, and one line that explains it. Opens its page or part. */
export function Kpi({ label, value, sub, href, tone = "" }: { label: string; value: ReactNode; sub?: ReactNode; href: string; tone?: "warn" | "" }) {
  return (
    <Link href={href} className={`min-w-0 rounded-xl border bg-white px-3.5 py-2.5 transition hover:border-ink ${tone === "warn" ? "border-tang-500" : "border-line"}`}>
      <span className="block truncate text-xs font-bold text-ink-2">{label}</span>
      <span className="mt-0.5 block font-display text-2xl leading-7 font-extrabold break-words">{value}</span>
      {sub && <span className="block truncate text-xs text-mute">{sub}</span>}
    </Link>
  );
}
