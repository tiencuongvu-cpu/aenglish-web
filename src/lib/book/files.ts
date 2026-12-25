/** The downloadable PDFs (built by scripts/build-ielts-book.mjs) and their details for the Downloads page. */
import manifest from "./manifest.json";
import type { BookVolume } from "./build";
import { TASK1, TASK2 } from "@/lib/writing";
import { PART1, PART2 } from "@/lib/speaking";

export type BookFile = { file: string; pages: number; bytes: number; built: string };

export const BOOK_FILES = manifest as Partial<Record<BookVolume, BookFile>>;

export const BOOK_INFO: Record<BookVolume, { title: string; sub: string; blurb: string }> = {
  complete: {
    title: "Academic IELTS Writing & Speaking",
    sub: "The complete book",
    blurb: `Everything in one file: the Writing and Speaking guides, all ${TASK1.length + TASK2.length} Writing questions and all ${PART1.length + PART2.length} Speaking sets, each with two Band 9 models, an examiner's commentary and language notes.`,
  },
  writing: {
    title: "Academic IELTS Writing",
    sub: "Volume 1",
    blurb: `How Writing is marked, Task 1 and Task 2 essentials, then ${TASK1.length} Task 1 reports and ${TASK2.length} Task 2 essays by question type and topic.`,
  },
  speaking: {
    title: "Academic IELTS Speaking",
    sub: "Volume 2",
    blurb: `How Speaking is marked, the Part 1 and Part 2–3 methods, then ${PART1.length} Part 1 topics and ${PART2.length} cue cards with their Part 3 discussions, by theme.`,
  },
};

export const mb = (bytes: number) => `${(bytes / 1_000_000).toFixed(bytes > 10_000_000 ? 0 : 1)} MB`;

/**
 * The date the book's material last changed (questions, models, introductions). A PDF built before this
 * date is out of date: the Books and Downloads pages say so and point to the web version, which is always
 * current. Rebuilding with scripts/build-ielts-book.mjs writes a newer "built" date and the notice goes.
 * Bump this whenever the Writing or Speaking bank or the book text changes.
 */
export const BOOK_SOURCE_DATE = "2026-12-17";

export const pdfIsOutdated = (f: BookFile | undefined) => !!f && f.built < BOOK_SOURCE_DATE;
