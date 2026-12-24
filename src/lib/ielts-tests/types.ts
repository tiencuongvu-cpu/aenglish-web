/**
 * Academic IELTS Reading and Listening practice tests (Vu, 14 Dec 2026).
 * Every passage, script, question and explanation is written for Aenglish; nothing is copied.
 * Question numbers run 1 to 40 across a whole test, as in the real exam.
 */

export type Skill = "reading" | "listening";

/**
 * Why an answer is right: a short explanation plus the exact words in the passage or script.
 * The answer key ("bài chữa", Vu 17 Dec 2026) adds, where they help:
 *   para: how the question's words match the text's words (the paraphrase to spot),
 *   trap: why the tempting wrong answer is wrong,
 *   tip:  a skill to use on the next question of this kind.
 */
export type Why = { why: string; quote?: string; para?: string; trap?: string; tip?: string };

export type TfItem = Why & { n: number; text: string; answer: "TRUE" | "FALSE" | "NOT GIVEN" | "YES" | "NO" };
export type McqItem = Why & { n: number; text: string; options: string[]; answer: string };
export type MatchItem = Why & { n: number; text: string; answer: string };
export type GapAnswer = Why & { a: string[] };

export type QGroup =
  /** True / False / Not Given (facts) or Yes / No / Not Given (the writer's views). */
  | { kind: "tfng" | "ynng"; items: TfItem[] }
  /** One answer from A, B, C (or D). */
  | { kind: "mcq"; items: McqItem[] }
  /** Choose TWO (or THREE) letters; each correct letter scores one mark, in any order. */
  | ({ kind: "multi"; ns: number[]; text: string; options: string[]; answer: string[] } & Why)
  /**
   * Match each item to a letter from a list (paragraphs, people, features, sentence endings).
   * With `plan`, it is map or plan labelling: the letters sit on the drawing and option texts stay empty.
   */
  | { kind: "match"; prompt: string; options: { key: string; text: string }[]; items: MatchItem[]; reuse?: boolean; plan?: PlanSpec }
  /** Match paragraphs to headings (i, ii, iii…). Items are "Paragraph B" etc. */
  | { kind: "headings"; options: { key: string; text: string }[]; items: MatchItem[] }
  /**
   * Completion: form, notes, table, flow chart, summary or sentences. Lines use {n} for a gap;
   * "## " starts a heading, "- " a bullet, "> " a flow-chart box and "| a | b |" a table row (the first row is
   * the header). A line that asks a question ending in "?" before its gap is a short-answer question.
   * With `diagram`, it is diagram labelling: the drawing is shown above the lines, and `diagram.labels`
   * point to the numbered blanks (each answer number exactly once).
   */
  | { kind: "gap"; limit: string; title?: string; lines: string[]; answers: Record<number, GapAnswer>; diagram?: PlanSpec };

/**
 * A simple map or plan for labelling questions, drawn like the exam: plain outlines, a few named
 * places, letters A, B, C… on the places to find, paths and roads, an entrance and a north arrow.
 * The same shape draws a labelled diagram (a machine, a building section, a process, an animal):
 * black outlines on white, thin `paths`, `captions` for parts already named and `labels` for the
 * numbered blanks. Coordinates are in a w × h box (top left is 0, 0).
 */
export type PlanShape = {
  x: number;
  y: number;
  w: number;
  h: number;
  /** A place named on the map (printed inside the shape). */
  name?: string;
  /** A letter to find (A, B, C…). */
  key?: string;
  /** Map looks, plus "part" (a plain outlined part of a drawing) and "solid" (a shaded part, e.g. metal or a wall). */
  look?: "building" | "green" | "water" | "parking" | "room" | "field" | "part" | "solid";
  /** Default "rect". An ellipse fills the same w × h box. */
  shape?: "rect" | "ellipse";
};
export type PlanSpec = {
  title: string;
  w: number;
  h: number;
  shapes: PlanShape[];
  /** Roads and paths as SVG path data, with an optional name printed at (x, y). */
  roads?: { d: string; name?: string; x?: number; y?: number; wide?: boolean; angle?: number }[];
  /** Entrances or "You are here" markers. */
  marks?: { x: number; y: number; text: string }[];
  /** Maps: shown unless false. Diagrams: shown only if true. */
  north?: boolean;
  /** Diagrams: thin black lines as SVG path data (pipes, cables, outlines); `dashed` for hidden or moving parts. */
  paths?: { d: string; dashed?: boolean }[];
  /** Diagrams: parts already named, as a thin leader line from the point (x, y) to the text at (tx, ty). */
  captions?: { text: string; x: number; y: number; tx: number; ty: number }[];
  /** Diagrams: a thin leader line from the point (x, y) on the drawing to a small box at (tx, ty) holding question number n. */
  labels?: { n: number; x: number; y: number; tx: number; ty: number }[];
};

export type Section = {
  /** e.g. "Questions 1–7". Filled in from the numbers when left out. */
  label?: string;
  /** The task instruction, e.g. "Do the following statements agree with the information given in Reading Passage 1?" */
  instruction: string;
  group: QGroup;
};

export type Paragraph = { label?: string; text: string };

export type ReadingPassage = {
  title: string;
  subtitle?: string;
  paragraphs: Paragraph[];
  sections: Section[];
};

export type ReadingTest = {
  id: string;
  skill: "reading";
  title: string;
  /** Topics of the three passages, for the list page. */
  topics: string[];
  level: "Band 5–6" | "Band 6–7" | "Band 7–8+";
  passages: [ReadingPassage, ReadingPassage, ReadingPassage];
};

/** A speaker in a listening part, with the voice that reads their lines. */
export type Speaker = { name: string; voice: string; accent: "UK" | "US" };
export type Line = { who: string; text: string };

export type ListeningPart = {
  /** What the candidate is told before the part starts. */
  context: string;
  speakers: Speaker[];
  /** The script in order. A line from "Narrator" is read by the exam narrator voice. */
  script: Line[];
  sections: Section[];
};

export type ListeningTest = {
  id: string;
  skill: "listening";
  title: string;
  topics: string[];
  level: "Band 5–6" | "Band 6–7" | "Band 7–8+";
  parts: [ListeningPart, ListeningPart, ListeningPart, ListeningPart];
};

export type Test = ReadingTest | ListeningTest;

/** A question as the browser sees it before marking (no answers, no explanations). */
export type Answers = Record<number, string>;

export type MarkedQuestion = {
  n: number;
  type: string;
  given: string;
  correct: boolean;
  /** The accepted answer, as shown to the student. */
  answer: string;
  why: string;
  quote?: string;
  para?: string;
  trap?: string;
  tip?: string;
  /** Passage (reading, 1–3) or part (listening, 1–4). */
  where: number;
};
