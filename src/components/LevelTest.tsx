"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { hasLoginCookie, LEVEL_KEY } from "@/components/progress/LessonProgress";
import type { Level, TestQ } from "@/lib/content/settings";
import { levelFromScore } from "@/lib/content/site";
import { levelColor } from "@/lib/format";

/** Free level check (A1–C2), one question at a time. */

type Pick = { slug: string; title: string; excerpt: string | null };

export default function LevelTest({ questions: LEVEL_TEST, levels: LEVEL_INFO, picks = {} }: { questions: TestQ[]; levels: Level[]; picks?: Record<string, Pick[]> }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [saved, setSaved] = useState<"no" | "saving" | "saved" | "later" | "guest">("no");
  const sent = useRef(false);
  const done = step >= LEVEL_TEST.length;

  // Save the result: in the student's account if signed in, otherwise in this browser until they log in.
  useEffect(() => {
    if (!done || sent.current) return;
    sent.current = true;
    const keep = () => {
      try {
        localStorage.setItem(LEVEL_KEY, JSON.stringify({ answers, at: Date.now() }));
      } catch {}
    };
    if (!hasLoginCookie()) {
      keep();
      setSaved("guest");
      return;
    }
    setSaved("saving");
    fetch("/api/progress", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "level", answers }) })
      .then((r) => {
        if (r.ok) {
          localStorage.removeItem(LEVEL_KEY);
          setSaved("saved");
        } else {
          keep();
          setSaved(r.status === 401 ? "guest" : "later");
        }
      })
      .catch(() => {
        keep();
        setSaved("later");
      });
  }, [done, answers]);
  const score = answers.filter((a, i) => a === LEVEL_TEST[i].a).length;

  if (done) {
    const code = levelFromScore(score, LEVEL_TEST.length);
    const info = LEVEL_INFO.find((l) => l.code === code) ?? LEVEL_INFO[0] ?? { code, name: code, tagline: "", who: "", exams: "", can: [], week: [] };
    const c = levelColor(code);
    return (
      <div className="card-pop p-7 sm:p-10">
        <p className="eyebrow">Your result</p>
        <div className="mt-5 flex flex-wrap items-center gap-5">
          <span className={`flex h-24 w-24 items-center justify-center rounded-3xl border border-line font-display text-4xl font-bold text-white ${c.solid}`}>{code}</span>
          <div>
            <p className="font-display text-3xl font-bold">{info.name}</p>
            <p className="text-mute">You got {score} out of {LEVEL_TEST.length} correct.</p>
          </div>
        </div>
        <p className="mt-6 text-lg">
          We suggest the <strong>{code} {info.name}</strong> class: {info.tagline.toLowerCase()}. Exam focus: {info.exams}.
        </p>
        <ul className="mt-4 space-y-2">
          {info.can.map((x) => (
            <li key={x} className="flex gap-2.5"><span className="text-lime-700">✓</span> By the end you can: {x.charAt(0).toLowerCase() + x.slice(1)}.</li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-mute">This quick check looks at grammar and vocabulary only. Your teacher will confirm your level in the first lesson.</p>
        {saved === "saved" && <p className="mt-4 rounded-2xl bg-lime-100 p-3 text-sm font-bold" data-level-saved>✓ Saved to your progress. Your teacher can see it too.</p>}
        {saved === "guest" && <p className="mt-4 rounded-2xl bg-butter-100 p-3 text-sm font-semibold">We keep this result in your browser. Create an account or log in and it is saved to your progress, so your teacher can see it.</p>}
        {(picks[code] ?? []).length > 0 && (
          <div className="mt-7">
            <p className="font-display text-xl font-bold">Start with these {code} lessons</p>
            <ul className="mt-3 grid gap-3 sm:grid-cols-3">
              {picks[code].map((p) => (
                <li key={p.slug}>
                  <Link href={`/library/${p.slug}`} prefetch={false} className="block h-full rounded-2xl border border-line bg-white p-4 transition hover:-translate-y-0.5 hover:bg-lime-100">
                    <p className="font-bold leading-snug">{p.title}</p>
                    {p.excerpt && <p className="mt-1 line-clamp-2 text-xs text-mute">{p.excerpt}</p>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-7 flex flex-wrap gap-3">
          {saved === "saved" ? (
            <Link href="/student" className="btn btn-accent btn-lg">Go to my dashboard</Link>
          ) : (
            <Link href="/join" className="btn btn-accent btn-lg">Create my free account</Link>
          )}
          <button type="button" className="btn-ghost btn-lg" onClick={() => { sent.current = false; setSaved("no"); setStep(0); setAnswers([]); }}>Take it again</button>
        </div>
      </div>
    );
  }

  const q = LEVEL_TEST[step];
  return (
    <div className="card-pop p-6 sm:p-9">
      <div className="flex items-center justify-between text-sm font-bold text-mute">
        <span>Question {step + 1} of {LEVEL_TEST.length}</span>
        {step > 0 && (
          <button type="button" className="cursor-pointer hover:text-ink" onClick={() => { setStep(step - 1); setAnswers(answers.slice(0, -1)); }}>
            ← Back
          </button>
        )}
      </div>
      <div className="mt-3 h-3 overflow-hidden rounded-full border border-line bg-paper">
        <div className="h-full bg-lime-300 transition-all" style={{ width: `${(step / LEVEL_TEST.length) * 100}%` }} />
      </div>
      <p className="mt-8 font-display text-[26px] leading-snug font-bold sm:text-3xl">
        {q.q.split("___").map((part, i, arr) => (
          <span key={i}>
            {part}
            {i < arr.length - 1 && <span className="mx-1 inline-block w-20 border-b-4 border-tang-500 align-baseline" aria-label="blank" />}
          </span>
        ))}
      </p>
      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        {q.o.map((o, i) => (
          <button
            key={o}
            type="button"
            onClick={() => { setAnswers([...answers, i]); setStep(step + 1); }}
            className="flex cursor-pointer items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 text-left text-[17px] font-semibold transition hover:-translate-y-0.5 hover:bg-lime-100 "
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-paper-2 text-sm">{"ABCD"[i]}</span>
            {o}
          </button>
        ))}
      </div>
      <p className="mt-6 text-sm text-mute">Not sure? Choose your best guess. There is no time limit.</p>
    </div>
  );
}
