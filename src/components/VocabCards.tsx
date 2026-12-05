"use client";

import { useState } from "react";
import type { VocabItem } from "@/lib/lesson";
import { SayButton } from "./Speak";

const TONES = ["bg-lime-100", "bg-sky-100", "bg-butter-100", "bg-lilac-100", "bg-tang-100", "bg-rose-100"];

/** Vocabulary flashcards: guess the meaning, then tap to reveal it. */
export default function VocabCards({ items }: { items: VocabItem[] }) {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const allOpen = open.size === items.length;
  return (
    <div data-vocab className="not-prose my-8">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm text-mute">Guess the meaning first, then tap a card to check.</p>
        <button type="button" className="btn-soft" onClick={() => setOpen(allOpen ? new Set() : new Set(items.map((_, i) => i)))}>
          {allOpen ? "Hide all" : "Show all"}
        </button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((v, i) => {
          const shown = open.has(i);
          return (
            <div key={v.word} className={`rounded-2xl border-2 border-ink p-4 transition ${shown ? "bg-white" : TONES[i % TONES.length]}`}>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setOpen((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; })}
                  className="flex-1 cursor-pointer text-left font-display text-xl font-semibold"
                  aria-expanded={shown}
                >
                  {v.word}
                </button>
                <SayButton text={v.word} />
              </div>
              {/* Both parts are always in the page (good for search engines); only one is shown. */}
              <div className="mt-2 space-y-1.5 text-[15px]" hidden={!shown} data-meaning>
                <p className="font-semibold text-ink">{v.meaning}</p>
                {v.example && <p className="text-mute italic">“{v.example}”</p>}
              </div>
              <p className="mt-2 text-xs font-bold tracking-wide text-ink/50 uppercase" hidden={shown} data-hint>Tap to reveal</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
