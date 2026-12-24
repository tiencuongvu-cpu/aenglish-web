/**
 * File names of the course PDFs in private/downloads (built by scripts/course-book/render.py), in one place so the
 * book route, the teaching resources page and the class materials always ask for the same files.
 * level: a1…c2, i5, i7, i8 or g9 (lower case).
 */
export type BookPart = "course" | "homework" | "teacher";

export const bookSeries = (level: string) => (/^i[578]$/.test(level) ? "academic-ielts" : level === "g9" ? "grade-10-entrance" : "core-english");

export function bookFile(level: string, part: BookPart): string {
  const lv = level.toLowerCase();
  if (part === "homework") return `aenglish-${bookSeries(lv)}-homework-${lv}.pdf`;
  if (part === "teacher") return `aenglish-${bookSeries(lv)}-teachers-book-${lv}.pdf`;
  return /^i[578]$/.test(lv) ? `aenglish-academic-ielts-course-${lv}.pdf` : lv === "g9" ? "aenglish-grade-10-entrance-g9.pdf" : `aenglish-core-english-${lv}.pdf`;
}
