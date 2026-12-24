"use client";

import { useEffect, useState } from "react";

/**
 * The clock for a timed paper (Grade 10 Entrance mock exams: 60 minutes, as in the real exam).
 * The student starts it; it stays on screen while they scroll and says when time is up. It only counts:
 * the answers stay open, so a student who runs over can still finish and check.
 */
export default function ExamTimer({ minutes }: { minutes: number }) {
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!endsAt) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [endsAt]);
  const left = endsAt ? Math.max(0, Math.round((endsAt - now) / 1000)) : minutes * 60;
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const over = !!endsAt && left === 0;
  const low = !!endsAt && left > 0 && left <= 5 * 60;

  return (
    <div className="not-prose sticky top-20 z-20 my-6 flex flex-wrap items-center gap-4 rounded-2xl border-2 border-ink bg-white p-4 shadow-sm">
      <p className={`font-display text-3xl font-bold tabular-nums ${over ? "text-rose-600" : low ? "text-tang-600" : "text-ink"}`} aria-live="polite">
        {mm}:{ss}
      </p>
      <p className="flex-1 text-sm text-mute">
        {over
          ? "Time is up. In the real exam you would stop now: finish the question you are on, then check your answers."
          : endsAt
            ? `You have ${minutes} minutes, as in the real exam. Answer every question: a wrong answer loses nothing.`
            : `${minutes} minutes for 40 questions, as in the real exam. Start the clock when you are ready.`}
      </p>
      {endsAt ? (
        <button type="button" className="btn-ghost" onClick={() => { setEndsAt(null); setNow(Date.now()); }}>
          Reset
        </button>
      ) : (
        <button type="button" className="btn" onClick={() => { const t = Date.now(); setNow(t); setEndsAt(t + minutes * 60_000); }}>
          Start the clock
        </button>
      )}
    </div>
  );
}
