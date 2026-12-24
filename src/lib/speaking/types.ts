import type { Study } from "../study";
/** IELTS Speaking practice: question bank types, marking types and helpers. */

export type SpeakCriterion = "fc" | "lr" | "gra" | "pr";
export const SPEAK_CRITERIA: SpeakCriterion[] = ["fc", "lr", "gra", "pr"];
export const SPEAK_LABEL: Record<SpeakCriterion, string> = {
  fc: "Fluency & Coherence",
  lr: "Lexical Resource",
  gra: "Grammatical Range & Accuracy",
  pr: "Pronunciation",
};
export const SPEAK_SHORT: Record<SpeakCriterion, string> = { fc: "FC", lr: "LR", gra: "GRA", pr: "P" };

export const SPEAK_TOPICS = ["people", "places", "objects", "experiences", "activities", "media", "work-study", "society", "nature"] as const;
export type SpeakTopic = (typeof SPEAK_TOPICS)[number];
export const STOPIC_LABEL: Record<SpeakTopic, string> = {
  people: "People",
  places: "Places",
  objects: "Objects & things",
  experiences: "Events & experiences",
  activities: "Hobbies & activities",
  media: "Media & technology",
  "work-study": "Work & study",
  society: "Society & culture",
  nature: "Nature & environment",
};

/** One question with how to answer it and a model answer. */
export type SpeakQuestion = {
  q: string;
  /** How to think about this question (one line). */
  tip: string;
  /** A Band 9 answer, written as natural speech. */
  sample: string;
  /** Main ideas to plan the answer (keywords a candidate could think of in 2 seconds). */
  ideas?: string[];
  /** A second Band 9 answer that takes a different angle. */
  sample2?: string;
  /** Why both answers would score Band 9 (examiner's view, text only). */
  why?: string;
};

/** Plan, second answer and examiner notes for a question, kept outside the bank file. */
export type QuestionExtra = { ideas: string[]; sample2: string; why: string };

export type Part1Topic = {
  id: string;
  part: 1;
  topic: SpeakTopic;
  title: string;
  questions: SpeakQuestion[];
  language: string[];
  /** Language to learn from the four Band 9 answers together. */
  study?: Study;
};

export type LongTurn = {
  /** Short name of the approach, e.g. "Story in time order". */
  approach: string;
  /** The 1-minute notes a candidate could write (keywords only). */
  notes: string[];
  text: string;
  /** Why this answer is Band 9, one note per criterion. */
  why: Record<SpeakCriterion, string>;
  /** Words, phrases, idioms and sentences to learn from this answer. */
  study?: Study;
};

export type Part2Card = {
  id: string;
  part: 2;
  topic: SpeakTopic;
  title: string;
  /** "Describe a time when you helped someone." */
  cue: string;
  /** "You should say:" points. */
  points: string[];
  /** The last line, starting "and explain …". */
  explain: string;
  /** How to choose a story and use the minute of preparation. */
  thinking: string[];
  samples: [LongTurn, LongTurn];
  language: string[];
  /** Part 3 discussion questions linked to the card. */
  part3: SpeakQuestion[];
  /** Language to learn from the four Part 3 answers together. */
  part3Study?: Study;
};

export type SpeakSet = Part1Topic | Part2Card;

/** What the browser measured for one spoken answer. */
export type SpokenAnswer = {
  part: 1 | 2 | 3;
  q: string;
  transcript: string;
  seconds: number;
  words: number;
  /** Silences of 3 seconds or more while answering. */
  long_pauses: number;
  /** Speech-to-text confidence 0–1, if the browser gave one. */
  conf: number | null;
  typed: boolean;
};

export type SpeakFeedback = {
  summary: string;
  criteria: Record<SpeakCriterion, import("@/lib/ai/criterion-detail").CriterionDetail>;
  answers: { index: number; comment: string; better: string }[];
  corrections: { original: string; better: string; why: string; criterion: SpeakCriterion }[];
  pronunciation_tips: string[];
  /** The gap to Band 9: the changes that would raise the band most, each with what, why and how. */
  band9_gap?: import("@/lib/writing/types").Band9Step<SpeakCriterion>[];
  action_plan: string[];
  /** The AI examiners' marks (two, or three when the first two disagree) and whether a teacher should check (marking model v5, 2026-12-24). */
  check?: import("@/lib/ai/examiner").MarkCheck;
};

export type SpeakMode = "part1" | "part23" | "mock";

export type SpeakAttempt = {
  id: string;
  user_id: string;
  mode: SpeakMode;
  set_id: string;
  answers: SpokenAnswer[];
  fc: number | null;
  lr: number | null;
  gra: number | null;
  pr: number | null;
  overall: number | null;
  feedback: SpeakFeedback | null;
  engine: "ai" | "estimate";
  created_at: string;
};

export const MODE_LABEL: Record<SpeakMode, string> = { part1: "Part 1", part23: "Parts 2 & 3", mock: "Full mock test" };

/** Speaking band = mean of the four criteria, rounded down to the nearest half band (estimate). */
export function speakBand(b: Record<SpeakCriterion, number | null>) {
  const v = SPEAK_CRITERIA.map((c) => b[c]);
  if (v.some((x) => x == null)) return null;
  const mean = (v as number[]).reduce((a, x) => a + x, 0) / 4;
  return Math.floor(mean * 2) / 2;
}

export const wordCount = (s: string) => (s.match(/[A-Za-z0-9][A-Za-z0-9'’\-%.,]*/g) ?? []).length;
