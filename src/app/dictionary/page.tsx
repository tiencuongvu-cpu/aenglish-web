import Form from "next/form";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import DictLine from "@/components/dictionary/DictLine";
import { allSenses, dictKey } from "@/lib/dictionary";

export const metadata = {
  title: "Aenglish Dictionary: every word in our lessons and books",
  description: "Look up any word from Aenglish lessons, the Core English course and the Academic IELTS books: part of speech, UK and US pronunciation with audio, meaning, example and Vietnamese.",
};

const LETTERS = "abcdefghijklmnopqrstuvwxyz".split("");

/** The site's own learner's dictionary: one entry per sense, searchable, A–Z. */
export default async function DictionaryPage({ searchParams }: { searchParams: Promise<{ q?: string; letter?: string }> }) {
  const sp = await searchParams;
  const q = (sp.q ?? "").trim().slice(0, 60);
  const letter = LETTERS.includes((sp.letter ?? "").toLowerCase()) ? sp.letter!.toLowerCase() : q ? "" : "a";
  const all = allSenses();
  const nq = dictKey(q);
  const list = q
    ? all
        .filter((s) => dictKey(s.word).includes(nq) || (nq.length > 2 && dictKey(s.meaning).includes(nq)) || (s.entry.vi ?? "").toLowerCase().includes(nq))
        .sort((a, b) => Number(!dictKey(a.word).startsWith(nq)) - Number(!dictKey(b.word).startsWith(nq)))
        .slice(0, 200)
    : all.filter((s) => dictKey(s.word).replace(/^(a|an|the|be|to) /, "").startsWith(letter));
  return (
    <>
      <SiteHeader />
      <main className="border-b border-line">
        <div className="container-x py-8 sm:py-12">
          <div className="mx-auto max-w-3xl">
            <p className="eyebrow">Look it up</p>
            <h1 className="section-title mt-2">Aenglish Dictionary</h1>
            <p className="mt-3 text-lg text-ink-2">
              Every word from our lessons, the Core English course and the Academic IELTS books: {all.length.toLocaleString("en")} entries with part of speech, UK and US pronunciation, meaning, an example and Vietnamese.
            </p>
            <Form action="/dictionary" className="mt-6 flex gap-2" role="search">
              <input name="q" defaultValue={q} placeholder="Type a word, a meaning or tiếng Việt" aria-label="Search the dictionary" className="input flex-1" />
              <button className="btn" type="submit">Search</button>
            </Form>
            <nav className="mt-4 flex flex-wrap gap-1.5" aria-label="Words by first letter">
              {LETTERS.map((l) => (
                <Link key={l} href={`/dictionary?letter=${l}`} prefetch={false} className={`flex h-8 w-8 items-center justify-center rounded-full border border-line text-sm font-bold uppercase ${l === letter ? "bg-ink text-paper" : "bg-white hover:bg-lime-300"}`}>
                  {l}
                </Link>
              ))}
            </nav>
            <p className="mt-5 text-sm font-semibold text-mute" data-dict-count>
              {q ? `${list.length}${list.length === 200 ? "+" : ""} result${list.length === 1 ? "" : "s"} for “${q}”` : `${list.length} entries under ${letter.toUpperCase()}`}
            </p>
            <ol className="mt-3 divide-y divide-line rounded-3xl border border-line bg-white" data-dict-list>
              {list.map((s, i) => (
                <li key={i} className="p-4 sm:p-5" data-entry={s.word}>
                  <p className="font-display text-2xl font-bold">{s.word}</p>
                  <DictLine word={s.word} entry={s.entry} vi={false} className="mt-1 text-[15px]" />
                  <p className="mt-2 text-[17px] font-semibold">{s.meaning}</p>
                  {s.example && <p className="mt-1 text-ink-2 italic">“{s.example.replace(/\*\*/g, "")}”</p>}
                  {s.entry.vi && (
                    <p className="mt-1.5 text-ink/80" lang="vi">
                      <span className="mr-1.5 text-[11px] font-extrabold tracking-wide text-mute">VN</span>
                      {s.entry.vi}
                    </p>
                  )}
                </li>
              ))}
              {!list.length && <li className="p-5 text-mute">No entries yet. Try another spelling or a shorter word.</li>}
            </ol>
            <p className="mt-8 text-xs leading-5 text-mute" data-dict-credits>
              Definitions, examples, parts of speech and Vietnamese meanings are written by Aenglish teachers. Pronunciations are built from two open sources and checked by hand: Britfone (British English, MIT licence, © 2017 Jose Llarena) and the CMU Pronouncing Dictionary (American English, BSD licence, © Carnegie Mellon University). [C] = countable noun, [U] = uncountable noun.
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
