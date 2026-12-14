/** Reading book, Chapter 10: Matching information. */
import type { LangChapterBody } from "../types";

export const MATCHING_INFO: LangChapterBody = {
  kicker: "Part C · Question types",
  intro: [
    "Matching information asks which paragraph contains a particular piece of information: an example, a reason, a comparison, a date. Unlike most question types, the questions are not in passage order, and a paragraph may be used more than once or not at all. That makes it slow for students who reread the whole passage for every question.",
    "The method is to read the passage once, carefully, with all the questions in mind.",
  ],
  covers: [
    "Why this question type is different: no order, some paragraphs used twice.",
    "Reading for the kind of information: an example of, a reason for, a description of.",
    "One careful reading instead of many searches.",
  ],
  units: [
    {
      code: "R-12",
      title: "Matching information to paragraphs",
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
                "Read all the questions first and underline the kind of information each asks for: an example, a reason, a warning, a figure.",
                "Read the passage paragraph by paragraph. After each one, check the whole list: does anything here match?",
                "Write the paragraph letter beside a question as soon as you find it, and keep going.",
                "Leave this question type until after the others on the same passage: by then you will know the passage well.",
                "Remember that the questions describe the information in general words; the paragraph gives it in specific detail.",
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
              id: "Passage 10.1",
              title: "Building with wood again",
              paras: [
                { label: "A", text: "For most of the last century, tall buildings were made of steel and concrete, and wood was used mainly for houses. Today, engineers are building offices and apartments of ten storeys or more using a material called mass timber, made by gluing layers of wood together under pressure." },
                { label: "B", text: "The main attraction is environmental. Producing cement and steel releases large amounts of carbon dioxide, whereas a tree stores carbon as it grows, and that carbon stays locked in the wood for as long as the building stands." },
                { label: "C", text: "The obvious worry is fire. In tests, however, thick timber panels behave differently from the thin wood of a house: the outer layer chars, and the char protects the wood inside, so the structure can keep its strength for a long time." },
                { label: "D", text: "There are also practical advantages. Panels can be made in a factory and fitted on site like a kit, which shortens building time and reduces noise for neighbours. Because timber is far lighter than concrete, foundations can be smaller." },
                { label: "E", text: "Not everyone is convinced. Some foresters warn that a rapid rise in demand could encourage poor forestry, and that the environmental case depends entirely on forests being replanted. Without that, building with wood would simply move the problem elsewhere." },
              ],
            },
            {
              k: "table",
              head: ["Which paragraph contains …", "Answer", "Specific words"],
              rows: [
                ["a description of how the material is made", "A", "made by gluing layers of wood together under pressure"],
                ["a condition for the environmental benefit", "E", "depends entirely on forests being replanted"],
                ["a benefit for people living nearby", "D", "reduces noise for neighbours"],
                ["a comparison of the weight of two materials", "D", "timber is far lighter than concrete"],
                ["a reason why a common fear may be unfounded", "C", "the char protects the wood inside"],
              ],
            },
            { k: "p", text: "Paragraph D answers two questions, and paragraph B none. That is normal in this question type." },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Each question names a type of information in general words: a condition, a comparison, a reason. Band 9 readers recognise the type in the passage: depends entirely on is a condition; far lighter than is a comparison; however … so is a reason that answers a worry. This is the reading side of the cohesion and linking language in Academic IELTS Grammar." },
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
                ["B for a condition for the environmental benefit.", "E", "B gives the benefit; E gives the condition."],
                ["Using each paragraph only once.", "A paragraph can answer two questions.", "Read the instructions: you may use any letter more than once."],
                ["Rereading the passage for each question.", "One careful reading, checking the list each time.", "Saves several minutes per passage."],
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
              id: "10.1",
              title: "Which paragraph?",
              instr: "Use Passage 10.1. Write A–E. You may use any letter more than once. Copy the words that prove it.",
              items: [
                "a reference to how buildings were made in the past",
                "an explanation of how trees help the environment",
                "a warning about the effect of high demand",
                "a way of saving time during construction",
              ],
              answers: [
                "A ({{For most of the last century, tall buildings were made of steel and concrete}})",
                "B ({{a tree stores carbon as it grows}})",
                "E ({{a rapid rise in demand could encourage poor forestry}})",
                "D ({{which shortens building time}})",
              ],
            },
          ],
        },
      ],
    },
  ],
};
