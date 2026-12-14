"use client";

import { useEffect } from "react";

const KEY = "aenglish-views";
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|prerender|facebookexternalhit|embedly|whatsapp|telegram|zalo|curl|wget|python|node-fetch/i;

/** Today in Vietnam time, "YYYY-MM-DD" (lesson views are counted per Vietnam day). */
const vnDay = () => new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);

/**
 * Counts one view of a live lesson: at most once per browser, per lesson, per Vietnam day
 * (remembered in localStorage). Bots, link previews and pre-rendered pages nobody looked at are skipped.
 * Sends only the lesson's address: no name, no IP address is stored (see /api/views).
 */
export default function ViewBeacon({ slug }: { slug: string }) {
  useEffect(() => {
    if (navigator.webdriver || BOT.test(navigator.userAgent)) return;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const send = () => {
      const day = vnDay();
      let seen: { day: string; slugs: string[] };
      try {
        const old = JSON.parse(localStorage.getItem(KEY) ?? "null") as { day?: string; slugs?: string[] } | null;
        seen = old?.day === day && Array.isArray(old.slugs) ? { day, slugs: old.slugs } : { day, slugs: [] };
        if (seen.slugs.includes(slug)) return;
        seen.slugs = [...seen.slugs, slug].slice(-300);
        localStorage.setItem(KEY, JSON.stringify(seen));
      } catch {
        return; // no storage: we could not stop it counting twice, so we don't count it
      }
      fetch("/api/views", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
        keepalive: true,
      }).catch(() => {});
    };

    // Wait until the page is really on screen for a moment (not a background tab or a pre-render).
    const start = () => {
      if (document.visibilityState !== "visible") return;
      document.removeEventListener("visibilitychange", start);
      timer = setTimeout(send, 1500);
    };
    document.addEventListener("visibilitychange", start);
    start();
    return () => {
      document.removeEventListener("visibilitychange", start);
      if (timer) clearTimeout(timer);
    };
  }, [slug]);
  return null;
}
