/**
 * Print view of the Vocabulary and Grammar books. Only exists while a book is being built
 * (BOOK_PRINT=1, see scripts/build-academic-books.mjs); on the live site it is a 404.
 * Same design as /book-print (shares its CSS and fonts).
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import AcademicBook, { langOutline, langRunningHeads } from "@/components/academic-book/AcademicBook";
import { LANG_BOOKS } from "@/lib/academic-books";
import type { LangBook } from "@/lib/academic-books/types";
import "../../book-print/[vol]/book-fonts.css";
import "../../book-print/[vol]/book.css";
import "./academic.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "Book print view", robots: { index: false, follow: false } };

const LOGO = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 40 40"><rect x="1" y="1" width="38" height="38" rx="11" fill="#121117"/><path d="M8.6 31 16.4 9.5h5.1L29.3 31h-5.2l-1.7-5H15.5l-1.7 5H8.6Zm8.3-9.1h4.1l-2-6.3-2.1 6.3Z" fill="#fff"/><path d="m31.2 5.2 1.35 2.9 3.15.37-2.33 2.15.62 3.12-2.79-1.57-2.79 1.57.62-3.12-2.33-2.15 3.15-.37 1.35-2.9Z" fill="#ffc629" stroke="#121117" stroke-width="1.2" stroke-linejoin="round"/></svg>',
)}`;

export default async function AcademicBookPrint({ params, searchParams }: { params: Promise<{ book: string }>; searchParams: Promise<{ sample?: string }> }) {
  if (process.env.BOOK_PRINT !== "1") notFound();
  const { book } = await params;
  if (!(book in LANG_BOOKS)) notFound();
  const o = LANG_BOOKS[book as LangBook];
  const sample = (await searchParams).sample === "1";
  const file = path.join(process.cwd(), ".book-build", `pages-${book}.json`);
  const pages = existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as Record<string, number>) : {};
  const J = JSON.stringify;
  const heads = langRunningHeads(o)
    .map((h) => `@page ${h.name} { @top-left { content: ${J(h.left)}; } @top-right { content: ${J(h.right)}; } }`)
    .join("\n");
  const css = `@page { @top-right { content: ${J(o.title)}; } @bottom-left { content: url("${LOGO}") "  " ${J(o.title)}; } }\n${heads}`;
  return (
    <div className="bk-root">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <script id="bk-outline" type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(langOutline(o)).replace(/</g, "\\u003c") }} />
      <AcademicBook o={o} pages={pages} sample={sample} />
    </div>
  );
}
