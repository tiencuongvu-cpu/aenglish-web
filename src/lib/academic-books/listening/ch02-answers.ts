/** Listening book, Chapter 2: Getting the answer onto the page. */
import type { LangChapterBody } from "../types";

export const ANSWERS: LangChapterBody = {
  kicker: "Part A · The test and Band 9",
  intro: [
    "At Band 8 and above, more marks are lost between the ear and the answer sheet than anywhere else. A word is heard and misspelled; a plural loses its -s; a three-word answer goes into a two-word gap; a price is written with the wrong number of zeros. None of these is a listening problem, and all of them are marked wrong.",
    "L-03 covers spelling, plurals and word limits. L-04 covers the numbers that the recordings love: dates, times, prices, phone numbers and measurements, including the ones that are said and then corrected.",
  ],
  covers: [
    "How the instructions limit your answer: ONE WORD ONLY, NO MORE THAN TWO WORDS AND/OR A NUMBER.",
    "What counts as one word: numbers, hyphenated words and compound nouns.",
    "Plurals: hearing the ending, and using the grammar of the gap.",
    "Spelling rules for the words most often misspelled in answers.",
    "Letters spelled out loud, and the letters Vietnamese learners confuse.",
    "Dates, times, prices, phone numbers and measurements, and how to write them.",
  ],
  units: [
    {
      code: "L-03",
      title: "Spelling, plurals and word limits",
      kicker: "Writing the answer · Listening",
      topic: "Answers",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "The instruction says **NO MORE THAN TWO WORDS**. The speaker says: “You'll need to bring a waterproof jacket.” The gap is: Bring a __. Which answers are marked right? **(a)** waterproof jacket **(b)** a waterproof jacket **(c)** jacket **(d)** waterproof jackets" },
            { k: "p", text: "Only **(a)**. (b) is three words, because a counts; (c) loses the meaning the gap needs (any jacket will not do), and (d) is plural when the speaker said a jacket. One heard answer, four ways to write it, one mark." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "**Word limits.** The instruction tells you the maximum, not the target. If it says NO MORE THAN TWO WORDS, a one-word answer is fine if it is complete. A number written in figures (25, 1990, 7.30) counts as a number, not a word. A hyphenated word (part-time, well-known) counts as one word. Articles (a, the) count, so leave them out unless the gap needs them." },
            { k: "p", text: "**Plurals.** Two clues tell you singular or plural: the ending you hear, and the grammar around the gap. many __, several __, a range of __, two __ all need a plural; a __, one __, each __ need a singular. In fast speech the final -s is quiet, so the grammar of the gap is often the safer guide." },
            { k: "p", text: "**Spelling.** British and American spellings are both accepted (centre and center, colour and color), and capital letters do not matter. Anything else misspelled is wrong. Names and unusual words are usually spelled out for you; common words are not, and these are the ones students misspell." },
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
                "Before the recording, underline the word limit and read the words around each gap: a / an / many / two tell you singular or plural; a, the or a preposition tell you a noun is coming.",
                "While you listen, write quickly in any form you like, then move on.",
                "In transfer or check time, copy each answer letter by letter, check the word limit, the ending and the spelling, and read it back into the sentence.",
                "If a word is spelled out, write each letter as it comes. Do not try to remember the whole word first.",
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
              id: "Recording 2.1",
              audio: "/academic-listening/rec-2-1.mp3",
              title: "A walking holiday",
              sub: "Part 2 style · a tour leader",
              lines: [
                { who: "Guide", text: "Welcome, everyone, to the information evening for our Lake District walking week. I'll start with what to pack. The weather in the hills changes quickly, so the one thing you must bring is a waterproof jacket, even if the forecast is good." },
                { who: "Guide", text: "You'll also need comfortable boots. Please don't buy new ones for the trip: boots that haven't been worn in cause more problems than anything else." },
                { who: "Guide", text: "On the first evening there's a talk by a local expert on the history of the area. And on Wednesday, if you're interested, you can join a photography workshop at the guesthouse." },
                { who: "Guide", text: "The walks are between eight and fifteen kilometres a day. We've chosen routes that pass several waterfalls, and the longest walk, on Thursday, finishes at a famous viewpoint above the lake." },
                { who: "Guide", text: "Finally, our guesthouse is called Fellside. That's F-E-double L-S-I-D-E." },
              ],
            },
            { k: "p", text: "Questions: **(1)** Bring a __. **(2)** Do not bring __ boots. **(3)** Wednesday: a __ workshop. **(4)** Routes pass several __. **(5)** Name of guesthouse: __. (NO MORE THAN TWO WORDS)" },
            {
              k: "table",
              head: ["Q", "Answer", "Why"],
              rows: [
                ["1", "waterproof jacket", "Two words; a is already in the gap."],
                ["2", "new", "One word is enough: the speaker says don't buy new ones."],
                ["3", "photography", "The noun before workshop. Not photographic or photograph."],
                ["4", "waterfalls", "several needs a plural; listen for the -s."],
                ["5", "Fellside", "Spelled out: double L means LL."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "A Band 9 listener treats the gap as a sentence to complete, not a box to fill. After writing waterfalls, they read the line again: “Routes pass several waterfalls.” It sounds right, so it stays. A Band 7 listener writes waterfall because that is the word they remember, and never reads the sentence back." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Words often misspelled in answers",
          body: [
            {
              k: "table",
              head: ["Topic", "Words to learn to spell"],
              rows: [
                ["Places", "library, museum, theatre, restaurant, laboratory, accommodation, environment, government"],
                ["Study", "lecture, assignment, research, questionnaire, schedule, reference, separate, necessary"],
                ["Everyday", "Wednesday, February, receipt, equipment, temperature, vegetable, comfortable, business"],
                ["Travel", "luggage, passport, guesthouse, souvenir, colleague, itinerary, available, insurance"],
              ],
            },
            { k: "p", text: "Appendix B has two hundred more, grouped by topic. The Vocabulary book's topic chapters (Part D) give the meaning and use of many of them." },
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
                ["a waterproof jacket (limit: two words)", "waterproof jacket", "a counts as a word."],
                ["several waterfall", "several waterfalls", "several needs a plural."],
                ["Felside", "Fellside", "double L = two Ls."],
                ["acommodation, accomodation", "accommodation", "Double c and double m."],
                ["Wenesday, Febuary", "Wednesday, February", "The letters you do not hear clearly."],
                ["G for J, E for I", "Learn the letter names: G = /dʒiː/, J = /dʒeɪ/, E = /iː/, I = /aɪ/", "The pairs Vietnamese learners mix up most."],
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
              title: "Right or wrong?",
              instr: "Use Recording 2.1. The limit is NO MORE THAN TWO WORDS. Is each answer marked right or wrong? Give the reason.",
              items: [
                "Bring a: a waterproof jacket",
                "Do not bring: new",
                "Wednesday: a photographic workshop",
                "The first evening: a talk about local __ (answer: history)",
                "The longest walk finishes at a famous: view point",
              ],
              answers: [
                "Wrong: three words, and a is already in the gap.",
                "Right: {{Please don't buy new ones for the trip}}.",
                "Wrong: the speaker said {{a photography workshop}}; photographic changes the word.",
                "Right: {{a talk by a local expert on the history of the area}}.",
                "Wrong: the word is one word, viewpoint ({{finishes at a famous viewpoint above the lake}}).",
              ],
            },
          ],
        },
      ],
    },
    {
      code: "L-04",
      title: "Numbers, dates, times and prices",
      kicker: "Numbers · Listening",
      topic: "Answers",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Write what you hear: “thirteen”, “thirty”, “two thousand and fifteen”, “a quarter to eight”, “oh-seven-double-four”. Then check: 13, 30, 2015, 7.45, 0744." },
            { k: "p", text: "The pair that costs most marks is **-teen and -ty**. In thirteen the stress is on the end (thir-TEEN) and the t is clear; in thirty the stress is at the start (THIR-ty) and the t is soft, often like a quick d." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "Recordings use numbers in predictable ways. **Prices** are often given twice: a full price and a reduced one, or last year's and this year's. **Dates and times** are often offered, refused and changed. **Phone numbers** use oh for zero and double for repeated digits. **Measurements** come with units (kilometres, square metres, per cent) that you may need to include." },
            { k: "p", text: "Write numbers as figures: 25 is quicker and safer than twenty-five, and counts as a number, not a word. Write dates in any clear form (8 March, March 8, 8th March); write times as 7.45 or 7:45. Include a unit only if the gap does not already have it." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "Worked example",
          body: [
            {
              k: "script",
              id: "Recording 2.2",
              audio: "/academic-listening/rec-2-2.mp3",
              title: "Booking a language course",
              sub: "Part 1 style · a course adviser and a student",
              lines: [
                { who: "Adviser", text: "So the evening course runs for ten weeks. It starts on the fourteenth of September, not the fourth as it says on our old leaflet." },
                { who: "Student", text: "And what time are the classes?" },
                { who: "Adviser", text: "They used to start at six thirty, but this term they start at a quarter to seven, to give people time to get here from work." },
                { who: "Student", text: "And the fee?" },
                { who: "Adviser", text: "The full fee is two hundred and sixty pounds, but students get fifteen per cent off, so you'd pay two hundred and twenty-one." },
                { who: "Student", text: "Great. Can I give you my number in case anything changes?" },
                { who: "Adviser", text: "Please." },
                { who: "Student", text: "It's oh-seven-nine-double-three, five-eight-four, one-six-oh." },
                { who: "Adviser", text: "Oh-seven-nine-three-three, five-eight-four, one-six-oh. Thank you." },
                { who: "Student", text: "And how big are the classes?" },
                { who: "Adviser", text: "We never have more than sixteen. Last term one group was only thirteen." },
              ],
            },
            {
              k: "table",
              head: ["Question", "Answer", "The trap"],
              rows: [
                ["Start date", "14 September", "the fourth is the old, wrong date"],
                ["Class time", "6.45 / 6:45", "six thirty is the old time"],
                ["Fee for students", "£221", "£260 is the full fee"],
                ["Phone number", "07933 584160", "double three = 33; oh = 0"],
                ["Maximum class size", "16", "thirteen was one group last term"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Every number in Recording 2.2 has a twin: an old date, an old time, a full price, a smaller class. The recording is designed so that the first number you hear is not the answer. A Band 9 listener writes the first number lightly and keeps listening for words like not, used to, but, this term, so you'd pay. These words announce the real answer." },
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
                ["30 (heard thirteen)", "13", "Stress at the end: thir-TEEN."],
                ["07933584160 written as 0793584160", "07933 584160", "double three is two digits."],
                ["260 (fee for students)", "221", "Wait for the final price."],
                ["6.30", "6.45", "used to signals the old time."],
                ["£221 pounds", "£221 or 221 pounds", "Do not write the unit twice."],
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
              id: "Recording 2.3",
              audio: "/academic-listening/rec-2-3.mp3",
              title: "Renting a bicycle",
              sub: "Part 1 style · a shop assistant and a customer",
              lines: [
                { who: "Assistant", text: "A day's hire is twelve pounds fifty, or you can have it for the week for forty pounds." },
                { who: "Customer", text: "I'm here until Sunday, so the week is better." },
                { who: "Assistant", text: "Fine. We'll need a deposit of fifty pounds, which you get back when you return the bike." },
                { who: "Customer", text: "When do you close?" },
                { who: "Assistant", text: "Normally at half past five, but in August we stay open until seven." },
                { who: "Customer", text: "And how far is it to the beach from here?" },
                { who: "Assistant", text: "About nineteen kilometres. Some people think it's ninety, the way they complain about the hill!" },
              ],
            },
            {
              k: "exercise",
              id: "2.2",
              title: "Numbers",
              instr: "Use Recording 2.3. It is August. Write a number for each answer.",
              items: [
                "Cost of a week's hire: £__",
                "Deposit: £__",
                "Closing time in August: __",
                "Distance to the beach: __ km",
              ],
              answers: [
                "40 ({{for the week for forty pounds}}; the customer chooses the week)",
                "50 ({{a deposit of fifty pounds}})",
                "7 / 7.00 ({{in August we stay open until seven}}; 5.30 is the normal time)",
                "19 ({{About nineteen kilometres}}; ninety is a joke)",
              ],
            },
          ],
        },
      ],
    },
  ],
};
