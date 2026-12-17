/**
 * The "Chapter workshop" at the end of each chapter opener in "Academic IELTS Writing & Speaking"
 * (Vu, 17 Dec 2026: "sách giúp giảng dạy và học tập cho thật hiệu quả"). Original material written for Aenglish.
 *
 * - ladder: the chapter's worked question answered at Band 6, 7 and 8, next to the Band 9 model already in the book,
 *   with an examiner-style note per criterion and the one change that lifts it a band.
 * - errors: sentences with mistakes Vietnamese learners typically make in this task type, corrected and explained.
 * - frame: a step-by-step planning frame to copy and fill in under time.
 * - bank: whole sentences for each job in the answer, ready to adapt.
 * - teacher: a 90-minute lesson plan for the chapter.
 */
export type LadderStep = {
  band: 6 | 7 | 8;
  text: string;
  /** One short examiner-style note per criterion, in the order of the four public criteria. */
  notes: [string, string, string, string];
  /** The single change that would lift this answer one band. */
  lift: string;
};

export type ErrorItem = { wrong: string; right: string; why: string };

export type Workshop = {
  ladder: LadderStep[];
  errors: ErrorItem[];
  frame: { step: string; prompt: string }[];
  bank: { job: string; items: string[] }[];
  teacher: { time: string; stage: string; what: string }[];
  /** Speaking only: follow-up questions an examiner may ask next, with a hint for extending the answer. */
  followUps?: { q: string; hint: string }[];
};

/**
 * "Developing and linking ideas" (Vu, 17 Dec 2026: "thêm các hướng dẫn để develop ý trong phần thân bài cũng như
 * các cách để liên kết các ý các đoạn sao cho thật chặt chẽ, tự nhiên"). One guide each for Task 1, Task 2 and Speaking.
 */
export type DevelopGuide = {
  /** Why this matters for the band, in two or three sentences. */
  intro: string;
  /** The move-by-move method for building one paragraph (or one spoken answer). */
  method: { move: string; what: string; example: string }[];
  /** Ways to go one level deeper, each with phrases and an example. */
  extend: { how: string; phrases: string[]; example: string }[];
  /** A weak and a strong version of the same paragraph, and what changed. */
  weak: string;
  strong: string;
  changes: string[];
  /** Tools that tie sentences and paragraphs together. */
  linking: { tool: string; what: string; example: string }[];
  /** Linking mistakes that cost marks. */
  overuse: ErrorItem[];
  /** Exercises with a key. */
  exercises: { title: string; task: string; items: { q: string; a: string }[] }[];
};
