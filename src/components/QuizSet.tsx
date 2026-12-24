"use client";

import { useState } from "react";
import { inline, type QuizItem } from "@/lib/lesson";
import { ExerciseSaveLine, SavedAnswersBar, useExerciseSave, useSavedAnswers } from "./progress/LessonProgress";

const LETTERS = "ABCDEFGH";

/** Question and option text: **bold**, *italic* and ^^underlined^^ letters (pronunciation questions). */
function Text({ text }: { text: string }) {
  return <>{inline(text).map((p, i) => (p.b ? <strong key={i}>{p.t}</strong> : p.i ? <em key={i}>{p.t}</em> : p.u ? <u key={i} className="decoration-2 underline-offset-4">{p.t}</u> : <span key={i}>{p.t}</span>))}</>;
}

/** Multiple-choice questions that mark themselves. */
export default function QuizSet({ items, ex }: { items: QuizItem[]; ex?: number }) {
  const saver = useExerciseSave(ex);
  const [mine, setPicked] = useState<(number | null)[]>(items.map(() => null));
  const [checkedNow, setChecked] = useState(false);
  // Until the student starts again, a signed-in student sees the answers they saved last time.
  const [fresh, setFresh] = useState(false);
  const saved = useSavedAnswers(ex, items.length);
  const showSaved = !!saved && !fresh;
  const picked = showSaved ? saved.answers.map((a) => (typeof a === "number" ? a : null)) : mine;
  const checked = showSaved || checkedNow;
  const retry = () => { setFresh(true); setChecked(false); setPicked(items.map(() => null)); saver.reset(); };
  const score = picked.filter((p, i) => p != null && items[i].options[p]?.correct).length;
  const answered = picked.filter((p) => p != null).length;

  return (
    <div data-quiz className="not-prose my-8 rounded-3xl border border-line bg-white p-5 shadow-[0_2px_4px_rgba(18,17,23,0.04),0_16px_40px_-20px_rgba(18,17,23,0.28)] sm:p-7">
      {showSaved && <SavedAnswersBar at={saved.at} score={saved.score} total={saved.total} onRetry={retry} />}
      <ol className="space-y-7">
        {items.map((q, qi) => (
          <li key={qi}>
            <p className="flex gap-3 font-semibold text-ink">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-xs text-paper">{q.no ?? qi + 1}</span>
              <span className="pt-0.5"><Text text={q.question} /></span>
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {q.options.map((o, oi) => {
                const isPicked = picked[qi] === oi;
                const state = !checked ? (isPicked ? "picked" : "idle") : o.correct ? "right" : isPicked ? "wrong" : "idle";
                const cls = {
                  idle: "border-line bg-paper hover:border-ink",
                  picked: "border-ink bg-brand-50",
                  right: "border-lime-700 bg-lime-100",
                  wrong: "border-rose-500 bg-rose-100",
                }[state];
                return (
                  <button
                    key={oi}
                    type="button"
                    disabled={checked}
                    onClick={() => { setFresh(true); setPicked((p) => p.map((v, i) => (i === qi ? oi : v))); }}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-xl border-2 px-3 py-2.5 text-left text-[15px] transition disabled:cursor-default ${cls}`}
                    aria-pressed={isPicked}
                    data-q={qi}
                    data-correct={o.correct ? "1" : undefined}
                  >
                    <span className="mt-px font-bold text-mute">{LETTERS[oi]}</span>
                    <span className="flex-1"><Text text={o.text} /></span>
                    {state === "right" && <span aria-label="correct">✓</span>}
                    {state === "wrong" && <span aria-label="incorrect">✗</span>}
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-7 flex flex-wrap items-center gap-4 border-t-2 border-dashed border-line pt-5">
        {checked ? (
          <>
            <p className="font-display text-2xl font-bold">
              {score}/{items.length} correct {score === items.length ? "🎉" : ""}
            </p>
            <p className="text-sm text-mute">{score === items.length ? "Perfect! You understood the story." : "Read the story again and look for the right answers."}</p>
            <button type="button" className="btn-ghost ml-auto" onClick={retry}>
              Try again
            </button>
          </>
        ) : (
          <>
            <p className="text-sm font-semibold text-mute">{answered}/{items.length} answered</p>
            <button type="button" className="btn ml-auto" disabled={answered === 0} onClick={() => { setChecked(true); saver.check(picked); }}>
              Check my answers
            </button>
          </>
        )}
        <ExerciseSaveLine ex={ex} state={saver.state} />
      </div>
    </div>
  );
}
