/** Reading book, Chapter 15: Passage 3. */
import type { LangChapterBody } from "../types";

export const PASSAGE3: LangChapterBody = {
  kicker: "Part D · Toward Band 9",
  intro: [
    "Passage 3 is where Band 9 is won or lost. It is the longest passage, its ideas are more abstract, and it usually contains an argument in which the writer weighs other people's views before reaching their own. Students who are on schedule for Band 8 often arrive at it with too little time and read it too fast.",
    "This chapter puts the skills of Part B together on a full Passage 3 with a mixed question set, and shows how a Band 9 reader keeps control of it.",
  ],
  covers: [
    "Mapping an argument before answering.",
    "Dealing with abstract vocabulary: guessing from structure.",
    "A mixed question set with a full analysis.",
  ],
  units: [
    {
      code: "R-22",
      title: "Reading a difficult argument",
      kicker: "Passage 3 · Reading",
      topic: "Toward Band 9",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "Spend the first three minutes making a map of voices (Chapter 6): which paragraphs report others, which give evidence, where the writer concedes and where they state their own view. Then do the question types that follow passage order, and leave global questions, such as the best title, until last." },
            { k: "p", text: "Abstract words are less frightening than they look, because the structure usually explains them. If a sentence says X, in other words Y, or X, such as Y, you do not need to know X." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "A complete Passage 3",
          body: [
            {
              k: "passage",
              id: "Passage 15.1",
              title: "The uses of boredom",
              paras: [
                { label: "A", text: "Boredom has a poor reputation. It is associated with idleness, and in schools and workplaces it is usually treated as a problem to be removed. Smartphones have made that easier than ever: few people now need to spend even a minute without something to look at." },
                { label: "B", text: "Some psychologists argue that this is a loss. Boredom, they suggest, is not simply the absence of interest but a signal, an uncomfortable feeling that tells us our current activity is not meeting our needs and pushes us to look for something better. On this view, removing boredom instantly is like switching off an alarm without asking why it rang." },
                { label: "C", text: "There is some experimental support for a related idea, that boredom can encourage creativity. In several studies, people who first completed a dull task, such as copying numbers from a telephone directory, then produced more ideas in a creative task than people who had not. The effect, however, has been small, and it has not appeared in every attempt to repeat the experiments." },
                { label: "D", text: "Critics also point out that boredom is not always harmless. People who are frequently bored are more likely to take risks, eat when they are not hungry or turn to other behaviour they later regret. For them, the alarm does not lead to anything better." },
                { label: "E", text: "Both sides, it seems to me, are describing the same thing from different angles. Boredom is a signal, but a signal does not tell us how to respond. Whether it leads to a new idea or to a bad habit depends less on the feeling itself than on what a person has learned to do with it. If that is right, the most useful lesson is not how to avoid boredom, but how to answer it well." },
              ],
            },
            {
              k: "table",
              head: ["Question", "Answer", "Evidence"],
              rows: [
                ["27 (Y/N/NG) Smartphones have made it easier to avoid boredom.", "YES", "Smartphones have made that easier than ever"],
                ["28 (Y/N/NG) Boredom is no more than a lack of interest.", "NO", "not simply the absence of interest but a signal"],
                ["29 (Y/N/NG) Schools should include more boring tasks.", "NOT GIVEN", "The writer makes no recommendation for schools."],
                ["30 (MC) The creativity studies A proved boredom causes creativity B found a small, inconsistent effect C used only students D found no effect", "B", "The effect … has been small, and it has not appeared in every attempt"],
                ["31 (MC) The writer's view is that the result of boredom depends mainly on A how long it lasts B the activity causing it C how a person responds D a person's age", "C", "depends less on the feeling itself than on what a person has learned to do with it"],
                ["32 (Summary, ONE WORD) Some psychologists compare ignoring boredom to switching off an __.", "alarm", "like switching off an alarm"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Map of voices: A describes the situation; B reports psychologists; C gives evidence with a limit; D reports critics; E is the writer's view, introduced by it seems to me. Questions 28 and 31 test two different voices. Question 28 is answered from B, which the writer does not reject (E agrees that boredom is a signal). Question 31 is answered only from E. Knowing whose voice each paragraph carries turns a hard passage into a series of short, exact searches." },
            { k: "p", text: "Question 30 rewards the precise reading of Chapter 5: the word small and the phrase not … in every attempt make option A impossible and option D wrong." },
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
                ["29 YES: the writer seems to think boredom is useful.", "NOT GIVEN", "No view on schools is stated."],
                ["30 A proved", "B", "small, and not in every attempt."],
                ["31 B the activity", "C", "The writer says what matters is the response."],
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
              id: "15.1",
              title: "More questions on Passage 15.1",
              instr: "Write YES, NO or NOT GIVEN, or the paragraph letter, as asked. Copy the words that decide it.",
              items: [
                "Which paragraph gives an example of a dull task used in research?",
                "Which paragraph describes harmful behaviour linked to boredom?",
                "(Y/N/NG) The writer believes the critics and the psychologists are completely opposed.",
                "(Y/N/NG) Boredom affects adults more than children.",
                "The best title for the passage is A How to stop being bored B Boredom: a signal and its answers C Smartphones and attention D The psychology of creativity",
              ],
              answers: [
                "C ({{copying numbers from a telephone directory}})",
                "D ({{more likely to take risks, eat when they are not hungry}})",
                "NO ({{Both sides, it seems to me, are describing the same thing from different angles}})",
                "NOT GIVEN (age is not discussed)",
                "B (the passage covers boredom as a signal, the evidence, the risks and how to respond to it)",
              ],
            },
          ],
        },
      ],
    },
  ],
};
