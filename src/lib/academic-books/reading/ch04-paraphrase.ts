/** Reading book, Chapter 4: Paraphrase. */
import type { LangChapterBody } from "../types";

export const PARAPHRASE: LangChapterBody = {
  kicker: "Part B · Core skills",
  intro: [
    "IELTS questions almost never repeat the passage's words. The question says the same thing in a different way, and the skill the test is really measuring is whether you recognise it. When the words do match exactly, be careful: an exact match is more often a trap than an answer.",
    "This chapter shows the six ways questions reword a passage, so that you know what to look for when your eyes reach the right paragraph.",
  ],
  covers: [
    "The six kinds of paraphrase: synonym, word class, voice, general and specific, negative and positive, and reordering.",
    "Synonym chains: how one idea is named three or four ways in a passage.",
    "Why an exact word match is often a distractor.",
  ],
  units: [
    {
      code: "R-05",
      title: "Synonym chains and changed word classes",
      kicker: "Paraphrase · Reading",
      topic: "Core skills",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Which phrase in Passage 4.1 means **the fish leave**? Which means **it costs a lot**? Find them before you read the worked example." },
            { k: "p", text: "**fish begin to disappear** (paragraph A) and **the expense** (paragraph D). Neither shares a single content word with the question." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            {
              k: "table",
              head: ["Kind", "Passage", "Question"],
              rows: [
                ["Synonym", "the fish begin to disappear", "the fish leave"],
                ["Word class", "the coral grows rapidly", "the rapid growth of coral"],
                ["Active and passive", "divers attach the fragments", "the fragments are attached"],
                ["General and specific", "sea temperatures, pollution and storms", "environmental threats"],
                ["Negative and positive", "few projects have lasted", "most projects have not lasted"],
                ["Reordering", "before planting, the coral is grown in nurseries", "coral is planted after a period in nurseries"],
              ],
            },
            { k: "p", text: "Writers also avoid repeating themselves. A passage may call the same thing coral gardening, this technique, the method and restoration work. That is a **synonym chain**, and following it tells you that four sentences are about the same idea." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "passage",
              id: "Passage 4.1",
              title: "Gardening under the sea",
              paras: [
                { label: "A", text: "Coral reefs cover a tiny fraction of the ocean floor, yet they support a very large share of marine species. When reefs are damaged, the effect spreads quickly: the fish that feed and shelter among the corals begin to disappear, and coastal communities that depend on fishing and tourism lose much of their income." },
                { label: "B", text: "One response has been coral gardening. In this technique, small fragments are cut from healthy corals and grown in underwater nurseries, often on frames or ropes suspended above the sea floor, where they are protected from sand and predators. Once they have grown large enough, divers attach them to the damaged reef." },
                { label: "C", text: "The method has clear strengths. Some species of coral grow rapidly in nurseries, and a single parent colony can provide fragments for many new ones. Because the work is simple, local volunteers can be trained to carry it out, which helps to build public support for protecting reefs." },
                { label: "D", text: "Critics, however, point to the problem of scale. Restoration work usually covers areas measured in hectares, while reefs are being lost across thousands of square kilometres. The expense is also considerable, and replanted corals remain exposed to the same rising sea temperatures that damaged the reef in the first place." },
              ],
            },
            {
              k: "table",
              head: ["Question says", "Passage says", "Kind"],
              rows: [
                ["Reefs are home to many kinds of sea life.", "they support a very large share of marine species", "synonym"],
                ["Fragments are kept away from predators.", "where they are protected from sand and predators", "active/passive and synonym"],
                ["The rapid growth of some corals", "Some species of coral grow rapidly", "word class"],
                ["Non-experts can do the work.", "local volunteers can be trained to carry it out", "general/specific"],
                ["The cost is high.", "The expense is also considerable", "synonym"],
              ],
            },
            { k: "p", text: "Now follow the synonym chain: coral gardening (B), this technique (B), the method (C), the work (C), restoration work (D). Paragraphs B, C and D are all about the same thing, which tells you that a question about the drawbacks of coral gardening belongs in D, even though D never uses the word gardening." },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "A Band 7 reader looks for the question's words. A Band 9 reader looks for the question's meaning, and is suspicious when the words match too neatly. Paraphrase is also where Reading meets Vocabulary: every word family and synonym set you learn in Academic IELTS Vocabulary is one more paraphrase you will recognise here." },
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
                ["Looking only for the question's exact words.", "Looking for the idea, in any words.", "Exact matches are rare and often traps."],
                ["Reading considerable as a small amount.", "considerable means large.", "Know the common academic adjectives of size."],
                ["Thinking a paragraph is off-topic because the key word is missing.", "Following the synonym chain.", "the method and the work refer back to coral gardening."],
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
              id: "4.1",
              title: "Find the paraphrase",
              instr: "Use Passage 4.1. Copy the words in the passage that mean the same as each phrase.",
              items: [
                "reefs take up very little of the sea bed",
                "people living by the sea earn less",
                "hung in the water",
                "one coral can supply many",
                "the corals face the same warming",
              ],
              answers: [
                "{{cover a tiny fraction of the ocean floor}}",
                "{{coastal communities}} … {{lose much of their income}}",
                "{{suspended above the sea floor}}",
                "{{a single parent colony can provide fragments for many new ones}}",
                "{{replanted corals remain exposed to the same rising sea temperatures}}",
              ],
            },
          ],
        },
      ],
    },
  ],
};
