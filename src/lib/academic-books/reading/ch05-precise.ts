/** Reading book, Chapter 5: Reading sentences precisely. */
import type { LangChapterBody } from "../types";

export const PRECISE: LangChapterBody = {
  kicker: "Part B · Core skills",
  intro: [
    "Once you have found the right sentence, the answer usually depends on a few small words: some or all, may or will, not yet or never, more than or as much as. These are the words a Band 7 reader passes over and a Band 9 reader stops at.",
    "This chapter collects the small words that change answers, and shows how question writers build wrong options by changing just one of them.",
  ],
  covers: [
    "Quantifiers and qualifiers: some, most, all, a few, only.",
    "Certainty: may, could, is likely to, will, has been shown.",
    "Time and negatives: not yet, no longer, until, never.",
    "Comparisons: more than, as much as, the most, less likely.",
    "Reference words: this, these, such, the former.",
  ],
  units: [
    {
      code: "R-06",
      title: "Small words that change the answer",
      kicker: "Precise reading · Reading",
      topic: "Core skills",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            {
              k: "table",
              head: ["Group", "Words to stop at", "How a wrong option changes them"],
              rows: [
                ["Quantity", "some, many, most, all, a few, only", "some → all; a few → many"],
                ["Certainty", "may, might, could, is likely, will, proves", "may improve → improves"],
                ["Time", "not yet, no longer, until, since, still", "not yet → never; no longer → never"],
                ["Comparison", "more than, as … as, the most, fewer", "more than half → most of all"],
                ["Reference", "this, these, such, the former, the latter", "this refers to the previous sentence, not the next"],
              ],
            },
            { k: "p", text: "When you have found the sentence that answers a question, read it twice: once for meaning and once for these words. Then compare them with the question, word by word." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "passage",
              id: "Passage 5.1",
              title: "The four-day week",
              paras: [
                { label: "A", text: "The idea of a four-day working week, with no loss of pay, has moved from the margins to the mainstream. Several countries have run trials, and a number of companies have kept the shorter week after their trial ended." },
                { label: "B", text: "Supporters argue that staff who work fewer days are more rested and therefore more productive. In some trials, managers reported that output stayed roughly the same, and staff reported lower stress. However, most trials have been short, often lasting six months or less, and it is not yet clear whether the benefits last." },
                { label: "C", text: "The model also suits some sectors far better than others. In offices, work can often be reorganised; in hospitals, schools and shops, where someone must be present, a shorter week usually means hiring more staff. This is why few public services have adopted it." },
                { label: "D", text: "Critics add that the companies taking part in trials were volunteers, and may have been those most likely to succeed. Until trials include a wider range of organisations, they argue, the results cannot be applied to the economy as a whole." },
              ],
            },
            {
              k: "table",
              head: ["Statement", "Answer", "The small words"],
              rows: [
                ["All companies returned to a five-day week after their trials.", "False", "a number of companies have kept the shorter week"],
                ["In every trial, output increased.", "False", "In some trials … output stayed roughly the same"],
                ["The long-term benefits have been proved.", "False", "it is not yet clear whether the benefits last"],
                ["Few public services use a four-day week.", "True", "few public services have adopted it"],
                ["The companies in trials may not be typical.", "True", "may have been those most likely to succeed"],
              ],
            },
            { k: "p", text: "In C, the reference word This points back to the previous sentence: public services rarely adopt the model because they would have to hire more staff. A question asking why few public services use it is answered by the sentence before This, not after it." },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Band 9 readers treat every quantifier and modal verb as part of the meaning, because the question writer did. Notice also that the same small words are what make Band 9 writing precise: the hedging language in Academic IELTS Grammar (Chapter 4 on modal verbs and Chapter 23 on hedging a position) is exactly what you are reading for here." },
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
                ["not yet clear → the benefits do not last (True).", "Not Given or False, depending on the statement.", "not yet clear means unknown, not disproved."],
                ["few → none.", "few means a small number.", "Few public services is not no public services."],
                ["may have been → were.", "may expresses possibility.", "A possibility is not a fact."],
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
              id: "5.1",
              title: "Stop at the small words",
              instr: "Use Passage 5.1. Write TRUE, FALSE or NOT GIVEN, then copy the words that decide it.",
              items: [
                "Most trials of the four-day week have lasted longer than a year.",
                "Staff in some trials said they felt less stressed.",
                "Hospitals usually need more staff to run a four-day week.",
                "The critics believe the trial results already apply to the whole economy.",
                "Pay was reduced for staff in the trials.",
              ],
              answers: [
                "FALSE ({{most trials have been short, often lasting six months or less}})",
                "TRUE ({{staff reported lower stress}})",
                "TRUE ({{a shorter week usually means hiring more staff}})",
                "FALSE ({{Until trials include a wider range of organisations}} … {{the results cannot be applied to the economy as a whole}})",
                "FALSE ({{with no loss of pay}})",
              ],
            },
          ],
        },
      ],
    },
  ],
};
