/** Reading book, Chapter 1: How Reading is marked. */
import type { LangChapterBody } from "../types";

export const MARKING: LangChapterBody = {
  kicker: "Part A · The test and Band 9",
  intro: [
    "Academic Reading is sixty minutes, three passages and forty questions. Like Listening, it has no examiner's opinion in it: every answer is right or wrong, and every right answer can be proved from the passage. That makes it a test you can prepare for precisely.",
    "R-01 explains the format, the score table and what a Band 9 reader does differently. R-02 shows how to divide sixty minutes between three passages that get harder, and analyses a practice answer sheet to show where the marks between 6.5 and 9 really go.",
  ],
  covers: [
    "The three passages, the question types and the sixty minutes.",
    "The score table: how many correct answers you need for Bands 6 to 9.",
    "What Band 9 means in Reading: 39 or 40 out of 40.",
    "A time plan for three passages, and what to do when time runs short.",
    "How to analyse your own answers after every practice test.",
  ],
  units: [
    {
      code: "R-01",
      title: "The test, the score and what Band 9 needs",
      kicker: "Format and score · Reading",
      topic: "The test",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Guess before you read on. **(1)** How long is each passage, roughly? **(2)** Is there extra time to transfer answers? **(3)** How many correct answers do you need for Band 9?" },
            { k: "p", text: "**(1)** Between about 700 and 950 words, so around 2,500 words in all. **(2)** No: in Reading, the sixty minutes include writing your answers. **(3)** 39 or 40. Band 7 allows about ten wrong answers, Band 9 only one." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "The three passages come from books, journals, magazines and newspapers, written for a general reader but on academic subjects: science, history, psychology, the environment, technology. **Passage 1** is usually factual and the easiest. **Passage 2** often describes a process, a discovery or a debate. **Passage 3** is the longest and most abstract, and usually contains an argument with the writer's own view." },
            { k: "p", text: "There are about a dozen question types, from True/False/Not Given to summary completion; Part C of this book takes them one by one. Each question is worth one mark. Spelling must be correct and the word limit kept, exactly as in Listening." },
            { k: "p", text: "This is the usual score table for Academic Reading, and it is the one the site's practice tests use:" },
            {
              k: "table",
              head: ["Correct answers", "Band", "Correct answers", "Band"],
              rows: [
                ["39 to 40", "9", "30 to 32", "7"],
                ["37 to 38", "8.5", "27 to 29", "6.5"],
                ["35 to 36", "8", "23 to 26", "6"],
                ["33 to 34", "7.5", "19 to 22", "5.5"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "plan",
          title: "What a Band 9 reader does",
          body: [
            {
              k: "bullets",
              items: [
                "Skims each passage for its structure in two or three minutes before answering anything.",
                "Knows what each question type tests, and uses the right method for it.",
                "Finds the part of the passage that answers each question, then reads that part word by word.",
                "Expects paraphrase: looks for the same idea, not the same words.",
                "Notices the small words that decide answers: some, only, not yet, more than.",
                "Can point to the exact words that prove every answer, and leaves nothing blank.",
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "A Band 7 reader understands the passages. So does a Band 9 reader. The difference is that a Band 9 reader can prove every answer: for each one, they could underline the words in the passage that make it right and the other options wrong. If you cannot point to the evidence, you are guessing, and guesses are where the last ten marks go." },
            { k: "p", text: "That is why every answer key in this book quotes the evidence word for word. Use the keys that way: do not just check the letter, find the quoted words and see why they prove it." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Band 8 or Band 9: what makes the difference",
          body: [
            { k: "p", text: "Moving from Band 8 to Band 9 means finding the last four or five marks. They are rarely lost because a passage was not understood; they are lost to small words, word limits and time." },
            {
              k: "table",
              head: ["", "Band 8", "Band 9"],
              rows: [
                ["Score", "35 or 36 out of 40: four or five marks lost.", "39 or 40 out of 40: one mark lost at most."],
                ["Where marks go", "Mostly in Passage 3: one hard TRUE/FALSE/NOT GIVEN set, a heading that sounded right, a word over the limit.", "Every answer is checked against the exact words in the passage before it is written."],
                ["Time", "Passage 3 is rushed or a few answers are guessed at the end.", "A time plan is followed, so Passage 3 gets the most time."],
                ["Evidence", "Most answers can be proved; a few are chosen because they feel right.", "Every answer can be proved by pointing to the words that make it right and the other options wrong."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Traps",
          body: [
            {
              k: "mistakes",
              rows: [
                ["Reading the whole passage slowly before looking at the questions.", "Skimming for structure, then reading closely only where the questions send you.", "Slow full reading leaves no time for Passage 3."],
                ["Choosing the option that uses the passage's words.", "Choosing the option that means the same as the passage.", "Matching words is the commonest trap."],
                ["Answering from what you know about the topic.", "Answering only from what the passage says.", "Not Given exists to catch this."],
                ["Leaving a question blank.", "Writing a reasoned guess.", "There is no penalty for a wrong answer."],
              ],
            },
          ],
        },
      ],
    },
    {
      code: "R-02",
      title: "Sixty minutes, three passages: a time plan",
      kicker: "Time and analysis · Reading",
      topic: "The test",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "Because the passages get harder, they should not get equal time. A plan that works for most students aiming at Band 8 or 9 is **17 minutes for Passage 1, 20 for Passage 2 and 23 for Passage 3**. On paper, you write your answers on the answer sheet as you go: there is no transfer time at the end. On computer, you type as you go and can move back to any question." },
            {
              k: "table",
              head: ["Passage", "Time", "Of which: skim", "If you are behind"],
              rows: [
                ["1", "17 minutes", "2 minutes", "Do not borrow from Passage 3. Guess the hardest question and move on."],
                ["2", "20 minutes", "2–3 minutes", "Finish the question types you do fastest first."],
                ["3", "23 minutes", "3 minutes", "Do the questions that follow the passage order first; leave headings or global questions to last."],
              ],
            },
            { k: "p", text: "Practise with a watch. If a single question has taken you more than two minutes, mark it, guess, and come back if there is time. One hard question must never cost you the three easy ones after it." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example: where Mai's marks went",
          body: [
            {
              k: "passage",
              id: "Passage 1.1",
              title: "The return of the night train",
              sub: "A short Passage 1 style text",
              paras: [
                { label: "A", text: "For much of the twentieth century, sleeper trains carried millions of passengers across Europe overnight. From the 1990s, however, cheap flights and faster daytime trains drew travellers away, and by 2015 many routes had closed. Operators argued that the trains were expensive to run, since each carriage carries far fewer passengers when they sleep than when they sit." },
                { label: "B", text: "In the last decade, the picture has begun to change. Concern about the carbon emissions of short flights has led some travellers to look again at rail, and several governments now offer support to new overnight services. Austria's national railway, which kept its sleeper network when others abandoned theirs, has since added routes to cities such as Amsterdam and Paris." },
                { label: "C", text: "Not every new service has succeeded. Some have struggled to find enough carriages, as few factories still build sleeping cars, and others have been delayed by disagreements between national rail companies over timetables and charges. Ticket prices are also a problem: a private compartment can cost more than a flight and a hotel together." },
              ],
            },
            { k: "p", text: "Mai answered five True/False/Not Given questions on this passage. She got three wrong. Here is each question, Mai's answer, the correct answer and the cause." },
            {
              k: "table",
              head: ["Statement", "Mai", "Correct", "Cause"],
              rows: [
                ["1 Cheap flights were one reason fewer people used sleeper trains.", "True", "True", "–"],
                ["2 Sleeper trains need more passengers than day trains to make a profit.", "True", "Not Given", "Answered from general knowledge: profit is not mentioned."],
                ["3 Austria closed its sleeper network and later reopened it.", "Not Given", "False", "Missed the precise words kept its sleeper network."],
                ["4 There is a shortage of new sleeping cars.", "Not Given", "True", "Did not recognise the paraphrase few factories still build sleeping cars."],
                ["5 A sleeper compartment is always cheaper than flying.", "False", "False", "–"],
              ],
            },
            { k: "p", text: "None of Mai's three wrong answers was caused by not understanding the passage. One was background knowledge (Chapter 7), one was precise reading (Chapter 5), and one was paraphrase (Chapter 4). That is typical: most marks between 6.5 and 9 are lost to method, and method can be trained." },
          ],
        },
        {
          k: "panel",
          tone: "plan",
          title: "Step by step: analyse every practice test",
          body: [
            {
              k: "bullets",
              items: [
                "Mark the test. For each wrong answer, find the words in the passage that prove the right answer.",
                "Write the cause: not found, paraphrase not recognised, precise reading, background knowledge, or time.",
                "Count the causes. The largest group tells you which chapter to study next.",
                "Note how many minutes each passage took. If Passage 3 had less than 20 minutes, your problem is time, not reading.",
                "Record the score and the causes in the tracker in Appendix D.",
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
              id: "1.1",
              title: "Prove it",
              instr: "Use Passage 1.1. Answer each question, then copy the words from the passage that prove your answer.",
              items: [
                "Why did operators say sleeper trains were expensive?",
                "What has made some travellers consider rail again?",
                "Name one cause of delays to new services.",
                "Which two costs together can be cheaper than a private compartment?",
              ],
              answers: [
                "Fewer passengers fit in a carriage when they sleep ({{each carriage carries far fewer passengers when they sleep than when they sit}})",
                "Concern about emissions from short flights ({{Concern about the carbon emissions of short flights}})",
                "Disagreements between rail companies ({{disagreements between national rail companies over timetables and charges}})",
                "A flight and a hotel ({{a private compartment can cost more than a flight and a hotel together}})",
              ],
            },
          ],
        },
      ],
    },
  ],
};
