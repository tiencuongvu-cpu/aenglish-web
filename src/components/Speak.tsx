"use client";

import { useEffect, useRef, useState } from "react";

/** Read English text aloud with the browser's built-in voices (free, works offline on most phones). */
function pickVoice(accent: string) {
  const voices = typeof speechSynthesis !== "undefined" ? speechSynthesis.getVoices() : [];
  const en = voices.filter((v) => /^en[-_]/i.test(v.lang));
  const same = en.filter((v) => v.lang.replace("_", "-").toLowerCase() === accent.toLowerCase());
  // prefer natural-sounding voices when the device has them
  const nice = (list: SpeechSynthesisVoice[]) => list.find((v) => /natural|neural|google|samantha|daniel|serena|libby|sonia|aria|jenny/i.test(v.name)) ?? list[0];
  return nice(same) ?? nice(en) ?? null;
}

// Chrome loads its voice list a moment after the page opens; ask early so it is ready for the first click.
if (typeof window !== "undefined" && typeof speechSynthesis !== "undefined") {
  speechSynthesis.getVoices();
  speechSynthesis.addEventListener?.("voiceschanged", () => speechSynthesis.getVoices());
}

/** Split long text into sentence-sized pieces: Chrome stops reading a single utterance after about 15 seconds. */
export function chunkText(text: string, max = 220) {
  const clean = text.replace(/[*_#>`]/g, "").replace(/\s+/g, " ").trim();
  const sentences = clean.match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) ?? [clean];
  const out: string[] = [];
  for (const raw of sentences) {
    const s = raw.trim();
    if (!s) continue;
    if (s.length <= max) out.push(s);
    else {
      let cur = "";
      for (const part of s.split(/(?<=[,;:])\s+/)) {
        if ((cur + " " + part).trim().length > max && cur) {
          out.push(cur.trim());
          cur = part;
        } else cur = `${cur} ${part}`;
      }
      if (cur.trim()) out.push(cur.trim());
    }
  }
  return out;
}

export function speak(text: string, opts: { rate?: number; pitch?: number; accent?: "en-GB" | "en-US"; onEnd?: () => void } = {}) {
  if (typeof speechSynthesis === "undefined" || typeof SpeechSynthesisUtterance === "undefined") return false;
  speechSynthesis.cancel();
  const parts = chunkText(text);
  if (!parts.length) return false;
  const lang = opts.accent ?? "en-GB";
  const voice = pickVoice(lang);
  parts.forEach((p, i) => {
    const u = new SpeechSynthesisUtterance(p);
    u.lang = lang;
    u.rate = opts.rate ?? 1;
    if (opts.pitch) u.pitch = opts.pitch;
    if (voice) u.voice = voice;
    if (i === parts.length - 1) {
      u.onend = () => opts.onEnd?.();
      u.onerror = () => opts.onEnd?.();
    }
    speechSynthesis.speak(u);
  });
  // Safari and some Android phones start paused after a cancel()
  if (speechSynthesis.paused) speechSynthesis.resume();
  return true;
}

/** Stop any reading. */
export function stopSpeaking() {
  if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
}

/** Small round button that says one word or phrase. */
export function SayButton({ text, label }: { text: string; label?: string }) {
  return (
    <button
      type="button"
      onClick={() => speak(text)}
      data-say={text}
      className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-white transition hover:bg-lime-300"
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
      stopSpeaking();
      setPlaying(false);
      return;
    }
    setPlaying(speak(text, { rate, accent, onEnd: () => alive.current && setPlaying(false) }));
  }

  return (
    <div data-listen className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white p-2.5 pr-4">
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
        <select className="rounded-lg border border-line bg-paper px-2 py-1 text-ink" value={rate} onChange={(e) => { setRate(Number(e.target.value)); if (playing) { stopSpeaking(); setPlaying(false); } }}>
          <option value={0.75}>Slow</option>
          <option value={0.9}>Normal</option>
          <option value={1.1}>Fast</option>
        </select>
      </label>
      <label className="flex items-center gap-1.5 text-xs font-bold text-mute">
        Accent
        <select className="rounded-lg border border-line bg-paper px-2 py-1 text-ink" value={accent} onChange={(e) => { setAccent(e.target.value as "en-GB" | "en-US"); if (playing) { stopSpeaking(); setPlaying(false); } }}>
          <option value="en-GB">British</option>
          <option value="en-US">American</option>
        </select>
      </label>
    </div>
  );
}
