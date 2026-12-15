"use client";

import { useState } from "react";
import type { QuickCheck as Q } from "@/lib/ielts-learn/types";

/** A few quick questions, checked in the browser with the reason shown. */
export default function QuickCheck({ items }: { items: Q[] }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const done = Object.keys(picked).length;
  const right = items.filter((q, i) => picked[i] === q.answer).length;
  return (
    <div className="space-y-4">
      {items.map((q, i) => {
        const p = picked[i];
        return (
          <fieldset key={i} className="rounded-2xl border-2 border-line bg-white p-4">
            <legend className="sr-only">Question {i + 1}</legend>
            <p className="font-semibold whitespace-pre-line">{i + 1}. {q.q}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {q.options.map((o, j) => {
                const tone = p == null ? "border-line bg-white hover:border-ink" : j === q.answer ? "border-lime-500 bg-lime-100" : j === p ? "border-rose-500 bg-rose-100" : "border-line bg-white opacity-60";
                return (
                  <button key={j} type="button" disabled={p != null} onClick={() => setPicked((x) => ({ ...x, [i]: j }))} className={`rounded-xl border-2 px-3 py-2 text-left text-sm font-semibold ${tone}`}>
                    {o}
                  </button>
                );
              })}
            </div>
            {p != null && (
              <p className={`mt-2 text-sm ${p === q.answer ? "text-lime-700" : "text-rose-500"}`} role="status">
                <b>{p === q.answer ? "Right." : "Not quite."}</b> {q.why}
              </p>
            )}
          </fieldset>
        );
      })}
      {done === items.length && (
        <p className="font-extrabold">
          {right} of {items.length} right.{" "}
          <button type="button" className="font-semibold text-brand-600 underline" onClick={() => setPicked({})}>Try again</button>
        </p>
      )}
    </div>
  );
}
