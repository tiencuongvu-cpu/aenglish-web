/** Reading book, Chapter 16: Twelve errors that cost Band 9. */
import type { LangChapterBody } from "../types";

export const ERRORS: LangChapterBody = {
  kicker: "Part D · Toward Band 9",
  intro: [
    "Band 9 in Reading allows one wrong answer. At 8 and 8.5, strong readers are rarely defeated by the passages; they lose marks to a small number of habits. This chapter collects the twelve that appear most often, each one covered earlier in the book, as a checklist to use after every practice test.",
  ],
  covers: [
    "The twelve errors, grouped as method, precision and time.",
    "A correction drill with answers from earlier passages.",
    "Keeping an error log.",
  ],
  units: [
    {
      code: "R-23",
      title: "Twelve errors that cost Band 9",
      kicker: "Checklist · Reading",
      topic: "Toward Band 9",
      blocks: [
        {
          k: "table",
          head: ["", "Error", "Fix", "See"],
          rows: [
            ["1", "Answering from background knowledge", "Answer only from the passage.", "Ch 7"],
            ["2", "Calling an unlikely statement False", "False needs words that contradict it.", "Ch 7"],
            ["3", "Taking a reported view as the writer's", "Ask who is speaking.", "Ch 6, Ch 8"],
            ["4", "Ignoring a qualifier (some, may, not yet)", "Stop at the small words.", "Ch 5"],
            ["5", "Choosing the option with the passage's words", "Choose the option with the passage's meaning.", "Ch 4, Ch 12"],
            ["6", "Matching a heading to one detail", "A heading covers the whole paragraph.", "Ch 9"],
            ["7", "Using each paragraph only once in matching", "Read the instructions: letters may repeat.", "Ch 10"],
            ["8", "Wrong form in completion (plural, part of speech)", "Read the completed sentence as grammar.", "Ch 13"],
            ["9", "Breaking the word limit", "Count articles; copy only the needed words.", "Ch 13, Ch 14"],
            ["10", "Misspelling a word copied from the passage", "Copy letter by letter.", "Ch 13"],
            ["11", "Too little time for Passage 3", "17, 20 and 23 minutes; move on after two minutes on one question.", "Ch 1"],
            ["12", "Leaving answers blank", "Guess: there is no penalty.", "Ch 1"],
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Errors 1 to 7 are method: they come from reading the question the wrong way. Errors 8 to 10 are precision: the right idea, written wrongly. Errors 11 and 12 are time. Most students who reach Band 8 have fixed the method errors and still lose two or three marks a test to precision and time. Those are the cheapest marks to win back." },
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
              instr: "Each answer below was marked wrong. Write the correct answer and the error number from the table.",
              items: [
                "Passage 7.1: Early farmers fed the cats near their villages. → TRUE",
                "Passage 8.1: Children will learn handwriting at home anyway. → YES",
                "Passage 9.1, paragraph E → ii The cost of electric bikes",
                "Passage 13.1: The potato came from South America, where many __ were grown. → variety",
                "Passage 5.1: The long-term benefits have been proved. → NOT GIVEN",
                "Passage 14.1: What sits on top of the tower? (TWO WORDS) → a wooden cap",
              ],
              answers: [
                "FALSE · error 1 (without needing to be fed)",
                "NO · error 3 (the teachers' view, which the writer finds unconvincing)",
                "vi · error 6",
                "varieties · error 8",
                "FALSE · error 4 (not yet clear)",
                "wooden cap · error 9",
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "plan",
          title: "Keep an error log",
          body: [
            { k: "p", text: "After every practice test, record each wrong answer with the error number. After five tests, the two or three numbers that appear most are your study plan. The Reading tests at aenglish.online/tests mark your answers and save your band at aenglish.online/tests/progress, so you can watch the errors fall." },
          ],
        },
      ],
    },
  ],
};
