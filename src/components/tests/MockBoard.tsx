"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MOCK_STEPS, STEP_INFO, overallBand, stepHref, writingBand, type MockTest } from "@/lib/ielts-tests/mock";
import { readMocks, resetMock, type MockRecord } from "@/lib/ielts-tests/mock-store";
import { BandBadge } from "./bits";

const ICON = { listening: "🎧", reading: "📖", writing1: "📊", writing2: "✍️", speaking: "🎤" } as const;

/** The student's own mock test: which sections are done, each band, and the overall band once all four skills are in. */
export default function MockBoard({ mock }: { mock: MockTest }) {
  const [rec, setRec] = useState<MockRecord | null>(null);
  useEffect(() => setRec(readMocks()[mock.id] ?? {}), [mock.id]);

  if (!rec) return <p className="py-10 text-center font-semibold text-mute">Opening your mock test…</p>;
  const next = MOCK_STEPS.find((s) => !rec[s]);
  const w = rec.writing1 && rec.writing2 ? writingBand(rec.writing1.band, rec.writing2.band) : null;
  const overall = rec.listening && rec.reading && w != null && rec.speaking ? overallBand(rec.listening.band, rec.reading.band, w, rec.speaking.band) : null;

  return (
    <div className="space-y-5">
      {overall != null && (
        <section className="card-pop grid gap-5 p-5 sm:grid-cols-[auto_1fr] sm:items-center">
          <BandBadge band={overall} />
          <div>
            <p className="eyebrow">{mock.title} · overall band</p>
            <p className="mt-1 font-display text-3xl font-extrabold">Listening {rec.listening!.band} · Reading {rec.reading!.band} · Writing {w} · Speaking {rec.speaking!.band}</p>
            <p className="mt-1 text-ink-2">The overall band is the average of the four skills, rounded to the nearest half band, as in the real test. Open each section below to see your feedback.</p>
            <Link href={`/tests/mock/${mock.id}/report`} className="btn btn-accent mt-3">See your Predicted Score Report</Link>
          </div>
        </section>
      )}

      <ol className="space-y-3">
        {MOCK_STEPS.map((s, i) => {
          const done = rec[s];
          const info = STEP_INFO[s];
          const isNext = s === next;
          return (
            <li key={s} className={`flex flex-wrap items-center gap-4 rounded-2xl border-2 p-4 ${isNext ? "border-ink bg-white shadow-[0_2px_4px_rgba(18,17,23,0.04),0_16px_40px_-20px_rgba(18,17,23,0.28)]" : "border-line bg-white"}`}>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-paper-2 text-xl" aria-hidden>{ICON[s]}</span>
              <div className="min-w-0 flex-1">
                <p className="font-extrabold">{i + 1}. {info.label} <span className="font-semibold text-mute">· {info.time}</span></p>
                <p className="text-sm text-ink-2">{info.what}</p>
                {done?.detail && <p className="text-sm text-mute">{done.detail}</p>}
              </div>
              {done ? (
                <div className="flex items-center gap-3">
                  <BandBadge band={done.band} small />
                  <Link href={done.href} className="btn-ghost">Feedback</Link>
                </div>
              ) : (
                <Link href={stepHref(mock, s)} className={isNext ? "btn btn-accent" : "btn-ghost"}>{isNext ? "Start" : "Open"}</Link>
              )}
            </li>
          );
        })}
      </ol>

      {w != null && overall == null && <p className="text-sm text-ink-2">Writing band so far: <b>{w}</b> (Task 2 counts twice as much as Task 1).</p>}

      {Object.keys(rec).some((k) => k !== "startedAt") && (
        <button
          type="button"
          className="text-sm font-semibold text-mute underline hover:text-ink"
          onClick={() => {
            if (!confirm("Start this mock test again? Your feedback pages stay saved, but the bands on this page are cleared.")) return;
            resetMock(mock.id);
            setRec({});
          }}
        >
          Start this mock test again
        </button>
      )}
    </div>
  );
}
