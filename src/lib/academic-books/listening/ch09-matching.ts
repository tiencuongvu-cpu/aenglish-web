/** Listening book, Chapter 9: Matching. */
import type { LangChapterBody } from "../types";

export const MATCHING: LangChapterBody = {
  kicker: "Part C · Question types",
  intro: [
    "In a matching task you have a numbered list (people, places, days, items) and a box of options (A to F or more). The numbered questions come in order; the options do not. Some options are not used, and sometimes one option is used more than once.",
    "Matching is hard because you must keep the whole box in your head while you listen. The method in this chapter reduces the box to a few key words and shows how to deal with an answer that comes before its question's name is said.",
  ],
  covers: [
    "Reading the box first and reducing each option to a key word.",
    "Listening for the numbered item, then the option.",
    "Paraphrase of the options: a feature is described, not named.",
    "Options that are mentioned for the wrong item.",
  ],
  units: [
    {
      code: "L-15",
      title: "Matching features and options",
      kicker: "Matching · Listening",
      topic: "Question types",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "Read the box first, not the questions. Underline one key word in each option and think of a paraphrase: suitable for families → children, kids; needs booking → reserve, in advance. Then read the numbered items: these are the names you will hear, in order." },
            { k: "p", text: "While you listen, wait for each numbered item, then match what is said about it to an option. The speaker may mention two or three options for the same item before settling on one, exactly as with distractors (L-08)." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "script",
              id: "Recording 9.1",
              audio: "/academic-listening/rec-9-1.mp3",
              title: "Day trips from the city",
              sub: "Part 2 · a tourist information officer",
              lines: [
                { who: "Officer", text: "Let me run through our most popular day trips. First, Harrow Castle. It's a wonderful ruin, and you can climb the tower, but there are over two hundred steps, so it isn't suitable for anyone with walking difficulties." },
                { who: "Officer", text: "Next, the Mill Valley nature reserve. You can just turn up, but the guided bird walks fill up fast, so you'll need to book those at least a week ahead." },
                { who: "Officer", text: "The Glass Museum in Norbury is the one I'd recommend if you have children with you. There are hands-on workshops where they can make their own glass decorations." },
                { who: "Officer", text: "And finally, Port Selby. Most people go for the seafood, but what really makes it special is the old harbour at sunset. Do check the weather, though, because the coastal road closes in strong winds." },
              ],
            },
            { k: "p", text: "Options: **A** good for families **B** must be reserved in advance **C** may be closed in bad weather **D** not accessible to everyone **E** free entry" },
            {
              k: "table",
              head: ["Place", "What is said", "Option"],
              rows: [
                ["Harrow Castle", "isn't suitable for anyone with walking difficulties", "D"],
                ["Mill Valley", "you'll need to book those at least a week ahead", "B"],
                ["Glass Museum", "the one I'd recommend if you have children with you", "A"],
                ["Port Selby", "the coastal road closes in strong winds", "C"],
              ],
            },
            { k: "p", text: "E is not used. Notice that Mill Valley also says you can just turn up: that sounds like no booking, but the speaker goes on to the guided walks, which do need booking. Listen to the end of each item." },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "None of the options in Recording 9.1 is said in its own words. Not accessible to everyone becomes over two hundred steps … walking difficulties; may be closed in bad weather becomes the coastal road closes in strong winds. Matching is a paraphrase test with a memory load on top. Band 9 listeners prepare the paraphrases before the recording starts, so they only have to recognise them." },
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
                ["Reading the box for the first time while listening.", "Studying the box before the recording.", "There is no time to read six options per answer."],
                ["Matching the first option you hear.", "Listening to the end of each item.", "you can just turn up … but you'll need to book."],
                ["Assuming every option is used once.", "Expecting spare options.", "E is never used."],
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
              k: "script",
              id: "Recording 9.2",
              audio: "/academic-listening/rec-9-2.mp3",
              title: "Choosing a dissertation supervisor",
              sub: "Part 3 · two students",
              lines: [
                { who: "Kim", text: "Have you decided on a supervisor? I've heard Dr Patel is brilliant on research methods, but she's very hard to get hold of. She's on sabbatical half the year." },
                { who: "Leo", text: "What about Professor Grant?" },
                { who: "Kim", text: "He's always available, but people say his comments are quite general. You don't get much detailed feedback." },
                { who: "Leo", text: "I spoke to Dr Moreno last week. She knows a huge amount about urban transport, which is exactly my topic." },
                { who: "Kim", text: "And Dr Clarke? Someone told me he sets very strict deadlines." },
                { who: "Leo", text: "That's true, but I think I need that, to be honest." },
              ],
            },
            {
              k: "exercise",
              id: "9.1",
              title: "Match the supervisors",
              instr: "Use Recording 9.2. What is said about each supervisor? Choose from A to F. A expert in Leo's topic B often away C strong on research methods D gives little detailed feedback E insists on deadlines F has too many students. (One supervisor has two possible features; choose the one that is about availability.)",
              items: ["Dr Patel", "Professor Grant", "Dr Moreno", "Dr Clarke"],
              answers: [
                "B ({{she's very hard to get hold of}}). C is also true of her, but the question asks about availability.",
                "D ({{You don't get much detailed feedback.}})",
                "A ({{which is exactly my topic}})",
                "E ({{he sets very strict deadlines}})",
              ],
            },
          ],
        },
      ],
    },
  ],
};
