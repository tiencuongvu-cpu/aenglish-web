/** Reading book, Chapter 3: Scanning. */
import type { LangChapterBody } from "../types";

export const SCANNING: LangChapterBody = {
  kicker: "Part B · Core skills",
  intro: [
    "Scanning is looking for one thing: a name, a date, a number or a term that stands out on the page. It is the fastest way into a passage, and many questions give you something to scan for. But it has a limit: it finds the place, not the answer. Once you have found the place, you must stop scanning and read.",
  ],
  covers: [
    "What to scan for: names, numbers, dates, capitals, italics and technical terms.",
    "Choosing the best scan word from a question.",
    "Moving from scanning to close reading.",
  ],
  units: [
    {
      code: "R-04",
      title: "Finding the right place fast",
      kicker: "Scanning · Reading",
      topic: "Core skills",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "Some words cannot be paraphrased: names of people and places, dates, numbers, and technical terms. When a question contains one, it is your scan word. Move your eyes quickly down the passage looking only for its shape: a capital letter, a four-digit year, an italic term." },
            { k: "p", text: "If a question has no name or number, choose the most unusual content word in it, and think of one or two ways it might be paraphrased before you scan." },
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
                "Underline the scan word in the question: a name, a date, a number or a term.",
                "Use your skimming map to choose the paragraph to start in.",
                "Scan for the shape of the word, not its meaning.",
                "When you find it, stop. Read the whole sentence, and the sentences before and after it.",
                "Check whether the word appears again later: a name or date can occur more than once.",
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
              id: "Passage 3.1",
              title: "Light on the rock: the Eddystone lighthouses",
              paras: [
                { label: "A", text: "The Eddystone rocks lie about twenty kilometres south-west of Plymouth, on the south coast of England. For centuries they wrecked ships entering the harbour, and building a light on them was long considered impossible, because the rocks are almost entirely covered at high tide." },
                { label: "B", text: "The first lighthouse was built by Henry Winstanley, a designer with no experience of building at sea. Completed in 1698, his wooden tower was decorated rather than practical, and it lasted only five years: in 1703 it was destroyed in a great storm, while Winstanley himself was inside carrying out repairs." },
                { label: "C", text: "A second wooden tower, designed by John Rudyerd and finished in 1709, stood for almost half a century. It was not the sea that ended it but fire: in 1755 the lantern at the top caught light, and the tower burned down." },
                { label: "D", text: "The engineer John Smeaton took a new approach. He studied the shape of an oak tree, wide at the base and narrowing upwards, and built in stone rather than wood. Each granite block was cut to lock into its neighbours, so that the tower behaved as a single piece. Smeaton's tower was lit in 1759 and stood for over a hundred years." },
                { label: "E", text: "In the end it was the rock, not the tower, that failed. By the 1870s the sea had worn away the rock beneath, and a new lighthouse was built on a neighbouring rock. Smeaton's tower was taken down and rebuilt on land in Plymouth, where it can still be visited." },
              ],
            },
            {
              k: "table",
              head: ["Question", "Scan for", "Answer"],
              rows: [
                ["In which year was Winstanley's tower destroyed?", "Winstanley → 1703", "1703"],
                ["What destroyed Rudyerd's tower?", "Rudyerd", "fire"],
                ["What natural object did Smeaton study?", "Smeaton", "an oak tree"],
                ["Where was Smeaton's tower rebuilt?", "rebuilt (para E)", "on land in Plymouth"],
              ],
            },
            { k: "p", text: "Notice the first question. Winstanley appears in B, and so does 1698, the year the tower was completed. A reader who scans for a year and stops at the first one writes 1698. The scan finds the place; reading the sentence finds the answer." },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Band 9 readers scan to arrive, then slow down. The mistake that costs strong readers marks is staying in scanning mode after they have arrived: they see a number near the scan word and write it. In a passage full of dates, like Passage 3.1, every date is a possible distractor." },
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
                ["1698 (destroyed)", "1703", "1698 is when it was completed."],
                ["the sea (Rudyerd)", "fire", "It was not the sea that ended it."],
                ["Scanning for a common word like built.", "Scanning for a name, date or rare term.", "Common words appear everywhere."],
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
              id: "3.1",
              title: "Scan, then read",
              instr: "Use Passage 3.1. Write NO MORE THAN THREE WORDS AND/OR A NUMBER.",
              items: [
                "How far are the rocks from Plymouth?",
                "What was Winstanley doing when his tower was destroyed?",
                "What material did Smeaton use?",
                "What part of Rudyerd's tower caught fire?",
                "When had the sea worn away the rock?",
              ],
              answers: [
                "about twenty kilometres ({{about twenty kilometres south-west of Plymouth}})",
                "(carrying out) repairs ({{Winstanley himself was inside carrying out repairs}})",
                "granite / stone ({{Each granite block was cut to lock into its neighbours}})",
                "the lantern ({{the lantern at the top caught light}})",
                "by the 1870s ({{By the 1870s the sea had worn away the rock beneath}})",
              ],
            },
          ],
        },
      ],
    },
  ],
};
