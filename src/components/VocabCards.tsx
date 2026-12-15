"use client";

import { useState } from "react";
import type { VocabItem } from "@/lib/lesson";
import Link from "next/link";
import { SayButton } from "./Speak";
import { useLessonProgress } from "./progress/LessonProgress";
import { PosTag, PronPair } from "./dictionary/DictLine";

const TONES = ["bg-lime-100", "bg-sky-100", "bg-butter-100", "bg-lilac-100", "bg-tang-100", "bg-rose-100"];

/** Vocabulary flashcards: guess the meaning, then tap to reveal it. */
export default function VocabCards({ items }: { items: VocabItem[] }) {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const allOpen = open.size === items.length;
  const ctx = useLessonProgress();
  const [msg, setMsg] = useState<string | null>(null);
  const canSave = ctx?.who === "student";
  const saved = items.filter((v) => ctx?.words.has(v.word)).length;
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
            <div key={v.word} className={`rounded-2xl border border-line p-4 transition ${shown ? "bg-white" : TONES[i % TONES.length]}`}>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setOpen((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; })}
                  className="flex-1 cursor-pointer text-left font-display text-xl font-bold"
                  aria-expanded={shown}
                >
                  {v.word}
                </button>
                {!(v.entry?.uk || v.entry?.us) && <SayButton text={v.word} />}
                {canSave && (
                  <button
                    type="button"
                    onClick={() => ctx!.toggleWord(v.word).then(setMsg)}
                    className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-base transition ${ctx!.words.has(v.word) ? "bg-tang-500" : "bg-white hover:bg-butter-300"}`}
                    aria-pressed={ctx!.words.has(v.word)}
                    aria-label={ctx!.words.has(v.word) ? `Remove "${v.word}" from My words` : `Save "${v.word}" to My words`}
                    title={ctx!.words.has(v.word) ? "Saved to My words" : "Save to My words"}
                    data-save-word={v.word}
                  >
                    {ctx!.words.has(v.word) ? "★" : "☆"}
                  </button>
                )}
              </div>
              {v.entry && (v.entry.pos || v.entry.uk || v.entry.us) && (
                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px]" data-dict>
                  <PosTag pos={v.entry.pos} />
                  <PronPair word={v.word} uk={v.entry.uk} us={v.entry.us} />
                </div>
              )}
              {/* Both parts are always in the page (good for search engines); only one is shown. */}
              <div className="mt-2 space-y-1.5 text-[15px]" hidden={!shown} data-meaning>
                <p className="font-semibold text-ink">{v.meaning}</p>
                {v.entry?.vi && (
                  <p className="text-ink/80" lang="vi" data-vi>
                    <span className="mr-1.5 text-[11px] font-extrabold tracking-wide text-mute">VN</span>
                    {v.entry.vi}
                  </p>
                )}
                {v.example && <p className="text-mute italic">“{v.example}”</p>}
              </div>
              <p className="mt-2 text-xs font-bold tracking-wide text-ink/50 uppercase" hidden={shown} data-hint>Tap to reveal</p>
            </div>
          );
        })}
      </div>
      {canSave && (
        <p className="mt-3 text-sm text-mute" data-word-note>
          {msg ? <span className="font-bold text-rose-600">{msg}</span> : saved ? <>★ {saved} saved. Review them in <Link href="/student/words" className="font-bold text-brand-600 underline">My words</Link>.</> : "Tap ☆ to save a word to My words and review it later."}
        </p>
      )}
      {ctx?.who === "pending" && <p className="mt-3 text-sm text-mute">You can save words to My words once your teacher approves your account.</p>}
      {ctx?.who === "guest" && <p className="mt-3 text-sm text-mute"><Link href="/login" className="font-bold text-brand-600 underline">Log in</Link> to save words and review them later.</p>}
    </div>
  );
}
