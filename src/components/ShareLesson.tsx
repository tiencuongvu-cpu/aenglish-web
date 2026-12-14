"use client";

import { useEffect, useState } from "react";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aenglish.online";

/** Share a lesson: the phone's share sheet when there is one, otherwise Copy link; plus a Facebook link. */
export default function ShareLesson({ path, title, className = "" }: { path: string; title: string; className?: string }) {
  const url = `${SITE}${path}`;
  const [native, setNative] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => setNative(typeof navigator !== "undefined" && typeof navigator.share === "function"), []);

  async function share() {
    try {
      if (native) {
        await navigator.share({ title, text: `${title} – a free English lesson on Aenglish`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setNote("Link copied!");
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
      setNote(url); // no clipboard: show the link so it can be copied by hand
    }
    setTimeout(() => setNote(null), 4000);
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <button type="button" onClick={share} className="btn-soft">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13" />
        </svg>
        {native ? "Share" : "Copy link"}
      </button>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-soft"
        aria-label="Share on Facebook (opens a new tab)"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z" />
        </svg>
        Facebook
      </a>
      {note && (
        <span className="text-sm font-bold text-lime-700 break-all" aria-live="polite">
          {note}
        </span>
      )}
    </div>
  );
}
