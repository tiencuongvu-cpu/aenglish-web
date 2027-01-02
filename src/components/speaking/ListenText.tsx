"use client";

import { useEffect, useState } from "react";
import { speak, stopSpeaking, useRecordedVoices } from "@/components/Speak";

/** Exam speed (natural, like a real test) by default; learners can slow it down. */
const RATES = { exam: 1.02, slow: 0.82 } as const;
type RateKey = keyof typeof RATES;
function speakRate() {
  if (typeof localStorage === "undefined") return RATES.exam;
  return RATES[(localStorage.getItem("speak-rate") as RateKey) || "exam"] ?? RATES.exam;
}

/**
 * Listen first, read if you want: plays an answer or question aloud with the browser's voice,
 * and keeps the words hidden until the student taps "Show text" (or the page-wide switch is on).
 */
export default function ListenText({ text, label = "Listen", startShown = false, className = "", children }: { text: string; label?: string; startShown?: boolean; className?: string; children?: React.ReactNode }) {
  const [shown, setShown] = useState(startShown);
  const [playing, setPlaying] = useState(false);
  useRecordedVoices();

  // a page-wide "Always show text" switch (SpeakingTextSwitch) can open every box at once
  useEffect(() => {
    const sync = () => setShown(document.documentElement.dataset.speakText === "on" || startShown);
    sync();
    window.addEventListener("speak-text", sync);
    return () => window.removeEventListener("speak-text", sync);
  }, [startShown]);
  useEffect(() => () => stopSpeaking(), []);

  function play() {
    if (playing) {
      stopSpeaking();
      setPlaying(false);
      return;
    }
    if (speak(text, { rate: speakRate(), onEnd: () => setPlaying(false) })) setPlaying(true);
  }

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={play} className={`btn-soft ${playing ? "bg-tang-100" : ""}`} aria-pressed={playing}>
          <span aria-hidden="true">{playing ? "■" : "▶"}</span> {playing ? "Stop" : label}
        </button>
        <button type="button" onClick={() => setShown((v) => !v)} className="btn-soft" aria-expanded={shown}>
          <span aria-hidden="true">{shown ? "🙈" : "👀"}</span> {shown ? "Hide text" : "Show text"}
        </button>
      </div>
      {shown ? (
        <div className="mt-3">{children ?? <p className="leading-8 whitespace-pre-line">{text}</p>}</div>
      ) : (
        <p className="mt-2 text-sm text-mute">Text hidden: listen first, then tap “Show text” to check.</p>
      )}
    </div>
  );
}

/** One switch that shows or hides the text in every ListenText box on the page. */
export function SpeakingTextSwitch() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(localStorage.getItem("speak-text") === "on");
  }, []);
  useEffect(() => {
    document.documentElement.dataset.speakText = on ? "on" : "off";
    localStorage.setItem("speak-text", on ? "on" : "off");
    window.dispatchEvent(new Event("speak-text"));
  }, [on]);
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-sm font-bold">
      <input type="checkbox" className="h-4 w-4 accent-[var(--color-brand-600)]" checked={on} onChange={(e) => setOn(e.target.checked)} />
      Always show text
    </label>
  );
}

/** Exam speed or slower, for every Listen button on the page. */
export function SpeakingSpeedSwitch() {
  const [rate, setRate] = useState<RateKey>("exam");
  useEffect(() => {
    setRate(localStorage.getItem("speak-rate") === "slow" ? "slow" : "exam");
  }, []);
  function choose(r: RateKey) {
    setRate(r);
    localStorage.setItem("speak-rate", r);
  }
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-white p-1 text-sm font-bold" role="group" aria-label="Voice speed">
      {(["exam", "slow"] as const).map((r) => (
        <button key={r} type="button" onClick={() => choose(r)} aria-pressed={rate === r} className={`rounded-full px-3 py-1 ${rate === r ? "bg-ink text-white" : ""}`}>
          {r === "exam" ? "Exam speed" : "Slower"}
        </button>
      ))}
    </span>
  );
}
