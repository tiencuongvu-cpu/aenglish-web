/** PDFs of the four online Academic IELTS books (built by scripts/course-book/build-books-weasy.py). */
import manifest from "./manifest.json";
import type { BookFile } from "@/lib/book/files";
import type { LangBook } from "./types";

export const LANG_BOOK_FILES = manifest as Partial<Record<LangBook, BookFile>>;
