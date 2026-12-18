import Link from "next/link";
import IeltsTabs from "@/components/ielts/IeltsTabs";
import { notFound } from "next/navigation";
import { courseGate, membersGate } from "@/components/MembersOnly";
import { WritingShell } from "@/components/writing/parts";
import { Chapter } from "@/components/academic-book/AcademicBook";
import { bookOf, chapterHref, chapterNav, chaptersOf } from "@/lib/academic-books/web";
import { CoreAnswers, CoreItemPage, RefPage, VolAppendices, VolChapter } from "@/components/book-web/Readers";
import { REF_INFO, REF_LEVELS, refOf } from "@/lib/book/reference";
import { BOOK_INFO } from "@/lib/book/files";
import { bookName, coreItemCode, coreItems, coreItemTitle, coreLevelOf, isVolBook, volChapters } from "@/lib/book/web";
import "../../book-web.css";

export const dynamic = "force-dynamic";

type P = { params: Promise<{ book: string; chapter: string }> };

export async function generateMetadata({ params }: P) {
  const { book, chapter } = await params;
  if (isVolBook(book)) {
    const vc = volChapters(book).find((x) => String(x.c.no) === chapter)?.c;
    return { title: `${vc ? `${vc.no}. ${vc.title}` : "Appendices"} · ${BOOK_INFO[book].title}`, robots: { index: false } };
  }
  const rb = refOf(book);
  if (rb) {
    const lvl = REF_LEVELS.find((l) => l.toLowerCase() === chapter);
    return { title: `${lvl ?? (rb === "grammar" ? "Answers" : "Index")} · ${REF_INFO[rb].title}`, robots: { index: false } };
  }
  const lv = coreLevelOf(book);
  if (lv) {
    const it = coreItems(lv).find((x) => coreItemCode(x).toLowerCase() === chapter);
    return { title: `${it ? coreItemTitle(it) : "Answer key"} · ${bookName(lv)}`, robots: { index: false } };
  }
  const o = bookOf(book);
  const c = o && chaptersOf(o).find((x) => String(x.c.no) === chapter)?.c;
  return { title: o && c ? `${c.no}. ${c.title} · ${o.title}` : "Book", robots: { index: false } };
}

export default async function BookChapter({ params }: P) {
  const gate = await membersGate("Books");
  if (gate) return gate;
  const { book, chapter } = await params;
  if (isVolBook(book)) {
    if (chapter === "appendices")
      return (
        <WritingShell>
          <VolAppendices v={book} />
        </WritingShell>
      );
    const no = Number(chapter);
    if (!volChapters(book).some((x) => x.c.no === no)) notFound();
    return (
      <WritingShell>
        <VolChapter v={book} no={no} />
      </WritingShell>
    );
  }
  const rb = refOf(book);
  if (rb) {
    const ok = REF_LEVELS.some((l) => l.toLowerCase() === chapter) || chapter === (rb === "grammar" ? "answers" : "index");
    if (!ok) notFound();
    return (
      <WritingShell>
        <RefPage b={rb} part={chapter} />
      </WritingShell>
    );
  }
  const lv = coreLevelOf(book);
  if (lv) {
    // A course's book opens for the classes on that course only (Vu, 18 Dec 2026).
    const cg = await courseGate(lv);
    if (cg) return cg;
    if (chapter === "answers")
      return (
        <WritingShell>
          <CoreAnswers level={lv} />
        </WritingShell>
      );
    if (!coreItems(lv).some((x) => coreItemCode(x).toLowerCase() === chapter)) notFound();
    return (
      <WritingShell>
        <CoreItemPage level={lv} code={chapter} />
      </WritingShell>
    );
  }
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
        <div className="container-x mb-6 max-w-4xl">
          <IeltsTabs active="books" />
        </div>
        <div className="bk px-3">
          <p className="lb-web-crumbs">
            <Link href="/books">Books</Link> › <Link href={`/books/${o.book}`}>{o.title}</Link> › Part {ref.p.letter} · {ref.p.title}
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
