/**
 * The two reference books for the whole Core English course, A1 to C2 (Vu, 15 Dec 2026):
 * the Core English Grammar book and the Core English Vocabulary book. Both are built from the units,
 * so they always match the course: every grammar point and every key word, level by level, in unit order.
 * Web: /books/core-grammar and /books/core-vocabulary. PDF: /course/grammar/book and /course/vocabulary/book.
 */
import { COURSE_UNITS } from "@/lib/course/units";
import { COURSE_FRAMEWORK } from "@/lib/course/framework";
import { band9Links } from "@/lib/course/band9";
import type { CourseUnit, Level } from "@/lib/course/types";

export type RefBook = "grammar" | "vocabulary";
export const REF_BOOKS: RefBook[] = ["grammar", "vocabulary"];
export const refSlug = (b: RefBook) => `core-${b}`;
export const refOf = (slug: string): RefBook | undefined => REF_BOOKS.find((b) => refSlug(b) === slug);
export const REF_LEVELS: Level[] = ["A1", "A2", "B1", "B2", "C1", "C2"];
export const refPdf = (b: RefBook) => `/course/${b}/book`;
export const refHref = (b: RefBook, part?: string) => `/books/${refSlug(b)}${part ? `/${part.toLowerCase()}` : ""}`;

export const REF_INFO: Record<RefBook, { title: string; sub: string; blurb: string }> = {
  grammar: {
    title: "Core English Grammar A1–C2",
    sub: "Every grammar point in the course, in one book",
    blurb:
      "All 72 grammar points of Core English, level by level: the rules with examples, the words that go with them, the mistakes Vietnamese learners make and how to fix them. Each level ends with a Check yourself page; the answers are at the back. From B1, each point links to the Academic IELTS Grammar book.",
  },
  vocabulary: {
    title: "Core English Vocabulary A1–C2",
    sub: "Every key word in the course, in one book",
    blurb:
      "All the key words of Core English, unit by unit from A1 to C2, with pronunciation (UK and US), the part of speech, a plain meaning, a short Vietnamese meaning and an example. An A–Z index at the back shows where each word is taught.",
  },
};

export const unitsOf = (level: Level): CourseUnit[] => COURSE_UNITS.filter((u) => u.level === level);
export const levelName = (level: Level) => COURSE_FRAMEWORK.find((l) => l.code === level)?.name ?? level;

/** Academic IELTS Grammar chapters a unit's grammar leads to (B1 to C2). */
export const grammarNext = (code: string) => band9Links(code).filter((l) => l.href.startsWith("/books/grammar/"));
/** Academic IELTS Vocabulary chapters a unit's words lead to (B1 to C2). */
export const vocabNext = (code: string) => band9Links(code).filter((l) => l.href.startsWith("/books/vocabulary/"));

/** Correct-the-mistake items for a level, from the traps in its units: [unit code, wrong, right, why]. */
export function checkItems(level: Level): [string, string, string, string][] {
  return unitsOf(level).flatMap((u) => u.grammar.trap.map((t) => [u.code, t.wrong, t.right, t.why] as [string, string, string, string]));
}

/** Every key word, A–Z, with the units that teach it. */
export function wordIndex(): { word: string; codes: string[] }[] {
  const m = new Map<string, { word: string; codes: string[] }>();
  for (const u of COURSE_UNITS) {
    if (!REF_LEVELS.includes(u.level)) continue;
    for (const [w] of u.vocab.items) {
      const k = w.toLowerCase();
      const e = m.get(k) ?? { word: w, codes: [] };
      if (!e.codes.includes(u.code)) e.codes.push(u.code);
      m.set(k, e);
    }
  }
  return [...m.values()].sort((a, b) => a.word.localeCompare(b.word, "en", { sensitivity: "base" }));
}

export const wordCount = () => wordIndex().length;
export const grammarCount = () => COURSE_UNITS.filter((u) => REF_LEVELS.includes(u.level)).length;
