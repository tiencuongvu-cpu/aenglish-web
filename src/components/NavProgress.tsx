"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * A thin bar at the top that answers every tap on a link or search form at once, until the new page is
 * there. Without it a tap showed nothing while the server prepared the page (0.3–1 s), so people pressed
 * again. It works straight on the DOM: no React redraw, nothing to download later.
 */
const GIVE_UP_MS = 12_000;

export default function NavProgress() {
  const bar = useRef<HTMLDivElement>(null);
  const pressed = useRef<Element | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const path = usePathname();
  const search = useSearchParams();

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

  return <div ref={bar} className="nav-progress" aria-hidden="true" />;
}
