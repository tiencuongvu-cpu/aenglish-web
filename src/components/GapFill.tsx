"use client";

import { useState } from "react";
import { sameAnswer, type GapItem } from "@/lib/lesson";
import { ExerciseSaveLine, SavedAnswersBar, useExerciseSave, useSavedAnswers } from "./progress/LessonProgress";

/** IELTS-style sentence / summary completion: type the missing words, then check. */
export default function GapFill({ items, ex }: { items: GapItem[]; ex?: number }) {
  const saver = useExerciseSave(ex);
  const gapCount = items.reduce((n, it) => n + it.filter((p) => "answers" in p).length, 0);
  const [mine, setValues] = useState<string[]>(() => Array(gapCount).fill(""));
  const [checkedNow, setChecked] = useState(false);
  // Until the student starts again, a signed-in student sees the answers they saved last time.
  const [fresh, setFresh] = useState(false);
  const saved = useSavedAnswers(ex, gapCount);
  const showSaved = !!saved && !fresh;
  const values = showSaved ? saved.answers.map((a) => (typeof a === "string" ? a : "")) : mine;
  const checked = showSaved || checkedNow;
  const retry = () => { setFresh(true); setChecked(false); setValues(Array(gapCount).fill("")); saver.reset(); };

  // Give every gap a running number across all lines.
  let g = 0;
  const numbered = items.map((it) => it.map((p) => ("answers" in p ? { ...p, n: g++ } : p)));
  const gaps = numbered.flat().filter((p): p is { answers: string[]; n: number } => "answers" in p);
  const isRight = (n: number) => gaps[n].answers.some((a) => sameAnswer(values[n] ?? "", a));
  const score = gaps.filter((p) => isRight(p.n)).length;
  const answered = values.filter((v) => v.trim()).length;

  return (
    <div data-gapfill className="not-prose my-8 rounded-3xl border border-line bg-white p-5 shadow-[0_2px_4px_rgba(18,17,23,0.04),0_16px_40px_-20px_rgba(18,17,23,0.28)] sm:p-7">
      {showSaved && <SavedAnswersBar at={saved.at} score={saved.score} total={saved.total} onRetry={retry} />}
      <ol className="space-y-5">
        {numbered.map((line, li) => (
          <li key={li} className="flex gap-3 text-[16px] leading-9">
            <span className="mt-1.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-semibold text-paper">{li + 1}</span>
            <span>
              {line.map((p, pi) => {
                if (!("answers" in p)) return <span key={pi}>{p.t}</span>;
                const ok = checked && isRight(p.n);
                const bad = checked && !ok;
                return (
                  <span key={pi} className="inline-flex flex-wrap items-baseline gap-1 align-baseline">
                    <input
                      type="text"
                      value={values[p.n]}
                      disabled={checked}
                      onChange={(e) => { setFresh(true); setValues((v) => v.map((x, i) => (i === p.n ? e.target.value : x))); }}
                      aria-label={`Gap ${p.n + 1}`}
                      autoComplete="off"
                      spellCheck={false}
                      className={`mx-1 w-36 rounded-lg border-2 px-2 py-0.5 text-[15px] font-semibold outline-none focus:border-ink ${ok ? "border-lime-700 bg-lime-100" : bad ? "border-rose-500 bg-rose-100" : "border-line bg-paper-2"}`}
                    />
                    {ok && <span aria-label="correct">✓</span>}
                    {bad && <span className="text-sm font-bold text-lime-700">→ {p.answers[0]}</span>}
                  </span>
                );
              })}
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-7 flex flex-wrap items-center gap-4 border-t-2 border-dashed border-line pt-5">
        {checked ? (
          <>
            <p className="font-display text-2xl font-bold">
              {score}/{gaps.length} correct {score === gaps.length ? "🎉" : ""}
            </p>
            <p className="text-sm text-mute">Spelling counts in IELTS. Check the word limit in the instructions.</p>
            <button type="button" className="btn-ghost ml-auto" onClick={retry}>
              Try again
            </button>
          </>
        ) : (
          <>
            <p className="text-sm font-semibold text-mute">{answered}/{gaps.length} filled in</p>
            <button type="button" className="btn ml-auto" disabled={answered === 0} onClick={() => { setChecked(true); saver.check(values); }}>
              Check my answers
            </button>
          </>
        )}
        <ExerciseSaveLine ex={ex} state={saver.state} />
      </div>
    </div>
  );
}
