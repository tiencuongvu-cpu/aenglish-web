/** Academic IELTS Grammar for Writing & Speaking: the full plan of the book. */
import type { BookOutline } from "../types";
import { SPEAKING } from "./ch24-speaking";
import { TASK2 } from "./ch23-task2";
import { TASK1 } from "./ch22-task1";
import { COHESION } from "./ch21-cohesion";
import { ERRORS } from "./ch20-errors";
import { PUNCTUATION } from "./ch19-punctuation";
import { EMPHASIS } from "./ch18-emphasis";
import { COMPARISON } from "./ch17-comparison";
import { NOUN_CLAUSES } from "./ch16-noun-clauses";
import { CONDITIONALS } from "./ch15-conditionals";
import { ADVERBIAL } from "./ch14-adverbial";
import { RELATIVE } from "./ch13-relative";
import { PATTERNS } from "./ch12-patterns";
import { NON_FINITE } from "./ch10-non-finite";
import { PREP_PHRASES } from "./ch09-prep-phrases";
import { VERB_ADJ_PHRASES } from "./ch08-verb-adj-phrases";
import { NOUN_PHRASES } from "./ch07-noun-phrases";
import { PREPOSITIONS } from "./ch06-prepositions";
import { ADJECTIVES } from "./ch05-adjectives";
import { VERBS } from "./ch04-verbs";
import { PRONOUNS } from "./ch03-pronouns";
import { NOUNS } from "./ch02-nouns";
import { MARKING } from "./ch01-marking";
import { SENTENCE_TYPES } from "./ch11-sentence-types";

export const GRAMMAR: BookOutline = {
  book: "grammar",
  title: "Academic IELTS Grammar",
  short: "Grammar",
  back: "Build every sentence with control, from the word to the whole paragraph.",
  coverFact: ["300", "questions with Band 9 models", "quoted as examples"],
  subtitle: "From the word to the whole sentence: the grammar Band 9 answers are built on, for Writing and Speaking",
  kicker: "IELTS Academic · Writing & Speaking · Bands 6 to 9",
  intro: [
    "Grammatical Range and Accuracy is a quarter of your Writing and Speaking score. Examiners look for two things at once: a wide range of structures, and control of them. A Band 9 answer is not full of rare structures; it uses ordinary ones, of every kind, almost without error.",
    "This book builds that control from the bottom up. Part B starts with the parts of speech. Part C shows how words join into phrases, and Part D how phrases and clauses join into the four sentence types and the structures that give writing its variety. Part E covers punctuation and the sentence errors that cost the most marks. Part F puts it all together for each part of the test.",
    "Every example sentence marked with a code (for example **T2-70 · Model A**) is taken word for word from the Band 9 models for the 300 questions in Academic IELTS Writing & Speaking, so you see each structure doing real work in a real answer. Every unit starts with a short test, explains the rule in plain English, shows the patterns, warns you about the mistakes Vietnamese learners make most and ends with practice. Answers are in the key at the end of each chapter.",
  ],
  howTo: [
    ["Try it first", "A short task to find out what you already know."],
    ["The rule", "What the structure is, explained in plain English, with the terms you need and no more."],
    ["Form and patterns", "Each pattern with an example and what it is used for."],
    ["Sentence diagrams", "Model sentences split into their parts, colour by colour, so you can see how they are built."],
    ["From the Band 9 models", "The structure at work in Academic IELTS Writing & Speaking. The code tells you where to read the whole answer."],
    ["Punctuation", "The punctuation rule that goes with each structure."],
    ["Common mistakes", "Errors that hold Vietnamese learners at Band 6, with the correction and the reason."],
    ["Practice", "Identifying, combining, correcting and rewriting. Answers are in the chapter's key."],
  ],
  parts: [
    {
      letter: "A",
      anchor: "part-a",
      title: "Grammar and your score",
      blurb: "What examiners mean by range and accuracy, and how to find your own weak points.",
      chapters: [
        { no: 1, anchor: "ch-1", title: "How Grammatical Range and Accuracy is marked", blurb: "The band descriptors in plain English, and the errors that matter most.", units: [{ code: "G-00", title: "Range and accuracy, from Band 5 to Band 9" }], body: MARKING },
      ],
    },
    {
      letter: "B",
      anchor: "part-b",
      title: "Parts of speech",
      blurb: "The eight word classes and the grammar each one carries: the building blocks of every phrase and sentence.",
      chapters: [
        { no: 2, anchor: "ch-2", title: "Nouns and determiners", blurb: "Countable and uncountable nouns, articles and quantifiers.", units: [{ code: "G-01", title: "Countable and uncountable nouns" }, { code: "G-02", title: "Articles: a, an, the and no article" }, { code: "G-03", title: "Determiners and quantifiers: much, many, a number of, the majority of" }], body: NOUNS },
        { no: 3, anchor: "ch-3", title: "Pronouns and reference", blurb: "Pointing back clearly with it, this, they, which and one.", units: [{ code: "G-04", title: "Personal, possessive and reflexive pronouns" }, { code: "G-05", title: "Reference words: this, these, such, the former, the latter" }], body: PRONOUNS },
        { no: 4, anchor: "ch-4", title: "Verbs", blurb: "Tense, aspect, modality, voice and the patterns verbs take.", units: [{ code: "G-06", title: "Tense and aspect: the twelve forms and the six you really need" }, { code: "G-07", title: "Tenses for Task 1 data, past events and future predictions" }, { code: "G-08", title: "Modal verbs: certainty, obligation and advice" }, { code: "G-09", title: "The passive: when and why to use it" }, { code: "G-10", title: "Verb patterns: -ing, to + verb, that-clauses" }, { code: "G-11", title: "Subject–verb agreement" }], body: VERBS },
        { no: 5, anchor: "ch-5", title: "Adjectives and adverbs", blurb: "Describing, grading and adding precision.", units: [{ code: "G-12", title: "Adjectives: position, order and -ed/-ing forms" }, { code: "G-13", title: "Adverbs: manner, degree and sentence adverbs" }], body: ADJECTIVES },
        { no: 6, anchor: "ch-6", title: "Prepositions and conjunctions", blurb: "The small words that link ideas, and the grammar after each one.", units: [{ code: "G-14", title: "Prepositions of time, place, change and data" }, { code: "G-15", title: "Coordinating and subordinating conjunctions" }, { code: "G-16", title: "Although, however, despite: same meaning, different grammar" }], body: PREPOSITIONS },
      ],
    },
    {
      letter: "C",
      anchor: "part-c",
      title: "Phrases",
      blurb: "How words group into noun, verb, adjective, adverb and prepositional phrases, and the non-finite phrases that make writing dense and precise.",
      chapters: [
        { no: 7, anchor: "ch-7", title: "Noun phrases", blurb: "The longest, most important phrases in academic English.", units: [{ code: "G-17", title: "Building noun phrases: pre- and post-modifiers" }, { code: "G-18", title: "Nominalisation: from verbs to nouns" }], body: NOUN_PHRASES },
        { no: 8, anchor: "ch-8", title: "Verb, adjective and adverb phrases", blurb: "Phrases built around a verb, an adjective or an adverb.", units: [{ code: "G-19", title: "Verb phrases: auxiliaries, modals and phrasal verbs" }, { code: "G-20", title: "Adjective and adverb phrases: too, enough, so, such" }], body: VERB_ADJ_PHRASES },
        { no: 9, anchor: "ch-9", title: "Prepositional phrases", blurb: "Adding time, place, cause and comparison in a few words.", units: [{ code: "G-21", title: "Prepositional phrases as modifiers and adverbials" }], body: PREP_PHRASES },
        { no: 10, anchor: "ch-10", title: "Non-finite phrases", blurb: "Phrases with no tense that add information without a new clause.", units: [{ code: "G-22", title: "Participle phrases: -ing and -ed" }, { code: "G-23", title: "Infinitive phrases: purpose, comment and result" }, { code: "G-24", title: "Appositive phrases" }, { code: "G-25", title: "Absolute phrases" }], body: NON_FINITE },
      ],
    },
    {
      letter: "D",
      anchor: "part-d",
      tint: true,
      title: "Clauses and sentences",
      blurb: "The four sentence types and every kind of clause: the heart of grammatical range.",
      chapters: [
        { no: 11, anchor: "ch-11", title: "The four sentence types", blurb: "Simple, compound, complex and compound-complex sentences.", units: [{ code: "G-26", title: "Clauses and the simple sentence" }, { code: "G-27", title: "Compound sentences" }, { code: "G-28", title: "Complex sentences" }, { code: "G-29", title: "Compound-complex sentences and sentence variety" }], body: SENTENCE_TYPES },
        { no: 12, anchor: "ch-12", title: "Sentence patterns and functions", blurb: "The five clause patterns, and statements, questions and commands.", units: [{ code: "G-30", title: "The five basic clause patterns (SV, SVO, SVC, SVOO, SVOC)" }, { code: "G-31", title: "Questions, indirect questions and commands" }], body: PATTERNS },
        { no: 13, anchor: "ch-13", title: "Relative clauses", blurb: "Adding information about a noun.", units: [{ code: "G-32", title: "Defining and non-defining relative clauses" }, { code: "G-33", title: "Relative clauses with prepositions, whose, which and reduced forms" }], body: RELATIVE },
        { no: 14, anchor: "ch-14", title: "Adverbial clauses", blurb: "Time, reason, contrast, purpose and result.", units: [{ code: "G-34", title: "Time, reason and contrast clauses" }, { code: "G-35", title: "Purpose, result and manner clauses" }], body: ADVERBIAL },
        { no: 15, anchor: "ch-15", title: "Conditionals", blurb: "Real, unreal and mixed conditions, and the alternatives to if.", units: [{ code: "G-36", title: "The four conditionals and mixed conditionals" }, { code: "G-37", title: "Unless, provided that, otherwise, inverted conditionals" }], body: CONDITIONALS },
        { no: 16, anchor: "ch-16", title: "Noun clauses and reporting", blurb: "Clauses that act as subjects and objects.", units: [{ code: "G-38", title: "That-clauses, wh-clauses and whether" }, { code: "G-39", title: "Reporting views: it is argued that, some claim that" }], body: NOUN_CLAUSES },
        { no: 17, anchor: "ch-17", title: "Comparison", blurb: "Comparing figures, trends and ideas precisely.", units: [{ code: "G-40", title: "Comparatives, superlatives and as … as" }, { code: "G-41", title: "Comparing data: twice as many, the more … the more" }], body: COMPARISON },
        { no: 18, anchor: "ch-18", title: "Emphasis and information flow", blurb: "Putting the important idea in the right place.", units: [{ code: "G-42", title: "Cleft sentences: It is … that, What … is" }, { code: "G-43", title: "Inversion: not only, rarely, only when" }, { code: "G-44", title: "There is / it is, and the given-new principle" }, { code: "G-45", title: "Parallel structure" }], body: EMPHASIS },
      ],
    },
    {
      letter: "E",
      anchor: "part-e",
      title: "Punctuation and accuracy",
      blurb: "Every punctuation mark you need, the sentence errors that cost the most marks, and the grammar of cohesion.",
      chapters: [
        { no: 19, anchor: "ch-19", title: "Punctuation", blurb: "Commas, semicolons, colons, dashes, brackets, apostrophes and capitals.", units: [{ code: "G-46", title: "The comma: eight rules that cover almost everything" }, { code: "G-47", title: "Semicolons and colons" }, { code: "G-48", title: "Dashes, brackets and quotation marks" }, { code: "G-49", title: "Apostrophes, hyphens, capitals and numbers" }], body: PUNCTUATION },
        { no: 20, anchor: "ch-20", title: "Sentence errors", blurb: "Finding and fixing the mistakes that pull your score down.", units: [{ code: "G-50", title: "Fragments, run-ons and comma splices" }, { code: "G-51", title: "Missing subjects, double subjects and word order" }, { code: "G-52", title: "Dangling modifiers and faulty parallelism" }, { code: "G-53", title: "The ten most common errors of Vietnamese learners" }], body: ERRORS },
        { no: 21, anchor: "ch-21", title: "The grammar of cohesion", blurb: "Linking sentences and paragraphs with grammar, not only linking words.", units: [{ code: "G-54", title: "Linking adverbials and their punctuation" }, { code: "G-55", title: "Substitution and ellipsis" }], body: COHESION },
      ],
    },
    {
      letter: "F",
      anchor: "part-f",
      tint: true,
      title: "Grammar for each part of the test",
      blurb: "The structures each task needs, and how to show range without losing control.",
      chapters: [
        { no: 22, anchor: "ch-22", title: "Grammar for Task 1", blurb: "Tenses, comparison, approximation and the passive for data and processes.", units: [{ code: "G-56", title: "The grammar of a Band 9 report" }], body: TASK1 },
        { no: 23, anchor: "ch-23", title: "Grammar for Task 2", blurb: "Hedging, concession, cause and effect, and complex sentences that stay clear.", units: [{ code: "G-57", title: "Stating and hedging a position" }, { code: "G-58", title: "Building a paragraph with sentence variety" }], body: TASK2 },
        { no: 24, anchor: "ch-24", title: "Grammar for Speaking", blurb: "Spoken grammar is different: shorter clauses, more tenses, natural ellipsis.", units: [{ code: "G-59", title: "Part 1: present habits, likes and quick reasons" }, { code: "G-60", title: "Part 2: narrative tenses and description" }, { code: "G-61", title: "Part 3: speculation, conditionals and comparison" }], body: SPEAKING },
      ],
    },
  ],
  appendices: [
    ["A", "Irregular verbs", "The 120 irregular verbs that IELTS answers use most."],
    ["B", "Verb patterns", "Which verbs take -ing, to + verb, or a that-clause."],
    ["C", "Error codes and self-check list", "Symbols for marking your own writing, and a checklist for the last five minutes."],
    ["D", "Grammar index from A to Z", "Every structure in the book with its unit."],
  ],
};
