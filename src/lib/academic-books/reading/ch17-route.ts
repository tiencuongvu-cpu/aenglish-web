/** Reading book, Chapter 17: Your route to Band 9. */
import type { LangChapterBody } from "../types";

export const ROUTE: LangChapterBody = {
  kicker: "Part D · Toward Band 9",
  intro: [
    "Moving from 6.5 to 9 in Reading means moving from about 28 correct answers to 39 or 40. The first marks come from method: knowing what each question type tests. The middle marks come from time: reaching Passage 3 with enough minutes. The last marks come from precision.",
    "This chapter gives a six-week plan in that order, and shows how to use the site's tests and the other five books alongside this one.",
  ],
  covers: [
    "What usually limits the score at each band.",
    "A six-week plan, week by week.",
    "Reading outside the test: what to read and how.",
    "How this book connects with the rest of the series.",
  ],
  units: [
    {
      code: "R-24",
      title: "A six-week plan from 6.5 to 9",
      kicker: "Plan · Reading",
      topic: "Toward Band 9",
      blocks: [
        {
          k: "table",
          head: ["Band", "Correct answers", "What usually limits the score"],
          rows: [
            ["6.5", "27–29", "Not Given; running out of time on Passage 3."],
            ["7", "30–32", "Headings and writer's-view questions; paraphrased options."],
            ["7.5", "33–34", "Qualifiers and precise reading; one or two time-pressure guesses."],
            ["8", "35–36", "Precision errors (Chapter 16, errors 8 to 10) and one hard Passage 3 question."],
            ["8.5", "37–38", "One precision slip and one judgement call."],
            ["9", "39–40", "Nothing systematic: at most one slip."],
          ],
        },
        {
          k: "table",
          head: ["Week", "Focus", "Chapters", "Daily practice (45–60 minutes)"],
          rows: [
            ["1", "Diagnosis and time plan", "1, 2, 3", "Practice Test 1 (Chapter 18) with timing per passage; start the error log."],
            ["2", "Paraphrase and precision", "4, 5, 6", "One passage a day; underline the evidence for every answer."],
            ["3", "Judgement questions", "7, 8", "Two sets of T/F/NG or Y/N/NG a day; write why each NG is NG."],
            ["4", "Matching questions", "9, 10, 11", "Headings and matching sets; time each set."],
            ["5", "Choice and completion", "12, 13, 14", "Mixed sets; check every completion as grammar."],
            ["6", "Passage 3 and the last marks", "15, 16, 17", "Practice Test 2 (Chapter 19) and one site test under exam conditions; review with the error log."],
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "A Band 9 reader also reads outside the test. Twenty minutes a day of the kind of writing IELTS uses, such as quality science and culture magazines, builds the vocabulary and the speed that no technique can replace. Read one article a day, and after each paragraph say its main idea in five words: that is skimming practice and comprehension practice at the same time." },
          ],
        },
      ],
    },
    {
      code: "R-25",
      title: "Using the tests and the rest of the series",
      kicker: "Plan · Reading",
      topic: "Toward Band 9",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "Practice tests on the site",
          body: [
            { k: "p", text: "The Reading practice tests at aenglish.online/tests each have three passages and forty questions, with a sixty-minute timer and automatic marking. There is also a full mock test with Listening and Reading together. Your scores are saved at aenglish.online/tests/progress." },
            {
              k: "bullets",
              items: [
                "Week 1: take Practice Test 1 in this book (Chapter 18) to find your starting band and your time per passage.",
                "Weeks 2 to 5: after each question-type chapter, do its Exam practice passage in 20 minutes, then single passages from the site tests.",
                "Week 6: Practice Test 2 (Chapter 19) and full site tests in one sitting, with the timer, and no dictionary.",
                "After every test: prove each answer from the passage, and log every error.",
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "learn",
          title: "One series, six books",
          body: [
            {
              k: "table",
              head: ["Book", "How it helps your Reading"],
              rows: [
                ["Academic IELTS Vocabulary", "Topic words, word families and synonyms: the raw material of paraphrase (Chapter 4)."],
                ["Academic IELTS Grammar", "Noun phrases, reference words, hedging and complex sentences: what makes Passage 3 sentences hard."],
                ["Academic IELTS Listening", "The same question types (completion, matching, multiple choice) and the same paraphrase skill, heard instead of read."],
                ["Academic IELTS Writing", "Task 2 essays use the argument structure you analyse in Chapters 6 and 15: claim, concession, writer's view."],
                ["Academic IELTS Speaking", "Part 3 answers need the same precise, hedged language you learn to read in Chapter 5."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "17.1",
              title: "Plan your next six weeks",
              instr: "Answer for yourself, using your own test results.",
              items: [
                "My current Reading score (out of 40):",
                "Minutes I spent on Passage 3 in my last test:",
                "My two most frequent errors from the Chapter 16 table:",
                "The question type I find hardest:",
                "What I will read outside the test each day:",
              ],
              answers: [
                "Your own result from a full practice test.",
                "Aim for at least 20.",
                "For example: 2 (unlikely = False) and 8 (wrong form).",
                "For many candidates this is headings or Not Given.",
                "One article of 700 words or more on a science or culture topic.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
  ],
};
