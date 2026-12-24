/**
 * "Go further toward Band 9": how each Core English unit (B1 to C2) and each Academic IELTS course unit (I5, I7, I8)
 * leads into the Academic IELTS series
 * (the Grammar and Vocabulary books at /books, the Writing and Speaking practice banks and their guides).
 * One row per unit. Chapter numbers are the chapters in src/lib/academic-books/*\/outline.ts.
 * IELTS course units also link a practice-test passage and part (tests in src/lib/ielts-tests) and, in Unit 12, a full mock.
 */
import { LANG_BOOKS } from "@/lib/academic-books";
import { chapterHref, chaptersOf } from "@/lib/academic-books/web";
import type { LangBook } from "@/lib/academic-books/types";
import { getTest } from "@/lib/ielts-tests";
import { MOCK_TESTS } from "@/lib/ielts-tests/mock";
import { grammarRef, languageOf, vocabRef } from "./ielts-language";

type Practice = { writing?: { task: 1 | 2; type: string }; speaking?: 1 | 2 | 3; skill?: "reading" | "listening" | "mock" | "lexis" };
/** A passage or part of a practice test: [test id, passage or part number, what to practise]. */
type TestPart = [string, number, string];
/**
 * g, v: Grammar and Vocabulary chapters. The Academic IELTS course units (I5, I7, I8) also have
 * r, l: Reading and Listening chapters; rt, lt: a practice-test passage and part; mock: a full mock test.
 */
type Row = { g: number[]; v: number[]; r?: number[]; l?: number[]; rt?: TestPart; lt?: TestPart; mock?: string } & Practice;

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
  "C2-12": { g: [4, 23], v: [17, 3], skill: "reading" },
  "C2-13": { g: [4, 22], v: [11, 22], speaking: 3 },
  "C2-14": { g: [20, 19], v: [1], skill: "mock", speaking: 2 },
  /* Academic IELTS Band 5–7: tests at Band 5–6 and 6–7, none used twice in the course. */
  "I5-01": { r: [7], rt: ["reading-14", 1, "True, False, Not Given"], l: [12, 7], lt: ["listening-12", 1, "form completion"], g: [4, 23], v: [10], ...T2("opinion"), speaking: 1 },
  "I5-02": { r: [9], rt: ["reading-18", 2, "matching headings"], l: [10, 13], lt: ["listening-04", 2, "map labelling"], g: [17, 22], v: [21, 6], ...T1("bar"), speaking: 2 },
  "I5-03": { r: [13], rt: ["reading-21", 2, "sentence completion"], l: [7, 12], lt: ["listening-05", 1, "note completion"], g: [2, 23], v: [13, 9], ...T2("problem"), speaking: 1 },
  "I5-04": { r: [12], rt: ["reading-20", 2, "multiple choice"], l: [8, 14], lt: ["listening-14", 3, "multiple choice"], g: [4, 22], v: [14, 5], ...T1("line"), speaking: 3 },
  "I5-05": { r: [13], rt: ["reading-01", 2, "summary completion"], l: [11], lt: ["listening-02", 3, "flow-chart completion"], g: [4, 22], v: [11, 7], ...T1("process"), speaking: 2 },
  "I5-06": { r: [10], rt: ["reading-05", 2, "matching information"], l: [14], lt: ["listening-03", 3, "an academic discussion"], g: [13], v: [17, 8], ...T2("advantages"), speaking: 1 },
  "I5-07": { r: [8], rt: ["reading-13", 3, "Yes, No, Not Given"], l: [12], lt: ["listening-06", 1, "an everyday conversation"], g: [4, 22], v: [15, 6], ...T1("pie"), speaking: 2 },
  "I5-08": { r: [11], rt: ["reading-11", 2, "matching features"], l: [13], lt: ["listening-07", 2, "a talk"], g: [15], v: [19, 8], ...T2("discussion"), speaking: 2 },
  "I5-09": { r: [14], rt: ["reading-07", 1, "table completion and short answers"], l: [15], lt: ["listening-09", 4, "a lecture"], g: [14], v: [12, 9], ...T2("problem"), speaking: 3 },
  "I5-10": { r: [7, 9], rt: ["reading-24", 2, "matching headings"], l: [14], lt: ["listening-16", 3, "an academic discussion"], g: [16], v: [18, 4], ...T2("two-part"), speaking: 1 },
  "I5-11": { r: [12, 13], rt: ["reading-22", 3, "multiple choice and summary"], l: [15], lt: ["listening-11", 4, "a lecture"], g: [7], v: [20], ...T1("map"), speaking: 2 },
  "I5-12": { r: [17], l: [17], g: [20, 19], v: [1], mock: "mock-15", skill: "mock" },
  /* Academic IELTS Band 7–8: mostly Band 7–8+ tests. */
  "I7-01": { r: [7, 5], rt: ["reading-10", 1, "True, False, Not Given"], l: [15], lt: ["listening-08", 4, "a lecture"], g: [9, 22], v: [5, 15], ...T1("line"), speaking: 1 },
  "I7-02": { r: [9], rt: ["reading-15", 2, "matching headings"], l: [10], lt: ["listening-18", 2, "plan labelling"], g: [10], v: [21, 7], ...T1("map"), speaking: 2 },
  "I7-03": { r: [8], rt: ["reading-12", 3, "Yes, No, Not Given"], l: [14], lt: ["listening-10", 3, "an academic discussion"], g: [23], v: [17, 8], ...T2("discussion"), speaking: 3 },
  "I7-04": { r: [13], rt: ["reading-17", 1, "summary with a word list"], l: [9, 14], lt: ["listening-01", 3, "matching"], g: [15], v: [13, 9], ...T2("problem"), speaking: 3 },
  "I7-05": { r: [10], rt: ["reading-08", 2, "matching information"], l: [15], lt: ["listening-17", 4, "a lecture"], g: [7], v: [11, 12], ...T1("process"), speaking: 2 },
  "I7-06": { r: [12, 6], rt: ["reading-19", 3, "multiple choice"], l: [14], lt: ["listening-21", 3, "an academic discussion"], g: [18], v: [20, 8], ...T2("opinion"), speaking: 2 },
  "I7-07": { r: [11], rt: ["reading-04", 2, "matching features"], l: [13], lt: ["listening-19", 2, "a talk"], g: [17, 22], v: [14, 6], ...T1("mixed"), speaking: 1 },
  "I7-08": { r: [6, 15], rt: ["reading-23", 3, "a Passage 3 argument"], l: [15], lt: ["listening-13", 4, "a lecture"], g: [21, 19], v: [10, 8], ...T2("advantages"), speaking: 3 },
  "I7-09": { r: [4, 7, 9], rt: ["reading-25", 2, "matching headings"], l: [14], lt: ["listening-20", 3, "an academic discussion"], g: [16], v: [18, 4], ...T2("two-part"), speaking: 2 },
  "I7-10": { r: [13, 14], rt: ["reading-07", 1, "table completion and short answers"], l: [12, 7], lt: ["listening-22", 1, "an everyday conversation"], g: [13], v: [19, 20], ...T1("table"), speaking: 2 },
  "I7-11": { r: [15], rt: ["reading-26", 3, "Passage 3"], l: [15], lt: ["listening-03", 4, "a lecture"], g: [4, 22], v: [14, 5], ...T1("line"), speaking: 3 },
  "I7-12": { r: [16, 17], l: [16, 17], g: [20, 19], v: [1], mock: "mock-16", skill: "mock" },
  /* Academic IELTS Band 8+: every Band 7–8+ test once, then the hardest Band 6–7 passages. */
  "I8-01": { r: [7, 16], rt: ["reading-23", 1, "True, False, Not Given"], l: [15], lt: ["listening-19", 4, "a lecture"], g: [1, 20], v: [1, 3], ...T2("opinion"), speaking: 1 },
  "I8-02": { r: [8, 15], rt: ["reading-15", 3, "Yes, No, Not Given"], l: [15], lt: ["listening-21", 4, "a lecture"], g: [22], v: [12, 6], ...T1("mixed"), speaking: 2 },
  "I8-03": { r: [9], rt: ["reading-10", 2, "matching headings"], l: [10], lt: ["listening-04", 2, "plan labelling"], g: [10, 13], v: [21, 7], ...T1("map"), speaking: 3 },
  "I8-04": { r: [6, 8], rt: ["reading-25", 3, "Yes, No, Not Given"], l: [14], lt: ["listening-17", 3, "an academic discussion"], g: [23], v: [17, 8], ...T2("discussion"), speaking: 3 },
  "I8-05": { r: [10], rt: ["reading-12", 2, "matching information"], l: [15], lt: ["listening-10", 4, "a lecture"], g: [7], v: [11, 9], ...T2("problem"), speaking: 2 },
  "I8-06": { r: [12], rt: ["reading-19", 2, "multiple choice"], l: [14], lt: ["listening-13", 3, "an academic discussion"], g: [18], v: [15, 24], ...T2("two-part"), speaking: 2 },
  "I8-07": { r: [11], rt: ["reading-17", 2, "matching features"], l: [13], lt: ["listening-08", 2, "a talk"], g: [13], v: [20, 19], ...T1("process"), speaking: 1 },
  "I8-08": { r: [13], rt: ["reading-08", 2, "summary completion"], l: [11, 14], lt: ["listening-02", 3, "flow-chart completion"], g: [15], v: [14, 9], ...T2("advantages"), speaking: 3 },
  "I8-09": { r: [6, 15], rt: ["reading-09", 3, "a Passage 3 argument"], l: [15], lt: ["listening-14", 4, "a lecture"], g: [21], v: [22, 8], ...T2("opinion"), speaking: 3 },
  "I8-10": { r: [14], rt: ["reading-07", 1, "table completion and short answers"], l: [15], lt: ["listening-16", 4, "a lecture"], g: [17, 22], v: [12, 6], ...T1("table"), speaking: 2 },
  "I8-11": { r: [15], rt: ["reading-20", 3, "Passage 3"], l: [14], lt: ["listening-09", 3, "an academic discussion"], g: [19], v: [10, 15], ...T1("pie"), speaking: 2 },
  "I8-12": { r: [16, 17], l: [16, 17], g: [20, 1], v: [1, 22], mock: "mock-11", skill: "mock" },
};

export type Band9Link = { book: string; label: string; href: string; ready: boolean };

function testPart(skill: "reading" | "listening", [id, n, what]: TestPart): Band9Link {
  const t = getTest(skill, id);
  const unit = skill === "reading" ? "Passage" : "Part";
  return {
    book: skill === "reading" ? "IELTS Reading practice" : "IELTS Listening practice",
    label: `${t?.title ?? id}, ${unit} ${n}: ${what}, marked at once`,
    href: `/ielts/practice/${skill}/${id}/${n}`,
    ready: !!t,
  };
}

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
  const C = code.toUpperCase();
  // Academic IELTS course units: the Grammar and Vocabulary chapters are the ones the course sets for self-study that week (ielts-language.ts).
  const lang = /^I[578]-\d\d$/.test(C) ? languageOf(C.slice(0, 2), Number(C.slice(3))) : undefined;
  const base = BAND9_LINKS[C] ?? (lang ? { g: [], v: [] } : undefined);
  if (!base) return [];
  const chs = (codes: string[], f: (c: string) => { chapter: number } | undefined) => [...new Set(codes.map((c) => f(c)?.chapter).filter((n): n is number => !!n))];
  const r: Row = lang ? { ...base, g: chs(lang.grammar, grammarRef), v: chs(lang.vocab, vocabRef) } : base;
  const out: Band9Link[] = [];
  for (const n of r.r ?? []) { const c = chapter("reading", n); if (c) out.push(c); }
  if (r.rt) out.push(testPart("reading", r.rt));
  for (const n of r.l ?? []) { const c = chapter("listening", n); if (c) out.push(c); }
  if (r.lt) out.push(testPart("listening", r.lt));
  if (r.mock) {
    const m = MOCK_TESTS.find((x) => x.id === r.mock);
    if (m) out.push({ book: "IELTS mock test", label: `${m.title}: all four papers, timed as in the exam`, href: `/tests/mock/${m.id}`, ready: true });
  }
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
  if (r.skill === "mock" && !r.mock) {
    out.push({ book: "IELTS Speaking mock test", label: "A full Speaking test, Parts 1 to 3", href: "/speaking/mock", ready: true });
    out.push({ book: "IELTS Writing guide", label: "What Band 9 means for each criterion", href: "/writing/guide", ready: true });
  }
  return out;
}
