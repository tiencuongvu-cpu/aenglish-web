import type { BookOutline, LangBook } from "./types";
import { GRAMMAR } from "./grammar/outline";
import { VOCABULARY } from "./vocabulary/outline";

export const LANG_BOOKS: Record<LangBook, BookOutline> = { vocabulary: VOCABULARY, grammar: GRAMMAR };
