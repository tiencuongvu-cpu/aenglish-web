/** Academic IELTS Listening: the full plan of the book. */
import type { Block, BookOutline, LangChapterBody, OutlineChapter } from "../types";
import { EXAM_7 } from "./exam/ch07";
import { EXAM_8 } from "./exam/ch08";
import { EXAM_9 } from "./exam/ch09";
import { EXAM_10 } from "./exam/ch10";
import { EXAM_11 } from "./exam/ch11";
import { EXAM_12 } from "./exam/ch12";
import { EXAM_13 } from "./exam/ch13";
import { EXAM_14 } from "./exam/ch14";
import { EXAM_15 } from "./exam/ch15";
import { TEST_1 } from "./test1";

import { ROUTE } from "./ch17-route";
import { ERRORS } from "./ch16-errors";
import { PART4 } from "./ch15-part4";
import { PART3 } from "./ch14-part3";
import { PART2 } from "./ch13-part2";
import { PART1 } from "./ch12-part1";
import { SENTENCES } from "./ch11-sentences";
import { MAPS } from "./ch10-maps";
import { MATCHING } from "./ch09-matching";
import { MULTIPLE_CHOICE } from "./ch08-multiple-choice";
import { COMPLETION } from "./ch07-completion";
import { REAL_SPEECH } from "./ch06-real-speech";
import { PARAPHRASE } from "./ch05-paraphrase";
import { FOLLOWING } from "./ch04-following";
import { PREDICTING } from "./ch03-predicting";
import { ANSWERS } from "./ch02-answers";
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

export const LISTENING: BookOutline = {
  book: "listening",
  title: "Academic IELTS Listening",
  short: "Listening",
  back: "Hear every answer, write it perfectly, and lose none of the last marks.",
  coverFact: ["45", "original recordings", "and a full test"],
  subtitle: "Every skill, every question type and every part of the test, with original recordings, scripts and answer keys",
  kicker: "Academic IELTS Listening · Bands 6 to 9",
  intro: [
    "Listening is the skill where Band 9 is most within reach. The test has 40 questions, each worth one mark, and a score of 39 or 40 gives Band 9. There is no examiner's judgement and no style to learn: every mark is either right or wrong. That means the road from 6.5 to 9 is a list of specific, fixable problems, and this book takes them one at a time.",
    "Part A explains how the test is scored and where Band 7 and Band 8 candidates lose their marks: most are lost not because the answer was not heard but because it was written down wrongly. Part B trains the core skills: predicting, following signposts, resisting distractors, hearing paraphrase and coping with real speech. Part C covers each question type and Part D each of the four parts of the test; from Chapter 7 on, every chapter ends with a complete part of the test, played as in the exam. Part E covers the last marks and your plan from 6.5 to 9, and Part F is a complete practice test.",
    "Every recording in this book was written for it. Each script is printed in full, so you can listen first and then read to see exactly where each answer was and why the distractors were wrong. Evidence in the answer key is quoted word for word from the script. Recordings play on the website; the printed book has the scripts and keys.",
  ],
  howTo: [
    ["Try it first", "A short task on a recording to find out what you already do well."],
    ["The skill", "What the skill or question type tests, in plain English."],
    ["Step by step", "What to do before the recording, while you listen and after it."],
    ["Worked example", "A script with every answer found and explained, including the distractors."],
    ["Why this is Band 9", "The habit that separates a Band 9 listener from a Band 7 listener."],
    ["Traps", "Distractors and transfer errors that cost Vietnamese learners marks."],
    ["Practice", "New questions on the same or a new recording. Answers and evidence are in the chapter's key."],
  ],
  parts: [
    {
      letter: "A",
      anchor: "part-a",
      title: "The test and Band 9",
      blurb: "How Listening is scored, where the marks go, and how to write every answer correctly.",
      chapters: [
        ch(1, "How Listening is marked", "The format, the score table and what separates Band 8 from Band 9.", [["L-01", "The test, the score and what Band 9 needs"], ["L-02", "From 6.5 to 9: where the marks go"]], MARKING),
        ch(2, "Getting the answer onto the page", "Spelling, plurals, word limits, numbers and dates: the marks lost after the answer was heard.", [["L-03", "Spelling, plurals and word limits"], ["L-04", "Numbers, dates, times and prices"]], ANSWERS),
      ],
    },
    {
      letter: "B",
      anchor: "part-b",
      title: "Core skills",
      blurb: "Predicting, following the speaker, resisting distractors and hearing paraphrase.",
      tint: true,
      chapters: [
        ch(3, "Predicting before you listen", "Use the reading time before each part (30 seconds, 45 before Part 4) to know what you are listening for.", [["L-05", "Predicting the type of answer"], ["L-06", "Predicting the paraphrase"]], PREDICTING),
        ch(4, "Following the speaker", "Signposts that tell you where you are, and the distractors placed before the answer.", [["L-07", "Signposts and the order of answers"], ["L-08", "Distractors and corrections"]], FOLLOWING),
        ch(5, "Paraphrase in listening", "When the question and the recording use different words for the same idea.", [["L-09", "Hearing the same idea in different words"]], PARAPHRASE),
        ch(6, "Real speech", "Accents, linking, weak forms and fast speech.", [["L-10", "Accents, connected speech and weak forms"]], REAL_SPEECH),
      ],
    },
    {
      letter: "C",
      anchor: "part-c",
      title: "Question types",
      blurb: "Each question type: what it tests, the method, a worked example and practice.",
      chapters: [
        ch(7, "Form, note and table completion", "The most common question type, and the one where spelling matters most.", [["L-11", "Form completion"], ["L-12", "Note and table completion"]], withExam(COMPLETION, EXAM_7)),
        ch(8, "Multiple choice", "Choosing one answer from three, and two or three from a list.", [["L-13", "One answer from three"], ["L-14", "Two or three answers from a list"]], withExam(MULTIPLE_CHOICE, EXAM_8)),
        ch(9, "Matching", "Matching speakers, places or items to a list of options.", [["L-15", "Matching features and options"]], withExam(MATCHING, EXAM_9)),
        ch(10, "Maps, plans and diagrams", "Following directions and describing how something works.", [["L-16", "Map and plan labelling"], ["L-17", "Diagram and process labelling"]], withExam(MAPS, EXAM_10)),
        ch(11, "Sentence, summary and flow-chart completion", "Completing someone else's summary of what you hear, and short answers.", [["L-18", "Sentence, summary and flow-chart completion"], ["L-19", "Short-answer questions"]], withExam(SENTENCES, EXAM_11)),
      ],
    },
    {
      letter: "D",
      anchor: "part-d",
      title: "The four parts of the test",
      blurb: "What each part sounds like, and how to manage it from start to finish.",
      tint: true,
      chapters: [
        ch(12, "Part 1: an everyday conversation", "Two speakers, personal details and practical arrangements.", [["L-20", "Managing Part 1"]], withExam(PART1, EXAM_12)),
        ch(13, "Part 2: a talk in a social context", "One speaker giving information about a place, a service or an event.", [["L-21", "Managing Part 2"]], withExam(PART2, EXAM_13)),
        ch(14, "Part 3: an academic discussion", "Two to four speakers discussing a study task, with opinions and agreement.", [["L-22", "Managing Part 3"]], withExam(PART3, EXAM_14)),
        ch(15, "Part 4: an academic lecture", "One speaker, an academic topic, ten answers and no pause.", [["L-23", "Managing Part 4"]], withExam(PART4, EXAM_15)),
      ],
    },
    {
      letter: "E",
      anchor: "part-e",
      title: "The last marks",
      blurb: "The errors that separate 37 from 40, and your plan from 6.5 to 9.",
      chapters: [
        ch(16, "Twelve errors that cost Band 9", "A checklist of the mistakes that stop strong listeners at 8 or 8.5.", [["L-24", "Twelve errors that cost Band 9"]], ERRORS),
        ch(17, "Your route to Band 9", "A six-week plan, and how to use the site's tests and the other five books.", [["L-25", "A six-week plan from 6.5 to 9"], ["L-26", "Using the tests and the rest of the series"]], ROUTE),
      ],
    },
    {
      letter: "F",
      anchor: "part-f",
      title: "Practice test",
      blurb: "A complete Academic Listening test: four parts, 40 questions, each recording played once, with every answer proved in the key.",
      tint: true,
      chapters: [
        ch(18, "Practice Test 1", "A lost property call, a community farm, a student project and a lecture on light in the deep sea.", [["L-27", "Practice Test 1"]], TEST_1),
      ],
    },
  ],
  appendices: [
    ["A", "Answer sheet rules", "Capitals, hyphens, numbers and plurals: what is marked right and wrong."],
    ["B", "Words often misspelled in Listening", "Two hundred words that appear in answers, grouped by topic."],
    ["C", "Paraphrase bank", "Common ways the recording rewords the question."],
    ["D", "Score table and progress tracker", "Raw score to band, and a page to record every practice test."],
  ],
};
