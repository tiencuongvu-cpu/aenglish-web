/** Reading book, Chapter 11: Matching features and sentence endings. */
import type { LangChapterBody } from "../types";

export const FEATURES_ENDINGS: LangChapterBody = {
  kicker: "Part C · Question types",
  intro: [
    "Two matching types appear often in Passage 2 and Passage 3. Matching features asks you to link statements to people, places or dates, usually researchers and their findings. Matching sentence endings asks you to complete a sentence with the right ending from a list.",
    "Both depend on precise reading, and sentence endings also depend on grammar: often only some endings fit the sentence at all.",
  ],
  covers: [
    "Scanning for names, then reading what each person said.",
    "Reporting verbs that tell you how strongly a researcher claims something.",
    "Using grammar and meaning together to choose sentence endings.",
  ],
  units: [
    {
      code: "R-13",
      title: "Matching features",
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
                "Scan the passage for each name and mark every place it appears. A researcher may be mentioned twice.",
                "Read what each person said or found, and note it in a few words beside the name.",
                "Then read the statements and match them to your notes, not to the passage's exact words.",
                "Watch for pronouns: she, the team and their study may refer back to a name two sentences earlier.",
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
              id: "Passage 11.1",
              title: "Why do we yawn?",
              paras: [
                { label: "A", text: "Almost every vertebrate yawns, yet scientists still disagree about why. For many years the popular explanation was that yawning brings extra oxygen into the body, but when Dr Nora Patel gave volunteers air with more oxygen, they yawned just as often." },
                { label: "B", text: "Professor Leon Weiss has proposed that yawning cools the brain. In his experiments, people holding a cold pack to their forehead yawned less than those holding a warm one. Weiss is careful to say that this does not prove the theory, but he believes it fits the evidence better than any other." },
                { label: "C", text: "Others focus on the social side. Dr Amara Osei has shown that yawning is contagious: watching someone yawn makes people more likely to yawn themselves. Her team found that the effect is stronger between friends and family than between strangers, which she suggests may be linked to empathy." },
                { label: "D", text: "Not all researchers accept this link. Dr Patel points out that young children rarely catch yawns, even from their parents, although they are clearly capable of empathy. In her view, the contagious yawn may simply be a form of copying behaviour." },
              ],
            },
            {
              k: "table",
              head: ["Statement", "Person", "Evidence"],
              rows: [
                ["Yawning does not increase oxygen.", "Patel (A)", "they yawned just as often"],
                ["Temperature affects how often people yawn.", "Weiss (B)", "people holding a cold pack … yawned less"],
                ["Closeness between people affects contagious yawning.", "Osei (C)", "stronger between friends and family than between strangers"],
                ["Contagious yawning may not be related to empathy.", "Patel (D)", "may simply be a form of copying behaviour"],
              ],
            },
            { k: "p", text: "Dr Patel appears twice, in A and D. A reader who scans only for her first appearance misses the second statement." },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Notice the reporting language: has proposed, is careful to say, believes, suggests, points out. These tell you how strongly each researcher holds a view. A statement saying Weiss proved that yawning cools the brain would be wrong, because he says the opposite. Band 9 readers read the reporting verb as part of the claim." },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "11.1",
              title: "Who said it?",
              instr: "Use Passage 11.1. Write Patel, Weiss or Osei, and copy the words that prove it.",
              items: [
                "Young children seldom yawn when they see others yawn.",
                "One theory is more convincing than the alternatives, though not proven.",
                "Seeing a yawn can trigger a yawn.",
              ],
              answers: [
                "Patel ({{young children rarely catch yawns}})",
                "Weiss ({{he believes it fits the evidence better than any other}})",
                "Osei ({{watching someone yawn makes people more likely to yawn themselves}})",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "R-14",
      title: "Matching sentence endings",
      kicker: "Question type · Reading",
      topic: "Question types",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "You are given the beginnings of several sentences and a longer list of endings. Each completed sentence must be grammatically correct and must say what the passage says. Grammar usually removes half the endings; meaning decides the rest. The sentence beginnings follow the order of the passage." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            { k: "p", text: "Use Passage 11.1. Complete each sentence with the correct ending A–F." },
            {
              k: "table",
              head: ["Sentence beginning", "Ending", "Why"],
              rows: [
                ["1 Increasing the oxygen in the air", "C", "Patel's volunteers yawned just as often."],
                ["2 Holding something cold against the head", "E", "people holding a cold pack … yawned less"],
                ["3 The link between contagious yawning and empathy", "A", "Not all researchers accept this link."],
              ],
            },
            {
              k: "bullets",
              items: [
                "A is disputed by some researchers.",
                "B makes children yawn more often.",
                "C did not change how often people yawned.",
                "D proves that yawning cools the brain.",
                "E reduced the number of yawns.",
                "F was first observed in animals.",
              ],
            },
            { k: "p", text: "D is a trap built from Weiss's theory, but he is careful to say that this does not prove it. B and F use words from the topic, but the passage says nothing of the kind." },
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
                ["Choosing an ending because it contains a word from the passage.", "Choosing the ending that matches the meaning.", "Most wrong endings reuse passage words."],
                ["Ignoring grammar.", "Read beginning + ending aloud in your head.", "A plural subject needs a plural verb."],
                ["Choosing proves when the passage says suggests.", "Match the strength of the claim.", "See Chapter 5."],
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
              id: "11.2",
              title: "Complete the sentences",
              instr: "Use Passage 11.1. Complete each sentence with NO MORE THAN THREE WORDS from the passage.",
              items: [
                "The old explanation said that yawning brings in extra __.",
                "Dr Osei suggests that contagious yawning may be linked to __.",
                "Dr Patel thinks contagious yawning may be a kind of __ behaviour.",
              ],
              answers: [
                "oxygen ({{yawning brings extra oxygen into the body}})",
                "empathy ({{may be linked to empathy}})",
                "copying ({{may simply be a form of copying behaviour}})",
              ],
            },
          ],
        },
      ],
    },
  ],
};
