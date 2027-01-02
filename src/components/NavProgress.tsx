"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * A thin bar at the top that answers every tap on a link or search form at once, until the new page is
 * there. Without it a tap showed nothing while the server prepared the page (0.3–1 s), so people pressed
 * again. It works straight on the DOM: no React redraw, nothing to download later.
 */
const GIVE_UP_MS = 12_000;

/**
 * Next.js 15 sometimes parks a page change for good: the new page has arrived, but React never draws it, so the
 * tap seems to do nothing (measured on 2 Jan 2027: almost half of the taps between pages of the same area, such as
 * the My dashboard tabs, Admin and Writing). Any ordinary state change makes React look at parked work again, so
 * after each answer from the server this small component changes its own state a few times. The gaps grow, so a
 * slow phone that is busy drawing a big page is never interrupted again and again.
 */
const WAKE_AFTER_MS = [60, 300, 1000, 2500, 5000];
/** Lessons and course pages are ready-made, so they can be fetched while the finger is still on the link. */
const READY_MADE = /^\/(library|courses|ielts\/learn)\/[\w/-]+$/;
const HOVER_MS = 80;

export default function NavProgress() {
  const bar = useRef<HTMLDivElement>(null);
  const pressed = useRef<Element | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const path = usePathname();
  const search = useSearchParams();
  const router = useRouter();
  const [, wake] = useState(0);

  const stop = useRef(() => {
    if (timer.current) clearTimeout(timer.current);
    pressed.current?.removeAttribute("data-opening");
    pressed.current = null;
    if (bar.current?.dataset.state === "on") bar.current.dataset.state = "done";
  });

  useEffect(() => {
    stop.current();
  }, [path, search]);

  useEffect(() => {
    const start = (el: Element) => {
      stop.current();
      pressed.current = el;
      el.setAttribute("data-opening", "");
      if (bar.current) bar.current.dataset.state = "on";
      timer.current = setTimeout(stop.current, GIVE_UP_MS);
    };
    /** Another page of this site (not a file, not a jump on the same page). */
    const opensPage = (href: string) => {
      const u = new URL(href, location.href);
      if (u.origin !== location.origin || /\.\w{2,5}$|^\/api\/|\/(file|csv|export|book)(\/|$)/.test(u.pathname)) return false;
      return u.pathname !== location.pathname || u.search !== location.search;
    };
    const click = (e: MouseEvent) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.hasAttribute("download") || (a.target && a.target !== "_self") || !opensPage(a.href)) return;
      start(a);
    };
    const submit = (e: SubmitEvent) => {
      const f = e.target as HTMLFormElement;
      // getAttribute: a field named "action" or "method" would hide the property.
      if ((f.getAttribute("method") ?? "get").toLowerCase() !== "get" || !f.getAttribute("action")?.startsWith("/")) return;
      const q = new URLSearchParams([...new FormData(f)].map(([k, v]) => [k, String(v)]));
      if (opensPage(`${f.getAttribute("action")}?${q}`)) start(e.submitter ?? f);
    };
    const back = () => stop.current();
    document.addEventListener("click", click, true);
    document.addEventListener("submit", submit, true);
    window.addEventListener("pageshow", back);
    return () => {
      document.removeEventListener("click", click, true);
      document.removeEventListener("submit", submit, true);
      window.removeEventListener("pageshow", back);
    };
  }, []);

  // Wake a parked page change (see WAKE_AFTER_MS): after every page or form answer, and every code file, that arrives.
  useEffect(() => {
    let timers: ReturnType<typeof setTimeout>[] = [];
    const later = () => {
      timers.forEach(clearTimeout);
      timers = WAKE_AFTER_MS.map((ms) => setTimeout(() => wake((n) => n + 1), ms));
    };
    const click = () => later(); // pages already fetched in advance send nothing when they open
    document.addEventListener("click", click);
    let seen: PerformanceObserver | null = null;
    if (typeof PerformanceObserver !== "undefined") {
      seen = new PerformanceObserver((list) => {
        const ours = (e: PerformanceResourceTiming) =>
          e.name.startsWith(location.origin) && (e.initiatorType === "fetch" ? !/\/api\/|\.\w{2,5}$/.test(e.name) : e.name.includes("/_next/static/chunks/"));
        if ((list.getEntries() as PerformanceResourceTiming[]).some(ours)) later();
      });
      seen.observe({ type: "resource" });
    }
    return () => {
      timers.forEach(clearTimeout);
      document.removeEventListener("click", click);
      seen?.disconnect();
    };
  }, []);

  // Long lists of lessons don't fetch every page in advance; fetch the one under the mouse or finger.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const fetchAhead = (e: PointerEvent) => {
      clearTimeout(timer);
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.origin !== location.origin || a.target === "_blank" || a.pathname === location.pathname || !READY_MADE.test(a.pathname)) return;
      timer = setTimeout(() => router.prefetch(a.pathname + a.search), e.type === "pointerdown" ? 0 : HOVER_MS);
    };
    document.addEventListener("pointerover", fetchAhead, { passive: true });
    document.addEventListener("pointerdown", fetchAhead, { passive: true });
    return () => {
      clearTimeout(timer);
      document.removeEventListener("pointerover", fetchAhead);
      document.removeEventListener("pointerdown", fetchAhead);
    };
  }, [router]);

  return <div ref={bar} className="nav-progress" aria-hidden="true" />;
}
