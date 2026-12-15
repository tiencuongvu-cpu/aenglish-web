import { LANG_BOOK_FILES } from "@/lib/academic-books/files";
import { BOOK_FILES } from "@/lib/book/files";
import type { LearnSkill } from "./types";

/** The Academic IELTS book for each skill: where to read it online and the PDF (null while it is being made). */
export function skillBook(s: LearnSkill): { title: string; read: string; pdf: string | null } {
  const title = `Academic IELTS ${s[0].toUpperCase()}${s.slice(1)}`;
  const has = s === "writing" || s === "speaking" ? !!BOOK_FILES[s] : !!LANG_BOOK_FILES[s];
  return { title, read: `/books/${s}`, pdf: has ? `/downloads/file/${s}` : null };
}
