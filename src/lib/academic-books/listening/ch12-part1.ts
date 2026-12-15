/** Listening book, Chapter 12: Part 1. */
import type { LangChapterBody } from "../types";

export const PART1: LangChapterBody = {
  kicker: "Part D · The four parts of the test",
  intro: [
    "Part 1 is a conversation between two people about an everyday arrangement: booking, renting, joining, enquiring. It is the easiest part, and Band 9 candidates expect to score 10 out of 10 here. Most lost marks in Part 1 are spelling, numbers and distractors, all covered in Parts A and B of this book.",
    "This chapter puts those skills together on a complete Part 1, with ten questions, and shows how to use the example at the start and the pause in the middle.",
  ],
  covers: [
    "The shape of Part 1: an example, two sections, a pause between them.",
    "Using the example to tune in to the voices and the topic.",
    "The ten typical answer types: names, numbers, dates, addresses, choices.",
    "A complete Part 1 with a full analysis.",
  ],
  units: [
    {
      code: "L-20",
      title: "Managing Part 1",
      kicker: "Part 1 · Listening",
      topic: "The four parts",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "Part 1 often begins with an example answer, already given on the paper. Use it to hear the speakers' voices and accents before any mark is at stake. There is usually a short pause halfway; use it to read the second half of the questions, not to worry about the first half." },
            { k: "p", text: "The answers are short and concrete, and the instruction is usually ONE WORD AND/OR A NUMBER. Every one of the traps from Chapters 2 and 4 appears: spelled names, corrected numbers, refused options and plurals." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "A complete Part 1",
          body: [
            {
              k: "script",
              id: "Recording 12.1",
              audio: "/academic-listening/rec-12-1.mp3",
              title: "Renting a flat",
              sub: "Part 1 · a letting agent and a student, Questions 1 to 10",
              lines: [
                { who: "Agent", text: "Good afternoon, Brightway Lettings." },
                { who: "Student", text: "Hello. I saw a two-bedroom flat on your website and I'd like some more information. It's on Carlton Street." },
                { who: "Agent", text: "Ah yes, number nine. Let me find it. Can I take your name first?" },
                { who: "Student", text: "Ana Duarte. That's D-U-A-R-T-E." },
                { who: "Agent", text: "Thanks, Ana. So the rent is eleven hundred pounds a month. That doesn't include gas and electricity, but water is included." },
                { who: "Student", text: "And is it furnished?" },
                { who: "Agent", text: "Partly. There's a sofa, beds and a table, but no desks, I'm afraid." },
                { who: "Student", text: "That's OK. What's the area like?" },
                { who: "Agent", text: "Very convenient. There's a supermarket on the corner, and the station is a ten-minute walk. Some people find the street a bit noisy at weekends because of the market." },
                { who: "Student", text: "Is there anywhere to keep a bike?" },
                { who: "Agent", text: "There's no garden, but there is a shed in the yard at the back that tenants share." },
                { who: "Student", text: "And when is it available?" },
                { who: "Agent", text: "The current tenants leave on the thirtieth of June, and we need a week for cleaning, so the seventh of July." },
                { who: "Student", text: "Could I see it this week?" },
                { who: "Agent", text: "I could do Wednesday at five thirty." },
                { who: "Student", text: "I've got a class until six on Wednesday. Is Thursday possible?" },
                { who: "Agent", text: "Thursday at four fifteen?" },
                { who: "Student", text: "Perfect." },
                { who: "Agent", text: "Lastly, we'll need a deposit equal to five weeks' rent, and a reference from either an employer or a previous landlord." },
                { who: "Student", text: "I can get one from my last landlord. Thank you." },
              ],
            },
            {
              k: "table",
              head: ["Question", "Answer", "Skill"],
              rows: [
                ["1 Address: __ Carlton Street", "9", "number"],
                ["2 Name: Ana __", "Duarte", "spelled name"],
                ["3 Rent per month: £__", "1,100 / 1100", "number said in hundreds"],
                ["4 Included in rent: __", "water", "gas and electricity are not included"],
                ["5 Furniture not provided: __", "desks", "plural"],
                ["6 Possible problem: __ at weekends", "noise", "paraphrase: noisy → noise"],
                ["7 Bikes can be kept in a __", "shed", "garden is a distractor"],
                ["8 Available from: __ July", "7 / 7th", "30 June is the distractor"],
                ["9 Viewing: Thursday at __", "4.15", "Wednesday is refused"],
                ["10 Reference from employer or previous __", "landlord", "word in the instruction"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Look at how many questions in Recording 12.1 contain a distractor: 4, 7, 8 and 9. Even in the easiest part, four marks out of ten depend on waiting for the final answer. Question 6 also needs the noun noise, because the gap is a noun: Possible problem: __ at weekends. A Band 9 listener catches both the meaning and the form." },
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
                ["noisy (Q6)", "noise", "The gap needs a noun."],
                ["30 June (Q8)", "7 July", "Cleaning adds a week."],
                ["5.30 (Q9)", "4.15", "Wednesday was refused."],
                ["desk (Q5)", "desks", "no desks: plural."],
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
              id: "12.1",
              title: "Second listening",
              instr: "Use Recording 12.1. Answer with ONE WORD AND/OR A NUMBER.",
              items: [
                "What is on the corner of the street?",
                "How many minutes is the walk to the station?",
                "Why is the street noisy at weekends? Because of the __.",
                "The deposit equals how many weeks' rent?",
              ],
              answers: [
                "supermarket ({{There's a supermarket on the corner}})",
                "10 ({{the station is a ten-minute walk}})",
                "market ({{because of the market}})",
                "5 ({{a deposit equal to five weeks' rent}})",
              ],
            },
          ],
        },
      ],
    },
  ],
};
