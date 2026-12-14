/**
 * The two Academic IELTS language books (Vocabulary, Grammar). They use the same page design as the
 * Writing & Speaking book (src/components/book, book.css) and quote its Band 9 models by unit code.
 *
 * A chapter is written as data: a list of blocks. The renderer is src/components/academic-book/.
 * Inline markup inside any text: [[words]] = highlighter, **words** = bold, __words__ = a gap line.
 */
import type { Tone } from "@/components/book/parts";

export type LangBook = "vocabulary" | "grammar";

/**
 * A quotation from a Band 9 model in the Writing & Speaking book.
 * where: "A"/"B" = Model answer A/B (Writing) or Long turn A/B (Part 2);
 * "Q2A"/"Q2B" = Part 1 question 2, answer A/B; "P3Q1A" = Part 3 question 1, answer A.
 * The quote must be copied exactly (scripts/check-academic-books.ts checks it).
 */
export type Cite = {
  code: string;
  where: string;
  quote: string;
  /** Words inside the quote to highlight. */
  mark?: string[];
  /** A short note under the quote: what to notice. */
  note?: string;
};

/** A sentence split into its parts for the grammar diagrams. */
export type SegRole = "ind" | "dep" | "conj" | "punct" | "phrase" | "plain";
export type Seg = [role: SegRole, text: string];

export type Block =
  | { k: "p"; text: string; lead?: boolean }
  | { k: "h"; text: string; icon?: string; sub?: string }
  | { k: "bullets"; items: string[] }
  | { k: "panel"; tone: Tone; title: string; sub?: string; body: Block[]; avoid?: boolean }
  /** Word table: term, word class, simple meaning, example (examples may use [[ ]] to mark the term). */
  | { k: "words"; rows: [term: string, cls: string, meaning: string, example?: string][] }
  /** Word families: one row per family, columns given in head. */
  | { k: "family"; head: string[]; rows: string[][] }
  /** Collocation forks: words that go before and after a key word. */
  | { k: "colloc"; items: { before: string[]; word: string; after: string[] }[] }
  /** Quotations from the Band 9 models. */
  | { k: "cites"; items: Cite[] }
  /** Choosing between near-synonyms. */
  | { k: "compare"; head: [string, string, string]; rows: [string, string, string][] }
  /** Mistakes: wrong → right, with an optional reason. */
  | { k: "mistakes"; rows: [wrong: string, right: string, why?: string][] }
  | { k: "table"; head: string[]; rows: string[][]; first?: boolean }
  /** Grammar patterns: form, example, use (like "Grammar in use"). */
  | { k: "formula"; rows: [form: string, example: string, use: string][] }
  /** Sentence diagrams: a cited or written sentence, split into clauses. */
  | { k: "parse"; items: { segs: Seg[]; label?: string; code?: string; where?: string; type?: string; note?: string }[] }
  /** A practice exercise. Items use __ for gaps. Answers go to the chapter's answer key. */
  | { k: "exercise"; id: string; title: string; instr: string; bank?: string[]; items: string[]; answers: string[]; lines?: boolean }
  /** Sentences to learn by heart (exact quotes from the models, with their code). */
  | { k: "learn"; items: { text: string; code?: string }[] }
  /** Written vs spoken, or formal vs informal, side by side. */
  | { k: "register"; head: [string, string]; rows: [string, string][] }
  | { k: "chips"; items: string[]; tone?: "plain" | "brand" | "mint" | "colloc" }
  | { k: "newpage" };

export type LangUnit = {
  code: string;
  title: string;
  kicker: string;
  topic: string;
  blocks: Block[];
};

/** A chapter that is written out (stage 1: one sample per book). */
export type LangChapterBody = {
  kicker: string;
  intro: string[];
  /** "What this chapter covers" + where the language comes from. */
  covers: string[];
  /** Units of the Writing & Speaking book this chapter draws on (codes). */
  sources?: { label: string; codes: string[] }[];
  units: LangUnit[];
  /** Mixed revision at the end of the chapter. */
  review?: Block[];
};

/** The outline: every part, chapter and unit title (all chapters are planned; some are written). */
export type OutlineUnit = { code: string; title: string };
export type OutlineChapter = { no: number; anchor: string; title: string; blurb: string; units: OutlineUnit[]; body?: LangChapterBody };
export type OutlinePart = { letter: string; anchor: string; title: string; blurb: string; chapters: OutlineChapter[]; /** Use the second (teal) part colour. */ tint?: boolean };
export type BookOutline = {
  book: LangBook;
  title: string;
  subtitle: string;
  kicker: string;
  intro: string[];
  howTo: [string, string][];
  parts: OutlinePart[];
  appendices: [letter: string, title: string, blurb: string][];
};
