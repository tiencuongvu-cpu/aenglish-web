import Link from "next/link";
import IeltsTabs from "@/components/ielts/IeltsTabs";
import { notFound } from "next/navigation";
import { courseGate, membersGate } from "@/components/MembersOnly";
import { WritingShell } from "@/components/writing/parts";
import { Intro } from "@/components/academic-book/AcademicBook";
import { bookOf, chapterHref } from "@/lib/academic-books/web";
import { CoreContents, RefContents, VolContents } from "@/components/book-web/Readers";
import { REF_INFO, refOf } from "@/lib/book/reference";
import { BOOK_INFO } from "@/lib/book/files";
import { bookName, coreLevelOf, isVolBook } from "@/lib/book/web";
import "../book-web.css";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ book: string }> }) {
  const slug = (await params).book;
  const o = bookOf(slug);
  const lv = coreLevelOf(slug);
  const rb = refOf(slug);
  const title = rb ? REF_INFO[rb].title : o ? o.title : isVolBook(slug) ? BOOK_INFO[slug].title : lv ? bookName(lv) : null;
  return { title: title ? `${title}: read online` : "Book", robots: { index: false } };
}

export default async function BookContents({ params }: { params: Promise<{ book: string }> }) {
  const gate = await membersGate("Books");
  if (gate) return gate;
  const slug = (await params).book;
  if (isVolBook(slug))
    return (
      <WritingShell>
        <VolContents v={slug} />
      </WritingShell>
    );
  const rb = refOf(slug);
  if (rb)
    return (
      <WritingShell>
        <RefContents b={rb} />
      </WritingShell>
    );
  const lv = coreLevelOf(slug);
  if (lv) {
    // A course's book opens for the classes on that course only (Vu, 18 Dec 2026).
    const cg = await courseGate(lv);
    if (cg) return cg;
  }
  if (lv)
    return (
      <WritingShell>
        <CoreContents level={lv} />
      </WritingShell>
    );
  const o = bookOf(slug);
  if (!o) notFound();
  return (
    <WritingShell>
      <main className="bkw py-8 sm:py-10">
        <div className="container-x mb-6 max-w-4xl">
          <IeltsTabs active="books" />
        </div>
        <div className="bk px-3">
          <p className="lb-web-crumbs">
            <Link href="/books">Books</Link> › {o.title}
          </p>
          <section className="bk-sheet">
            <p className="bk-eyebrow">{o.kicker}</p>
            <h1 className="bk-tp-title" style={{ marginTop: "3mm" }}>
              {o.title}
            </h1>
            <p className="bk-tp-sub">{o.subtitle}</p>
            <h2 className="bk-h3" style={{ marginTop: "8mm" }}>
              Contents
            </h2>
            <p>
              <a className="lb-link" href="#intro">
                Introduction: how to use this book
              </a>
            </p>
            {o.parts.map((p) => (
              <div key={p.anchor} className="lb-web-toc">
                <p className="bk-toc-part" style={{ marginTop: "5mm" }}>
                  <span style={{ display: "block", padding: "2mm 3mm" }}>
                    Part {p.letter} · {p.title}
                  </span>
                </p>
                <p className="bk-note" style={{ margin: "2mm 0" }}>
                  {p.blurb}
                </p>
                {p.chapters.map((c) => (
                  <div key={c.anchor}>
                    <Link href={chapterHref(o.book, c.no)}>
                      <span className="bk-finder-code">{c.no}</span>
                      <span className="bk-toc-label" style={{ fontWeight: 800 }}>
                        {c.title}
                      </span>
                    </Link>
                    <p className="bk-toc-sub" style={{ margin: "0 0 1mm 14mm" }}>
                      {c.units.map((u) => `${u.code} ${u.title}`).join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            ))}
            <p className="bk-toc-note">
              Appendices: {o.appendices.map(([l, t]) => `${l} ${t}`).join(" · ")}
            </p>
          </section>
          <section className="bk-sheet">
            <Intro o={o} />
          </section>
          <nav className="lb-web-nav">
            <Link href="/books">← All books</Link>
            <Link href={chapterHref(o.book, 1)}>Start: Chapter 1 →</Link>
          </nav>
        </div>
      </main>
    </WritingShell>
  );
}
