/** Listening book, Chapter 7: Form, note and table completion. */
import type { LangChapterBody } from "../types";

export const COMPLETION: LangChapterBody = {
  kicker: "Part C · Question types",
  intro: [
    "Completion tasks are the most common question type in IELTS Listening: almost every test has a form in Part 1, and most have notes or a table in Part 4. They test whether you can catch specific information and write it correctly.",
    "L-11 covers forms, which test names, numbers and everyday details in a conversation. L-12 covers notes and tables, which follow a talk or lecture and test key nouns, often with paraphrase around them.",
  ],
  covers: [
    "How a form is organised, and how the conversation follows it.",
    "Answers that are spelled out, corrected or repeated back.",
    "Notes: following headings and bullet points through a talk.",
    "Tables: reading across rows and down columns before you listen.",
    "Checking that each answer fits the grammar of its line.",
  ],
  units: [
    {
      code: "L-11",
      title: "Form completion",
      kicker: "Forms · Listening Part 1",
      topic: "Question types",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "A form records details: a name, an address, a date, a choice, a reason. The conversation moves through it in order, and the person filling in the form (a receptionist, an agent) often repeats or checks the answer. This repetition is your second chance, and it often contains a correction." },
            { k: "p", text: "Forms also test the details students do not expect to be asked: a postcode, a car registration, an email address. These are spelled out letter by letter and number by number, so the skill is writing at speed without stopping to think." },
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
                "Read the form's heading and every label: who is filling it in, and why?",
                "Predict each gap: a name, a number, a date, a noun.",
                "Listen for the repeat-back: so that's …, let me check …, can I just confirm ….",
                "Write spelled words letter by letter; write numbers as figures.",
                "At the end, read each line of the form as a sentence.",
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
              k: "script",
              id: "Recording 7.1",
              audio: "/academic-listening/rec-7-1.mp3",
              title: "Registering at a dental practice",
              sub: "Part 1 · a receptionist and a new patient",
              lines: [
                { who: "Receptionist", text: "Hello, Parkview Dental. How can I help?" },
                { who: "Patient", text: "Hi, I've just moved to the area and I'd like to register as a patient." },
                { who: "Receptionist", text: "Of course. What's your full name?" },
                { who: "Patient", text: "Daniel Okafor. Okafor is O-K-A-F-O-R." },
                { who: "Receptionist", text: "And your date of birth?" },
                { who: "Patient", text: "The twenty-third of November, nineteen ninety-eight." },
                { who: "Receptionist", text: "What's your new address?" },
                { who: "Patient", text: "Fourteen Elm Close, and the postcode is BH7 2QN." },
                { who: "Receptionist", text: "BH7 2QN. And a contact number?" },
                { who: "Patient", text: "It's oh-seven-seven-one-two, four-four-nine, eight-oh-three." },
                { who: "Receptionist", text: "Let me just read that back: oh-seven-seven-one-two, four-four-nine, eight-oh-three." },
                { who: "Patient", text: "That's right." },
                { who: "Receptionist", text: "Have you had any treatment in the last twelve months?" },
                { who: "Patient", text: "Just a check-up, about a year and a half ago, so not really." },
                { who: "Receptionist", text: "And is there anything we should know about? Any allergies, for example?" },
                { who: "Patient", text: "Yes, I'm allergic to penicillin." },
                { who: "Receptionist", text: "Thank you. The first appointment we have is Thursday at ten, or Friday at two." },
                { who: "Patient", text: "Thursday's difficult because of work. I'll take Friday." },
              ],
            },
            {
              k: "table",
              head: ["Form line", "Answer", "Note"],
              rows: [
                ["Surname", "Okafor", "spelled out"],
                ["Date of birth", "23 November 1998", "any clear date format"],
                ["Postcode", "BH7 2QN", "letters and numbers exactly"],
                ["Phone", "07712 449803", "read back for checking"],
                ["Treatment in last 12 months", "none / no", "the check-up was 18 months ago"],
                ["Allergy", "penicillin", "a word to know how to spell"],
                ["First appointment", "Friday, 2 (p.m.)", "Thursday at ten is refused"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "A Band 9 listener writes the treatment answer as none because they heard the time: a year and a half ago is outside the last twelve months. A Band 7 listener hears check-up and writes it. Forms test small facts, but they still test understanding." },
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
                ["BH72QN with one letter wrong", "BH7 2QN copied exactly", "Postcodes and codes must be exact."],
                ["check-up (treatment in last 12 months)", "none", "Check the time limit in the question."],
                ["Thursday, 10", "Friday, 2", "Thursday is refused."],
                ["penicilin", "penicillin", "Medical words appear in Part 1 forms."],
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
              id: "Recording 7.2",
              audio: "/academic-listening/rec-7-2.mp3",
              title: "Hiring a van",
              sub: "Part 1 · a hire company agent and a customer",
              lines: [
                { who: "Agent", text: "So it's for moving house. Which size of van were you thinking of?" },
                { who: "Customer", text: "I was going to get the small one, but I've got a sofa and a fridge, so probably the medium." },
                { who: "Agent", text: "Good idea. And when do you need it?" },
                { who: "Customer", text: "From Saturday morning until Sunday evening." },
                { who: "Agent", text: "That's a weekend rate, then: ninety-five pounds, including insurance." },
                { who: "Customer", text: "Do I need to bring anything when I collect it?" },
                { who: "Agent", text: "Your driving licence, and a bank card for the deposit. And can I take your email?" },
                { who: "Customer", text: "It's sara dot whitfield at mailbox dot com. Whitfield is W-H-I-T-F-I-E-L-D." },
              ],
            },
            {
              k: "exercise",
              id: "7.1",
              title: "Van hire form",
              instr: "Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.",
              items: [
                "Van size: __",
                "Hire period: Saturday to __",
                "Price (with insurance): £__",
                "Bring: driving licence and a bank __",
                "Email: sara.__@mailbox.com",
              ],
              answers: [
                "medium ({{probably the medium}}; small is the distractor)",
                "Sunday ({{until Sunday evening}})",
                "95 ({{ninety-five pounds, including insurance}})",
                "card ({{a bank card for the deposit}})",
                "whitfield ({{W-H-I-T-F-I-E-L-D}})",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "L-12",
      title: "Note and table completion",
      kicker: "Notes and tables · Listening Parts 2 to 4",
      topic: "Question types",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "Notes and tables summarise a talk. The headings follow the speaker's structure, so read them as a map of the recording. In a table, read both ways: the column heading tells you the type of answer (a date, a material, a problem), and the row tells you which part of the talk it comes in." },
            { k: "p", text: "The words in the notes are a summary, so they paraphrase the speaker (L-09). The answer itself, though, is a word you hear, usually a noun, and usually one or two words." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "script",
              id: "Recording 7.3",
              audio: "/academic-listening/rec-7-3.mp3",
              title: "Traditional building materials",
              sub: "Part 4 · a lecture",
              lines: [
                { who: "Lecturer", text: "In this session we'll compare three traditional building materials and why architects are returning to them." },
                { who: "Lecturer", text: "Let's start with rammed earth. Walls are made by pressing damp soil into a frame, layer by layer. The great advantage is thermal mass: the thick walls absorb heat during the day and release it slowly at night. The main drawback is that the walls must be protected from heavy rain, usually with a wide roof." },
                { who: "Lecturer", text: "Next, bamboo. It grows extremely fast, some species by almost a metre a day, so it is highly renewable. It's also remarkably strong for its weight. Its weakness is insects: untreated bamboo can be destroyed by beetles within a few years, so it is normally treated with a natural salt solution." },
                { who: "Lecturer", text: "Finally, lime plaster. Unlike modern cement, it lets moisture pass through the wall, which reduces problems with damp. It's slow to harden, though, which is why builders today often find it frustrating to work with." },
              ],
            },
            {
              k: "table",
              head: ["Material", "Advantage", "Problem", "Solution"],
              rows: [
                ["Rammed earth", "thermal mass (stores heat)", "damage from **rain**", "a wide roof"],
                ["Bamboo", "renewable; strong for its **weight**", "**insects** / beetles", "treatment with **salt**"],
                ["Lime plaster", "lets **moisture** through", "slow to **harden**", "–"],
              ],
            },
            { k: "p", text: "The words in bold are the answers. Notice that the table's column headings (advantage, problem) are never said: the speaker says the great advantage, the main drawback, its weakness, though. These are the signposts that tell you which column you are in." },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "In Part 4 notes, the answers are often less common nouns (thermal mass, moisture, beetles). Band 9 listeners know that if a word is unfamiliar, they should write what they hear using normal English spelling patterns, then check it against the rest of the sentence. A sensible spelling of a heard word scores; a blank never does." },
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
                ["Reading only down the table.", "Reading across each row too.", "Rows follow the talk."],
                ["Writing a whole phrase: protected from heavy rain.", "Writing the word the gap needs: rain.", "Check the word limit."],
                ["Waiting for the word problem.", "Listening for drawback, weakness, though.", "Column headings are paraphrased."],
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
              title: "Lecture notes",
              instr: "Use Recording 7.3. Complete the notes. Write ONE WORD ONLY for each answer.",
              items: [
                "Rammed earth walls are made from damp __.",
                "Thick walls release stored heat at __.",
                "Some bamboo grows by almost a __ a day.",
                "Lime plaster reduces problems with __.",
                "Modern builders often find lime plaster __.",
              ],
              answers: [
                "soil ({{pressing damp soil into a frame}})",
                "night ({{release it slowly at night}})",
                "metre ({{by almost a metre a day}})",
                "damp ({{which reduces problems with damp}})",
                "frustrating ({{often find it frustrating to work with}})",
              ],
            },
          ],
        },
      ],
    },
  ],
};
