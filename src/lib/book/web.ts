/**
 * Web reader for the books that were print-only before: the Academic IELTS Writing and Speaking
 * books (/books/writing, /books/speaking) and the Core English books A1–C2 (/books/core-a1 …).
 * Learning pages (/ielts, /course) link here for "read the book"; books link back to the practice.
 */
import { COURSE_CHECKS, COURSE_UNITS } from "@/lib/course/units";
import type { CourseCheck, CourseUnit, Level } from "@/lib/course/types";
import { bookParts, type Chapter, type Part, type Unit } from "./build";
import { courseOfLevel } from "@/lib/course/catalogue";
import { lastUnitOf, planOf } from "@/lib/course/framework";
import { unitLabel } from "@/lib/course/types";

export type VolBook = "writing" | "speaking";
export const VOL_BOOKS: VolBook[] = ["writing", "speaking"];
export const isVolBook = (s: string): s is VolBook => (VOL_BOOKS as string[]).includes(s);

const partsCache = new Map<VolBook, Part[]>();
export function volParts(v: VolBook): Part[] {
  if (!partsCache.has(v)) partsCache.set(v, bookParts(v));
  return partsCache.get(v)!;
}

export function volChapters(v: VolBook): { c: Chapter; p: Part }[] {
  return volParts(v).flatMap((p) => p.chapters.map((c) => ({ c, p })));
}

/** Chapter number of a unit, so a unit's URL sits under its chapter. */
function unitChapter(v: VolBook): Map<string, number> {
  const m = new Map<string, number>();
  for (const { c } of volChapters(v)) if ("groups" in c) for (const g of c.groups) for (const u of g.units) m.set(u.code, c.no);
  return m;
}
const unitChapterCache = new Map<VolBook, Map<string, number>>();
const chapterOfUnit = (v: VolBook, code: string) => {
  if (!unitChapterCache.has(v)) unitChapterCache.set(v, unitChapter(v));
  return unitChapterCache.get(v)!.get(code);
};

export const volChapterHref = (v: VolBook, no: number) => `/books/${v}/${no}`;
export const volUnitHref = (v: VolBook) => (u: Unit) => `/books/${v}/${chapterOfUnit(v, u.code)}/${u.code.toLowerCase()}`;

export function volUnit(v: VolBook, chapterNo: number, code: string): { u: Unit; c: Chapter; p: Part; prev?: Unit; next?: Unit } | undefined {
  const ref = volChapters(v).find((x) => x.c.no === chapterNo);
  if (!ref || !("groups" in ref.c)) return undefined;
  const units = ref.c.groups.flatMap((g) => g.units);
  const i = units.findIndex((u) => u.code.toLowerCase() === code.toLowerCase());
  if (i < 0) return undefined;
  return { u: units[i], c: ref.c, p: ref.p, prev: units[i - 1], next: units[i + 1] };
}

/* ---------- Course books: Core English A1–C2, Academic IELTS Band 5–7, 7–8, 8+ and Grade 10 Entrance English ---------- */

export const CORE_LEVELS: Level[] = ["A1", "A2", "B1", "B2", "C1", "C2"];
export const BOOK_LEVELS: Level[] = [...CORE_LEVELS, "I5", "I7", "I8", "G9"];
const isIelts = (level: string) => /^I[578]$/i.test(level);
const isExam = (level: string) => /^G9$/i.test(level);
/** /books/core-b1, /books/ielts-band-7-8, /books/grade-10-entrance: an IELTS or exam course book shares its course's slug. */
export const coreSlug = (level: string) => (isIelts(level) || isExam(level) ? (courseOfLevel(level)?.slug ?? `core-${level.toLowerCase()}`) : `core-${level.toLowerCase()}`);
export const coreLevelOf = (slug: string): Level | undefined => BOOK_LEVELS.find((l) => coreSlug(l) === slug);
/** "Core English B1", "Academic IELTS Band 7–8", "Grade 10 Entrance English". */
export const bookName = (level: string) => (isExam(level) ? "Grade 10 Entrance English" : isIelts(level) ? `Academic IELTS ${planOf(level)?.name ?? level}` : `Core English ${level.toUpperCase()}`);
/** Where the series sits on the /books page. */
export const bookShelf = (level: string) => (isExam(level) ? "/books#grade-10" : isIelts(level) ? "/books#ielts-courses" : "/books#core");

export type CoreItem = { kind: "unit"; u: CourseUnit } | { kind: "check"; c: CourseCheck };
/** Units and reviews in book order: units 1–6, Review 1, units 7–12, Review 2, the test (Grade 10 Entrance: then the mock exams). */
export function coreItems(level: Level): CoreItem[] {
  const units = COURSE_UNITS.filter((u) => u.level === level);
  const checks = COURSE_CHECKS.filter((c) => c.level === level);
  const out: CoreItem[] = [];
  for (const u of units) {
    out.push({ kind: "unit", u });
    for (const c of checks) if ((u.no === 6 && c.code.endsWith("-R1")) || (u.no === lastUnitOf(level) && !c.code.endsWith("-R1"))) out.push({ kind: "check", c });
  }
  return out;
}
export const coreItemCode = (it: CoreItem) => (it.kind === "unit" ? it.u.code : it.c.code);
export const coreItemTitle = (it: CoreItem) => (it.kind === "unit" ? `${unitLabel(it.u.no)} · ${it.u.title}` : it.c.title);
export const coreItemHref = (code: string) => `/books/${coreSlug(code.split("-")[0])}/${code.toLowerCase()}`;
export const coreBookHref = (level: string) => `/books/${coreSlug(level)}`;
