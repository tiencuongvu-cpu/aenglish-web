/**
 * The contents list next to every page of the online books (BookToc). One function per kind of book;
 * the parts of the open page itself (Reading, Vocabulary, "The plan" …) are read from the page in the browser.
 */
import { chapterHref } from "@/lib/academic-books/web";
import type { BookOutline } from "@/lib/academic-books/types";
import type { Level } from "@/lib/course/types";
import { unitTitle } from "./build";
import { levelName, REF_INFO, REF_LEVELS, refHref, type RefBook } from "./reference";
import { BOOK_INFO } from "./files";
import { bookName, coreBookHref, coreItemCode, coreItemHref, coreItems, coreItemTitle, volChapterHref, volParts, volUnitHref, type VolBook } from "./web";

export type TocLink = { href: string; label: string; code?: string; here?: boolean };
export type TocItem = TocLink & { subs?: TocLink[]; /** A line inside this item is the open page. */ open?: boolean };
export type Toc = { title: string; href: string; groups: { title?: string; items: TocItem[] }[] };

const intro = (href: string): TocItem => ({ href: `${href}#intro`, label: "How to use this book" });

/** Writing and Speaking. `here` = chapter number or "appendices"; `unit` = code of the open question. */
export function volToc(v: VolBook, here: string, unit?: string): Toc {
  const href = `/books/${v}`;
  const unitHref = volUnitHref(v);
  return {
    title: BOOK_INFO[v].title,
    href,
    groups: [
      { items: [intro(href)] },
      ...volParts(v).map((p) => ({
        title: `Part ${p.letter} · ${p.title}`,
        items: p.chapters.map((c): TocItem => {
          const open = String(c.no) === here;
          return {
            href: volChapterHref(v, c.no),
            code: String(c.no),
            label: c.title,
            here: open && !unit,
            open,
            // Only the open chapter lists its questions: a book has hundreds.
            subs: open && "groups" in c ? c.groups.flatMap((g) => g.units).map((u) => ({ href: unitHref(u), code: u.code, label: unitTitle(u), here: u.code.toLowerCase() === unit?.toLowerCase() })) : undefined,
          };
        }),
      })),
      { title: "At the back", items: [{ href: `${href}/appendices`, label: "Language banks, self-check lists and index", here: here === "appendices" }] },
    ],
  };
}

/** Reading, Listening, Vocabulary and Grammar (Academic IELTS). */
export function langToc(o: BookOutline, here: number): Toc {
  const href = `/books/${o.book}`;
  return {
    title: o.title,
    href,
    groups: [
      { items: [intro(href)] },
      ...o.parts.map((p) => ({
        title: `Part ${p.letter} · ${p.title}`,
        items: p.chapters.map((c) => ({ href: chapterHref(o.book, c.no), code: String(c.no), label: c.title, here: c.no === here })),
      })),
    ],
  };
}

/** Course books: Core English, Academic IELTS courses, Grade 10 Entrance. `here` = unit code or "answers". */
export function coreToc(level: Level, here: string): Toc {
  const href = coreBookHref(level);
  return {
    title: bookName(level),
    href,
    groups: [
      { items: [intro(href)] },
      {
        title: "Units and tests",
        items: coreItems(level).map((it) => {
          const code = coreItemCode(it);
          return { href: coreItemHref(code), code: code.split("-")[1], label: it.kind === "unit" ? it.u.title : coreItemTitle(it), here: code.toLowerCase() === here.toLowerCase() };
        }),
      },
      { title: "At the back", items: [{ href: `${href}/answers`, label: "Audio scripts and answer key", here: here === "answers" }] },
    ],
  };
}

/** Core English Grammar and Vocabulary. `here` = a level in lower case, or the part at the back. */
export function refToc(b: RefBook, here: string, back: { part: string; label: string }): Toc {
  return {
    title: REF_INFO[b].title,
    href: refHref(b),
    groups: [
      { title: "Levels", items: REF_LEVELS.map((lv) => ({ href: refHref(b, lv), code: lv, label: levelName(lv), here: lv.toLowerCase() === here })) },
      { title: "At the back", items: [{ href: refHref(b, back.part), label: back.label, here: here === back.part }] },
    ],
  };
}
