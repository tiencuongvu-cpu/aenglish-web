/** Reading book, Chapter 6: Following an argument. */
import type { LangChapterBody } from "../types";

export const ARGUMENT: LangChapterBody = {
  kicker: "Part B · Core skills",
  intro: [
    "Passage 3, and often Passage 2, is not just information; it is an argument. The writer reports what other people think, gives evidence for and against, and usually reaches a view of their own. Many questions, especially Yes/No/Not Given and multiple choice on the writer's purpose, ask you to separate these voices.",
    "This chapter shows how to tell a claim the writer reports from a claim the writer makes, and how to find the writer's own position.",
  ],
  covers: [
    "Reporting verbs and phrases: argue, claim, suggest, according to.",
    "Signals of the writer's own view: evaluative adjectives, I would argue, it seems, surely.",
    "Concession: granting a point before rejecting it.",
    "Mapping the voices in a passage.",
  ],
  units: [
    {
      code: "R-07",
      title: "Claims, evidence and the writer's view",
      kicker: "Argument · Reading",
      topic: "Core skills",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            {
              k: "table",
              head: ["Voice", "Signals"],
              rows: [
                ["Someone else's claim", "X argues / claims / maintains that … · According to X … · Some believe …"],
                ["Evidence", "A study found … · Figures show … · For example …"],
                ["Concession", "It is true that … · Admittedly … · While … , …"],
                ["The writer's own view", "However, … · This is unconvincing … · It seems more likely … · The real question is …"],
              ],
            },
            { k: "p", text: "Pay particular attention to concession. A writer who says It is true that X, but Y is agreeing with X only partly and arguing for Y. A question that states X as the writer's view is usually wrong." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "passage",
              id: "Passage 6.1",
              title: "Whose objects?",
              paras: [
                { label: "A", text: "Many of the great museums of Europe and North America hold objects that were taken from other countries during periods of war or colonial rule. In recent years, the governments and communities of those countries have increasingly asked for them to be returned." },
                { label: "B", text: "Museum directors have often resisted. Some argue that their collections allow visitors to compare cultures side by side, something no single national museum can offer. Others claim that the objects are safer where they are, pointing to the cost of conservation and the risk of damage." },
                { label: "C", text: "It is true that large museums have the money and expertise to care for fragile objects. But the safety argument is weaker than it first appears. Many of the countries asking for returns now have modern museums of their own, and it is hard to argue that an object is safer in a building whose owners acquired it by force." },
                { label: "D", text: "The comparative argument deserves more respect, yet it does not require ownership. Objects can be lent, exchanged or shown in touring exhibitions. The real question, it seems to me, is not where an object can be seen, but who has the right to decide." },
              ],
            },
            {
              k: "table",
              head: ["Statement", "Whose view?", "Evidence"],
              rows: [
                ["Collections allow cultures to be compared.", "Some museum directors", "Some argue that their collections allow visitors to compare cultures"],
                ["Large museums can care for fragile objects.", "The writer, conceding", "It is true that large museums have the money and expertise"],
                ["The safety argument is convincing.", "Not the writer: the writer rejects it", "the safety argument is weaker than it first appears"],
                ["The central issue is who decides.", "The writer", "The real question, it seems to me, is … who has the right to decide"],
              ],
            },
            { k: "p", text: "Map of voices: A gives the situation; B reports museum directors; C concedes one point, then rejects the safety argument; D partly accepts the comparison argument and ends with the writer's own position." },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "A Band 9 reader always asks who is speaking. The same skill is what a Band 9 Task 2 essay needs: present other views fairly, concede what is true, and then make your own position unmistakable. Paragraph C of Passage 6.1 is a model of the concession pattern taught in Academic IELTS Writing." },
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
                ["The writer believes objects are safer in large museums.", "The writer reports and then rejects this.", "Others claim is someone else's voice."],
                ["The writer rejects the comparison argument completely.", "The writer partly accepts it.", "deserves more respect, yet it does not require ownership."],
                ["It is true that … = the writer's main view.", "Concession only.", "The main view comes after But."],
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
              id: "6.1",
              title: "Who says so?",
              instr: "Use Passage 6.1. Write W (the writer), D (some museum directors) or N (nobody in the passage). Copy the words that decide it.",
              items: [
                "Objects could be shared through loans instead of ownership.",
                "Conservation is expensive.",
                "Countries asking for returns lack suitable museums.",
                "Visitors should pay to see returned objects.",
              ],
              answers: [
                "W ({{Objects can be lent, exchanged or shown in touring exhibitions}})",
                "D ({{pointing to the cost of conservation}})",
                "N: the writer says the opposite ({{Many of the countries asking for returns now have modern museums of their own}})",
                "N (nothing in the passage mentions paying to see objects)",
              ],
            },
          ],
        },
      ],
    },
  ],
};
