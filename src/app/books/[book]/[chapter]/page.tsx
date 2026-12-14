import Link from "next/link";
import { notFound } from "next/navigation";
import { membersGate } from "@/components/MembersOnly";
import { WritingShell } from "@/components/writing/parts";
import { Chapter } from "@/components/academic-book/AcademicBook";
import { bookOf, chapterHref, chapterNav, chaptersOf } from "@/lib/academic-books/web";
import "../../book-web.css";

export const dynamic = "force-dynamic";

type P = { params: Promise<{ book: string; chapter: string }> };

export async function generateMetadata({ params }: P) {
  const { book, chapter } = await params;
  const o = bookOf(book);
  const c = o && chaptersOf(o).find((x) => String(x.c.no) === chapter)?.c;
  return { title: o && c ? `${c.no}. ${c.title} · ${o.title}` : "Book", robots: { index: false } };
}

export default async function BookChapter({ params }: P) {
  const gate = await membersGate("Books");
  if (gate) return gate;
  const { book, chapter } = await params;
  const o = bookOf(book);
  if (!o) notFound();
  const ref = chaptersOf(o).find((x) => String(x.c.no) === chapter);
  if (!ref) notFound();
  const { prev, next } = chapterNav(o, ref.c.no);
  const nav = (
    <nav className="lb-web-nav">
      {prev ? <Link href={chapterHref(o.book, prev.c.no)}>← {prev.c.no}. {prev.c.title}</Link> : <Link href={`/books/${o.book}`}>← Contents</Link>}
      {next ? <Link href={chapterHref(o.book, next.c.no)}>{next.c.no}. {next.c.title} →</Link> : <Link href={`/books/${o.book}`}>Contents →</Link>}
    </nav>
  );
  return (
    <WritingShell>
      <main className="bkw py-8 sm:py-10">
        <div className="bk px-3">
          <p className="lb-web-crumbs">
            <Link href="/books">IELTS books</Link> › <Link href={`/books/${o.book}`}>{o.title}</Link> › Part {ref.p.letter} · {ref.p.title}
          </p>
          {ref.c.body ? (
            <section className="bk-sheet">
              <Chapter c={ref.c} p={ref.p} pages={{}} />
            </section>
          ) : (
            <section className="bk-sheet">
              <p className="bk-eyebrow">Chapter {ref.c.no}</p>
              <h1 className="bk-ch-title">{ref.c.title}</h1>
              <p className="bk-lead" style={{ marginTop: "4mm" }}>
                This chapter is being written and will appear here soon.
              </p>
            </section>
          )}
          {nav}
        </div>
      </main>
    </WritingShell>
  );
}
