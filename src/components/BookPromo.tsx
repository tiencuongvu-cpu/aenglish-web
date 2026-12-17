import Image from "next/image";
import Link from "next/link";
import { BOOK_FILES } from "@/lib/book/files";

const SERIES: [string, string][] = [
  ["Writing", "/books#ielts"],
  ["Speaking", "/books#ielts"],
  ["Reading", "/books/reading"],
  ["Listening", "/books/listening"],
  ["Vocabulary", "/books/vocabulary"],
  ["Grammar", "/books/grammar"],
];

/** "Our books" feature: the Academic IELTS series (members only). Used on the home and About pages. */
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
        <h2 className="section-title mt-3">Our books: the Academic IELTS series</h2>
        <p className="mt-4 max-w-2xl text-lg text-ink-2">
          Six books we wrote ourselves, one for each part of IELTS Academic. They show not just what a Band 9 answer looks like, but why it gets Band 9, so you can do the same. Members also get our Core English course books from A1 to C2.
          {pages ? ` The Writing & Speaking book alone runs to ${pages.toLocaleString("en-US")} pages.` : ""}
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {SERIES.map(([name, href]) => (
            <li key={name}>
              <Link href={href} className="flex items-center gap-2 rounded-xl border-2 border-line bg-paper px-3 py-2 font-bold hover:border-ink">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime-300 text-sm font-extrabold" aria-hidden="true">✓</span>
                {name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/books" className="btn btn-accent btn-lg">See all books</Link>
          <Link href="/ielts" className="btn-ghost btn-lg">Start free IELTS practice</Link>
        </div>
        <p className="mt-4 text-xs text-mute">Original material written by Aenglish. Not an official Cambridge or IELTS publication.</p>
      </div>
    </div>
  );
}
