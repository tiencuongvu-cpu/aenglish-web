"use client";

import { useReportWebVitals } from "next/web-vitals";
import { useEffect } from "react";

/**
 * Measures how fast the site really is on visitors' own phones and computers (Vu, 2026-12-13),
 * because the live site can't be measured from outside Vietnam. Sends small anonymous timing
 * reports (no names, no IP, no page content) to /api/speed, which only writes them to the
 * server log. Remove when the speed work is finished.
 */
type Row = Record<string, string | number | boolean | null | undefined>;
const queue: Row[] = [];

function push(row: Row) {
  if (queue.length < 40) queue.push(row);
}

function flush() {
  if (!queue.length) return;
  const nav = navigator as Navigator & { connection?: { effectiveType?: string; rtt?: number; downlink?: number }; deviceMemory?: number };
  const body = JSON.stringify({
    d: {
      net: nav.connection?.effectiveType,
      rtt: nav.connection?.rtt,
      down: nav.connection?.downlink,
      cpu: nav.hardwareConcurrency,
      mem: nav.deviceMemory,
      w: window.innerWidth,
      mob: /Mobi|Android|iPhone/i.test(nav.userAgent),
    },
    r: queue.splice(0),
  });
  if (!navigator.sendBeacon?.("/api/speed", body)) fetch("/api/speed", { method: "POST", body, keepalive: true }).catch(() => {});
}

const ms = (n: number) => Math.round(n);
const seen = new Set<string>();

// Module-level so it is registered once (a new function each render would report every value again).
function onVital(m: { id: string; name: string; value: number; navigationType?: string }) {
  if (seen.has(m.id + m.value)) return;
  seen.add(m.id + m.value);
  push({ t: "vital", p: location.pathname, n: m.name, v: ms(m.value * (m.name === "CLS" ? 1000 : 1)), nt: m.navigationType });
}

export default function SpeedReport() {
  useReportWebVitals(onVital);

  // First page load, step by step.
  useEffect(() => {
    const send = () => {
      const e = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      if (!e) return;
      push({
        t: "load",
        p: location.pathname + location.search,
        dns: ms(e.domainLookupEnd - e.domainLookupStart),
        conn: ms(e.connectEnd - e.connectStart),
        wait: ms(e.responseStart - e.requestStart),
        ttfb: ms(e.responseStart),
        html: ms(e.responseEnd - e.responseStart),
        kb: Math.round((e.transferSize || 0) / 1024),
        dom: ms(e.domInteractive),
        done: ms(e.loadEventEnd || performance.now()),
      });
      const res = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
      const js = res.filter((r) => r.initiatorType === "script");
      push({ t: "assets", p: location.pathname, js: js.length, jsKb: Math.round(js.reduce((a, r) => a + (r.transferSize || 0), 0) / 1024), jsMs: ms(Math.max(0, ...js.map((r) => r.responseEnd))), cached: js.filter((r) => r.transferSize === 0).length });
    };
    if (document.readyState === "complete") setTimeout(send, 0);
    else window.addEventListener("load", () => setTimeout(send, 0), { once: true });

    const onClick = (ev: MouseEvent) => {
      const a = (ev.target as Element | null)?.closest?.("a");
      if (!a || a.origin !== location.origin || a.target || ev.metaKey || ev.ctrlKey) return;
      const from = location.pathname + location.search;
      const to = a.pathname + a.search;
      if (to === from) return;
      const start = performance.now();
      // The address changes when the new page is put on screen: time from the click until then.
      const check = () => {
        const now = performance.now();
        if (location.pathname + location.search === from) {
          if (now - start < 20000) requestAnimationFrame(check);
          return;
        }
        const shown = ms(now - start);
        // Wait for the page data to finish arriving (a loading screen may have been shown first).
        setTimeout(() => {
          // The request for this page only (not the prefetches the new page starts for its own links).
          const main = (performance.getEntriesByType("resource") as PerformanceResourceTiming[]).find((r) => {
            if (!r.name.includes("_rsc=") || r.startTime < start - 50) return false;
            const u = new URL(r.name);
            return u.pathname === a.pathname;
          });
          push({
            t: "click",
            p: to,
            shown,
            done: main ? ms(main.responseEnd - start) : null,
            wait: main ? ms(main.responseStart - main.requestStart) : null,
            kb: main ? Math.round((main.transferSize || 0) / 1024) : null,
            pre: !main,
          });
        }, 6000);
      };
      requestAnimationFrame(check);
    };
    const onHide = () => document.visibilityState === "hidden" && flush();
    document.addEventListener("click", onClick, true);
    document.addEventListener("visibilitychange", onHide);
    const timer = setInterval(flush, 15000);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("visibilitychange", onHide);
      clearInterval(timer);
    };
  }, []);

  return null;
}
