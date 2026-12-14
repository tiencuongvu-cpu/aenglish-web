"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

// The practice tools (speech, comparison) load only when a student opens them, so lesson pages stay light.
const StoryPractice = dynamic(() => import("./StoryPractice"), {
  ssr: false,
  loading: () => <p className="py-6 text-center text-sm font-semibold text-mute">Getting the sentences ready…</p>,
});

/** "Practise the story" box on lesson pages: Listen & repeat (shadowing) and Dictation. */
export default function StoryPracticeLoader({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <section className="mb-8 rounded-2xl border border-line bg-white p-4 sm:p-5" aria-labelledby="story-practice-title">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p id="story-practice-title" className="font-display text-lg font-bold">Practise the story</p>
          <p className="text-sm text-mute">Listen &amp; repeat each sentence, or write what you hear (dictation).</p>
        </div>
        <button type="button" className={open ? "btn-ghost min-h-10" : "btn min-h-10"} onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? "Close" : "Start practising"}
        </button>
      </div>
      {open && (
        <div className="mt-4 border-t border-line pt-4">
          <StoryPractice text={text} />
        </div>
      )}
    </section>
  );
}
