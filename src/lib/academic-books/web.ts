/** Helpers for the web pages of the language books (/books). */
import { LANG_BOOKS } from ".";
import type { BookOutline, LangBook, OutlineChapter, OutlinePart } from "./types";

export const BOOK_ORDER: LangBook[] = ["listening", "reading", "vocabulary", "grammar"];

export function bookOf(slug: string): BookOutline | undefined {
  return (BOOK_ORDER as string[]).includes(slug) ? LANG_BOOKS[slug as LangBook] : undefined;
}

export type ChapterRef = { c: OutlineChapter; p: OutlinePart };

export function chaptersOf(o: BookOutline): ChapterRef[] {
  return o.parts.flatMap((p) => p.chapters.map((c) => ({ c, p })));
}

export function bookStats(o: BookOutline) {
  const all = chaptersOf(o);
  return {
    chapters: all.length,
    written: all.filter((x) => x.c.body).length,
    units: all.reduce((a, x) => a + x.c.units.length, 0),
  };
}

/** The chapter with this number, and the written chapters before and after it. */
export function chapterNav(o: BookOutline, no: number) {
  const written = chaptersOf(o).filter((x) => x.c.body);
  const i = written.findIndex((x) => x.c.no === no);
  return { here: written[i], prev: i > 0 ? written[i - 1] : undefined, next: i >= 0 ? written[i + 1] : undefined };
}

export const chapterHref = (book: LangBook, no: number) => `/books/${book}/${no}`;
