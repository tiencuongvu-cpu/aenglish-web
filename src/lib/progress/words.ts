/**
 * Word bank (migration 010): words saved from lesson vocabulary cards, reviewed with a simple
 * Leitner schedule. Box 0 = new or forgotten (today), each "Good" moves a word up one box and
 * the gap until the next review roughly doubles. Box 5 or more counts as "mastered".
 */
import { dayDiff, vnDay } from "@/lib/pig/engine";

export const INTERVALS = [0, 1, 2, 4, 8, 16, 32, 64]; // days until the next review, by box
export const MASTERED_BOX = 5;
export type Grade = "again" | "hard" | "good" | "easy";
export const GRADES: Grade[] = ["again", "hard", "good", "easy"];

export type WordRow = {
  word: string;
  meaning: string;
  example: string;
  slug: string;
  box: number;
  due: string;
  reps: number;
  lapses: number;
  added_at: string;
  reviewed_at: string | null;
};

const addDays = (day: string, n: number) => new Date(Date.parse(day + "T00:00:00Z") + n * 86400000).toISOString().slice(0, 10);

/** The word's next box and review day after a grade. */
export function schedule(box: number, grade: Grade, today = vnDay()) {
  const last = INTERVALS.length - 1;
  let next = box;
  if (grade === "again") next = 0;
  else if (grade === "hard") next = Math.max(1, box);
  else if (grade === "good") next = Math.min(last, box + 1);
  else next = Math.min(last, box + 2);
  const gap = grade === "again" ? 0 : grade === "hard" ? Math.max(1, Math.ceil(INTERVALS[next] / 2)) : INTERVALS[next];
  return { box: next, due: addDays(today, gap) };
}

export function wordStats(rows: Pick<WordRow, "box" | "due">[], today = vnDay()) {
  const later = rows.map((r) => String(r.due).slice(0, 10)).filter((d) => d > today).sort();
  return {
    total: rows.length,
    due: rows.filter((r) => String(r.due).slice(0, 10) <= today).length,
    mastered: rows.filter((r) => r.box >= MASTERED_BOX).length,
    /** The next day a word comes back, when nothing is due today. */
    nextDue: later[0] ?? null,
  };
}

/** "today", "tomorrow", "in 5 days" for a review day. */
export function dueLabel(due: string, today = vnDay()) {
  const n = dayDiff(today, String(due).slice(0, 10));
  return n <= 0 ? "today" : n === 1 ? "tomorrow" : `in ${n} days`;
}

/** Same word, ignoring case and extra spaces. */
export const wordKey = (w: string) => w.trim().replace(/\s+/g, " ").toLowerCase();
