"use client";

import { useEffect, useState } from "react";
import { speak, stopSpeaking } from "@/components/Speak";

/**
 * Listen first, read if you want: plays an answer or question aloud with the browser's voice,
 * and keeps the words hidden until the student taps "Show text" (or the page-wide switch is on).
 */
export default function ListenText({ text, label = "Listen", startShown = false, className = "", children }: { text: string; label?: string; startShown?: boolean; className?: string; children?: React.ReactNode }) {
  const [shown, setShown] = useState(startShown);
  const [playing, setPlaying] = useState(false);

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
    if (speak(text, { rate: 0.95, onEnd: () => setPlaying(false) })) setPlaying(true);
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
