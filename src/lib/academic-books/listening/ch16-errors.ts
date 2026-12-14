/** Listening book, Chapter 16: Twelve errors that cost Band 9. */
import type { LangChapterBody } from "../types";

export const ERRORS: LangChapterBody = {
  kicker: "Part E · The last marks",
  intro: [
    "A Band 9 in Listening allows one wrong answer, or none. At that level, the marks that are lost are almost never lost because the candidate did not understand. They are lost to small, predictable errors: a missing plural, a number written two ways, a distractor accepted one sentence too soon.",
    "This chapter collects the twelve errors that most often keep strong listeners at 8 or 8.5. Each one has appeared earlier in this book; here they are together, as a checklist to use after every practice test.",
  ],
  covers: [
    "The twelve errors, grouped as form, meaning and test management.",
    "A correction drill with answers taken from earlier recordings.",
    "How to keep an error log that shows which errors are yours.",
  ],
  units: [
    {
      code: "L-24",
      title: "Twelve errors that cost Band 9",
      kicker: "Checklist · Listening",
      topic: "The last marks",
      blocks: [
        {
          k: "table",
          head: ["", "Error", "Fix", "See"],
          rows: [
            ["1", "Spelling a common word wrongly", "Learn the word lists in Appendix B; check double letters.", "Ch 2"],
            ["2", "Missing or extra plural", "Ask: does the gap need one or many? Check a, several, species of.", "Ch 2"],
            ["3", "Going over the word limit", "Count articles too: a waterproof jacket is three words.", "Ch 2"],
            ["4", "Writing a number two ways", "Write 15 or fifteen, never both; dates as 7 July or July 7.", "Ch 2"],
            ["5", "Wrong word form", "Check the grammar of the gap: noisy or noise?", "Ch 3, Ch 12"],
            ["6", "Taking the first answer you hear", "Wait for corrections: Actually, Sorry, no, Let me check.", "Ch 4"],
            ["7", "Choosing a refused option", "Listen for the reason it is rejected, then the final choice.", "Ch 8, Ch 14"],
            ["8", "Mixing up the speakers", "Mark each opinion with the speaker's initial.", "Ch 14"],
            ["9", "Matching words, not meaning", "Options paraphrase the recording; the same word is often a trap.", "Ch 5, Ch 8"],
            ["10", "Losing your place", "Follow the headings and signposts; skip a missed gap at once.", "Ch 4, Ch 15"],
            ["11", "Not reading ahead", "Use every pause to read the next set, not to check the last one.", "Ch 3"],
            ["12", "Careless transfer", "On paper: copy to the answer sheet in the ten minutes. On computer: check each box before you move on.", "Ch 1"],
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Errors 1 to 5 are about form, 6 to 9 about meaning, and 10 to 12 about managing the test. Candidates at Band 7 usually lose most marks to meaning. Candidates at 8 and 8.5 usually lose most to form. Find out which group your own errors belong to, because the fix is different: meaning errors need more listening, while form errors need slower, more careful writing." },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "16.1",
              title: "Find the error",
              instr: "Each answer below was marked wrong. Write the correct answer and the number of the error from the table.",
              items: [
                "Bikes can be kept in a: garden",
                "Furniture not provided: desk",
                "Possible problem: noisy at weekends",
                "Sedums store water in their: leafs",
                "Rent per month: £1,100 (one thousand one hundred)",
                "Viewing: Thursday at 5.30",
                "Omar thinks the best part of the article is: C the data",
                "A layer that stops __ from growing into the building (ONE WORD): the roots",
              ],
              answers: [
                "shed · error 6 (the garden is mentioned, but there is none)",
                "desks · error 2",
                "noise · error 5",
                "leaves · error 1",
                "1,100 · error 4 (write the number one way only)",
                "4.15 · error 7 (Wednesday at 5.30 was refused)",
                "A the method · error 8 (Lena criticised the data)",
                "roots · error 3 (the counts as a word)",
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "plan",
          title: "Keep an error log",
          body: [
            { k: "p", text: "After every practice test, write each wrong answer in a log with three columns: what you wrote, the correct answer, and the error number from the table above. After five tests, count the numbers. Most students find that two or three errors cause more than half of their lost marks. Those are the ones to work on, and the practice tests at aenglish.online/tests record your scores so you can see them fall." },
            {
              k: "table",
              head: ["Test", "I wrote", "Correct", "Error no."],
              rows: [
                ["Test 3, Q8", "30 June", "7 July", "6"],
                ["Test 3, Q17", "bees", "bee", "2"],
                ["Test 4, Q25", "B", "C", "8"],
              ],
            },
          ],
        },
      ],
    },
  ],
};
