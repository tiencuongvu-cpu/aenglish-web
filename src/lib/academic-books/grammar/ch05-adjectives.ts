/** Grammar book, Chapter 5: Adjectives and adverbs. */
import type { LangChapterBody } from "../types";

export const ADJECTIVES: LangChapterBody = {
  kicker: "Part B · Parts of speech",
  intro: [
    "Adjectives describe nouns; adverbs describe verbs, adjectives, other adverbs and whole sentences. Together they give writing its precision: a figure that rose is a fact, a figure that rose steadily is a description, and a figure that rose far more steadily than the others is an analysis. They also carry a lot of grammar: position, order, comparison, -ed and -ing forms, and the difference between an adjective and an adverb.",
    "G-12 covers adjectives: where they go, the order of several adjectives, and -ed/-ing pairs. G-13 covers adverbs of manner and degree, and the sentence adverbs (admittedly, interestingly, crucially) that Band 9 writers use to guide the reader.",
  ],
  covers: [
    "Attributive and predicative adjectives, and adjectives after linking verbs.",
    "The order of adjectives before a noun.",
    "-ed and -ing adjectives: bored and boring, exhausted and exhausting.",
    "Adverbs of manner and degree, and intensifiers that go with comparatives (far more, slightly higher).",
    "Sentence adverbs: admittedly, interestingly, crucially, clearly.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-01", "T1-03", "T1-09", "T1-62", "T1-70", "T1-86"] },
    { label: "Writing Task 2", codes: ["T2-01", "T2-02", "T2-03", "T2-06", "T2-15", "T2-16", "T2-51", "T2-57"] },
  ],
  units: [
    {
      code: "G-12",
      title: "Adjectives: position, order and -ed/-ing forms",
      kicker: "Adjectives · Writing and Speaking",
      topic: "Adjectives",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Correct the sentence: **“In a big class, quick learners feel boring, and the lessons are bored for them, so they become exhausting.”**" },
            { k: "p", text: "Answer: quick learners **are often bored**, the lessons are **boring** for them, and they become **exhausted** … or better, as T2-06 · Model B puts it: “quick learners are often bored and slower ones fall behind.”" },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "Adjectives go **before a noun** (a boring task) or **after a linking verb**: be, become, seem, look, feel, remain, stay (they become exhausted; the figure remained stable). After a linking verb, use an adjective, not an adverb: the figure remained **stable**, not stably." },
            { k: "p", text: "**-ed adjectives** describe how a person feels (bored, exhausted, interested). **-ing adjectives** describe the thing that causes the feeling (boring, exhausting, interesting). “I am boring” means other people find you dull." },
            { k: "p", text: "Several adjectives before a noun follow a usual order: **opinion, size, age, shape, colour, origin, material, purpose** + noun: a lovely small old wooden box. In academic writing, more than two adjectives before one noun is rare; use a prepositional phrase or relative clause instead." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "formula",
              rows: [
                ["Adjective + noun", "a [[boring]] school task", "Attributive position."],
                ["Linking verb + adjective", "people are less [[exhausted]]", "Predicative position: no adverb."],
                ["Adverb + adjective", "[[highly]] beneficial, [[genuinely]] interested", "The adverb grades the adjective."],
                ["Compound adjective (hyphen)", "a [[well-designed]] online course, a [[ten-year]] period", "number + singular noun: ten-year, not ten-years."],
                ["the + adjective = a group of people", "[[the elderly]], [[the unemployed]]", "Takes a plural verb."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                {
                  code: "T2-06",
                  where: "B",
                  quote: "In a large class, a teacher must aim lessons at the middle, so quick learners are often bored and slower ones fall behind.",
                  mark: ["quick learners are often bored", "slower ones"],
                  note: "bored (feeling); slower ones avoids repeating learners.",
                },
                {
                  code: "T2-15",
                  where: "B",
                  quote: "Such lessons would take time away from other subjects while teaching very little, and they could even make cooking seem like a boring school task.",
                  mark: ["a boring school task"],
                  note: "boring (cause) + school (noun used as an adjective) + task.",
                },
                { code: "T2-16", where: "B", quote: "A society in which people are less exhausted is likely to be both healthier and happier.", mark: ["are less exhausted", "both healthier and happier"] },
                {
                  code: "T2-02",
                  where: "A",
                  quote: "In conclusion, I agree that taking a year off before university can be highly beneficial, provided that it is used to gain experience and clarity rather than simply as a long holiday.",
                  mark: ["highly beneficial"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["I feel very boring in class.", "I feel very bored in class.", "-ed for your feeling."],
                ["a ten-years plan", "a ten-year plan", "No plural in a compound adjective."],
                ["The figure remained stably.", "The figure remained stable.", "Adjective after a linking verb."],
                ["a wooden old small box", "a small old wooden box", "size, age, material."],
                ["The elderly needs care.", "The elderly need care.", "the + adjective is plural."],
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
              title: "Adjectives",
              instr: "Choose the correct form.",
              items: [
                "Many workers feel (exhausted / exhausting) after long shifts.",
                "The documentary was really (interested / interesting).",
                "The rate stayed (steady / steadily) for five years.",
                "They signed a (two-years / two-year) contract.",
                "She bought a (red small / small red) bag.",
              ],
              answers: ["exhausted", "interesting", "steady", "two-year", "small red"],
            },
          ],
        },
      ],
    },
    {
      code: "G-13",
      title: "Adverbs: manner, degree and sentence adverbs",
      kicker: "Adverbs · Writing Task 1 and Task 2",
      topic: "Adverbs",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Add an adverb to make each sentence more precise: **“Online study expanded.”** **“Capital Airport handled more passengers than the other two.”** **“Digital payments make daily life easier.”**" },
            { k: "p", text: "Model versions: online study expanded **dramatically**; Capital Airport handled **far** more passengers; **Admittedly**, digital payments make daily life easier. Each adverb does a different job: manner, degree, and the writer's attitude." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Adverbs of manner** say how something happens and usually follow the verb (or its object): rose **sharply**, grew **gradually**. **Adverbs of degree** grade an adjective, adverb or comparative: **highly** beneficial, **far** more common, **slightly** more satisfied. **Sentence adverbs** comment on the whole sentence and usually come first with a comma: **Admittedly**, … **Interestingly**, … **Crucially**, …" },
            { k: "p", text: "Comparatives cannot take very: say **far / much / considerably** higher, **slightly / marginally** lower, **a little** more." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Form and patterns",
          body: [
            {
              k: "table",
              head: ["Type", "Examples", "Position"],
              rows: [
                ["Manner", "sharply, steadily, gradually, rapidly, dramatically", "After the verb: fell steadily"],
                ["Degree + adjective", "highly, deeply, largely, entirely, particularly", "Before the adjective: largely solved"],
                ["Degree + comparative", "far, much, considerably, significantly, slightly, marginally", "Before the comparative: far higher"],
                ["Frequency", "often, rarely, usually, regularly", "Before the main verb, after be: are often bored"],
                ["Sentence adverb", "admittedly, interestingly, crucially, clearly, inevitably", "First, with a comma"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                {
                  code: "T1-01",
                  where: "A",
                  quote: "Part-time enrolment, by contrast, fell steadily, while online study expanded dramatically, overtaking part-time study by 2020.",
                  mark: ["fell steadily", "expanded dramatically"],
                },
                {
                  code: "T1-09",
                  where: "B",
                  quote: "Spain, however, experienced a far more severe rise than any other country and had the highest rate in every year after 2006.",
                  mark: ["a far more severe rise"],
                },
                {
                  code: "T1-62",
                  where: "A",
                  quote: "Interestingly, however, young adults were slightly more satisfied with healthcare (62%) than people in the middle age group (58%).",
                  mark: ["Interestingly", "slightly more satisfied"],
                },
                { code: "T2-01", where: "A", quote: "Admittedly, it would be unrealistic to ignore typing.", mark: ["Admittedly"], note: "Admits a point against your view before you answer it." },
                {
                  code: "T2-57",
                  where: "A",
                  quote: "Crucially, the disadvantages described above can be largely solved by a hybrid arrangement, in which teams meet in the office two or three days a week for training and collaboration.",
                  mark: ["Crucially", "largely solved"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "T1-62 · Model A opens with “Interestingly, however,”. The sentence adverb tells the reader that the next figure is surprising, and however tells them it goes against the pattern just described. Band 9 Task 1 reports use a few sentence adverbs like this to show they are interpreting the data, not just listing it. One or two per report is enough." },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["The price increased dramatic.", "The price increased dramatically.", "Adverb after the verb."],
                ["very higher", "much higher / far higher", "very does not go with comparatives."],
                ["They often are late.", "They are often late.", "Frequency adverb after be."],
                ["Interestingly the figure rose.", "Interestingly, the figure rose.", "Comma after a sentence adverb."],
                ["Admittedly, I strongly agree.", "Admittedly, typing is important. However, …", "admittedly introduces a concession, not your main view."],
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
              id: "5.2",
              title: "Adverbs",
              instr: "Choose the correct word.",
              items: [
                "Sales rose (sharp / sharply) in December.",
                "Mobile phones were (very / far) more common than landlines by 2010.",
                "The problem can be (largely / large) solved.",
                "(Admittedly / Clearly), cars are convenient. However, they cause congestion.",
                "The two figures were (slightly / slight) different.",
              ],
              answers: ["sharply", "far", "largely", "Admittedly", "slightly"],
            },
          ],
        },
      ],
    },
  ],
  review: [
    {
      k: "panel",
      tone: "try",
      title: "Chapter review",
      body: [
        {
          k: "exercise",
          id: "5.3",
          title: "Precise description",
          instr: "Rewrite each sentence with an adjective or adverb that makes it more precise. Model answers are in the key.",
          lines: true,
          items: ["The number of cars increased.", "Women were more satisfied than men.", "Homework is useful."],
          answers: [
            "The number of cars increased steadily, before rising sharply after 2015.",
            "Interestingly, women were slightly more satisfied than men, at 64% and 61% respectively.",
            "Admittedly, homework can be useful for older students, but it is largely unnecessary for young children.",
          ],
        },
      ],
    },
  ],
};
