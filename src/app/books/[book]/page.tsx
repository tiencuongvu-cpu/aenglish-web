import Link from "next/link";
import { notFound } from "next/navigation";
import { membersGate } from "@/components/MembersOnly";
import { WritingShell } from "@/components/writing/parts";
import { Intro } from "@/components/academic-book/AcademicBook";
import { bookOf, chapterHref } from "@/lib/academic-books/web";
import "../book-web.css";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ book: string }> }) {
  const o = bookOf((await params).book);
  return { title: o ? `${o.title}: contents` : "Book", robots: { index: false } };
}

export default async function BookContents({ params }: { params: Promise<{ book: string }> }) {
  const gate = await membersGate("Books");
  if (gate) return gate;
  const o = bookOf((await params).book);
  if (!o) notFound();
  return (
    <WritingShell>
      <main className="bkw py-8 sm:py-10">
        <div className="bk px-3">
          <p className="lb-web-crumbs">
            <Link href="/books">IELTS books</Link> › {o.title}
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
