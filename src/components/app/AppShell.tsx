"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BUILD, isBusyPage } from "@/lib/mobile-app";
import { catchInstallPrompt, inApp } from "./install";

const CHECK_EVERY = 15 * 60_000; // while the app is open
const MIN_GAP = 5 * 60_000; // when the app comes back to the front
const LATER = 4 * 3_600_000; // after "Later"

/**
 * Runs on every page but only does something inside the installed app (Android, iPhone, iPad, Mac, Windows):
 * asks the server now and then which build is live and, when the website has been updated since this app was
 * opened, offers an Update button. It never reloads by itself, so nobody loses an answer they are writing.
 */
export default function AppShell() {
  const path = usePathname();
  const [update, setUpdate] = useState(false);
  const [busy, setBusy] = useState(false);
  const last = useRef(0);
  const quietUntil = useRef(0);

  useEffect(() => catchInstallPrompt(), []);

  // Keeps the opening screen on the device (public/app-start-sw.js); its scope is /start only.
  useEffect(() => {
    if (inApp() && "serviceWorker" in navigator) navigator.serviceWorker.register("/app-start-sw.js", { scope: "/start" }).catch(() => {});
  }, []);

  useEffect(() => {
    if (!inApp() || !BUILD) return;
    const check = async (gap: number) => {
      const now = Date.now();
      if (document.visibilityState !== "visible" || now - last.current < gap || now < quietUntil.current) return;
      last.current = now;
      try {
        const res = await fetch("/api/version", { cache: "no-store" });
        if (!res.ok) return;
        const { build } = (await res.json()) as { build?: string };
        if (build) setUpdate(build !== BUILD);
      } catch {
        /* offline or the site is restarting: try again next time */
      }
    };
    void check(0);
    const onShow = () => void check(MIN_GAP);
    const timer = setInterval(() => void check(CHECK_EVERY - 1000), CHECK_EVERY);
    document.addEventListener("visibilitychange", onShow);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onShow);
    };
  }, []);

  if (!update || isBusyPage(path)) return null;
  const t = path.startsWith("/andsat")
    ? { title: "ADSAT vừa có bản mới", note: "Chỉ mất một giây. Hãy lưu bài trước.", later: "Để sau", go: "Cập nhật", going: "Đang cập nhật…" }
    : { title: "A new version of Aenglish is ready", note: "It takes a second. Send or save your work first.", later: "Later", go: "Update", going: "Updating…" };
  return (
    <div role="status" data-app-update className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-md flex-wrap items-center gap-3 rounded-2xl border-2 border-ink bg-white p-4 shadow-[0_16px_40px_-12px_rgba(18,17,23,0.45)]">
      <div className="min-w-48 flex-1">
        <p className="font-extrabold">{t.title}</p>
        <p className="text-sm text-mute">{t.note}</p>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          className="btn-soft min-h-11"
          onClick={() => {
            quietUntil.current = Date.now() + LATER;
            setUpdate(false);
          }}
        >
          {t.later}
        </button>
        <button
          type="button"
          className="btn btn-accent"
          disabled={busy}
          onClick={() => {
            setBusy(true);
            window.location.reload();
          }}
        >
          {busy ? t.going : t.go}
        </button>
      </div>
    </div>
  );
}
