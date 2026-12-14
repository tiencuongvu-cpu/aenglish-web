/** Reading book, Chapter 7: True, False, Not Given. */
import type { LangChapterBody } from "../types";

export const TFNG: LangChapterBody = {
  kicker: "Part C · Question types",
  intro: [
    "True/False/Not Given is the question type students fear most, and the one where Band 7 and Band 9 readers differ most clearly. The questions test facts in the passage, and every statement belongs to exactly one of three groups: the passage says the same thing, the passage says the opposite, or the passage does not say.",
    "R-08 gives the method. R-09 deals with the hardest decision of all: False or Not Given?",
  ],
  covers: [
    "What each answer means, exactly.",
    "A five-step method that works on every statement.",
    "Why background knowledge is the enemy.",
    "The difference between a contradiction and a missing fact.",
  ],
  units: [
    {
      code: "R-08",
      title: "True, False, Not Given",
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
              head: ["Answer", "Means", "Test"],
              rows: [
                ["TRUE", "The passage states the same fact, in other words.", "Could you underline words that say it?"],
                ["FALSE", "The passage states a fact that cannot be true at the same time as the statement.", "Could you underline words that say the opposite?"],
                ["NOT GIVEN", "The passage says nothing that confirms or contradicts it.", "Can you underline nothing that decides it?"],
              ],
            },
            { k: "p", text: "The questions follow the order of the passage. That means the answer to Question 3 is between the answers to Questions 2 and 4, which helps you most when a statement is Not Given and there is nothing to find." },
          ],
        },
        {
          k: "panel",
          tone: "plan",
          title: "Step by step",
          body: [
            {
              k: "bullets",
              items: [
                "Underline the key idea and every qualifier in the statement: some, always, first, only, more.",
                "Find the place in the passage, using the scan words and the order of questions.",
                "Read that sentence and the ones around it slowly.",
                "Compare idea by idea and word by word. Does every part match? Is one part the opposite? Is one part missing?",
                "Decide, and be able to point to your evidence. If you cannot point to anything, it is probably Not Given.",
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
              id: "Passage 7.1",
              title: "How the cat chose us",
              paras: [
                { label: "A", text: "Unlike dogs, which were the first animals to be domesticated, cats may have domesticated themselves. Genetic studies suggest that all domestic cats descend from a wildcat of the Near East, and that the relationship began after people there started farming and storing grain." },
                { label: "B", text: "Stored grain attracted mice, and mice attracted wildcats. Cats that tolerated people found plenty of food near villages, and over many generations they became calmer and more willing to live close to humans. People, for their part, had good reason to welcome an animal that controlled pests without needing to be fed." },
                { label: "C", text: "The oldest clear evidence of the relationship comes from Cyprus, where a cat was found buried close to a human about 9,500 years ago. Since wildcats are not native to the island, the animal must have been brought there by boat, which suggests that people already valued it." },
                { label: "D", text: "Later, in ancient Egypt, cats became closely linked with religion, and many were preserved after death. Even so, domestic cats today differ surprisingly little from their wild relatives, both in appearance and in behaviour, which is one reason they can still survive without human help." },
              ],
            },
            {
              k: "table",
              head: ["Statement", "Answer", "Evidence"],
              rows: [
                ["1 Cats were the first animals to be domesticated.", "FALSE", "dogs, which were the first animals to be domesticated"],
                ["2 The cat's relationship with people began after the start of farming.", "TRUE", "the relationship began after people there started farming"],
                ["3 Early farmers fed the cats that lived near their villages.", "FALSE", "an animal that controlled pests without needing to be fed"],
                ["4 The cat found in Cyprus was buried with its owner's tools.", "NOT GIVEN", "buried close to a human: tools are not mentioned"],
                ["5 Wildcats did not originally live on Cyprus.", "TRUE", "wildcats are not native to the island"],
                ["6 Domestic cats are very different from wildcats.", "FALSE", "differ surprisingly little from their wild relatives"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Statement 3 is the one most candidates get wrong. It sounds reasonable, and many people know that farmers kept cats. But the passage says cats controlled pests without needing to be fed, which cannot be true at the same time as the farmers fed them. A Band 9 reader answers from the passage, never from what sounds likely." },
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
                ["Not Given for Statement 1 because cats are not called the first.", "FALSE", "Dogs were the first, so cats cannot be."],
                ["TRUE for Statement 4 because burials often include objects.", "NOT GIVEN", "Answer only from the passage."],
                ["Writing T, F and NG on a test that asks for TRUE, FALSE, NOT GIVEN.", "Write the words in full, or exactly as the instructions say.", "Abbreviations can be marked wrong."],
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
              id: "7.1",
              title: "True, False, Not Given",
              instr: "Use Passage 7.1. Write TRUE, FALSE or NOT GIVEN.",
              items: [
                "Domestic cats come from more than one wild ancestor.",
                "Mice were drawn to places where grain was stored.",
                "The Cyprus cat was brought to the island by boat.",
                "Cats in ancient Egypt were kept mainly to control pests.",
                "Domestic cats are able to live without people.",
              ],
              answers: [
                "FALSE ({{all domestic cats descend from a wildcat of the Near East}})",
                "TRUE ({{Stored grain attracted mice}})",
                "TRUE ({{the animal must have been brought there by boat}})",
                "NOT GIVEN (the passage says only that {{cats became closely linked with religion}}; it does not say why they were kept)",
                "TRUE ({{they can still survive without human help}})",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "R-09",
      title: "False or Not Given?",
      kicker: "Question type · Reading",
      topic: "Question types",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "A statement is **False** only when the passage gives information that makes it impossible. It is **Not Given** when the passage is simply silent, or when it gives information about something related but not the same thing." },
            { k: "p", text: "Ask one question: **If the statement were true, would the passage be wrong?** If yes, the answer is False. If the passage could still be right, the answer is Not Given." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "passage",
              id: "Passage 7.2",
              title: "Lights that never go out",
              paras: [
                { label: "A", text: "Artificial light at night has spread rapidly over the last century, and in many regions the night sky is now never fully dark. Ecologists have become increasingly concerned about its effects on wildlife, particularly on insects." },
                { label: "B", text: "Many night-flying insects are drawn to lights and circle them until they are exhausted or are caught by predators. Street lamps that give off white or blue light appear to attract more insects than those with a warmer, yellow light, and several towns have changed their lamps for this reason." },
                { label: "C", text: "Light also affects insects that are not drawn to it. Some species use the moon to find their way, and others need darkness to find a mate. Researchers have found that moths near lit roads visit fewer flowers, which may reduce the number of plants that are pollinated at night." },
                { label: "D", text: "Unlike many other environmental problems, light pollution can be reversed almost immediately. Switching off unnecessary lights, pointing lamps downwards and using timers would reduce the problem at little cost." },
              ],
            },
            {
              k: "table",
              head: ["Statement", "Answer", "Why"],
              rows: [
                ["Yellow lamps attract more insects than white lamps.", "FALSE", "The passage says the opposite: white or blue attract more."],
                ["Yellow lamps are cheaper to run than white lamps.", "NOT GIVEN", "Cost of different lamps is not compared."],
                ["All insects are attracted to artificial light.", "FALSE", "insects that are not drawn to it"],
                ["Moths near lit roads live shorter lives.", "NOT GIVEN", "They visit fewer flowers; lifespan is not mentioned."],
                ["Light pollution is expensive to reduce.", "FALSE", "at little cost"],
              ],
            },
            { k: "p", text: "Look at the pairs. Both lamp statements mention yellow lamps, but only the first can be checked against the passage. Both moth statements are about moths near roads, but only flowers are mentioned. Related is not the same as stated." },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Most wrong answers in this question type are Not Given statements answered False, because the reader thought the statement was unlikely. Unlikely is not the same as contradicted. A Band 9 reader keeps three boxes in mind, and puts a statement in False only when they can point to words that make it impossible." },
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
                ["FALSE: the statement seems unlikely.", "NOT GIVEN unless the passage contradicts it.", "Unlikely is not contradicted."],
                ["NOT GIVEN: the passage uses different words.", "Check for a paraphrase first.", "Paraphrase is the rule, not the exception."],
                ["TRUE: most of the statement matches.", "Every part must match.", "One wrong qualifier makes it False or Not Given."],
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
              id: "7.2",
              title: "False or Not Given?",
              instr: "Use Passage 7.2. Every statement is either FALSE or NOT GIVEN. Decide which, and give your reason.",
              items: [
                "Artificial light has spread slowly over the last century.",
                "Most towns have now changed their street lamps.",
                "Moths near lit roads visit more flowers than usual.",
                "Light pollution takes many years to reverse.",
                "Ecologists first noticed the problem in Europe.",
              ],
              answers: [
                "FALSE ({{has spread rapidly over the last century}})",
                "NOT GIVEN (only {{several towns have changed their lamps}}; nothing about most towns)",
                "FALSE ({{moths near lit roads visit fewer flowers}})",
                "FALSE ({{can be reversed almost immediately}})",
                "NOT GIVEN (no place or date is given for when ecologists noticed it)",
              ],
            },
          ],
        },
      ],
    },
  ],
};
