/** Reading book, Chapter 2: Skimming for structure. */
import type { LangChapterBody } from "../types";

export const SKIMMING: LangChapterBody = {
  kicker: "Part B · Core skills",
  intro: [
    "Most students begin a passage at the first word and read to the last, then start the questions. By the time they reach Question 10 they have forgotten where anything was. Band 9 readers do something different: in two or three minutes they find out what each paragraph is for, and only then read closely, in the places the questions point to.",
    "This chapter teaches that first fast reading. You are not reading for detail, and you are not trying to understand every word. You are building a map.",
  ],
  covers: [
    "What skimming is, and what it is not.",
    "Topic sentences, first and last sentences, and paragraph functions.",
    "Making a one-line map of a passage in three minutes.",
  ],
  units: [
    {
      code: "R-03",
      title: "Reading for the shape of a passage",
      kicker: "Skimming · Reading",
      topic: "Core skills",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Give yourself ninety seconds. Read only the **first sentence** of each paragraph in Passage 2.1 below, and write two or three words for what each paragraph is about. Then compare your notes with the map in the worked example." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "In academic writing, most paragraphs say what they are about near the start. The first sentence (the topic sentence) usually gives the main idea, and the rest gives examples, reasons or evidence. So reading the first sentence, and sometimes the last, of every paragraph tells you most of what the passage does." },
            { k: "p", text: "Paragraphs also have **functions**: they introduce, describe a problem, give a cause, report research, present an objection, propose a solution, or conclude. When you know the function of each paragraph, you know where to look. A question about a criticism goes to the paragraph that criticises; a question about results goes to the paragraph that reports research." },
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
                "Read the title and any subtitle: they name the topic and often the angle.",
                "Read the first sentence of each paragraph, and the last sentence of the first and final paragraphs.",
                "Beside each paragraph, write two to four words: its topic and its function (cause, research, problem, view).",
                "Notice the words that signal a turn: however, yet, but, in contrast, critics argue.",
                "Stop after three minutes, even if you feel you have not understood. The questions will send you back.",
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
              id: "Passage 2.1",
              title: "The rise and fall of the standing desk",
              paras: [
                { label: "A", text: "Few pieces of office furniture have moved from fashion to doubt as quickly as the standing desk. Within a decade it went from a rarity to a common sight in offices, promoted as a simple answer to the health risks of sitting all day." },
                { label: "B", text: "The enthusiasm had its roots in research on sedentary behaviour. Studies in the second half of the twentieth century had compared workers who sat all day with those whose jobs kept them on their feet, and found differences in heart health. Later work linked long periods of sitting with a range of problems, and the message that sitting was harmful spread quickly through newspapers and advertising." },
                { label: "C", text: "Yet standing all day turned out to be no simple cure. Researchers studying workers who stand for long hours, such as shop assistants, have reported problems of their own, including pain in the legs and lower back. Standing, it seems, is not the opposite of sitting; it is simply a different way of staying still." },
                { label: "D", text: "There was also the question of whether people used the desks at all. Several studies that followed office workers found that, after the first few weeks, many returned to sitting for most of the day, and the expensive desks stayed in their lowest position." },
                { label: "E", text: "Most researchers now argue that the real problem is not sitting but not moving. Their advice is to change position often, to walk during the day, and to treat the standing desk as one tool among several rather than as a solution in itself." },
              ],
            },
            {
              k: "table",
              head: ["Para", "First sentence says", "Function"],
              rows: [
                ["A", "The standing desk went from fashion to doubt.", "Introduction: topic and angle"],
                ["B", "Enthusiasm came from research on sitting.", "Cause / background"],
                ["C", "Standing all day is no simple cure.", "Problem 1 (turn: Yet)"],
                ["D", "Did people use the desks?", "Problem 2"],
                ["E", "The real problem is not moving.", "Current view / conclusion"],
              ],
            },
            { k: "p", text: "With this map, a question such as Why did standing desks become popular? goes straight to B, and Which paragraph mentions workers who stopped using their desks? goes straight to D. You have not yet read a single paragraph in full." },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Skimming is not about speed for its own sake. It is about knowing where every answer must be before you look for it. A Band 9 reader spends two or three minutes on the map and saves ten later, because every question after that is a short, exact search instead of a long reread." },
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
                ["Stopping at every unknown word while skimming.", "Ignoring unknown words until a question needs them.", "Skimming is for structure, not vocabulary."],
                ["Taking the first sentence as the whole story.", "Checking for a turn later in the paragraph: yet, however.", "Some paragraphs change direction."],
                ["Skimming for ten minutes.", "Stopping at three, map or no map.", "The questions will send you back."],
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
              id: "2.1",
              title: "Use your map",
              instr: "Use Passage 2.1. Which paragraph (A–E) does each question send you to? Then copy the words that answer it.",
              items: [
                "Which kind of worker has reported leg and back pain?",
                "What do most researchers now see as the real problem?",
                "Where did the message that sitting was harmful spread?",
                "What happened to many desks after a few weeks?",
              ],
              answers: [
                "C ({{shop assistants}})",
                "E ({{the real problem is not sitting but not moving}})",
                "B ({{spread quickly through newspapers and advertising}})",
                "D ({{the expensive desks stayed in their lowest position}})",
              ],
            },
          ],
        },
      ],
    },
  ],
};
