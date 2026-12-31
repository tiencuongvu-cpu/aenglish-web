import { membersGate } from "@/components/MembersOnly";
import { canOpenCourse, courseAccess } from "@/lib/course-access";
import Image from "next/image";
import Link from "next/link";
import { WritingShell } from "@/components/writing/parts";
import { bookCounts, bookParts, type BookVolume } from "@/lib/book/build";
import { BOOK_FILES, BOOK_INFO, mb, pdfIsOutdated } from "@/lib/book/files";
import { LANG_BOOK_FILES } from "@/lib/academic-books/files";
import { bookOf } from "@/lib/academic-books/web";
import type { LangBook } from "@/lib/academic-books/types";

export const metadata = {
  title: "Downloads: Academic IELTS Writing & Speaking book",
  description: "Download the free Aenglish book Academic IELTS Writing & Speaking (PDF): every question, plan, Band 9 model, examiner's commentary and language note from the practice bank. For members.",
  robots: { index: false },
};

const VOLS: BookVolume[] = ["complete", "writing", "speaking"];
const LANG: LangBook[] = ["reading", "listening", "vocabulary", "grammar"];

function DownloadButtons({ vol, big }: { vol: string; big?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      <a href={`/downloads/file/${vol}`} className={`btn btn-accent ${big ? "btn-lg" : ""}`} download>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" />
        </svg>
        Download PDF
      </a>
      <a href={`/downloads/file/${vol}?view=1`} className={`btn-ghost ${big ? "btn-lg" : ""}`} target="_blank" rel="noopener">
        Open in browser
      </a>
    </div>
  );
}

export default async function DownloadsPage() {
  const gate = await membersGate("Downloads");
  if (gate) return gate;
  // Course books open only for the classes on that course (Vu, 18 Dec 2026).
  const access = await courseAccess();
  const n = bookCounts();
  const parts = bookParts("complete");
  const main = BOOK_FILES.complete;
  return (
    <WritingShell>
      <main>
        <section className="border-b border-line bg-brand-600 text-white">
          <div className="container-x py-10 sm:py-14">
            <p className="text-xs font-extrabold tracking-[0.14em] text-tang-400 uppercase"><Link href="/books" className="hover:underline">Books</Link> · Academic IELTS Writing &amp; Speaking</p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl">Your IELTS book, free to keep.</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/85">
              Everything in our Writing and Speaking practice bank, edited into one professional PDF book: {n.task1 + n.task2} Writing questions, {n.part1 + n.part2} Speaking sets and {n.models.toLocaleString("en-GB")} Band 9 models, each with a plan, an examiner&apos;s commentary and the language worth learning.
            </p>
          </div>
        </section>

        <div className="container-x space-y-12 py-10 sm:py-12">
          {pdfIsOutdated(main) && (
            <p className="card bg-butter-100 p-5 font-semibold" role="status">
              We are updating these PDFs with the newest questions and introductions. The current files are from {new Date(main!.built).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}. Everything new is already on the web:{" "}
              <Link href="/writing" className="underline">Writing questions</Link> and <Link href="/speaking" className="underline">Speaking sets</Link>.
            </p>
          )}
          {main && (
            <section className="card-pop grid gap-8 p-6 sm:p-8 md:grid-cols-[240px_1fr] md:items-center">
              <Image src="/book/complete-cover.png" alt="Cover of Academic IELTS Writing & Speaking" width={595} height={842} className="mx-auto w-48 rounded-lg border border-line shadow-[6px_6px_0_var(--color-tang-500)] md:w-full" />
              <div>
                <p className="eyebrow">{BOOK_INFO.complete.sub}</p>
                <h2 className="h2 mt-2">{BOOK_INFO.complete.title}</h2>
                <p className="mt-3 text-ink-2">{BOOK_INFO.complete.blurb}</p>
                <ul className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
                  <li className="chip">{main.pages.toLocaleString("en-GB")} pages</li>
                  <li className="chip">PDF · {mb(main.bytes)}</li>
                  <li className="chip">Clickable contents and bookmarks</li>
                  <li className="chip">Updated {new Date(main.built).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</li>
                </ul>
                <div className="mt-6">
                  <DownloadButtons vol="complete" big />
                </div>
              </div>
            </section>
          )}

          <section>
            <h2 className="section-title">Prefer a lighter file?</h2>
            <p className="mt-2 max-w-2xl text-ink-2">The same book in two volumes, easier to open on a phone.</p>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {VOLS.slice(1).map((v) => {
                const f = BOOK_FILES[v];
                if (!f) return null;
                return (
                  <article key={v} className="card flex gap-5 p-5">
                    <Image src={`/book/${v}-cover.png`} alt={`Cover of ${BOOK_INFO[v].title}`} width={595} height={842} className="w-24 shrink-0 self-start rounded-md border border-line sm:w-28" />
                    <div className="min-w-0">
                      <p className="eyebrow">{BOOK_INFO[v].sub}</p>
                      <h3 className="mt-1 text-xl font-extrabold">{BOOK_INFO[v].title}</h3>
                      <p className="mt-2 text-sm text-ink-2">{BOOK_INFO[v].blurb}</p>
                      <p className="mt-2 text-sm font-semibold text-mute">
                        {f.pages.toLocaleString("en-GB")} pages · PDF · {mb(f.bytes)}
                      </p>
                      <div className="mt-4">
                        <DownloadButtons vol={v} />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {LANG.some((b) => LANG_BOOK_FILES[b]) && (
            <section aria-labelledby="series-books" data-series-books>
              <p className="eyebrow">Academic IELTS series</p>
              <h2 id="series-books" className="section-title mt-1">Reading, Listening, Vocabulary and Grammar</h2>
              <p className="mt-2 max-w-3xl text-ink-2">The other four books of the series as PDFs. Each one is also online, where the Listening recordings play.</p>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {LANG.map((b) => {
                  const f = LANG_BOOK_FILES[b];
                  const o = bookOf(b);
                  if (!f || !o) return null;
                  return (
                    <article key={b} className="card flex gap-5 p-5">
                      <Image src={`/book/${b}-cover.png`} alt={`Cover of ${o.title}`} width={595} height={842} className="w-24 shrink-0 self-start rounded-md border border-line sm:w-28" />
                      <div className="min-w-0">
                        <h3 className="text-xl font-extrabold">{o.title}</h3>
                        <p className="mt-2 text-sm text-ink-2">{o.subtitle}</p>
                        <p className="mt-2 text-sm font-semibold text-mute">
                          {f.pages.toLocaleString("en-GB")} pages · PDF · {mb(f.bytes)}
                        </p>
                        <div className="mt-4">
                          <DownloadButtons vol={b} />
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          <section className="card flex flex-wrap items-center justify-between gap-4 bg-brand-50 p-6" data-app-download>
            <div>
              <h2 className="text-xl font-extrabold">The Aenglish app</h2>
              <p className="mt-1 text-ink-2">Free for Android, iPhone, iPad, Mac and Windows.</p>
            </div>
            <Link href="/get-app" className="btn btn-accent">Download the app</Link>
          </section>

          <section aria-labelledby="core-books" data-core-books>
            <p className="eyebrow">A1 to C2 · Aenglish Core English</p>
            <h2 id="core-books" className="section-title mt-1">Core English course books</h2>
            <p className="mt-2 max-w-3xl text-ink-2">Six books, one for each level, with 12 units (14 in C2), two reviews and an end-of-level test each, the audio scripts and the answer key, and a homework book for each level with every homework day of the course. Every unit is also online, with automatic marking. Each course&apos;s books open for the students and teachers of a class on that course.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {["A1", "A2", "B1", "B2", "C1", "C2"].map((l) => (
                <div key={l} className="card flex flex-col gap-2 p-4">
                  <p className="font-display text-2xl font-bold">{l}</p>
                  {canOpenCourse(access, l) ? (
                    <>
                      <a href={`/course/${l.toLowerCase()}/book`} className="btn btn-accent" download>Download</a>
                      <a href={`/course/${l.toLowerCase()}/book?part=homework`} className="btn-ghost" download data-homework-book>Homework book</a>
                      <a href={`/books/core-${l.toLowerCase()}`} className="btn-ghost">Read online</a>
                      <Link href={`/course/${l.toLowerCase()}`} className="text-sm font-bold text-brand-600 hover:underline">Units online →</Link>
                    </>
                  ) : (
                    <>
                      <p className="text-sm text-mute" data-course-book-locked>🔒 Opens with a class on this course.</p>
                      <Link href={`/course/${l.toLowerCase()}`} className="text-sm font-bold text-brand-600 hover:underline">See the programme →</Link>
                    </>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <h2 className="section-title">What&apos;s inside</h2>
              <div className="mt-5 space-y-6">
                {parts.map((p) => (
                  <div key={p.key}>
                    <p className="eyebrow">
                      Part {p.letter} · {p.title}
                    </p>
                    <ol className="mt-2 divide-y divide-line rounded-2xl border border-line bg-white">
                      {p.chapters.map((c) => (
                        <li key={c.anchor} className="flex items-baseline gap-3 px-4 py-2.5 text-sm">
                          <span className="w-6 font-extrabold text-brand-600">{c.no}</span>
                          <span className="flex-1 font-semibold">{c.title}</span>
                          {"groups" in c && <span className="text-mute">{c.groups.reduce((a, g) => a + g.units.length, 0)} units</span>}
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
                <p className="text-sm text-mute">Plus an introduction with study routes, and appendices: a language bank, topic vocabulary, self-check lists, a progress tracker and an index of every question by topic.</p>
              </div>
            </div>
            <aside className="space-y-4">
              <div className="card p-5">
                <h3 className="text-lg font-extrabold">Every unit, the same clear steps</h3>
                <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-ink-2">
                  <li>The task, exactly as in the test</li>
                  <li>Try it first, then read how a strong candidate thinks</li>
                  <li>The plan: overview or position, and every paragraph&apos;s job</li>
                  <li>Two Band 9 models that take different approaches</li>
                  <li>Examiner&apos;s commentary on all four criteria</li>
                  <li>Language to remember: grammar, vocabulary, collocations, idioms</li>
                </ol>
              </div>
              <div className="card bg-tang-100 p-5">
                <h3 className="text-lg font-extrabold">Use it with the website</h3>
                <p className="mt-2 text-sm text-ink-2">Every question in the book has the same title online, where you can listen to the Speaking models and get your own answers marked.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link href="/writing" className="btn btn-white">IELTS Writing</Link>
                  <Link href="/speaking" className="btn btn-white">IELTS Speaking</Link>
                </div>
              </div>
              <p className="px-1 text-xs text-mute">The book is free for Aenglish members for personal study and their own classes. Please don&apos;t upload it to other websites. IELTS is a trademark of its owners; this book is independent and not endorsed by them.</p>
            </aside>
          </section>
        </div>
      </main>
    </WritingShell>
  );
}
