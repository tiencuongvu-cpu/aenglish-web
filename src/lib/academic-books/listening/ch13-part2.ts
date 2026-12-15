/** Listening book, Chapter 13: Part 2. */
import type { LangChapterBody } from "../types";

export const PART2: LangChapterBody = {
  kicker: "Part D · The four parts of the test",
  intro: [
    "Part 2 is a talk by one speaker on a social or practical subject: a guided tour, a radio announcement, a talk about a local facility or event. With no second speaker, there are no repeat-backs and no questions to slow things down, and the speaker often moves through information quickly.",
    "The question types change too: multiple choice, matching and map labelling are common. This chapter shows how to follow one speaker through two different question sets.",
  ],
  covers: [
    "Following a single speaker: signposts and lists.",
    "Switching question types halfway through.",
    "A complete Part 2 with multiple choice and matching.",
  ],
  units: [
    {
      code: "L-21",
      title: "Managing Part 2",
      kicker: "Part 2 · Listening",
      topic: "The four parts",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "Part 2 usually has two question sets, for example five multiple-choice questions and then five matching or map questions. Read the first set carefully before the talk begins, and glance at the instructions of the second set so you know when it starts. The speaker will signal the change: Now I'd like to tell you about …, Let me show you on the map …." },
            { k: "p", text: "In a talk, lists are common: three facilities, four events, five rules. Number each item mentally as it is mentioned, and you will always know where you are." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "A complete Part 2",
          body: [
            {
              k: "script",
              id: "Recording 13.1",
              audio: "/academic-listening/rec-13-1.mp3",
              title: "The Riverside Arts Festival",
              sub: "Part 2 · a festival organiser on local radio, Questions 11 to 16",
              lines: [
                { who: "Organiser", text: "Thanks for having me. This year's Riverside Arts Festival runs for nine days, starting on the second of August, which is a week later than usual, because the bridge repairs weren't finished in time." },
                { who: "Organiser", text: "Most events are free, but you will need tickets for the evening concerts. Those went on sale last Monday, and about half have already gone, so don't wait too long." },
                { who: "Organiser", text: "We've made one big change this year. In the past, all the events were in the town centre. This year we've spread them out along the river, to bring visitors to the smaller villages as well." },
                { who: "Organiser", text: "Now, let me tell you about a few highlights. On the opening Saturday there's a lantern parade along the river, which is always lovely for families. The poetry tent is new this year, and it's aimed at teenagers; we've got young poets from all over the country. The craft market, which some of you will remember from previous years, is moving from the car park to the old railway station. And for anyone who likes to get involved, the community choir is looking for singers. No experience needed: just come to a rehearsal on any Tuesday in July." },
              ],
            },
            {
              k: "table",
              head: ["Question", "Answer", "Why"],
              rows: [
                ["11 This year the festival starts later because of A the weather B building work C a lack of money", "B", "the bridge repairs weren't finished"],
                ["12 Tickets are needed for A all events B evening concerts C children's events", "B", "you will need tickets for the evening concerts"],
                ["13 The main change this year is that events A are longer B are cheaper C take place in more locations", "C", "spread them out along the river … smaller villages"],
              ],
            },
            { k: "p", text: "Questions 14 to 16: match each event with a description. A new this year B suitable for families C changing location D for experienced performers E open to anyone. **Lantern parade: B. Poetry tent: A. Craft market: C.** The choir is described as E, but it is not one of the numbered questions here; D is not used." },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "In Question 13, none of the options repeats the speaker's words: take place in more locations is the idea of spread them out along the river. In Question 11, building work is the general word for bridge repairs. Part 2 tests whether you can move from the speaker's specific words to the question's general ones, quickly and without a second chance." },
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
                ["Q12 C because families are mentioned.", "B", "Families are mentioned for the parade, not tickets."],
                ["Poetry tent: D (young poets perform).", "A", "new this year is stated; experience is not."],
                ["Craft market: A (it seems new).", "C", "Some will remember it: not new."],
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
              id: "13.1",
              title: "Details",
              instr: "Use Recording 13.1. Write ONE WORD AND/OR A NUMBER.",
              items: [
                "Number of days the festival lasts:",
                "Proportion of concert tickets already sold: about __",
                "New location of the craft market: the old railway __",
                "Choir rehearsals take place on __.",
              ],
              answers: [
                "9 ({{runs for nine days}})",
                "half ({{about half have already gone}})",
                "station ({{to the old railway station}})",
                "Tuesdays ({{come to a rehearsal on any Tuesday in July}})",
              ],
            },
          ],
        },
      ],
    },
  ],
};
