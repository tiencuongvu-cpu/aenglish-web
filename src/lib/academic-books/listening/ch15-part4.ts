/** Listening book, Chapter 15: Part 4. */
import type { LangChapterBody } from "../types";

export const PART4: LangChapterBody = {
  kicker: "Part D · The four parts of the test",
  intro: [
    "Part 4 is a lecture: one speaker, an academic subject, and usually ten gaps in a set of notes, with no pause in the middle. The vocabulary is harder, the sentences are longer and the speaker gives more detail than the notes need.",
    "Two things make Part 4 manageable. The notes follow the order and the structure of the lecture exactly, and the headings tell you what is coming. This chapter shows how to use both, and how to recover if you lose your place.",
  ],
  covers: [
    "Reading the notes as a map of the lecture.",
    "The lecturer's signposts: firstly, turning to, a further point, to sum up.",
    "Academic words that are often spelled wrongly.",
    "What to do if you miss an answer.",
    "A complete Part 4 with a full analysis.",
  ],
  units: [
    {
      code: "L-23",
      title: "Managing Part 4",
      kicker: "Part 4 · Listening",
      topic: "The four parts",
      blocks: [
        {
          k: "panel",
          tone: "info",
          title: "The skill",
          body: [
            { k: "p", text: "In the reading time, read the title and every heading before you read a single gap. The headings are the lecture's plan. Then go through the gaps and predict the kind of word for each one, as in Chapter 3." },
            { k: "p", text: "Use the headings to keep your place. When the lecturer says Turning now to the effects on farming, your eyes should already be on the heading Effects on farming. If you miss a gap, leave it, keep up with the lecture, and guess at the end from the grammar and the topic. A missed answer costs one mark; losing your place costs five." },
          ],
        },
        {
          k: "table",
          head: ["Signpost", "What it tells you"],
          rows: [
            ["Today I'm going to look at …", "The title and the overall topic."],
            ["Firstly … · To begin with …", "The first heading."],
            ["Turning to … · Moving on to … · Let's now consider …", "A new heading: move your eyes down."],
            ["A further point … · In addition …", "Another item under the same heading."],
            ["However … · Surprisingly …", "A contrast: often an answer follows."],
            ["To sum up … · In conclusion …", "The final heading, usually the last one or two gaps."],
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "A complete Part 4",
          body: [
            {
              k: "script",
              id: "Recording 15.1",
              audio: "/academic-listening/rec-15-1.mp3",
              title: "Green roofs in cities",
              sub: "Part 4 · a lecture, Questions 31 to 40",
              lines: [
                { who: "Lecturer", text: "Today I'm going to look at green roofs, that is, roofs that are partly or completely covered with plants. They are not a new idea: houses with grass roofs have been built in Scandinavia for centuries. But the modern green roof really developed in Germany in the nineteen seventies." },
                { who: "Lecturer", text: "Firstly, let's look at how they are built. Above the ordinary roof there is a waterproof layer, and above that a layer that stops roots from growing down into the building. Then comes a drainage layer, and finally a light soil, which is usually only a few centimetres deep. Because the soil is so thin, the most common plants are sedums, which are small plants that store water in their leaves and can survive long dry periods." },
                { who: "Lecturer", text: "Turning to the benefits. The most obvious is that a green roof keeps a building cooler in summer, which reduces the need for air conditioning. A further point is that the plants hold rainwater. In heavy storms, this slows down the flow of water into the drains, which can reduce flooding. Green roofs also provide a habitat for insects: last summer my students counted over thirty species of insect on a single roof on this campus." },
                { who: "Lecturer", text: "However, there are drawbacks. The main one is weight: a wet green roof is very heavy, so older buildings often need to be strengthened first, which adds considerably to the cost. Maintenance is lower than people expect, perhaps two visits a year, but access can be difficult and sometimes dangerous." },
                { who: "Lecturer", text: "To sum up, green roofs are most effective when a city plans them on a large scale. Toronto, for example, now requires them on new buildings above a certain size, and other cities are considering similar rules." },
              ],
            },
            {
              k: "table",
              head: ["Notes", "Answer"],
              rows: [
                ["31 The modern green roof was developed in __ in the 1970s.", "Germany"],
                ["32 A layer that stops __ from growing into the building.", "roots"],
                ["33 The soil is only a few __ deep.", "centimetres / centimeters"],
                ["34 Sedums store water in their __.", "leaves"],
                ["35 Green roofs reduce the need for air __.", "conditioning"],
                ["36 By slowing water into the drains, they can reduce __.", "flooding"],
                ["37 Students counted over thirty species of __ on one roof.", "insect"],
                ["38 Main drawback: __.", "weight"],
                ["39 Maintenance: about __ visits a year.", "2 / two"],
                ["40 Toronto requires them on new buildings above a certain __.", "size"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "Part 4 rarely uses distractors of the Part 1 kind. Instead it tests accuracy under speed: Question 33 needs the spelling centimetres, Question 34 the plural leaves, and Question 37 the singular insect, because the notes already say species of. Band 9 listeners lose almost no marks to meaning in Part 4; the marks they protect are the ones that depend on form." },
            { k: "p", text: "Notice also Question 31. Scandinavia is mentioned first, but the notes say modern green roof, and the lecture says the modern green roof really developed in Germany. The adjective in the notes is your guide." },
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
                ["Scandinavia (Q31)", "Germany", "modern is the key word."],
                ["leafs (Q34)", "leaves", "irregular plural."],
                ["insects (Q37)", "insect", "species of insect: the plural is already in species."],
                ["cost (Q38)", "weight", "Cost is a result of the weight, not the main drawback."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Lecture words often misspelled",
          body: [
            { k: "chips", items: ["environment", "government", "temperature", "agriculture", "maintenance", "necessary", "occurrence", "separate", "development", "phenomenon", "research", "pollution", "species", "habitat", "drainage", "centimetre", "efficient", "infrastructure"] },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "script",
              id: "Recording 15.2",
              audio: "/academic-listening/rec-15-2.mp3",
              title: "The history of the paper clip",
              sub: "Part 4 · part of a lecture on design",
              lines: [
                { who: "Lecturer", text: "My example today is the paper clip, an object so simple that we never think about its design. Before it existed, people joined papers with pins, which left holes and often rusted." },
                { who: "Lecturer", text: "The first bent-wire clips appeared in the eighteen sixties, but they only became practical once steel wire was cheap enough and machines could bend it quickly. The familiar double-loop shape was being sold in Britain by the eighteen nineties." },
                { who: "Lecturer", text: "What makes the design so successful? Firstly, the wire is springy, so it returns to its shape after use. Secondly, it holds paper without damaging it. And interestingly, many people use paper clips for something else entirely: when I asked last year's class, only one in five students said they used them mainly to hold paper." },
              ],
            },
            {
              k: "exercise",
              id: "15.1",
              title: "Lecture notes",
              instr: "Use Recording 15.2. Write ONE WORD AND/OR A NUMBER.",
              items: [
                "Before paper clips, papers were joined with __.",
                "Problems: they left holes and often __.",
                "Clips became practical when __ wire became cheap.",
                "The double-loop shape was sold in Britain by the __.",
                "The wire is __, so it returns to its shape.",
                "In last year's class, only one student in __ used clips mainly for paper.",
              ],
              answers: [
                "pins ({{people joined papers with pins}})",
                "rusted ({{left holes and often rusted}})",
                "steel ({{once steel wire was cheap enough}})",
                "1890s ({{by the eighteen nineties}})",
                "springy ({{the wire is springy}})",
                "5 / five ({{only one in five students}})",
              ],
            },
          ],
        },
      ],
    },
  ],
};
