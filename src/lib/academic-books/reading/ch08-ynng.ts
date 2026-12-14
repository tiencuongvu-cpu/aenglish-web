/** Reading book, Chapter 8: Yes, No, Not Given. */
import type { LangChapterBody } from "../types";

export const YNNG: LangChapterBody = {
  kicker: "Part C · Question types",
  intro: [
    "Yes/No/Not Given looks like True/False/Not Given, and the method is almost the same. The difference is what is being tested: not the facts in the passage, but the writer's views and claims. It usually appears with passages that argue, most often Passage 3.",
    "The key skill is the one from Chapter 6: separating the writer's voice from the voices the writer reports.",
  ],
  covers: [
    "What Yes, No and Not Given mean for opinions.",
    "Finding the writer's view among reported views.",
    "Strength of opinion: the writer agrees, partly agrees or doubts.",
  ],
  units: [
    {
      code: "R-10",
      title: "Yes, No, Not Given",
      kicker: "Question type · Reading",
      topic: "Question types",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            {
              k: "table",
              head: ["Answer", "Means"],
              rows: [
                ["YES", "The statement agrees with the writer's view or claim."],
                ["NO", "The statement contradicts the writer's view or claim."],
                ["NOT GIVEN", "It is impossible to say what the writer thinks about this."],
              ],
            },
            { k: "p", text: "A view the writer reports but does not share is not the writer's view. If the passage says Some teachers believe X, and the writer never says whether they agree, a statement of X is Not Given, not Yes." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "passage",
              id: "Passage 8.1",
              title: "In defence of handwriting",
              paras: [
                { label: "A", text: "In many schools, handwriting lessons have been cut back to make room for typing and other digital skills. The reasoning is easy to understand: most adult writing is now done on screens, and children who type quickly are better prepared for the workplace." },
                { label: "B", text: "Yet I believe this change has gone too far. Several studies have found that students who take notes by hand remember lectures better than those who type, possibly because writing by hand is slower and forces them to summarise rather than copy. If that is right, handwriting is not merely a skill but a way of learning." },
                { label: "C", text: "Some teachers argue that the problem will solve itself, since children will always pick up handwriting at home. I find this unconvincing. Children who struggle with writing are often those with the least support outside school, and they are the ones a reduced curriculum will fail first." },
                { label: "D", text: "None of this means that typing should not be taught. It should, and early. But the choice between the two is a false one, and schools that drop handwriting entirely may find they have saved time at the cost of their pupils' learning." },
              ],
            },
            {
              k: "table",
              head: ["Statement", "Answer", "Evidence"],
              rows: [
                ["1 The reasons for reducing handwriting lessons are understandable.", "YES", "The reasoning is easy to understand"],
                ["2 Schools have been right to reduce handwriting lessons.", "NO", "I believe this change has gone too far"],
                ["3 Children will learn handwriting at home anyway.", "NO", "Some teachers argue … I find this unconvincing"],
                ["4 Typing should not be taught in primary schools.", "NO", "typing … should, and early"],
                ["5 Handwriting improves children's spelling.", "NOT GIVEN", "Spelling is never mentioned."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Statement 3 is a reported view, and the writer immediately rejects it, so the answer is No. If the writer had reported it and said nothing, it would be Not Given. Statement 1 is the reverse: a writer can find a reason understandable and still disagree with the decision. A Band 9 reader keeps track of exactly how far the writer goes." },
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
                ["YES for Statement 3 because it appears in the passage.", "NO", "It is the teachers' view, rejected by the writer."],
                ["NO for Statement 1 because the writer disagrees with the change.", "YES", "Understanding a reason is not agreeing with it."],
                ["Writing TRUE or FALSE in a Yes/No question.", "YES, NO, NOT GIVEN", "Use the words in the instructions."],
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
              id: "8.1",
              title: "Yes, No, Not Given",
              instr: "Use Passage 8.1. Write YES, NO or NOT GIVEN.",
              items: [
                "Handwriting may help students learn, not only write.",
                "Children with little support at home will suffer most from the change.",
                "Schools must choose between teaching handwriting and teaching typing.",
                "Handwriting lessons should take up more time than typing lessons.",
              ],
              answers: [
                "YES ({{handwriting is not merely a skill but a way of learning}})",
                "YES ({{they are the ones a reduced curriculum will fail first}})",
                "NO ({{the choice between the two is a false one}})",
                "NOT GIVEN (the writer wants both taught but never compares the time for each)",
              ],
            },
          ],
        },
      ],
    },
  ],
};
