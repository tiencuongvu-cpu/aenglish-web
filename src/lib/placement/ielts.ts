/**
 * The Academic IELTS level check (Vu, 17 Dec 2026), for the three Academic IELTS courses.
 * Built from what the site already has:
 *   1. Grammar and vocabulary: 12 questions at B2, C1 and C2 from the Core English reviews (the questions the
 *      General English check does not use).
 *   2. Listening: Parts 2, 3 and 4 of Listening Test 22 (30 questions; the audio length shown is read from the recordings).
 *   3. Reading: Passage 2 of Reading Test 26 (one passage, 20 minutes).
 * Neither test is part of the full mock tests. Bands use the site's usual raw-score tables.
 */
import { COURSE_CHECKS } from "@/lib/course/units";
import { getTest } from "@/lib/ielts-tests";
import { audioFor, type PartAudio } from "@/lib/ielts-tests/audio";
import { bandFor, markTest, publicTest } from "@/lib/ielts-tests/marking";
import type { Answers, ListeningTest, ReadingPassage, ReadingTest, Section } from "@/lib/ielts-tests/types";
import { numberer, questionsIn, sectionOf } from "./convert";
import type { Cefr, Placement, SkillResult } from "./types";

export const IELTS_LISTENING = { id: "listening-22", parts: [2, 3, 4] };
export const IELTS_READING = { id: "reading-26", passage: 2 };
export const READING_MINUTES = 20;

const LANG_LEVELS = ["B2", "C1", "C2"] as const;
type LangLv = (typeof LANG_LEVELS)[number];
const PER = 4;

/** The last four grammar questions of each review (the General check uses the first four). */
export function languagePart(): { sections: Section[]; byLevel: Record<LangLv, number[]> } {
  const num = numberer(1);
  const byLevel = {} as Record<LangLv, number[]>;
  const sections = LANG_LEVELS.map((lv) => {
    const ex = COURSE_CHECKS.find((c) => c.code === `${lv}-R2`)?.exercises.find((e) => e.kind === "choice");
    if (!ex || ex.kind !== "choice") throw new Error(`No grammar in ${lv}-R2`);
    const n = ex.items.length;
    const s = sectionOf(ex, num, { pick: Array.from({ length: PER }, (_, i) => n - PER + i), instruction: "Choose the best answer." });
    if (!s) throw new Error("language part");
    byLevel[lv] = questionsIn(s);
    return s;
  });
  return { sections, byLevel };
}

function listeningTest(): { test: ListeningTest; audio: PartAudio[] } {
  const t = getTest("listening", IELTS_LISTENING.id) as ListeningTest | undefined;
  const a = t && audioFor(t);
  if (!t || !a) throw new Error("IELTS check: listening test missing");
  const parts = IELTS_LISTENING.parts.map((p) => t.parts[p - 1]);
  return { test: { ...t, parts: parts as unknown as ListeningTest["parts"] }, audio: IELTS_LISTENING.parts.map((p) => a[p - 1]) };
}

function readingTest(): ReadingTest {
  const t = getTest("reading", IELTS_READING.id) as ReadingTest | undefined;
  const p = t?.passages[IELTS_READING.passage - 1];
  if (!t || !p) throw new Error("IELTS check: reading test missing");
  return { ...t, passages: [p] as unknown as ReadingTest["passages"] };
}

const asTest = (sections: Section[]): ReadingTest => ({
  id: "lang",
  skill: "reading",
  title: "",
  topics: [],
  level: "Band 6–7",
  passages: [{ title: "", paragraphs: [], sections } as ReadingPassage] as unknown as ReadingTest["passages"],
});

/** What the browser gets: questions and audio, no answers and no listening script. */
export function publicIelts() {
  const l = listeningTest();
  const r = readingTest();
  return {
    language: publicTest(asTest(languagePart().sections)).passages[0].sections,
    listening: { test: publicTest(l.test), audio: l.audio },
    reading: publicTest(r),
  };
}
export type IeltsPublic = ReturnType<typeof publicIelts>;

export type IeltsAnswers = { language: Answers; listening: Answers; reading: Answers };

/** IELTS rounding: the average of the parts to the nearest half band. */
const half = (x: number) => Math.round(x * 2) / 2;

/** B2 block passed = about Band 6, C1 = 7, C2 = 8; none = 5 or below. */
const LANG_BAND: Record<Cefr, number> = { "Pre-A1": 3, A1: 3.5, A2: 4, B1: 5, B2: 6, C1: 7, C2: 8 };

export function markIelts(a: IeltsAnswers) {
  const lang = languagePart();
  const lm = markTest(asTest(lang.sections), a.language);
  const ok = new Map(lm.questions.map((q) => [q.n, q.correct]));
  const per = LANG_LEVELS.map((lv) => ({ level: lv, right: lang.byLevel[lv].filter((n) => ok.get(n)).length }));
  // Secure at a level when that block has 3 of 4 and every block below has at least 2 of 4.
  let langLevel: Cefr = "B1";
  for (let i = 0; i < per.length; i++) {
    if (!per.slice(0, i).every((p) => p.right >= 2)) break;
    if (per[i].right >= 3) langLevel = per[i].level;
  }
  const lt = listeningTest().test;
  const listen = markTest(lt, a.listening);
  const rt = readingTest();
  const read = markTest(rt, a.reading);
  const listening = bandFor("listening", listen.score, listen.total);
  const reading = bandFor("reading", read.score, read.total);
  const language = LANG_BAND[langLevel];
  const band = half((listening + reading + language) / 3);
  return {
    band,
    langLevel,
    language: { band: language, score: lm.score, total: lm.total },
    listening: { band: listening, score: listen.score, total: listen.total },
    reading: { band: reading, score: read.score, total: read.total },
  };
}
export type IeltsMark = ReturnType<typeof markIelts>;

/**
 * The course, by the entry rules in the catalogue: Band 5–7 for about 4.5–5.5, Band 7–8 for 6.5 (or 6.0 with
 * no skill below 5.5), Band 8+ for 7.5 (or 7.0 with both skills at 7.5 or more). Below 4.5: Core English first.
 */
export function ieltsCourse(m: IeltsMark): { code: string; core: boolean } {
  const low = Math.min(m.listening.band, m.reading.band);
  if (m.band < 4.5) return { code: m.band < 4 ? "B1" : "B2", core: true };
  if (m.band >= 7.5 || (m.band >= 7 && low >= 7.5)) return { code: "I8", core: false };
  if (m.band >= 6.5 || (m.band >= 6 && low >= 5.5)) return { code: "I7", core: false };
  return { code: "I5", core: false };
}

const word = (b: number) => (b >= 7.5 ? "very strong" : b >= 6.5 ? "strong" : b >= 5.5 ? "good" : b >= 4.5 ? "developing" : "still early");

export function ieltsResult(m: IeltsMark): Omit<Placement, "course" | "courseCode" | "classes" | "summary" | "takenAt"> & { courseLevel: string; core: boolean } {
  const c = ieltsCourse(m);
  const skills: Record<string, SkillResult> = {
    listening: { label: "Listening", score: m.listening.score, total: m.listening.total, band: m.listening.band, note: `Parts 2 to 4 of a full test: ${m.listening.score} of ${m.listening.total}, about Band ${m.listening.band.toFixed(1)}.` },
    reading: { label: "Reading", score: m.reading.score, total: m.reading.total, band: m.reading.band, note: `One Academic passage: ${m.reading.score} of ${m.reading.total}, about Band ${m.reading.band.toFixed(1)}.` },
    language: { label: "Grammar and vocabulary", score: m.language.score, total: m.language.total, band: m.language.band, level: m.langLevel, note: `B2 to C2 questions: ${m.language.score} of ${m.language.total}, secure at ${m.langLevel} (about Band ${m.language.band.toFixed(1)} for range and accuracy).` },
  };
  const assessment: string[] = [`Your estimated overall band is ${m.band.toFixed(1)}: listening is ${word(m.listening.band)}, reading is ${word(m.reading.band)} and your grammar and vocabulary are at ${m.langLevel}.`];
  const gap = m.listening.band - m.reading.band;
  if (gap >= 1) assessment.push("Reading is behind listening: practise skimming for the main idea and scanning for exact words, with a timer.");
  else if (gap <= -1) assessment.push("Listening is behind reading: do one listening part a day and read the script afterwards to find what you missed.");
  if (m.language.band < Math.min(m.listening.band, m.reading.band)) assessment.push("Grammar and vocabulary hold your band back: the course units build exactly this, unit by unit.");
  if (c.core) assessment.push("An IELTS course would be too fast now. A Core English course first builds the language that IELTS needs.");
  const next: string[] = [];
  if (c.core) next.push(`Start Core English ${c.code}, then move to Academic IELTS Band 5–7.`, "Or take the General English level check for a fuller picture.");
  else next.push(`Start the Academic IELTS ${c.code === "I5" ? "Band 5–7" : c.code === "I7" ? "Band 7–8" : "Band 8+"} course.`);
  if (c.code === "I7" || c.code === "I8") next.push("Do one Writing Task 2 on the site, marked by the AI examiners, so your teacher can confirm the course.");
  next.push("Your teacher checks your speaking with a short interview before the course starts.");
  return {
    kind: "ielts",
    level: m.langLevel,
    band: m.band,
    skills,
    assessment,
    next,
    limits: "This is an estimate from Listening, Reading and a grammar and vocabulary section. Writing and Speaking are not marked here, so your real overall band can be higher or lower.",
    courseLevel: c.code,
    core: c.core,
  };
}

export const ieltsQuestionsCount = () => {
  const p = publicIelts();
  const count = (ss: Section[]) => ss.reduce((n, s) => n + questionsIn(s).length, 0);
  return { language: count(p.language), listening: p.listening.test.parts.reduce((n, x) => n + count(x.sections), 0), reading: count(p.reading.passages[0].sections) };
};
