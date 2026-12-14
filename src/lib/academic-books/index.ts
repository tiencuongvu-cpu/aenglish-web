import type { BookOutline, LangBook } from "./types";
import { GRAMMAR } from "./grammar/outline";
import { LISTENING } from "./listening/outline";
import { READING } from "./reading/outline";
import { VOCABULARY } from "./vocabulary/outline";

export const LANG_BOOKS: Record<LangBook, BookOutline> = { listening: LISTENING, reading: READING, vocabulary: VOCABULARY, grammar: GRAMMAR };
