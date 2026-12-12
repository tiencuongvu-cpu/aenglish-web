/**
 * Print view of the downloadable book. Only exists while the book is being built
 * (BOOK_PRINT=1, see scripts/build-ielts-book.mjs); on the live site it is a 404.
 * Members download the finished PDF from /downloads.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import Book, { runningHeads } from "@/components/book/Book";
import { bookOutline, bookParts, VOLUME_TITLE, type BookVolume } from "@/lib/book/build";
import "./book-fonts.css";
import "./book.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "Book print view", robots: { index: false, follow: false } };

/** The A* tile (same drawing as LogoMark) for the page footers. */
const LOGO = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 40 40"><rect x="1" y="1" width="38" height="38" rx="11" fill="#121117"/><path d="M8.6 31 16.4 9.5h5.1L29.3 31h-5.2l-1.7-5H15.5l-1.7 5H8.6Zm8.3-9.1h4.1l-2-6.3-2.1 6.3Z" fill="#fff"/><path d="m31.2 5.2 1.35 2.9 3.15.37-2.33 2.15.62 3.12-2.79-1.57-2.79 1.57.62-3.12-2.33-2.15 3.15-.37 1.35-2.9Z" fill="#ffc629" stroke="#121117" stroke-width="1.2" stroke-linejoin="round"/></svg>',
)}`;

const VOLS: BookVolume[] = ["complete", "writing", "speaking"];

export default async function BookPrint({ params }: { params: Promise<{ vol: string }> }) {
  if (process.env.BOOK_PRINT !== "1") notFound();
  const { vol } = await params;
  if (!VOLS.includes(vol as BookVolume)) notFound();
  const v = vol as BookVolume;
  const parts = bookParts(v);
  const file = path.join(process.cwd(), ".book-build", `pages-${v}.json`);
  const pages = existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as Record<string, number>) : {};
  const title = `Academic IELTS ${VOLUME_TITLE[v]}`;
  const J = JSON.stringify;
  const heads = runningHeads(parts, v)
    .map((h) => `@page ${h.name} { @top-left { content: ${J(h.left)}; } @top-right { content: ${J(h.right)}; } }`)
    .join("\n");
  const css = `@page { @top-right { content: ${J(title)}; } @bottom-left { content: url("${LOGO}") "  " ${J(title)}; } }\n${heads}\n@page front { @top-left { content: none; } @top-center { content: none; } @top-right { content: none; } }`;
  return (
    <div className="bk-root">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <script id="bk-outline" type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bookOutline(parts)).replace(/</g, "\\u003c") }} />
      <Book vol={v} parts={parts} pages={pages} />
    </div>
  );
}
