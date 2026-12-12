import Image from "next/image";
import Link from "next/link";
import { BOOK_FILES } from "@/lib/book/files";

const POINTS = [
  "200 Writing questions: every Task 1 visual type and every Task 2 essay type",
  "94 Speaking sets: 50 Part 1 topics and 44 cue cards with Part 3 discussions",
  "A plan and two Band 9 models for every question, with an examiner's commentary",
  "Colour-coded 'Language to remember' panels: grammar, vocabulary, collocations, idioms",
];

/** "Our book" feature: the free members-only PDF Academic IELTS Writing & Speaking. Used on the home and About pages. */
export default function BookPromo({ from = "home" }: { from?: "home" | "about" }) {
  const pages = BOOK_FILES.complete?.pages;
  return (
    <div className="card-pop grid items-center gap-10 bg-white p-6 sm:p-10 lg:grid-cols-[auto_1fr]">
      <Link href="/downloads" className="mx-auto block w-48 shrink-0 -rotate-2 transition hover:rotate-0 sm:w-56" aria-label="Academic IELTS Writing & Speaking, open the Downloads page">
        <Image
          src="/book/complete-cover.png"
          alt="Cover of Academic IELTS Writing & Speaking"
          width={595}
          height={842}
          className="rounded-md border-2 border-ink shadow-[6px_6px_0_0_var(--color-ink)]"
        />
      </Link>
      <div>
        <p className="eyebrow">{from === "about" ? "Written by An and the Aenglish team" : "New · Free for members"}</p>
        <h2 className="section-title mt-3">Our book: Academic IELTS Writing &amp; Speaking</h2>
        <p className="mt-4 max-w-2xl text-lg text-ink-2">
          {from === "about"
            ? "Everything we teach for IELTS Writing and Speaking, in one book we wrote ourselves. It shows not just what a Band 9 answer looks like, but why it gets Band 9, so you can do the same."
            : "Our whole IELTS Writing and Speaking bank in one professional book. Learn why a Band 9 answer works, then write and speak like it."}
          {pages ? ` ${pages.toLocaleString("en-US")} pages, free to download for every Aenglish member.` : " Free to download for every Aenglish member."}
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {POINTS.map((p) => (
            <li key={p} className="flex gap-3 text-[15px]">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime-300 text-sm font-extrabold" aria-hidden="true">✓</span>
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/downloads" className="btn btn-accent btn-lg">Get the book (PDF)</Link>
          <Link href="/join" className="btn-ghost btn-lg">Not a member? Join free</Link>
        </div>
        <p className="mt-4 text-xs text-mute">Original material written by Aenglish. Not an official Cambridge or IELTS publication.</p>
      </div>
    </div>
  );
}
