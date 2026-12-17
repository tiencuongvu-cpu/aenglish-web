/**
 * The Aenglish Core English course, A1 to C2 (CEFR). One level = one course book of 12 units + 2 review units.
 * A unit is plain data, so the same unit feeds the printable course book (/course-print/[level], same
 * layout as the Academic IELTS book) and, later, the online unit page with auto-marked exercises.
 * All content is original and written to the CEFR. Nothing is copied from published course books.
 */
import type { Study } from "@/lib/study";
import type { TopicId } from "@/lib/topics";

/** A1–C2 = Core English. I5, I7, I8 = the Academic IELTS courses Band 5–7, Band 7–8 and Band 8+. */
export type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2" | "I5" | "I7" | "I8";

/** One multiple-choice item. `answer` is the index of the right option. */
export type Choice = { q: string; options: string[]; answer: number };

/**
 * One exercise. Gap lines use the lesson format: "She has lived here [[since]] 2010." and
 * [[answer|other answer]] accepts several answers. `open` exercises have model answers in the key.
 */
export type Exercise =
  | { kind: "choice"; title: string; instruction: string; items: Choice[] }
  | { kind: "tfng"; title: string; instruction: string; items: { q: string; answer: "TRUE" | "FALSE" | "NOT GIVEN" | "YES" | "NO" }[] }
  | { kind: "headings"; title: string; instruction: string; headings: string[]; items: { para: string; answer: number }[] }
  | { kind: "gaps"; title: string; instruction: string; items: string[] }
  | { kind: "open"; title: string; instruction: string; items: { q: string; answer: string }[] };

/** A short note in Vietnamese for Vietnamese learners (A1–B1; shown only if the school keeps VN notes). */
export type VnNote = string;

export type CourseUnit = {
  level: Level;
  no: number;
  code: string; // e.g. "B1-03"
  title: string;
  theme: string; // e.g. "Cities and change"
  topic: TopicId; // links to Library lessons on the same IELTS topic
  ielts: string; // the IELTS skill this unit builds
  goals: string[]; // "By the end of this unit you can…"
  warmup: { intro: string; questions: string[] };
  reading: { title: string; lead: string; paras: string[]; words: number; tasks: Exercise[] };
  vocab: { items: [word: string, pos: string, meaning: string, example: string][]; vn?: VnNote; practice: Exercise[] };
  grammar: {
    title: string;
    notice: string; // "Notice" task: find examples in the reading
    rules: [form: string, example: string, use: string][];
    signals?: { head: string[]; rows: string[][] };
    vn?: VnNote;
    trap: { wrong: string; right: string; why: string }[];
    practice: Exercise[];
  };
  listening: {
    title: string;
    context: string;
    speakers: Record<string, string>; // short name -> description (for the voice casting)
    script: [speaker: string, line: string][];
    tasks: Exercise[];
  };
  pron: { title: string; explain: string[]; drill: string[]; vn?: VnNote; practice: Exercise[] };
  speaking: {
    part1: string[];
    card: { cue: string; points: string[]; explain: string };
    notes: string[];
    model: { text: string; band: string };
    part3: string[];
    phrases: string[];
  };
  writing: {
    tasks: {
      label: string;
      prompt: string;
      table?: { caption: string; head: string[]; rows: string[][] };
      target: string;
      plan: { role: string; idea: string; develop: string[] }[];
      model: string;
      task: 1 | 2; // margin labels (1 = report with overview, 2 = other writing)
      trap?: string;
    }[];
  };
  study: Study; // "Language to remember" for the whole unit
  review: Exercise[];
  vnTip?: VnNote; // one closing study tip in Vietnamese
};

/**
 * A review unit (after units 6 and 12) or the end-of-level test. Same exercise types as a unit,
 * so it prints in the book and marks itself online in the same way.
 */
export type CourseCheck = {
  level: Level;
  kind: "review" | "test";
  code: string; // "B1-R1" (after unit 6), "B1-R2" (after unit 12), "B1-T" (end-of-level test)
  title: string; // "Review 1: Units 1–6", "End-of-level test"
  covers: string; // "Units 1–6"
  intro: string;
  reading?: { title: string; paras: string[]; tasks: Exercise[] };
  exercises: Exercise[]; // grammar and vocabulary from the units it covers
  speaking: string[]; // speaking questions or a Part 2 cue (one line each)
  writing: { prompt: string; target: string; model: string };
  vnTip?: VnNote;
};
