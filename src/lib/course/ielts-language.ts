/**
 * Academic IELTS courses: how the Academic IELTS Grammar book (G-00 to G-61) and Vocabulary book (V-01 to V-70)
 * run through the 16 weeks. Week 1 (the Starter unit) teaches the whole grammar map and how to use both books;
 * from then on every unit names a few units of each book for self-study, tied to that week's Writing task
 * (mainly) and Speaking part (less), and the reviews go back over the most useful remaining units.
 * Used by the schedule (catalogue.ts), the teacher's plans (teacher.ts), the course book, the homework book
 * and the online lesson. Unit codes and titles come from src/lib/academic-books/{grammar,vocabulary}/outline.ts.
 */
import { BOOK_UNIT_TITLES } from "./book-unit-titles";

export type LanguageWeek = {
  /** Grammar book units for self-study this week. */
  grammar: string[];
  /** Vocabulary book units for self-study this week. */
  vocab: string[];
  /** What the week's Writing must show (the teacher and the AI check it). */
  writing: string;
  /** What the week's Speaking should show (lighter). */
  speaking: string;
};

type Plan = Record<number | "R1" | "R2", LanguageWeek>;

const STARTER: LanguageWeek = {
  grammar: ["G-00", "G-26", "G-27", "G-28", "G-29", "G-46", "G-50"],
  vocab: ["V-01", "V-03", "V-05", "V-07"],
  writing: "every sentence has a subject and a main verb; use all four sentence types at least once; no comma splices",
  speaking: "answer in full clauses, and join two ideas with because, although or which",
};

export const IELTS_LANGUAGE: Record<"I5" | "I7" | "I8", Plan> = {
  I5: {
    0: STARTER,
    1: { grammar: ["G-06", "G-07"], vocab: ["V-30", "V-24"], writing: "present simple for general truths, present perfect for change up to now; give your view with two phrases from V-24", speaking: "Part 1: present habits with a reason each time (G-59)" },
    2: { grammar: ["G-40", "G-41"], vocab: ["V-18", "V-58"], writing: "at least four accurate comparisons (more … than, the highest, as … as, twice as many)", speaking: "Part 2: describe a place with three precise adjectives (V-65)" },
    3: { grammar: ["G-01", "G-02", "G-03"], vocab: ["V-38", "V-28"], writing: "correct articles and quantifiers with every uncountable noun (information, advice, research); no 'a' before a plural", speaking: "Part 1: food and health words from V-40" },
    4: { grammar: ["G-07", "G-08"], vocab: ["V-15", "V-16", "V-17"], writing: "past tense for past data, will / be expected to for the forecast; vary verbs and nouns of change", speaking: "Part 3: predict with will, might and be likely to (G-61)" },
    5: { grammar: ["G-09"], vocab: ["V-21", "V-33"], writing: "the passive for every stage of the process, with first, next, once, after which", speaking: "Part 2: narrative tenses for an experience (G-60)" },
    6: { grammar: ["G-32", "G-33"], vocab: ["V-49", "V-26"], writing: "two defining and two non-defining relative clauses, with the commas right", speaking: "Part 1: technology words from V-50" },
    7: { grammar: ["G-11", "G-14"], vocab: ["V-19", "V-44"], writing: "subject–verb agreement with percentages and proportions (a quarter of people are); prepositions for data", speaking: "Part 2: describe a person with V-64" },
    8: { grammar: ["G-36", "G-37"], vocab: ["V-53", "V-25"], writing: "a first and a second conditional to support each view; concede and rebut with V-25", speaking: "Part 2: feelings and reactions with V-67" },
    9: { grammar: ["G-34", "G-35", "G-16"], vocab: ["V-36", "V-27"], writing: "cause, result and contrast clauses (because, so … that, although, despite), each with the right grammar", speaking: "Part 3: give a reason and a result in each answer (V-68)" },
    10: { grammar: ["G-38", "G-39"], vocab: ["V-51", "V-29"], writing: "report views with that-clauses (it is often argued that …); one example per body paragraph with V-29", speaking: "Part 1: media and news words from V-51" },
    11: { grammar: ["G-17", "G-18"], vocab: ["V-23", "V-56"], writing: "noun phrases for map features (a new car park to the north of the library); location and direction from V-23", speaking: "Part 2: describe an event with V-66" },
    12: { grammar: ["G-50", "G-53", "G-46"], vocab: ["V-47", "V-14"], writing: "no fragments, run-ons or comma splices; paraphrase the question in your introduction (V-14)", speaking: "Parts 1–3: self-correct one slip naturally" },
    R1: { grammar: ["G-04", "G-05", "G-54"], vocab: ["V-04", "V-06", "V-08"], writing: "clear reference words (this, these, such) and linking adverbials with the right punctuation", speaking: "use precise verbs instead of get, make and do (V-08)" },
    R2: { grammar: ["G-12", "G-13", "G-57"], vocab: ["V-09", "V-12", "V-13"], writing: "precise adjectives and adverbs; state and hedge your position", speaking: "replace good, bad, big and very with precise words (V-09)" },
  },
  I7: {
    0: STARTER,
    1: { grammar: ["G-14", "G-56"], vocab: ["V-16", "V-17", "V-20"], writing: "prepositions and approximation for data (rose by, to, at; just under, roughly)", speaking: "Part 1: precise frequency and time phrases (G-59)" },
    2: { grammar: ["G-22", "G-25"], vocab: ["V-23", "V-58"], writing: "two participle phrases to combine map changes (replaced by a park, leaving …)", speaking: "Part 2: describe a place with V-65" },
    3: { grammar: ["G-57", "G-08"], vocab: ["V-10", "V-25", "V-49"], writing: "hedge claims (tend to, arguably) and concede before you rebut", speaking: "Part 3: speculate and weigh up (V-70)" },
    4: { grammar: ["G-36", "G-37"], vocab: ["V-39", "V-28"], writing: "a mixed conditional and an alternative to if (provided that, unless) in the solution paragraph", speaking: "Part 3: hypothetical answers with conditionals (G-61)" },
    5: { grammar: ["G-17", "G-18", "G-09"], vocab: ["V-22", "V-37"], writing: "nominalisation and the passive for each stage of the natural process", speaking: "Part 2: describe a natural place or event (V-35)" },
    6: { grammar: ["G-42", "G-44"], vocab: ["V-54", "V-24"], writing: "one cleft sentence for the main point; new information at the end of the sentence", speaking: "Part 2: narrative tenses and a cleft for the key moment (G-60)" },
    7: { grammar: ["G-40", "G-41"], vocab: ["V-18", "V-19", "V-42"], writing: "proportions and multiples (twice as high, a third of) linking the two charts", speaking: "Part 1: shopping and money words from V-52" },
    8: { grammar: ["G-54", "G-55"], vocab: ["V-31", "V-26"], writing: "link paragraphs with adverbials and substitution, not only firstly and secondly", speaking: "Part 3: compare past, present and future (V-69)" },
    9: { grammar: ["G-38", "G-39"], vocab: ["V-51", "V-12", "V-13"], writing: "noun clauses (whether, what, the fact that) and a paraphrased introduction", speaking: "Part 2: report what someone told you (G-39)" },
    10: { grammar: ["G-33", "G-24"], vocab: ["V-53", "V-20"], writing: "relative clauses with prepositions (in which, of whom) and an appositive to group data", speaking: "Part 2: describe a trip with V-55" },
    11: { grammar: ["G-07", "G-08"], vocab: ["V-41", "V-15"], writing: "future perfect and modals of prediction for the forecast (will have reached, is projected to)", speaking: "Part 3: predict the future of work (G-61)" },
    12: { grammar: ["G-46", "G-47", "G-50", "G-53"], vocab: ["V-45", "V-47", "V-14"], writing: "Band 8 accuracy: commas, semicolons, no fragments or run-ons", speaking: "Parts 1–3: self-correct one slip naturally" },
    R1: { grammar: ["G-10", "G-11", "G-45"], vocab: ["V-05", "V-06", "V-07"], writing: "verb patterns, agreement and parallel structure in long sentences", speaking: "collocations instead of single words (V-05)" },
    R2: { grammar: ["G-29", "G-58", "G-43"], vocab: ["V-08", "V-09", "V-11"], writing: "sentence variety in one paragraph, with one inversion if it fits", speaking: "precise verbs and adjectives (V-08, V-09)" },
  },
  I8: {
    0: STARTER,
    1: { grammar: ["G-00", "G-53", "G-29"], vocab: ["V-01", "V-02"], writing: "an error-free paragraph with all four sentence types; less common words only where they are precise", speaking: "Part 1: idiomatic but natural answers (V-02)" },
    2: { grammar: ["G-56", "G-41"], vocab: ["V-19", "V-20", "V-37"], writing: "a Band 9 report: an overview with no figures, approximation and precise comparison", speaking: "Part 2: describe an object or event with V-66" },
    3: { grammar: ["G-22", "G-33", "G-25"], vocab: ["V-23", "V-59"], writing: "reduced relative and participle clauses to pack map changes into fewer sentences", speaking: "Part 3: generalise and give reasons (V-68)" },
    4: { grammar: ["G-57", "G-39"], vocab: ["V-10", "V-25", "V-49"], writing: "expert stance: hedge and boost precisely, report others' views, then position yourself", speaking: "Part 3: weigh up two sides before you decide (V-70)" },
    5: { grammar: ["G-18", "G-17"], vocab: ["V-33", "V-34", "V-28"], writing: "nominalisation for academic style without losing clarity", speaking: "Part 2: describe a natural place with V-65" },
    6: { grammar: ["G-42", "G-43"], vocab: ["V-09", "V-27"], writing: "one cleft and one inversion, each where the emphasis is earned", speaking: "Part 2: emphasis with a cleft for the turning point (G-60)" },
    7: { grammar: ["G-32", "G-33", "G-09"], vocab: ["V-56", "V-21"], writing: "complex relative clauses and the passive for a process with no repetition", speaking: "Part 1: culture and heritage words from V-56" },
    8: { grammar: ["G-37"], vocab: ["V-41", "V-26"], writing: "an inverted or implied conditional (were it not for, otherwise) in the evaluation", speaking: "Part 3: conditionals for hypothetical policy (G-61)" },
    9: { grammar: ["G-54", "G-55", "G-05"], vocab: ["V-52", "V-24"], writing: "cohesion beyond linking words: reference, substitution and ellipsis", speaking: "Part 3: discourse markers that sound natural (V-61)" },
    10: { grammar: ["G-40", "G-41", "G-20"], vocab: ["V-36", "V-16"], writing: "precise comparison and degree (considerably, marginally, by far) across the table and the graph", speaking: "Part 2: compare then and now (V-69)" },
    11: { grammar: ["G-46", "G-47", "G-48"], vocab: ["V-31", "V-44", "V-19"], writing: "punctuation in complex sentences: commas, semicolons, colons and dashes", speaking: "Parts 1–3: lifelong learning words from V-31" },
    12: { grammar: ["G-50", "G-51", "G-52"], vocab: ["V-47", "V-48", "V-14"], writing: "Band 9 editing: a targeted search for your three error types before you finish", speaking: "Parts 1–3: self-correct one slip naturally" },
    R1: { grammar: ["G-45", "G-58"], vocab: ["V-08", "V-11", "V-12"], writing: "parallel structure and sentence variety in every body paragraph", speaking: "abstract nouns and precise verbs (V-08, V-11)" },
    R2: { grammar: ["G-44", "G-24"], vocab: ["V-13", "V-63"], writing: "given-new order and appositives; paraphrase with a change of word class", speaking: "idioms only where they fit (V-63)" },
  },
};

type Ref = { code: string; title: string; chapter: number };
const ref = (code: string): Ref | undefined => {
  const r = BOOK_UNIT_TITLES[code];
  return r ? { code, title: r[0], chapter: r[1] } : undefined;
};
const G = { get: (c: string) => (c.startsWith("G-") ? ref(c) : undefined) };
const V = { get: (c: string) => (c.startsWith("V-") ? ref(c) : undefined) };

export const grammarRef = (code: string) => G.get(code);
export const vocabRef = (code: string) => V.get(code);

/** The language plan for a unit (0 = Starter) or a review of an IELTS level; undefined for Core English. */
export function languageOf(level: string, key: number | "R1" | "R2"): LanguageWeek | undefined {
  const p = IELTS_LANGUAGE[level.toUpperCase() as "I5"];
  return p?.[key];
}

/** "G-06 Tense and aspect … ; G-07 Tenses for Task 1 …" */
export const refList = (codes: string[], book: "grammar" | "vocab") =>
  codes.map((c) => {
    const r = book === "grammar" ? G.get(c) : V.get(c);
    return r ? `${c} ${r.title}` : c;
  });

/** Short form for a schedule line: "Grammar book G-06, G-07 (ch. 4)". */
export function shortRefs(codes: string[], book: "grammar" | "vocab"): string {
  const m = book === "grammar" ? G : V;
  const chs = [...new Set(codes.map((c) => m.get(c)?.chapter).filter(Boolean))];
  return `${book === "grammar" ? "Grammar" : "Vocabulary"} book ${codes.join(", ")} (ch. ${chs.join(", ")})`;
}
