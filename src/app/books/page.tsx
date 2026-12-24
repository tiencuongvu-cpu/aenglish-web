import Image from "next/image";
import Link from "next/link";
import LevelChip from "@/components/LevelChip";
import IeltsTabs from "@/components/ielts/IeltsTabs";
import { membersGate } from "@/components/MembersOnly";
import { WritingShell } from "@/components/writing/parts";
import { CoverArt } from "@/components/academic-book/AcademicBook";
import { BOOK_FILES, BOOK_INFO, pdfIsOutdated } from "@/lib/book/files";
import { COURSE_FRAMEWORK } from "@/lib/course/framework";
import { IELTS_FRAMEWORK } from "@/lib/course/framework-ielts";
import { EXAM10_FRAMEWORK } from "@/lib/course/framework-exam10";
import { coreBookHref } from "@/lib/book/web";
import { grammarCount, REF_BOOKS, REF_INFO, refHref, refPdf, wordCount } from "@/lib/book/reference";
import { courseOfLevel, introHref } from "@/lib/course/catalogue";
import { canOpenCourse, courseAccess } from "@/lib/course-access";
import { BOOK_ORDER, bookOf, bookStats } from "@/lib/academic-books/web";
import type { LangBook } from "@/lib/academic-books/types";
import { LANG_BOOK_FILES } from "@/lib/academic-books/files";

export const metadata = {
  title: "Books: Academic IELTS series, Core English A1–C2 and Grade 10 Entrance English",
  description: "All Aenglish books in one place: the six-book Academic IELTS series, the Core English books from A1 to C2 with Grammar and Vocabulary, the three Academic IELTS course books, the Grade 10 Entrance English book with six mock exams, and a homework book for every course. For members.",
  robots: { index: false },
};

/** The six Academic IELTS books, in the order learners meet them. */
const IELTS_ORDER = ["writing", "speaking", "reading", "listening", "vocabulary", "grammar"] as const;
type IeltsBook = (typeof IELTS_ORDER)[number];

function Status({ written, total }: { written: number; total: number }) {
  if (total > 0 && written >= total) return <span className="chip bg-lime-100">Complete</span>;
  if (written === 0) return <span className="chip bg-butter-100">Coming soon</span>;
  return (
    <span className="chip bg-butter-100">
      {written} of {total} chapters ready
    </span>
  );
}

/** A course book this account can't open: it opens for the students and teachers of a class on that course. */
function CourseLocked({ intro, teacher }: { intro: string; teacher: boolean }) {
  return (
    <div className="mt-auto pt-6" data-course-book-locked>
      <p className="rounded-2xl border-2 border-dashed border-line bg-paper p-3 text-sm text-ink-2">
        🔒 {teacher ? "Opens when you teach a class on this course." : "Opens when you join a class on this course."} The book, homework book and online units come with the class.
      </p>
      <p className="mt-3 text-sm">
        <Link href={intro} className="font-semibold text-brand-600 underline">
          Programme and price →
        </Link>
      </p>
    </div>
  );
}

/** "Read online" and "Download PDF" side by side, for every book on this page. */
function BookActions({ read, readLabel = "Read online", readNote, pdf, pdfNote, homework, practice, practiceLabel = "Learn and practise" }: { read: string; readLabel?: string; readNote?: string; pdf: string | null; pdfNote?: string | null; homework?: string; practice?: string; practiceLabel?: string }) {
  return (
    <div className="mt-auto pt-6">
      <div className="flex flex-wrap gap-2">
        <Link href={read} className="btn btn-accent">
          {readLabel}
        </Link>
        {pdf ? (
          <a href={pdf} className="btn-ghost" download>
            Download PDF
          </a>
        ) : (
          <span className="btn-ghost cursor-not-allowed opacity-60" aria-disabled="true">
            PDF coming soon
          </span>
        )}
      </div>
      {homework && (
        <p className="mt-3 text-sm">
          <a href={homework} className="font-semibold text-brand-600 underline" download data-homework-book>
            Homework book (PDF)
          </a>
          <span className="text-mute">: every homework day, with its exercises and the answers</span>
        </p>
      )}
      {practice && (
        <p className="mt-3 text-sm">
          <Link href={practice} className="font-semibold text-brand-600 underline">
            {practiceLabel} →
          </Link>
        </p>
      )}
      {readNote && <p className="mt-2 text-sm text-mute">{readNote}</p>}
      {pdfNote && <p className="mt-2 text-sm text-mute">{pdfNote}</p>}
    </div>
  );
}

function PdfBook({ vol }: { vol: "writing" | "speaking" }) {
  const info = BOOK_INFO[vol];
  const f = BOOK_FILES[vol];
  return (
    <article className="card-pop flex flex-col overflow-hidden">
      <div className="flex justify-center bg-paper-2 px-6 pt-6 pb-4">
        <Image src={`/book/${vol}-cover.png`} alt={`Cover of ${info.title}`} width={595} height={842} className="w-36 rounded border border-line shadow-[5px_5px_0_var(--color-tang-500)]" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl leading-tight font-extrabold">{info.title}</h3>
        <p className="mt-2 text-ink-2">{info.blurb}</p>
        <ul className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
          <li className="chip bg-lime-100">Complete</li>
          {f && <li className="chip">PDF · {f.pages.toLocaleString("en-GB")} pages</li>}
        </ul>
        <BookActions
          read={`/books/${vol}`}
          practice={vol === "writing" ? "/ielts/learn/writing" : "/ielts/learn/speaking"}
          pdf={f ? `/downloads/file/${vol}` : null}
          pdfNote={pdfIsOutdated(f) ? `This PDF is from ${new Date(f!.built).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} and is being updated with the newest questions. The web version is always up to date.` : null}
        />
      </div>
    </article>
  );
}

function WebBook({ b }: { b: LangBook }) {
  const o = bookOf(b);
  if (!o) return null;
  const s = bookStats(o);
  const f = LANG_BOOK_FILES[b];
  return (
    <article className="card-pop flex flex-col overflow-hidden">
      <div className={`${b === "vocabulary" || b === "listening" ? "bg-brand-600" : "bg-ink"} px-6 pt-5 pb-2 text-white`}>
        <p className="text-xs font-extrabold tracking-[0.14em] text-tang-400 uppercase">{o.kicker}</p>
        <div className="mx-auto mt-2 max-w-[15rem] opacity-95" aria-hidden="true">
          <CoverArt book={b} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl leading-tight font-extrabold">{o.title}</h3>
        <p className="mt-2 text-ink-2">{o.subtitle}</p>
        <ul className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
          <li>
            <Status written={s.written} total={s.chapters} />
          </li>
          <li className="chip">{s.units} units</li>
          {f && <li className="chip">PDF · {f.pages.toLocaleString("en-GB")} pages</li>}
        </ul>
        <BookActions
          read={`/books/${b}`}
          practice={b === "reading" || b === "listening" ? `/ielts/learn/${b}` : "/ielts"}
          readLabel={s.written > 0 ? "Read online" : "See the contents"}
          pdf={f ? `/downloads/file/${b}` : null}
          pdfNote={f ? null : "The PDF is being prepared. The online book is the newest version."}
        />
      </div>
    </article>
  );
}

function IeltsCard({ b }: { b: IeltsBook }) {
  if (b === "writing" || b === "speaking") return <PdfBook vol={b} />;
  return (BOOK_ORDER as string[]).includes(b) ? <WebBook b={b as LangBook} /> : null;
}

export default async function BooksPage() {
  const gate = await membersGate("Books");
  if (gate) return gate;
  // Course books open only for the classes on that course; the IELTS books, Grammar and Vocabulary are free (Vu, 18 Dec 2026).
  const access = await courseAccess();
  const can = (code: string) => canOpenCourse(access, code);
  const teacher = access.role === "teacher";
  const introOf = (code: string) => {
    const c = courseOfLevel(code);
    return c ? introHref(c) : "/courses";
  };
  return (
    <WritingShell>
      <main>
        <section className="border-b border-line bg-brand-600 text-white">
          <div className="container-x py-10 sm:py-14">
            <p className="text-xs font-extrabold tracking-[0.14em] text-tang-400 uppercase">Members · Books</p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl">All our books in one place.</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/85">The six-book Academic IELTS series aimed at Band 9, and the Core English course books from A1 to C2. Every book can be read online and downloaded as a PDF. The IELTS series, Core Grammar and Core Vocabulary are free with an account; each course book opens for the students and teachers of a class on that course. Free IELTS lessons, practice and tests are in IELTS practice; the full programmes are in the Courses.</p>
            <nav className="mt-6 flex flex-wrap gap-2" aria-label="Book sections">
              <a href="#ielts" className="btn btn-white">
                Academic IELTS (6 books)
              </a>
              <a href="#core" className="btn btn-white">
                Core English A1–C2
              </a>
            </nav>
          </div>
        </section>

        <section id="ielts" className="container-x scroll-mt-24 py-10 sm:py-12">
          <p className="eyebrow">Series 1</p>
          <h2 className="h2 mt-1">Academic IELTS</h2>
          <div className="mt-3">
            <IeltsTabs active="books" />
          </div>
          <p className="mt-2 max-w-2xl text-ink-2">Six books that work as one course: one for each skill, plus Vocabulary and Grammar. The books point to each other where they help.</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {IELTS_ORDER.map((b) => (
              <IeltsCard key={b} b={b} />
            ))}
          </div>
          {BOOK_FILES.complete && (
            <p className="mt-6 text-ink-2">
              Want Writing and Speaking in one file?{" "}
              <Link href="/downloads" className="font-semibold text-brand-600 underline">
                Get the complete Writing &amp; Speaking book
              </Link>
              .
            </p>
          )}
        </section>

        <section id="core" className="scroll-mt-24 border-t border-line bg-white">
          <div className="container-x py-10 sm:py-12">
            <p className="eyebrow">Series 2</p>
            <h2 className="h2 mt-1">Core English A1–C2</h2>
            <p className="mt-2 max-w-2xl text-ink-2">
              One book for each level of the{" "}
              <Link href="/course" className="font-semibold text-brand-600 underline">
                Core English course
              </Link>
              : 12 units (14 in C2), reviews and tests, with answers, and a homework book with every homework day of the course.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {COURSE_FRAMEWORK.map((l) => {
                const lv = l.code.toLowerCase();
                return (
                  <article key={l.code} className="card flex flex-col p-5">
                    <div className="flex items-center gap-2">
                      <LevelChip level={l.code} />
                      <span className="text-sm font-semibold text-mute">IELTS {l.ielts}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-extrabold">
                      {l.code} {l.name}
                    </h3>
                    <p className="mt-1 text-[15px] text-ink-2">{l.aim}</p>
                    {can(l.code) ? (
                      <BookActions read={`/books/core-${lv}`} pdf={`/course/${lv}/book`} homework={`/course/${lv}/book?part=homework`} practice={`/course/${lv}`} practiceLabel={`Learn ${l.code} online`} />
                    ) : (
                      <CourseLocked intro={introOf(l.code)} teacher={teacher} />
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="core-reference" className="container-x scroll-mt-24 py-10 sm:py-12">
          <p className="eyebrow">Core English reference</p>
          <h2 className="h2 mt-1">Grammar and Vocabulary A1–C2</h2>
          <p className="mt-2 max-w-2xl text-ink-2">Two books for the whole Core English course, built from its units, so they always match what you study.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {REF_BOOKS.map((b) => (
              <article key={b} className="card flex flex-col p-5">
                <h3 className="font-display text-xl font-extrabold">{REF_INFO[b].title}</h3>
                <p className="mt-1 text-sm font-semibold text-mute">
                  {b === "grammar" ? `${grammarCount()} grammar points` : `${wordCount()} words and phrases`} · 6 levels
                </p>
                <p className="mt-2 text-[15px] text-ink-2">{REF_INFO[b].blurb}</p>
                <BookActions read={refHref(b)} pdf={refPdf(b)} practice="/course" practiceLabel="Learn Core English online" />
              </article>
            ))}
          </div>
        </section>

        <section id="ielts-courses" className="container-x scroll-mt-24 py-10 sm:py-12">
          <p className="eyebrow">Series 3</p>
          <h2 className="h2 mt-1">Academic IELTS course books</h2>
          <p className="mt-2 max-w-2xl text-ink-2">
            One book for each{" "}
            <Link href="/courses#ielts" className="font-semibold text-brand-600 underline">
              Academic IELTS course
            </Link>
            : a Starter unit on the grammar map, 12 units with all four papers in every unit, two reviews and an end-of-course test, with answers, and a homework book for each. They point to the chapters of the Academic IELTS books above.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {IELTS_FRAMEWORK.map((l) => {
              const lv = l.code.toLowerCase();
              const c = courseOfLevel(l.code);
              return (
                <article key={l.code} className="card flex flex-col p-5">
                  <div className="flex items-center gap-2">
                    <LevelChip level={l.code} />
                    <span className="text-sm font-semibold text-mute">IELTS {l.ielts}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-extrabold">Academic IELTS {l.name}</h3>
                  <p className="mt-1 text-[15px] text-ink-2">{l.aim}</p>
                  {can(l.code) ? (
                    <BookActions read={coreBookHref(l.code)} pdf={`/course/${lv}/book`} homework={`/course/${lv}/book?part=homework`} practice={`/course/${lv}`} practiceLabel="Learn the course online" />
                  ) : (
                    <CourseLocked intro={introOf(l.code)} teacher={teacher} />
                  )}
                  {c && can(l.code) && (
                    <Link href={introHref(c)} className="mt-2 text-sm font-semibold text-brand-600 underline">
                      Programme and price
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section id="grade-10" className="scroll-mt-24 border-t border-line bg-white">
          <div className="container-x py-10 sm:py-12">
            <p className="eyebrow">Series 4</p>
            <h2 className="h2 mt-1">Grade 10 Entrance English</h2>
            <p className="mt-2 max-w-2xl text-ink-2">
              The book of the{" "}
              <Link href="/courses/grade-10-entrance" className="font-semibold text-brand-600 underline">
                Grade 10 Entrance English course
              </Link>
              : a Starter unit on the Hà Nội paper, 12 units with exam practice, two reviews, an end-of-course test and six full mock exams of 40 questions, with answers and explanations, and a homework book.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {EXAM10_FRAMEWORK.map((l) => {
                const lv = l.code.toLowerCase();
                return (
                  <article key={l.code} className="card flex flex-col p-5">
                    <div className="flex items-center gap-2">
                      <LevelChip level={l.code} />
                      <span className="text-sm font-semibold text-mute">40 questions · 60 minutes</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-extrabold">Grade 10 Entrance English</h3>
                    <p className="mt-1 text-[15px] text-ink-2">{l.aim}</p>
                    {can(l.code) ? (
                      <BookActions read={coreBookHref(l.code)} pdf={`/course/${lv}/book`} homework={`/course/${lv}/book?part=homework`} practice={`/course/${lv}`} practiceLabel="Learn the course online" />
                    ) : (
                      <CourseLocked intro={introOf(l.code)} teacher={teacher} />
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </WritingShell>
  );
}
