"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SayButton } from "@/components/Speak";
import { PosTag, PronPair } from "@/components/dictionary/DictLine";
import type { DictEntry } from "@/lib/dictionary/pos";

type Card = { word: string; meaning: string; example: string; box: number; entry?: DictEntry };
const LABEL = { again: "Again", hard: "Hard", good: "Good", easy: "Easy" } as const;
const STYLE = { again: "bg-rose-100", hard: "bg-butter-300", good: "bg-lime-300", easy: "bg-sky-300" } as const;
const HINT = { again: "today", hard: "soon", good: "later", easy: "much later" } as const;

/** Flashcard review: see the word, say what it means, flip, then tell us how well you knew it. */
export default function WordReview({ cards: start, hasWords = true, nextDue = null }: { cards: Card[]; hasWords?: boolean; nextDue?: string | null }) {
  const router = useRouter();
  const [queue, setQueue] = useState(start);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(0);
  const [known, setKnown] = useState(0);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const card = queue[0];

  async function grade(g: keyof typeof LABEL) {
    if (!card || busy) return;
    setBusy(true);
    setErr(null);
    const r = await fetch("/api/words", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "review", word: card.word, grade: g }) }).catch(() => null);
    setBusy(false);
    if (!r?.ok) {
      setErr("Could not save. Check your connection and try again.");
      return;
    }
    setFlipped(false);
    // "Again" puts the card back at the end of today's pile.
    setQueue((q) => (g === "again" ? [...q.slice(1), q[0]] : q.slice(1)));
    if (g !== "again") {
      setDone((n) => n + 1);
      if (g !== "hard") setKnown((n) => n + 1);
    }
  }

  if (!card)
    return (
      <div className="card-pop p-8 text-center" data-review-done>
        <p className="text-5xl" aria-hidden="true">{done || hasWords ? "🎉" : "📚"}</p>
        <p className="mt-3 font-display text-3xl font-bold">{done ? `${done} word${done > 1 ? "s" : ""} reviewed!` : hasWords ? "Nothing to review today" : "No words yet"}</p>
        <p className="mt-2 text-mute">
          {done
            ? `You knew ${known} well. They will come back when it is time to review them again.`
            : hasWords
              ? `You are up to date.${nextDue ? ` The next word comes back ${nextDue}.` : ""}`
              : "Save words from the vocabulary cards in any lesson, and they appear here."}
        </p>
        {done > 0 ? (
          <button type="button" className="btn mt-5" onClick={() => router.refresh()}>
            Done
          </button>
        ) : (
          !hasWords && <Link href="/library" className="btn mt-5">Find a lesson</Link>
        )}
      </div>
    );

  return (
    <div className="card-pop p-6 sm:p-9" data-review>
      <div className="flex items-center justify-between text-sm font-bold text-mute">
        <span>{queue.length} left today</span>
        <span>{done} done</span>
      </div>
      <button type="button" onClick={() => setFlipped(true)} className="mt-5 block w-full cursor-pointer rounded-3xl border-2 border-ink bg-paper p-8 text-center" aria-label="Show the meaning">
        <span className="font-display text-4xl font-bold sm:text-5xl">{card.word}</span>
        {!flipped && <span className="mt-4 block text-sm font-bold tracking-wide text-mute uppercase">Say what it means, then tap to check</span>}
        {flipped && (
          <span className="mt-5 block space-y-2" data-review-back>
            <span className="block text-lg font-semibold">{card.meaning}</span>
            {card.example && <span className="block text-mute italic">“{card.example}”</span>}
          </span>
        )}
      </button>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm" data-dict>
        {card.entry?.uk || card.entry?.us ? (
          <>
            <PosTag pos={card.entry.pos} />
            <PronPair word={card.word} uk={card.entry.uk} us={card.entry.us} small={false} />
          </>
        ) : (
          <SayButton text={card.word} />
        )}
      </div>
      {flipped && card.entry?.vi && (
        <p className="mt-2 text-center text-ink/80" lang="vi" data-vi>
          <span className="mr-1.5 text-[11px] font-extrabold tracking-wide text-mute">VN</span>
          {card.entry.vi}
        </p>
      )}
      {flipped ? (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {(Object.keys(LABEL) as (keyof typeof LABEL)[]).map((g) => (
            <button key={g} type="button" disabled={busy} onClick={() => grade(g)} className={`cursor-pointer rounded-2xl border border-line px-3 py-3 font-bold transition hover:-translate-y-0.5 disabled:opacity-60 ${STYLE[g]}`} data-grade={g}>
              {LABEL[g]}
              <span className="block text-xs font-semibold text-ink/60">see it {HINT[g]}</span>
            </button>
          ))}
        </div>
      ) : (
        <button type="button" className="btn btn-lg mt-6 w-full" onClick={() => setFlipped(true)}>
          Show the meaning
        </button>
      )}
      {err && <p className="mt-3 text-sm font-bold text-rose-600">{err}</p>}
    </div>
  );
}
