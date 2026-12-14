/** Reading book, Chapter 9: Matching headings. */
import type { LangChapterBody } from "../types";

export const HEADINGS: LangChapterBody = {
  kicker: "Part C · Question types",
  intro: [
    "Matching headings asks for the main idea of each paragraph, chosen from a list with more headings than paragraphs. It rewards the skimming skill from Chapter 2, and punishes the habit of matching a heading to one striking detail.",
  ],
  covers: [
    "Main idea versus detail.",
    "Why the wrong headings are there: detail traps and word traps.",
    "Working order: the easiest paragraphs first.",
  ],
  units: [
    {
      code: "R-11",
      title: "Matching headings",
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
                "Read the headings first and notice how they differ: a problem, a cause, a solution, a history.",
                "Skim each paragraph and say its main idea to yourself in four or five words before you look at the list.",
                "Match the paragraphs you are sure of first. Cross off each heading as you use it.",
                "For the rest, read the whole paragraph: the main idea may come at the end, after a turn such as however.",
                "Check every match: does the heading cover the whole paragraph, or only one sentence of it?",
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
              id: "Passage 9.1",
              title: "Shared bicycles in the city",
              paras: [
                { label: "A", text: "The first public bicycle schemes were simple: bikes were painted one colour and left on the street for anyone to use. Most failed within months, as the bikes were stolen or damaged and nobody was responsible for repairing them." },
                { label: "B", text: "Later schemes solved this by locking bikes to docking stations and asking users to register with a card. Because each journey was now linked to a person, theft fell sharply, and cities could see exactly where and when bikes were used." },
                { label: "C", text: "That data has proved valuable well beyond the schemes themselves. Planners have used journey records to decide where to build new cycle lanes, and some cities have found that busy bike routes reveal gaps in their bus networks." },
                { label: "D", text: "Not every scheme has been a success, however. In cities with steep hills, bikes collect at the bottom and must be moved back up by van, which is expensive. Where cycling feels dangerous, many residents simply refuse to try the bikes at all." },
                { label: "E", text: "Electric bikes may answer some of these problems. They make hills easy, and early figures suggest they attract older riders and people who had not cycled for years. Whether cities can afford to charge and maintain them on a large scale remains to be seen." },
              ],
            },
            { k: "p", text: "**List of headings**" },
            {
              k: "bullets",
              items: [
                "i  An unexpected use of information",
                "ii  The cost of electric bikes",
                "iii  Reducing theft through registration",
                "iv  Popular routes in the city centre",
                "v  Why early schemes did not last",
                "vi  A technology that could widen use",
                "vii  Conditions in which schemes struggle",
              ],
            },
            {
              k: "table",
              head: ["Paragraph", "Heading", "Why not the trap?"],
              rows: [
                ["A", "v", "–"],
                ["B", "iii", "–"],
                ["C", "i", "iv: routes are mentioned, but as an example of how data is used."],
                ["D", "vii", "–"],
                ["E", "vi", "ii: cost appears only in the last sentence, as an open question."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "The two unused headings are both detail traps: each one picks up a word from a paragraph (routes, cost) but only one sentence of it. A heading must describe the paragraph as a whole. Band 9 readers test each choice by asking: would the writer have chosen this as the paragraph's title?" },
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
                ["E → ii (electric bikes and cost).", "E → vi", "Cost is one sentence; the main idea is wider use."],
                ["C → iv (routes).", "C → i", "Routes are an example of the data's use."],
                ["Doing the paragraphs strictly in order.", "Doing the clearest paragraphs first.", "Each match removes a heading for the hard ones."],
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
              id: "9.1",
              title: "Prove the heading",
              instr: "Use Passage 9.1. For each heading, copy the words that best express it.",
              items: [
                "v  Why early schemes did not last",
                "iii  Reducing theft through registration",
                "vii  Conditions in which schemes struggle",
                "vi  A technology that could widen use",
              ],
              answers: [
                "{{Most failed within months, as the bikes were stolen or damaged}}",
                "{{Because each journey was now linked to a person, theft fell sharply}}",
                "{{In cities with steep hills}} … {{Where cycling feels dangerous}}",
                "{{they attract older riders and people who had not cycled for years}}",
              ],
            },
          ],
        },
      ],
    },
  ],
};
