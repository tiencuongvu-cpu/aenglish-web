/** Reading book, Chapter 14: Diagrams and short answers. */
import type { LangChapterBody } from "../types";

export const DIAGRAMS_SHORT: LangChapterBody = {
  kicker: "Part C · Question types",
  intro: [
    "Diagram labelling asks you to name parts of a machine, a building or a natural process from a description in the passage. Short-answer questions ask direct questions about facts, to be answered in a few words. Both are completion tasks in disguise, and both reward the same habits: find the right place, read precisely, keep the word limit.",
  ],
  covers: [
    "Reading a diagram before the passage: what is already labelled tells you where you are.",
    "Position words: above, beneath, at the rear, attached to.",
    "Short answers: answering exactly the question asked.",
  ],
  units: [
    {
      code: "R-20",
      title: "Diagram labelling",
      kicker: "Question type · Reading",
      topic: "Question types",
      blocks: [
        {
          k: "panel",
          tone: "plan",
          title: "Step by step",
          body: [
            {
              k: "bullets",
              items: [
                "Study the diagram: what is it, and which parts are already labelled?",
                "Find the paragraph that describes it, often only one or two paragraphs of the passage.",
                "Use the labelled parts as anchors, and follow position words from them: above, below, behind, connected to.",
                "Copy the word exactly, within the word limit.",
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "passage",
              id: "Passage 14.1",
              title: "Inside a tower mill",
              paras: [
                { label: "A", text: "A tower mill is a tall brick or stone tower with a wooden cap on top. The sails are fixed to the front of the cap, and the whole cap can turn so that the sails face the wind, while the tower below stays still." },
                { label: "B", text: "Turning the cap by hand was hard work, so many mills were later fitted with a fantail: a small wheel of blades at the back of the cap, set at right angles to the main sails. When the wind changed direction, the fantail began to turn and moved the cap round until the sails faced the wind again." },
                { label: "C", text: "Inside, the turning sails drove a large wheel in the cap, which passed the motion down a vertical shaft to the millstones on a lower floor. Grain was poured into a wooden container called a hopper, above the stones, and fell slowly between them. The flour came out at the side and was collected in sacks on the floor below." },
              ],
            },
            {
              k: "table",
              head: ["Diagram label (ONE WORD ONLY)", "Answer"],
              rows: [
                ["1 The turning top of the mill", "cap"],
                ["2 Small wheel at the back that turns the top", "fantail"],
                ["3 Vertical part that carries motion downwards", "shaft"],
                ["4 Container that holds grain above the stones", "hopper"],
                ["5 What the flour is collected in", "sacks"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Diagram passages are full of position words. The fantail is at the back of the cap, the hopper is above the stones, the sacks are on the floor below. A Band 9 reader draws the diagram in their head as they read, so a label is never just a word that was nearby." },
          ],
        },
      ],
    },
    {
      code: "R-21",
      title: "Short-answer questions",
      kicker: "Question type · Reading",
      topic: "Question types",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "Short-answer questions begin with What, Which, When, Where, How many. The question word tells you the kind of answer. Answer only what is asked, within the word limit, using words from the passage. You do not need a full sentence." },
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
                ["Which part stays still? The tower below stays still (5 words, limit 2).", "the tower", "Answer only the question."],
                ["Writing a word that is not in the passage.", "Copying the passage word.", "The instruction says words from the passage."],
                ["What drove the large wheel? wind", "the sails / sails", "Read the exact sentence: the turning sails drove a large wheel."],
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
              id: "14.1",
              title: "Short answers",
              instr: "Use Passage 14.1. Write NO MORE THAN TWO WORDS from the passage.",
              items: [
                "What material is the cap made of?",
                "What sits on top of the tower?",
                "To which part of the cap are the sails fixed?",
                "At what angle is the fantail set to the main sails?",
                "Where were the millstones?",
              ],
              answers: [
                "wood / wooden ({{with a wooden cap on top}})",
                "wooden cap (two words: no article; {{with a wooden cap on top}})",
                "the front ({{fixed to the front of the cap}})",
                "right angles ({{set at right angles to the main sails}})",
                "(on a) lower floor ({{the millstones on a lower floor}})",
              ],
            },
          ],
        },
      ],
    },
  ],
};
