/** A short "Learn" lesson for one IELTS question type, task or part. All text is our own. */
import type { PlanSpec } from "../ielts-tests/types";

export type LearnSkill = "reading" | "listening" | "writing" | "speaking";

export type QuickCheck = { q: string; options: string[]; answer: number; why: string };

export type Lesson = {
  skill: LearnSkill;
  slug: string;
  title: string;
  /** One line for the lesson list. */
  blurb: string;
  /** What the task looks like and what it tests. */
  what: string;
  /** The method, step by step. */
  steps: string[];
  /** A worked example: the task, how a strong candidate thinks, and the answer. */
  example: { task: string; think: string[]; answer: string };
  /** A drawing for the worked example (diagram labelling), drawn like the test with numbered blanks. */
  diagram?: PlanSpec;
  /** Mistakes Vietnamese learners often make here, and the fix. */
  mistakes: { mistake: string; fix: string }[];
  /** What separates Band 7 from Band 9 on this type. */
  band9: string;
  check: QuickCheck[];
  /** The matching book chapter and practice page. */
  book?: { href: string; label: string };
  practice: { href: string; label: string };
};
