import Image from "next/image";
import Link from "next/link";
import { BOOK_FILES } from "@/lib/book/files";
import { REF_BOOKS, refHref } from "@/lib/book/reference";
import { coreBookHref } from "@/lib/book/web";
import { COURSES, coursesIn } from "@/lib/course/catalogue";
import { capital, EXTRA_SERIES, numberWord } from "@/lib/course/series";
import { IELTS_FRAMEWORK } from "@/lib/course/framework-ielts";

const IELTS_BOOKS: [string, string][] = [
  ["Writing", "/books#ielts"],
  ["Speaking", "/books#ielts"],
  ["Reading", "/books/reading"],
  ["Listening", "/books/listening"],
  ["Vocabulary", "/books/vocabulary"],
  ["Grammar", "/books/grammar"],
];
const CORE_BOOKS: [string, string][] = [
  ...(["A1", "A2", "B1", "B2", "C1", "C2"].map((l) => [l, coreBookHref(l)]) as [string, string][]),
  ["Grammar A1–C2", refHref("grammar")],
  ["Vocabulary A1–C2", refHref("vocabulary")],
];
const EXTRA_SHELVES = EXTRA_SERIES.map((s) => ({ s, books: coursesIn(s.id).map((c) => [c.short, coreBookHref(c.level)] as [string, string]) }));
/** The six IELTS books, Grammar and Vocabulary, and one book for each course. */
const BOOK_COUNT = IELTS_BOOKS.length + REF_BOOKS.length + COURSES.length;
const COURSE_BOOKS: [string, string][] = IELTS_FRAMEWORK.map((l) => [l.name, coreBookHref(l.code)]);

function Shelf({ title, note, books }: { title: string; note: string; books: [string, string][] }) {
  return (
    <div>
      <p className="font-display text-lg font-bold">{title}</p>
      <p className="text-sm text-mute">{note}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {books.map(([name, href]) => (
          <li key={name}>
            <Link href={href} className="flex items-center gap-2 rounded-xl border-2 border-line bg-paper px-3 py-1.5 text-sm font-bold hover:border-ink">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime-300 text-xs font-extrabold" aria-hidden="true">✓</span>
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** "Our books" feature: every Aenglish book (Academic IELTS series, Core English A1–C2, IELTS course books). Home and About pages. */
export default function BookPromo({ from = "home" }: { from?: "home" | "about" }) {
  const pages = BOOK_FILES.complete?.pages;
  return (
    <div className="card-pop grid items-center gap-10 bg-white p-6 sm:p-10 lg:grid-cols-[auto_1fr]">
      <Link href="/books" className="mx-auto block w-48 shrink-0 -rotate-2 transition hover:rotate-0 sm:w-56" aria-label="Our books: open the Books page">
        <Image
          src="/book/complete-cover.png"
          alt="Cover of Academic IELTS Writing & Speaking"
          width={595}
          height={842}
          className="rounded-md border-2 border-ink shadow-[6px_6px_0_0_var(--color-ink)]"
        />
      </Link>
      <div>
        <p className="eyebrow">{from === "about" ? "Written by An and the Aenglish team" : "Free with an account"}</p>
        <h2 className="section-title mt-3">Our books, from A1 to Band 9</h2>
        <p className="mt-4 max-w-2xl text-lg text-ink-2">
          {capital(numberWord(BOOK_COUNT))} books we wrote ourselves, to read on the web or download as PDF, plus a homework book for each of our {numberWord(COURSES.length)} courses. They show not just the right answer but why it is right, so you can do the same.
          {pages ? ` The Academic IELTS Writing & Speaking book alone runs to ${pages.toLocaleString("en-US")} pages.` : ""}
        </p>
        <div className="mt-6 space-y-5">
          <Shelf title="Academic IELTS series" note="Six books, one for each paper plus Vocabulary and Grammar, with Band 9 answers explained." books={IELTS_BOOKS} />
          <Shelf title="Core English A1–C2" note="A book for each level of the Core English course, and a Grammar and a Vocabulary book for all six levels." books={CORE_BOOKS} />
          <Shelf title="Academic IELTS course books" note="One for each IELTS course: a Starter unit, 12 units, reviews and a final test." books={COURSE_BOOKS} />
          {EXTRA_SHELVES.map(({ s, books }) => (
            <Shelf key={s.id} title={s.name} note={capital(s.page.book)} books={books} />
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/books" className="btn btn-accent btn-lg">See all books</Link>
          <Link href="/ielts" className="btn-ghost btn-lg">Start free IELTS practice</Link>
        </div>
        <p className="mt-4 text-xs text-mute">Original material written by Aenglish. Not an official Cambridge or IELTS publication.</p>
      </div>
    </div>
  );
}
