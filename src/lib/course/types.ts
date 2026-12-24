/**
 * The Aenglish Core English course, A1 to C2 (CEFR). One level = one course book of 12 units + 2 review units.
 * A unit is plain data, so the same unit feeds the printable course book (/course-print/[level], same
 * layout as the Academic IELTS book) and, later, the online unit page with auto-marked exercises.
 * All content is original and written to the CEFR. Nothing is copied from published course books.
 */
import type { Study } from "@/lib/study";
import type { TopicId } from "@/lib/topics";

/**
 * A1–C2 = Core English. I5, I7, I8 = the Academic IELTS courses Band 5–7, Band 7–8 and Band 8+.
 * G9 = Grade 10 Entrance English: the course for Grade 9 students sitting the Hà Nội Grade 10 entrance exam (framework-exam10.ts).
 */
export type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2" | "I5" | "I7" | "I8" | "G9";

/** One multiple-choice item. `answer` is the index of the right option; `why` explains the answer in the key (exam practice). */
export type Choice = { q: string; options: string[]; answer: number; why?: string };

/**
 * One exercise. Gap lines use the lesson format: "She has lived here [[since]] 2010." and
 * [[answer|other answer]] accepts several answers. `open` exercises have model answers in the key.
 */
export type Exercise =
  /**
   * `passage`: a text printed before the questions (an exam-style cloze, notice or reading text). In any text, ^^ea^^ marks
   * underlined letters (Grade 10 Entrance pronunciation questions) and (1) ______ marks a numbered gap.
   */
  | { kind: "choice"; title: string; instruction: string; items: Choice[]; passage?: { title?: string; paras: string[] } }
  | { kind: "tfng"; title: string; instruction: string; items: { q: string; answer: "TRUE" | "FALSE" | "NOT GIVEN" | "YES" | "NO" }[] }
  | { kind: "headings"; title: string; instruction: string; headings: string[]; items: { para: string; answer: number }[] }
  | { kind: "gaps"; title: string; instruction: string; items: string[] }
  /** Cambridge multiple matching (B2 First Reading Part 7, Listening Part 3 …): one lettered list (A, B, C …) shared by every question; an option can be used more than once if the instruction says so. */
  | { kind: "match"; title: string; instruction: string; list: string; options: string[]; items: { q: string; answer: number }[] }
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
    /** IELTS Parts 1–3: the script line before which the recording stops for "Now look at questions …", as in the real test.
     *  Every answer to the first group comes before this line, and every answer to the later groups after it. */
    pause?: number;
  };
  pron: { title: string; explain: string[]; drill: string[]; vn?: VnNote; practice: Exercise[] };
  speaking: IeltsSpeaking | CambridgeSpeaking;
  writing: {
    tasks: {
      label: string;
      prompt: string;
      table?: { caption: string; head: string[]; rows: string[][] };
      target: string;
      plan: { role: string; idea: string; develop: string[] }[];
      /** Cambridge English tasks: the notes under the question (B2 First "Write about", C1 Advanced notes). */
      notes?: string[];
      /** C1 Advanced Part 1: "Some opinions expressed in the discussion". */
      opinions?: string[];
      /** C2 Proficiency Part 1: the two short texts to summarise and evaluate. */
      texts?: { title: string; text: string }[];
      /** Cambridge English tasks: the instruction printed after the notes, opinions or texts. */
      instruction?: string;
      model: string;
      task: 1 | 2; // margin labels (1 = report with overview, 2 = other writing)
      trap?: string;
    }[];
  };
  study: Study; // "Language to remember" for the whole unit
  review: Exercise[];
  vnTip?: VnNote; // one closing study tip in Vietnamese
};

/** IELTS Speaking: Part 1 questions, a Part 2 task card with a model long turn, Part 3 discussion. */
export type IeltsSpeaking = {
  part1: string[];
  card: { cue: string; points: string[]; explain: string };
  notes: string[];
  model: { text: string; band: string };
  part3: string[];
  phrases: string[];
};

/**
 * Cambridge English Speaking (Core English A1 to C2), in the order of the real test.
 * A2 Key (also used for A1, at an easier level): Part 1 interview; Part 2 discussion with a partner about
 * five pictures, then the examiner's follow-up questions. No long turn.
 * B1 Preliminary: Part 1 interview; Part 2 long turn, each candidate describing one photograph for about a
 * minute; Part 3 collaborative task (prompts, then decide); Part 4 discussion.
 * B2 First and C1 Advanced: Part 1 interview; Part 2 long turn on two photographs (B2 has two, C1 three
 * and the candidate talks about two); Part 3 collaborative task (two minutes on five prompts, then a
 * minute to decide); Part 4 discussion.
 * C2 Proficiency: Part 1 interview; Part 2 collaborative task on pictures (a minute on two of them, then
 * three minutes on all of them); Part 3 long turn on a card with a question and three ideas, then discussion.
 * The pictures are described in words, because the book prints no photographs.
 */
export type CamExamName = "A2 Key" | "B1 Preliminary" | "B2 First" | "C1 Advanced" | "C2 Proficiency";
export type CambridgeSpeaking = {
  exam: CamExamName;
  /** A1: "Practice in the format of the Cambridge A2 Key Speaking test, at A1 level" (shown in place of "The Speaking test of …"). */
  practice?: string;
  part1: string[];
  pictures: string[]; // "A", "B", "C" in order
  /** B1: picture A for you, B for your partner; B2/C1: the pictures and the printed question; C2: the card's question and ideas. A2 Key has none. */
  longTurn?: { task: string; question: string; ideas?: string[]; partner: string };
  /** B2/C1 Part 3 (prompts around the question); C2 Part 2 (first = the one-minute question on pictures A and B). */
  collab: { first?: string; task: string; question: string; prompts?: string[]; decide: string };
  model: { text: string; band: string }; // the long turn (A2 Key: a model discussion)
  part4: string[]; // the discussion (C2: after the long turn; A2 Key: the examiner's follow-up questions)
  phrases: string[];
};

export const isCambridge = (s: IeltsSpeaking | CambridgeSpeaking): s is CambridgeSpeaking => "exam" in s;

/**
 * A review unit (after units 6 and 12) or the end-of-level test. Same exercise types as a unit,
 * so it prints in the book and marks itself online in the same way.
 */
export type CourseCheck = {
  level: Level;
  /** "mock": a full practice paper in the exact format of an exam (Grade 10 Entrance: 40 questions in 60 minutes), with no speaking or writing (empty list and empty strings). */
  kind: "review" | "test" | "mock";
  code: string; // "B1-R1" (after unit 6), "B1-R2" (after unit 12), "B1-T" (end-of-level test), "G9-M1" (mock exam 1)
  title: string; // "Review 1: Units 1–6", "End-of-level test"
  covers: string; // "Units 1–6"
  intro: string;
  reading?: { title: string; paras: string[]; tasks: Exercise[] };
  exercises: Exercise[]; // grammar and vocabulary from the units it covers
  speaking: string[]; // speaking questions or a Part 2 cue (one line each)
  writing: { prompt: string; target: string; model: string };
  vnTip?: VnNote;
  /** Mock exams and exam-format tests: the minutes allowed (Grade 10 Entrance: 60). */
  minutes?: number;
};

/** "Unit 3", or "Starter unit" for unit 0 (week 1 of the Academic IELTS courses). */
export const unitLabel = (no?: number) => (no === 0 ? "Starter unit" : `Unit ${no}`);
