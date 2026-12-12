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
  const heads = runningHeads(parts, v)
    .map((h) => `@page ${h.name} { @top-left { content: ${JSON.stringify(h.left)}; } }`)
    .join("\n");
  const css = `@page { @top-right { content: ${JSON.stringify(title)}; } }\n${heads}\n@page front { @top-right { content: none; } }`;
  return (
    <div className="bk-root">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <script id="bk-outline" type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bookOutline(parts)).replace(/</g, "\\u003c") }} />
      <Book vol={v} parts={parts} pages={pages} />
    </div>
  );
}
