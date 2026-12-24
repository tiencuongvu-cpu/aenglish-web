/**
 * Which parts of a unit each homework day practises, by the day's title in the course schedule
 * (lib/course/catalogue). Used by the homework book (components/coursebook/Workbook) and its check
 * (scripts/course-book/check-workbook.ts), so every exercise of a unit is on exactly one homework day.
 */
import type { Week } from "./catalogue";

/** What a homework day of a unit week practises, by the day's title in the schedule. */
export type Part = "words" | "vocab" | "reading" | "grammar" | "sentences" | "pron" | "listening" | "card" | "writing" | "study" | "review";
export const UNIT_DAY_PARTS: Record<string, Part[]> = {
  // Core English (two weeks a unit)
  "Learn the words": ["words", "vocab"],
  "Read again": ["reading"],
  "Grammar practice": ["grammar", "sentences"],
  Pronunciation: ["pron"],
  "Listen again": ["listening"],
  Speaking: ["card"],
  "Write and hand in": ["writing"],
  "Language to remember": ["study", "review"],
  // Academic IELTS (one week a unit; week 1 is the Starter unit)
  "Words and grammar": ["words", "vocab", "grammar"],
  "Reading practice": ["reading"],
  Writing: ["writing"],
  "Listening and speaking practice": ["listening", "pron", "card"],
  "Grammar, vocabulary and unit review": ["study", "review"],
  // Grade 10 Entrance English (one week a unit; "Words and grammar" is shared with Academic IELTS)
  "Read and listen": ["reading", "listening", "pron"],
  "Speaking and writing": ["card", "writing"],
  "Exam practice": ["study", "review"],
};

/** Every part of a unit must be on exactly one homework day (checked by scripts/course-book/check-workbook.ts). */
export function partsOfUnitWeeks(weeks: Week[]): Part[] {
  return weeks.flatMap((w) => w.days.filter((d) => d.kind === "homework").flatMap((d) => UNIT_DAY_PARTS[d.title] ?? []));
}
