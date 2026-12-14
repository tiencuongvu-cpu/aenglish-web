/** Listening book, Chapter 17: Your route to Band 9. */
import type { LangChapterBody } from "../types";

export const ROUTE: LangChapterBody = {
  kicker: "Part E · The last marks",
  intro: [
    "Moving from 6.5 to 9 in Listening means moving from about 27 correct answers to 39 or 40. That is twelve extra marks, and they do not all come from the same place. The first few come from understanding more; the last few come from losing nothing to form.",
    "This chapter gives a six-week plan that follows that order, and shows how to use the practice tests on the site and the other five books in the series alongside this one.",
  ],
  covers: [
    "Where the twelve marks between 6.5 and 9 usually come from.",
    "A six-week plan, week by week.",
    "Using the site's practice tests and score record.",
    "How this book connects with the other five Academic IELTS books.",
  ],
  units: [
    {
      code: "L-25",
      title: "A six-week plan from 6.5 to 9",
      kicker: "Plan · Listening",
      topic: "The last marks",
      blocks: [
        {
          k: "table",
          head: ["Band", "Correct answers", "What usually limits the score"],
          rows: [
            ["6.5", "26–29", "Losing the place in Parts 3 and 4; distractors in Part 1."],
            ["7", "30–31", "Part 3 opinions and agreement; paraphrased options."],
            ["7.5", "32–34", "Speed in Part 4; one or two spelling and plural errors."],
            ["8", "35–36", "Form errors (Chapter 16, errors 1 to 5) and occasional distractors."],
            ["8.5", "37–38", "One form error and one meaning error per test."],
            ["9", "39–40", "Nothing systematic: at most one slip."],
          ],
        },
        {
          k: "table",
          head: ["Week", "Focus", "Chapters", "Daily practice (40–60 minutes)"],
          rows: [
            ["1", "Diagnosis and answer rules", "1, 2", "One full practice test; start the error log; learn twenty words from Appendix B."],
            ["2", "Prediction and following", "3, 4, 5", "One part a day: read and predict, listen once, then check with the script."],
            ["3", "Question types I", "6, 7, 8", "Completion and multiple choice sets; shadow one script for ten minutes."],
            ["4", "Question types II", "9, 10, 11", "Matching, maps and flow-charts; one academic podcast a day with notes."],
            ["5", "The four parts", "12 to 15", "Parts 3 and 4 every day; mark speakers' initials; follow headings."],
            ["6", "The last marks", "16, 17", "Two full tests under exam conditions; review only with the error log."],
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "A Band 9 plan is not more tests; it is better review. Twenty minutes spent with the script after a test, finding the exact words that gave each answer, is worth more than another full test. Do every practice in this book that way: the answer keys show the words from the recording in quotation marks so that you can find them." },
          ],
        },
        {
          k: "panel",
          tone: "plan",
          title: "Shadowing: ten minutes a day",
          body: [
            {
              k: "bullets",
              items: [
                "Choose one script from this book, about eight lines long.",
                "Listen and read together once.",
                "Play it again and speak at the same time as the speaker, half a second behind.",
                "Repeat until you can keep up without reading.",
                "Notice the weak forms and linked words you could not say: those are the ones you cannot yet hear.",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "L-26",
      title: "Using the tests and the rest of the series",
      kicker: "Plan · Listening",
      topic: "The last marks",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "Practice tests on the site",
          body: [
            { k: "p", text: "The site has complete Listening and Reading practice tests at aenglish.online/tests, each with four parts and forty questions, reading time before each part, and automatic marking with the band score. There is also a full mock test. Your scores are saved at aenglish.online/tests/progress, so you can see your band move week by week." },
            {
              k: "bullets",
              items: [
                "Week 1: take one Listening test to find your starting band.",
                "Weeks 2 to 5: use single parts from the tests for focused practice, after the matching chapter of this book.",
                "Week 6: take the remaining tests in full, in one sitting, with no pauses.",
                "After every test: add each wrong answer to your error log (Chapter 16).",
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "learn",
          title: "One series, six books",
          body: [
            { k: "p", text: "This book is one of six Academic IELTS books, written to the same Band 9 standard and with the same labels and panels. They support each other." },
            {
              k: "table",
              head: ["Book", "How it helps your Listening"],
              rows: [
                ["Academic IELTS Reading", "The same paraphrase skills (Reading Chapter 4) and the same question types: completion, matching, multiple choice."],
                ["Academic IELTS Vocabulary", "The topic words that fill Part 3 and Part 4 answers: education, environment, technology, health."],
                ["Academic IELTS Grammar", "Countable nouns and plurals (Chapter 2) and word forms (Chapters 5 and 7): the grammar behind errors 2 and 5."],
                ["Academic IELTS Speaking", "Part 3 discussions use the same language of opinion and agreement as Listening Part 3."],
                ["Academic IELTS Writing", "Task 1 reports describe processes and plans, like the flow-charts and maps in Chapters 10 and 11."],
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
              instr: "Answer for yourself. There are no right answers; use your own test results.",
              items: [
                "My current Listening score (correct answers out of 40):",
                "My target score:",
                "My two most frequent errors from the Chapter 16 table:",
                "The part of the test where I lose most marks:",
                "The time each day I will practise:",
              ],
              answers: [
                "Your own result from a full practice test.",
                "39 or more for Band 9.",
                "For example: 2 (plurals) and 7 (refused options).",
                "For many candidates this is Part 3 or Part 4.",
                "A fixed time works better than a long session once a week.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
  ],
};
