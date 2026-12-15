/**
 * "The six books" table shown in the introduction of each language book, so every book in the
 * Academic IELTS series links to the other five. Book chapters named here are checked by hand.
 */
import type { LangBook } from "./types";

export const SERIES_LEAD =
  "This book is one of six Aenglish books for IELTS Academic. They use the same labels, the same colour key and the same Band 9 standard, so you can move between them without relearning anything. Listening, Reading, Vocabulary and Grammar are at aenglish.online/books; Writing and Speaking are PDF books at aenglish.online/downloads. Full practice tests are at aenglish.online/tests.";

export const SERIES: Record<LangBook, { title: string; rows: [book: string, how: string][] }> = {
  vocabulary: {
    title: "The six books and your vocabulary",
    rows: [
      ["Academic IELTS Writing", "Every quotation in this book comes from its Band 9 models: read the whole answer to see the words at work."],
      ["Academic IELTS Speaking", "Part 1, 2 and 3 answers that use the spoken language of Chapters 22 to 24."],
      ["Academic IELTS Grammar", "Word forms and noun phrases (Chapters 2, 5 and 7) are the grammar side of precise vocabulary."],
      ["Academic IELTS Reading", "Paraphrase is tested in every passage: Reading Chapter 4 works on the same skill as Chapter 4 here."],
      ["Academic IELTS Listening", "Hearing synonyms and paraphrase in real time: the skill behind every completion and multiple-choice question."],
    ],
  },
  grammar: {
    title: "The six books and your grammar",
    rows: [
      ["Academic IELTS Writing", "Every example sentence in this book comes from its Band 9 models: read the whole answer to see the structure at work."],
      ["Academic IELTS Speaking", "Part 3 answers show conditionals, hedging and emphasis (Chapters 15, 18 and 24) in natural speech."],
      ["Academic IELTS Vocabulary", "Collocations, word families and register: the words that fill the structures you learn here."],
      ["Academic IELTS Reading", "Long Passage 3 sentences are easier once you can find the main clause: Chapters 7, 13 and 16 help directly."],
      ["Academic IELTS Listening", "Plural -s, word forms and spelling decide many Listening answers: Chapter 2 here, Chapter 16 there."],
    ],
  },
  listening: {
    title: "The six books and your Listening",
    rows: [
      ["Academic IELTS Reading", "The same question types and the same paraphrase skill, read instead of heard."],
      ["Academic IELTS Vocabulary", "Topic words and synonyms (Chapters 4 and 10 to 21): the more words you know, the faster you hear them."],
      ["Academic IELTS Grammar", "Plurals, word forms and spelling (Chapters 2 and 5) decide whether a correct answer is marked right."],
      ["Academic IELTS Speaking", "Recording and comparing your own answers trains the same ear for stress and linking."],
      ["Academic IELTS Writing", "Part 4 lectures model the signposting and paragraph logic of a Task 2 essay."],
    ],
  },
  reading: {
    title: "The six books and your Reading",
    rows: [
      ["Academic IELTS Listening", "The same question types (completion, matching, multiple choice) and the same paraphrase skill, heard instead of read."],
      ["Academic IELTS Vocabulary", "Topic words, word families and synonyms: the raw material of paraphrase (Chapter 4)."],
      ["Academic IELTS Grammar", "Noun phrases, reference words and complex sentences (Chapters 3, 7 and 13): what makes Passage 3 sentences hard."],
      ["Academic IELTS Writing", "Task 2 essays are built from the argument you analyse in Chapters 6 and 15: claim, concession, writer's view."],
      ["Academic IELTS Speaking", "Part 3 answers need the same precise, hedged language you learn to read in Chapter 5."],
    ],
  },
};
