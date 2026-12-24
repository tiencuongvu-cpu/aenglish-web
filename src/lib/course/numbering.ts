/** Question numbers for a section of tasks. IELTS courses number each Reading and Listening section straight through, as the test does. */
import type { Exercise } from "./types";

/** Where each task's questions start when a section is numbered straight through (Questions 1–6, then 7–10). */
export function startsOf(list: Exercise[]): number[] {
  let n = 1;
  return list.map((ex) => {
    const at = n;
    n += ex.items.length;
    return at;
  });
}

/** "Questions 7–10", the label the IELTS test puts on each task of a section. */
export const questionsLabel = (start: number, ex: Exercise) =>
  ex.items.length > 1 ? `Questions ${start}–${start + ex.items.length - 1}` : `Question ${start}`;

/** A task's heading with its question numbers, unless its title already names them ("Exam practice · Question 5: Cloze passage"). */
export const numberedTitle = (start: number | undefined, ex: Exercise) =>
  start && !/\bQuestions? \d/.test(ex.title) ? `${questionsLabel(start, ex)} · ${ex.title}` : ex.title;

/** IELTS courses (I5, I7, I8) number Reading and Listening straight through; Core English numbers each task from 1.
 *  Grade 10 Entrance (G9) numbers straight through too, as the exam paper does (Questions 1–40). */
export const numberedThrough = (level: string) => level.startsWith("I") || isExamLevel(level);
/** Grade 10 Entrance English: its exam practice, reviews, test and mock exams are numbered like the paper. */
export const isExamLevel = (level: string) => /^G9/i.test(level);
