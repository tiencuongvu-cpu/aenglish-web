"use client";

import { useEffect, useRef, useState } from "react";
import { isVietnamese, voiceKey, voiceText } from "@/lib/voice/key";
import { splitSentences } from "@/lib/story-practice";

/** Read English text aloud: a natural recorded voice when the text has one, otherwise the browser's built-in voice. */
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

type SpeakOpts = { rate?: number; pitch?: number; accent?: "en-GB" | "en-US"; onEnd?: () => void };

/** The browser's own voice reads these the way the recordings do (scripts/audio/pronounce.py). */
const BROWSER_SAY: [RegExp, string][] = [
  [/\bIELTS\b/g, "eye-elts"],
  [/\bAenglish\b/g, "A English"],
  [/\bCEFR\b/g, "C E F R"],
];

/** The browser's own voice: the fallback for any text without a natural recording. */
function browserSpeak(text: string, opts: SpeakOpts) {
  if (typeof speechSynthesis === "undefined" || typeof SpeechSynthesisUtterance === "undefined") return false;
  speechSynthesis.cancel();
  const parts = chunkText(BROWSER_SAY.reduce((t, [rx, say]) => t.replace(rx, say), text));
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

// Natural voices: texts the site reads often (examiner questions, key words) are pre-recorded with a
// natural voice in /voice/<key>.mp3; /voice/index.json lists which ones exist (scripts/audio/render_voice.py).
let recorded: Set<string> | null = null;
let loadingRecorded: Promise<void> | null = null;
function loadRecorded() {
  if (!loadingRecorded && typeof window !== "undefined")
    loadingRecorded = fetch("/voice/index.json")
      .then((r) => (r.ok ? r.json() : []))
      .then((keys: string[]) => void (recorded = new Set(keys)))
      .catch(() => void (recorded = new Set()));
  return loadingRecorded ?? Promise.resolve();
}
/**
 * Every component with a listening button calls this, so the list (about 115 KB) is ready before the first tap,
 * and pages with nothing to listen to never download it.
 */
let warmed = false;
export function useRecordedVoices() {
  useEffect(() => {
    if (warmed) return;
    warmed = true;
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => void };
    (w.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1500)))(() => void loadRecorded());
  }, []);
}

/** Whether a text has a natural recording (waits for the list of recordings the first time). */
export async function recordedCheck(accent: "en-GB" | "en-US" = "en-GB") {
  await loadRecorded();
  return (text: string) => !!recorded?.has(voiceKey(text, accent));
}

let current: HTMLAudioElement | null = null;
let ticket = 0;

function speakNow(text: string, opts: SpeakOpts, mine: number) {
  if (mine !== ticket) return; // stopped or replaced while the list was loading
  if (isVietnamese(text)) {
    opts.onEnd?.();
    return;
  }
  const key = voiceKey(text, opts.accent ?? "en-GB");
  if (!recorded?.has(key) || typeof Audio === "undefined") {
    browserSpeak(text, opts);
    return;
  }
  const a = new Audio(`/voice/${key}.mp3`);
  a.playbackRate = opts.rate ?? 1;
  current = a;
  let fellBack = false;
  const fallBack = () => {
    if (fellBack || current !== a || mine !== ticket) return;
    fellBack = true;
    current = null;
    browserSpeak(text, opts);
  };
  a.onended = () => {
    if (current === a) current = null;
    opts.onEnd?.();
  };
  a.onerror = fallBack;
  a.play().catch((e: Error) => {
    if (e?.name !== "AbortError") fallBack();
  });
}

export function speak(text: string, opts: SpeakOpts = {}) {
  stopSpeaking();
  if (!voiceText(text)) return false;
  const mine = ++ticket;
  if (recorded) speakNow(text, opts, mine);
  else void loadRecorded().then(() => speakNow(text, opts, mine));
  return typeof Audio !== "undefined" || typeof speechSynthesis !== "undefined";
}

/**
 * Read several pieces one after another (a lesson story, sentence by sentence). Each piece plays its natural
 * recording when it has one, so long texts never fall back to the browser voice as a whole.
 */
export function speakParts(parts: string[], opts: SpeakOpts = {}) {
  stopSpeaking();
  const list = parts.map(voiceText).filter((t) => t && !isVietnamese(t));
  if (!list.length) return false;
  const mine = ++ticket;
  const run = (i: number) => {
    if (mine !== ticket) return;
    if (i >= list.length) return opts.onEnd?.();
    speakNow(list[i], { ...opts, onEnd: () => setTimeout(() => run(i + 1), 180) }, mine);
  };
  if (recorded) run(0);
  else void loadRecorded().then(() => run(0));
  return typeof Audio !== "undefined" || typeof speechSynthesis !== "undefined";
}

/** Stop any reading. */
export function stopSpeaking() {
  ticket++;
  if (current) {
    current.pause();
    current = null;
  }
  if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
}

/** Small round button that says one word or phrase. */
export function SayButton({ text, label, accent, small }: { text: string; label?: string; accent?: "en-GB" | "en-US"; small?: boolean }) {
  useRecordedVoices();
  return (
    <button
      type="button"
      onClick={() => speak(text, accent ? { accent } : {})}
      data-say={text}
      data-accent={accent}
      className={`flex shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-white transition hover:bg-lime-300 print:hidden ${small ? "h-6 w-6" : "h-8 w-8"}`}
      aria-label={label ?? `Listen to "${text}"${accent === "en-US" ? " (US)" : accent === "en-GB" ? " (UK)" : ""}`}
      title={accent === "en-US" ? "Listen (US)" : accent === "en-GB" ? "Listen (UK)" : "Listen"}
    >
      <svg viewBox="0 0 24 24" className={small ? "h-3 w-3" : "h-4 w-4"} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 5 6 9H3v6h3l5 4V5ZM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
      </svg>
    </button>
  );
}

/** "Listen to this story" player with speed and accent controls. */
export function ListenBar({ text }: { text: string }) {
  useRecordedVoices();
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);
  const [accent, setAccent] = useState<"en-GB" | "en-US">("en-GB");
  const [supported, setSupported] = useState(true);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    setSupported(typeof Audio !== "undefined" || typeof speechSynthesis !== "undefined");
    return () => {
      alive.current = false;
      stopSpeaking();
    };
  }, []);

  if (!supported) return null;

  function toggle() {
    if (playing) {
      stopSpeaking();
      setPlaying(false);
      return;
    }
    setPlaying(speakParts(splitSentences(text), { rate, accent, onEnd: () => alive.current && setPlaying(false) }));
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
          <option value={0.8}>Slow</option>
          <option value={1}>Normal</option>
          <option value={1.2}>Fast</option>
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
