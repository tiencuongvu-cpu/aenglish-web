/** The downloadable PDFs (built by scripts/build-ielts-book.mjs) and their details for the Downloads page. */
import manifest from "./manifest.json";
import type { BookVolume } from "./build";

export type BookFile = { file: string; pages: number; bytes: number; built: string };

export const BOOK_FILES = manifest as Partial<Record<BookVolume, BookFile>>;

export const BOOK_INFO: Record<BookVolume, { title: string; sub: string; blurb: string }> = {
  complete: {
    title: "Academic IELTS Writing & Speaking",
    sub: "The complete book",
    blurb: "Everything in one file: the Writing and Speaking guides, all 200 Writing questions and all 94 Speaking sets with plans, two Band 9 models each, examiner's commentary and language notes.",
  },
  writing: {
    title: "Academic IELTS Writing",
    sub: "Volume 1",
    blurb: "How Writing is marked, Task 1 and Task 2 essentials, then 100 Task 1 reports and 100 Task 2 essays by question type and topic.",
  },
  speaking: {
    title: "Academic IELTS Speaking",
    sub: "Volume 2",
    blurb: "How Speaking is marked, the Part 1 and Part 2–3 methods, then 50 Part 1 topics and 44 cue cards with their Part 3 discussions, by theme.",
  },
};

export const mb = (bytes: number) => `${(bytes / 1_000_000).toFixed(bytes > 10_000_000 ? 0 : 1)} MB`;
