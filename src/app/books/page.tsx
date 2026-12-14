import Link from "next/link";
import { membersGate } from "@/components/MembersOnly";
import { WritingShell } from "@/components/writing/parts";
import { CoverArt } from "@/components/academic-book/AcademicBook";
import { BOOK_ORDER, bookOf, bookStats } from "@/lib/academic-books/web";

export const metadata = {
  title: "IELTS books: Academic Vocabulary and Academic Grammar",
  description: "Two free Aenglish books for IELTS Academic Writing and Speaking: Academic IELTS Vocabulary and Academic IELTS Grammar, with examples from Band 9 models. For members.",
  robots: { index: false },
};

export default async function BooksPage() {
  const gate = await membersGate("Books");
  if (gate) return gate;
  return (
    <WritingShell>
      <main>
        <section className="border-b border-line bg-brand-600 text-white">
          <div className="container-x py-10 sm:py-14">
            <p className="text-xs font-extrabold tracking-[0.14em] text-tang-400 uppercase">Members · IELTS books</p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl">Vocabulary and grammar for Band 9.</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/85">
              Two complete books for IELTS Academic Writing and Speaking. Every example comes from the Band 9 models in our practice bank, and every unit ends with practice and answers.
            </p>
          </div>
        </section>
        <div className="container-x grid gap-6 py-10 sm:py-12 md:grid-cols-2">
          {BOOK_ORDER.map((b) => {
            const o = bookOf(b)!;
            const s = bookStats(o);
            return (
              <article key={b} className="card-pop flex flex-col overflow-hidden">
                <div className={`${b === "vocabulary" ? "bg-brand-600" : "bg-ink"} px-6 pt-6 pb-2 text-white`}>
                  <p className="text-xs font-extrabold tracking-[0.14em] text-tang-400 uppercase">{o.kicker}</p>
                  <h2 className="mt-2 font-display text-3xl leading-tight font-extrabold">{o.title}</h2>
                  <div className="mx-auto mt-3 max-w-xs opacity-95" aria-hidden="true">
                    <CoverArt book={b} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-ink-2">{o.subtitle}</p>
                  <ul className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
                    <li className="chip">{s.chapters} chapters</li>
                    <li className="chip">{s.units} units</li>
                    <li className="chip">Answer keys</li>
                  </ul>
                  <div className="mt-auto pt-6">
                    <Link href={`/books/${b}`} className="btn btn-accent">
                      Open the book
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </main>
    </WritingShell>
  );
}
