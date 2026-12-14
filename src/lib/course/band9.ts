/**
 * "Go further toward Band 9": how each Core English unit (B1 to C2) leads into the Academic IELTS series
 * (the Grammar and Vocabulary books at /books, the Writing and Speaking practice banks and their guides).
 * One row per unit. Chapter numbers are the chapters in src/lib/academic-books/*\/outline.ts.
 * Add the Reading and Listening books here when they exist.
 */
import { LANG_BOOKS } from "@/lib/academic-books";
import { chapterHref, chaptersOf } from "@/lib/academic-books/web";
import type { LangBook } from "@/lib/academic-books/types";

type Practice = { writing?: { task: 1 | 2; type: string }; speaking?: 1 | 2 | 3; skill?: "reading" | "listening" | "mock" | "lexis" };
type Row = { g: number[]; v: number[] } & Practice;

const T1 = (type: string) => ({ writing: { task: 1 as const, type } });
const T2 = (type: string) => ({ writing: { task: 2 as const, type } });

export const BAND9_LINKS: Record<string, Row> = {
  "B1-01": { g: [4, 24], v: [10, 22], speaking: 1 },
  "B1-02": { g: [4], v: [13], skill: "reading" },
  "B1-03": { g: [4, 22], v: [21, 5], ...T1("table"), speaking: 2 },
  "B1-04": { g: [4, 23], v: [13, 8], ...T2("opinion") },
  "B1-05": { g: [4, 22], v: [14, 6], ...T1("bar") },
  "B1-06": { g: [15, 23], v: [17, 8], ...T2("advantages") },
  "B1-07": { g: [4, 22], v: [11, 7], ...T1("process") },
  "B1-08": { g: [13, 24], v: [19, 23], speaking: 2 },
  "B1-09": { g: [16], v: [18], skill: "reading" },
  "B1-10": { g: [4, 23], v: [14, 8], ...T2("discussion") },
  "B1-11": { g: [4, 24], v: [20, 24], speaking: 3 },
  "B1-12": { g: [22, 6], v: [5], ...T1("line") },
  "B2-01": { g: [4, 24], v: [15, 23], speaking: 2 },
  "B2-02": { g: [17, 22], v: [10, 6], ...T1("bar") },
  "B2-03": { g: [4, 16], v: [13], skill: "reading" },
  "B2-04": { g: [4, 23], v: [14, 9], ...T2("problem") },
  "B2-05": { g: [15], v: [21, 7], ...T1("map") },
  "B2-06": { g: [13, 10], v: [17, 7], ...T1("process"), skill: "listening" },
  "B2-07": { g: [4, 24], v: [16, 24], speaking: 3 },
  "B2-08": { g: [15, 23], v: [19, 8], ...T2("discussion") },
  "B2-09": { g: [16], v: [18], skill: "reading" },
  "B2-10": { g: [3, 21], v: [21], ...T1("mixed") },
  "B2-11": { g: [4, 24], v: [15, 22], speaking: 2 },
  "B2-12": { g: [7, 23], v: [14, 3], ...T2("two-part") },
  "C1-01": { g: [4, 23], v: [1], skill: "reading" },
  "C1-02": { g: [7, 22], v: [21, 5], ...T1("line") },
  "C1-03": { g: [18, 23], v: [17, 8], ...T2("opinion") },
  "C1-04": { g: [23], v: [3, 14], skill: "reading" },
  "C1-05": { g: [10, 22], v: [13, 7], ...T1("process") },
  "C1-06": { g: [15, 24], v: [17, 24], speaking: 3 },
  "C1-07": { g: [21], v: [3, 11], ...T2("problem") },
  "C1-08": { g: [6, 23], v: [20, 8], ...T2("discussion") },
  "C1-09": { g: [4], v: [14], skill: "listening" },
  "C1-10": { g: [7, 9], v: [19], skill: "reading" },
  "C1-11": { g: [16], v: [18, 3], skill: "reading" },
  "C1-12": { g: [21], v: [1], skill: "mock", speaking: 2 },
  "C2-01": { g: [4, 23], v: [3], skill: "reading" },
  "C2-02": { g: [18, 22], v: [21, 6], ...T1("mixed") },
  "C2-03": { g: [24], v: [22], speaking: 3 },
  "C2-04": { g: [15, 23], v: [13, 8], ...T2("opinion") },
  "C2-05": { g: [2, 22], v: [6], ...T1("mixed") },
  "C2-06": { g: [11], v: [23, 20], speaking: 2 },
  "C2-07": { g: [23, 14], v: [16, 8], ...T2("opinion") },
  "C2-08": { g: [16], v: [4, 17], skill: "listening" },
  "C2-09": { g: [20], v: [1, 3], skill: "lexis" },
  "C2-10": { g: [24], v: [22, 24], speaking: 3 },
  "C2-11": { g: [23, 21], v: [11, 9], ...T2("opinion") },
  "C2-12": { g: [20, 19], v: [1], skill: "mock", speaking: 2 },
};

export type Band9Link = { book: string; label: string; href: string; ready: boolean };

function chapter(book: LangBook, no: number): Band9Link | null {
  const o = LANG_BOOKS[book];
  const ref = chaptersOf(o).find((x) => x.c.no === no);
  if (!ref) return null;
  return { book: o.title, label: `Chapter ${no}: ${ref.c.title}`, href: chapterHref(book, no), ready: !!ref.c.body };
}

const TYPE_LABEL: Record<string, string> = {
  line: "line graphs", bar: "bar charts", pie: "pie charts", table: "tables", mixed: "two or more charts", process: "processes", map: "maps",
  opinion: "opinion essays", discussion: "discuss both views", advantages: "advantages and disadvantages", problem: "problem and solution", "two-part": "two-part questions",
};

/** The next steps for a unit, in the order a student should take them. */
export function band9Links(code: string): Band9Link[] {
  const r = BAND9_LINKS[code.toUpperCase()];
  if (!r) return [];
  const out: Band9Link[] = [];
  for (const n of r.g) { const c = chapter("grammar", n); if (c) out.push(c); }
  for (const n of r.v) { const c = chapter("vocabulary", n); if (c) out.push(c); }
  if (r.writing) out.push({ book: "IELTS Writing practice", label: `Task ${r.writing.task}: ${TYPE_LABEL[r.writing.type] ?? r.writing.type}, marked to the band descriptors`, href: `/writing?task=${r.writing.task}&type=${r.writing.type}`, ready: true });
  if (r.speaking)
    out.push({
      book: "IELTS Speaking practice",
      label: r.speaking === 3 ? "Part 3 discussion questions (in the Part 2 and 3 sets), with feedback" : `Part ${r.speaking} questions, with feedback on your answer`,
      href: `/speaking?part=${r.speaking === 1 ? 1 : 2}`,
      ready: true,
    });
  if (r.skill === "mock") {
    out.push({ book: "IELTS Speaking mock test", label: "A full Speaking test, Parts 1 to 3", href: "/speaking/mock", ready: true });
    out.push({ book: "IELTS Writing guide", label: "What Band 9 means for each criterion", href: "/writing/guide", ready: true });
  }
  return out;
}
