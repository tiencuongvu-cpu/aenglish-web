import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import ConfirmButton from "@/components/ConfirmButton";
import WordReview from "@/components/progress/WordReview";
import DictLine from "@/components/dictionary/DictLine";
import { lookup } from "@/lib/dictionary";
import { requireRole } from "@/lib/auth";
import { vnDay } from "@/lib/pig/engine";
import { dueLabel, MASTERED_BOX, wordStats, type WordRow } from "@/lib/progress/words";
import { removeWord } from "../actions";

export const metadata = { title: "My words", robots: { index: false } };
const REVIEW_MAX = 30;

export default async function MyWords() {
  const { supabase, user, profile } = await requireRole("student");
  const { data } = await supabase.from("word_bank").select("word, meaning, example, slug, box, due, reps, lapses, added_at, reviewed_at").eq("student_id", user.id).order("added_at", { ascending: false }).limit(2000);
  const rows = (data ?? []) as WordRow[];
  const today = vnDay();
  // Oldest due first, then the least known: a long break does not bury the words that came due first.
  const allDue = rows.filter((r) => String(r.due).slice(0, 10) <= today).sort((a, b) => String(a.due).localeCompare(String(b.due)) || a.box - b.box);
  const due = allDue.slice(0, REVIEW_MAX);
  const st = wordStats(rows, today);

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-8 py-8 sm:py-10">
        <Link href="/student" className="text-sm font-bold text-brand-600 hover:underline">← My dashboard</Link>
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Word bank</p>
            <h1 className="h1 mt-1">My words</h1>
            <p className="mt-2 max-w-xl text-mute">Words you saved from lessons. A few minutes a day is enough: words you know come back less and less often, words you forget come back soon.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {[["Saved", st.total, "bg-white"], ["To review today", st.due, st.due ? "bg-tang-100" : "bg-white"], ["Mastered", st.mastered, "bg-lime-100"]].map(([l, v, bg]) => (
              <div key={l as string} className={`rounded-2xl border border-line px-4 py-2 ${bg}`}>
                <p className="text-xs font-bold text-mute">{l}</p>
                <p className="font-display text-2xl font-bold">{v}</p>
              </div>
            ))}
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] [&>*]:min-w-0">
          <div className="space-y-3">
            {/* A new key after "Done" (the list is read again) starts a fresh review. */}
            <WordReview key={due.map((d) => d.word).join("|")} cards={due.map(({ word, meaning, example, box }) => ({ word, meaning, example, box, entry: lookup(word, meaning).pos ? lookup(word, meaning) : lookup(word) }))} hasWords={rows.length > 0} nextDue={st.nextDue ? dueLabel(st.nextDue, today) : null} />
            {allDue.length > REVIEW_MAX && <p className="text-sm text-mute">{allDue.length - REVIEW_MAX} more words are due. They come up after these {REVIEW_MAX}.</p>}
          </div>
          <section className="card">
            <h2 className="h2 text-2xl">All my words{rows.length ? ` (${rows.length})` : ""}</h2>
            <ul className="mt-4 divide-y divide-line">
              {rows.map((r) => (
                <li key={r.word} className="flex items-center gap-3 py-2.5">
                  <div className="min-w-0 flex-1">
                    <p className="font-bold">{r.word}</p>
                    <DictLine word={r.word} entry={lookup(r.word, r.meaning).pos ? lookup(r.word, r.meaning) : lookup(r.word)} className="text-xs" />
                    <p className="truncate text-xs text-mute">{r.meaning}</p>
                    <p className="text-xs font-semibold text-ink-2" data-next-review>Next review: {dueLabel(r.due, today)}</p>
                  </div>
                  <span className="flex gap-0.5" title={r.box >= MASTERED_BOX ? "Mastered" : `Step ${r.box} of ${MASTERED_BOX}`} aria-label={`Step ${Math.min(r.box, MASTERED_BOX)} of ${MASTERED_BOX}`}>
                    {Array.from({ length: MASTERED_BOX }, (_, i) => (
                      <span key={i} className={`h-2.5 w-2.5 rounded-full border border-line ${i < r.box ? "bg-lime-500" : "bg-paper"}`} />
                    ))}
                  </span>
                  {r.slug && <Link href={`/library/${r.slug}`} prefetch={false} className="text-xs font-bold text-brand-600 hover:underline">lesson</Link>}
                  <form action={removeWord.bind(null, r.word)}>
                    <ConfirmButton className="text-xs text-mute underline" message={`Remove "${r.word}" from My words?`}>Remove</ConfirmButton>
                  </form>
                </li>
              ))}
              {!rows.length && (
                <li className="py-3 text-sm text-mute">
                  No words yet. Open <Link href="/library" className="font-bold text-brand-600 underline">a lesson</Link>, find the vocabulary cards and tap ☆ to save a word here.
                </li>
              )}
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
