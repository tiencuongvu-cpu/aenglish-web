/** Academic IELTS Reading: the full plan of the book. */
import type { Block, BookOutline, LangChapterBody, OutlineChapter } from "../types";
import { EXAM_7 } from "./exam/ch07";
import { TEST_1 } from "./test1";
import { TEST_2 } from "./test2";
import { EXAM_8 } from "./exam/ch08";
import { EXAM_9 } from "./exam/ch09";
import { EXAM_10 } from "./exam/ch10";
import { EXAM_11 } from "./exam/ch11";
import { EXAM_12 } from "./exam/ch12";
import { EXAM_13 } from "./exam/ch13";
import { EXAM_14 } from "./exam/ch14";
import { EXAM_15 } from "./exam/ch15";
import { ROUTE } from "./ch17-route";
import { ERRORS } from "./ch16-errors";
import { PASSAGE3 } from "./ch15-passage3";
import { DIAGRAMS_SHORT } from "./ch14-diagrams-short";
import { COMPLETION } from "./ch13-completion";
import { MULTIPLE_CHOICE } from "./ch12-multiple-choice";
import { FEATURES_ENDINGS } from "./ch11-features-endings";
import { MATCHING_INFO } from "./ch10-matching-info";
import { HEADINGS } from "./ch09-headings";
import { YNNG } from "./ch08-ynng";
import { TFNG } from "./ch07-tfng";
import { ARGUMENT } from "./ch06-argument";
import { PRECISE } from "./ch05-precise";
import { PARAPHRASE } from "./ch04-paraphrase";
import { SCANNING } from "./ch03-scanning";
import { SKIMMING } from "./ch02-skimming";
import { MARKING } from "./ch01-marking";

/** Adds a chapter's exam practice to the end of its last unit. */
const withExam = (body: LangChapterBody, exam: Block[]): LangChapterBody => ({
  ...body,
  units: body.units.map((u, i) => (i === body.units.length - 1 ? { ...u, blocks: [...u.blocks, ...exam] } : u)),
});

const ch = (no: number, title: string, blurb: string, units: [string, string][], body?: LangChapterBody): OutlineChapter => ({
  no,
  anchor: `ch-${no}`,
  title,
  blurb,
  units: units.map(([code, t]) => ({ code, title: t })),
  body,
});

export const READING: BookOutline = {
  book: "reading",
  title: "Academic IELTS Reading",
  short: "Reading",
  back: "Read like an examiner: locate every answer, prove it, and finish with time to check.",
  coverFact: ["32", "original passages", "and two full tests"],
  subtitle: "Every skill and every question type, full-length exam practice, two complete tests, located answers and a plan from 6.5 to 9",
  kicker: "Academic IELTS Reading · Bands 6 to 9",
  intro: [
    "Academic Reading gives you 60 minutes for three long passages and 40 questions. A score of 39 or 40 gives Band 9, 35 or 36 gives Band 8. As in Listening, nothing is judged on style: each answer is right or wrong, and the right answer can always be proved from the text. A Band 9 reader is not someone who reads faster than everyone else. It is someone who knows exactly what each question type tests, goes straight to the right part of the passage, and reads that part precisely.",
    "Part A explains the test, the score and the time plan. Part B trains the core skills: skimming for structure, scanning, paraphrase, reading sentences precisely and following an argument. Part C takes each question type in turn, with a method and a worked example. Part D deals with the hardest passages, the errors that cost the last marks, and your route from 6.5 to 9. Part E gives two complete Academic Reading tests.",
    "Every question-type chapter ends with Exam practice: a passage of the real length (700 to 950 words) with 13 or 14 questions laid out exactly as in the test, with the test's own instructions and word limits, to be done in 20 minutes.",
    "Every passage in this book was written for it, in the style and at the level of Academic IELTS texts. In every answer key the evidence is quoted word for word from the passage, so you can see exactly where the answer is and why the other options are wrong. The Vocabulary and Grammar books in this series explain the words and structures that make the hardest sentences hard.",
  ],
  howTo: [
    ["Try it first", "A short task on a passage to find out what you already do well."],
    ["The skill", "What the skill or question type tests, in plain English."],
    ["Step by step", "The method, with timing, for this question type."],
    ["Worked example", "A passage with every answer located and explained, including why the other options are wrong."],
    ["Why this is Band 9", "The habit that separates a Band 9 reader from a Band 7 reader."],
    ["Traps", "The wrong answers that look right, and why Vietnamese learners choose them."],
    ["Practice", "New questions on the passage. Answers and evidence are in the chapter's key."],
    ["Exam practice", "A full-length passage with 13 or 14 questions in the real test layout, timed at 20 minutes."],
  ],
  parts: [
    {
      letter: "A",
      anchor: "part-a",
      title: "The test and Band 9",
      blurb: "How Academic Reading is scored, where the marks go, and how to manage sixty minutes.",
      chapters: [
        ch(1, "How Reading is marked", "The format, the score table and what separates Band 8 from Band 9.", [["R-01", "The test, the score and what Band 9 needs"], ["R-02", "Sixty minutes, three passages: a time plan"]], MARKING),
      ],
    },
    {
      letter: "B",
      anchor: "part-b",
      title: "Core skills",
      blurb: "Skimming, scanning, paraphrase, precise reading and following an argument.",
      tint: true,
      chapters: [
        ch(2, "Skimming for structure", "Find what each paragraph is for before you answer anything.", [["R-03", "Reading for the shape of a passage"]], SKIMMING),
        ch(3, "Scanning", "Find names, numbers, dates and key terms in seconds.", [["R-04", "Finding the right place fast"]], SCANNING),
        ch(4, "Paraphrase", "The question never uses the passage's words. Learn the ways it changes them.", [["R-05", "Synonym chains and changed word classes"]], PARAPHRASE),
        ch(5, "Reading sentences precisely", "Qualifiers, negatives, comparisons and reference words decide most answers.", [["R-06", "Small words that change the answer"]], PRECISE),
        ch(6, "Following an argument", "Separate the writer's view from the views the writer reports.", [["R-07", "Claims, evidence and the writer's view"]], ARGUMENT),
      ],
    },
    {
      letter: "C",
      anchor: "part-c",
      title: "Question types",
      blurb: "Each question type: what it tests, the method, a worked example and practice.",
      chapters: [
        ch(7, "True, False, Not Given", "Facts in the passage: agree, contradict or not there at all.", [["R-08", "True, False, Not Given"], ["R-09", "False or Not Given?"]], withExam(TFNG, EXAM_7)),
        ch(8, "Yes, No, Not Given", "The writer's claims and opinions, not the facts.", [["R-10", "Yes, No, Not Given"]], withExam(YNNG, EXAM_8)),
        ch(9, "Matching headings", "The main idea of each paragraph, not its details.", [["R-11", "Matching headings"]], withExam(HEADINGS, EXAM_9)),
        ch(10, "Matching information", "Which paragraph contains a detail, in any order.", [["R-12", "Matching information to paragraphs"]], withExam(MATCHING_INFO, EXAM_10)),
        ch(11, "Matching features and sentence endings", "People to ideas, and the grammar and meaning of a sentence's end.", [["R-13", "Matching features"], ["R-14", "Matching sentence endings"]], withExam(FEATURES_ENDINGS, EXAM_11)),
        ch(12, "Multiple choice", "One answer from four, and questions about the whole passage.", [["R-15", "Multiple choice on details"], ["R-16", "The writer's purpose and the best title"]], withExam(MULTIPLE_CHOICE, EXAM_12)),
        ch(13, "Completion questions", "Sentences, summaries, notes, tables and flow-charts.", [["R-17", "Sentence and summary completion"], ["R-18", "Summaries with a word list"], ["R-19", "Notes, tables and flow-charts"]], withExam(COMPLETION, EXAM_13)),
        ch(14, "Diagrams and short answers", "Labelling a diagram, and answering in a few words.", [["R-20", "Diagram labelling"], ["R-21", "Short-answer questions"]], withExam(DIAGRAMS_SHORT, EXAM_14)),
      ],
    },
    {
      letter: "D",
      anchor: "part-d",
      title: "Toward Band 9",
      blurb: "The hardest passage, the last marks and your plan from 6.5 to 9.",
      tint: true,
      chapters: [
        ch(15, "Passage 3", "Longer, more abstract and full of argument: how to keep control.", [["R-22", "Reading a difficult argument"]], withExam(PASSAGE3, EXAM_15)),
        ch(16, "Twelve errors that cost Band 9", "A checklist of the mistakes that stop strong readers at 8 or 8.5.", [["R-23", "Twelve errors that cost Band 9"]], ERRORS),
        ch(17, "Your route to Band 9", "A six-week plan, and how to use the site's tests and the other five books.", [["R-24", "A six-week plan from 6.5 to 9"], ["R-25", "Using the tests and the rest of the series"]], ROUTE),
      ],
    },
    {
      letter: "E",
      anchor: "part-e",
      title: "Practice tests",
      blurb: "Two complete Academic Reading tests: three passages, 40 questions, 60 minutes each, with every answer proved in the key.",
      chapters: [
        ch(18, "Practice Test 1", "Passages on a giant wheel, cooling cities and bringing back the mammoth.", [["R-26", "Practice Test 1"]], TEST_1),
        ch(19, "Practice Test 2", "Passages on ice roads, pollination for hire and whether language shapes thought.", [["R-27", "Practice Test 2"]], TEST_2),
      ],
    },
  ],
  appendices: [
    ["A", "Question types at a glance", "Every type with its method on one page."],
    ["B", "Paraphrase bank", "Common ways the questions reword the passage."],
    ["C", "Academic word list for Reading", "The words that make Passage 3 hard, with meanings."],
    ["D", "Score table and progress tracker", "Raw score to band, and a page to record every practice test."],
  ],
};
