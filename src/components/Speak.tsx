"use client";

import { useEffect, useRef, useState } from "react";

/** Read English text aloud with the browser's built-in voices (free, works offline on most phones). */
function pickVoice(accent: "en-GB" | "en-US") {
  const voices = typeof speechSynthesis !== "undefined" ? speechSynthesis.getVoices() : [];
  return voices.find((v) => v.lang === accent) ?? voices.find((v) => v.lang.startsWith("en")) ?? null;
}

export function speak(text: string, opts: { rate?: number; accent?: "en-GB" | "en-US"; onEnd?: () => void } = {}) {
  if (typeof speechSynthesis === "undefined") return false;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = opts.accent ?? "en-GB";
  u.rate = opts.rate ?? 1;
  const v = pickVoice(u.lang as "en-GB" | "en-US");
  if (v) u.voice = v;
  u.onend = () => opts.onEnd?.();
  speechSynthesis.speak(u);
  return true;
}

/** Small round button that says one word or phrase. */
export function SayButton({ text, label }: { text: string; label?: string }) {
  return (
    <button
      type="button"
      onClick={() => speak(text)}
      data-say={text}
      className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-white transition hover:bg-lime-300"
      aria-label={label ?? `Listen to "${text}"`}
      title="Listen"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 5 6 9H3v6h3l5 4V5ZM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
      </svg>
    </button>
  );
}

/** "Listen to this story" player with speed and accent controls. */
export function ListenBar({ text }: { text: string }) {
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(0.9);
  const [accent, setAccent] = useState<"en-GB" | "en-US">("en-GB");
  const [supported, setSupported] = useState(true);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    setSupported(typeof speechSynthesis !== "undefined");
    return () => {
      alive.current = false;
      if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
    };
  }, []);

  if (!supported) return null;

  function toggle() {
    if (playing) {
      speechSynthesis.cancel();
      setPlaying(false);
      return;
    }
    setPlaying(speak(text, { rate, accent, onEnd: () => alive.current && setPlaying(false) }));
  }

  return (
    <div data-listen className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-ink bg-white p-2.5 pr-4">
      <button type="button" onClick={toggle} className="btn btn-lime min-h-10 px-4" aria-pressed={playing}>
        {playing ? (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5-13-7.5Z" /></svg>
        )}
        {playing ? "Stop" : "Listen to the story"}
      </button>
      <label className="flex items-center gap-1.5 text-xs font-bold text-mute">
        Speed
        <select className="rounded-lg border border-line bg-paper px-2 py-1 text-ink" value={rate} onChange={(e) => setRate(Number(e.target.value))}>
          <option value={0.75}>Slow</option>
          <option value={0.9}>Normal</option>
          <option value={1.1}>Fast</option>
        </select>
      </label>
      <label className="flex items-center gap-1.5 text-xs font-bold text-mute">
        Accent
        <select className="rounded-lg border border-line bg-paper px-2 py-1 text-ink" value={accent} onChange={(e) => setAccent(e.target.value as "en-GB" | "en-US")}>
          <option value="en-GB">British</option>
          <option value="en-US">American</option>
        </select>
      </label>
    </div>
  );
}
