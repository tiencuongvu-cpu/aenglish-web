/** Vocabulary book, Chapter 5: Describing change. */
import type { LangChapterBody } from "../types";

export const DESCRIBING_CHANGE: LangChapterBody = {
  kicker: "Part B · Vocabulary for Writing Task 1",
  intro: [
    "Most Task 1 charts show change over time, so the language of change is the vocabulary you will use most often in the test. Band 6 reports repeat increase and decrease. Band 9 reports choose a verb that shows the direction, an adverb or adjective that shows the size and speed, and a time phrase that shows exactly when it happened.",
    "V-15 gives the verbs and nouns of change and the two structures they go in. V-16 adds degree and speed. V-17 covers the shape of a line: peaks, low points, plateaus, fluctuations and recoveries, with the time phrases that hold a report together.",
  ],
  covers: [
    "Verbs and nouns of upward and downward change, and multiplication words (double, halve, tenfold).",
    "Two structures: X rose sharply / There was a sharp rise in X.",
    "Adverbs and adjectives of degree and speed, from slight to dramatic.",
    "Peaks, low points, plateaus, fluctuations and recoveries.",
    "Time phrases: over the period, by 2020, from 2015 onwards, in the final decade.",
  ],
  sources: [{ label: "Writing Task 1", codes: ["T1-01", "T1-02", "T1-03", "T1-04", "T1-05", "T1-06", "T1-12", "T1-13", "T1-14", "T1-15", "T1-17", "T1-31"] }],
  units: [
    {
      code: "V-15",
      title: "Verbs and nouns of change",
      kicker: "Task 1 · Trends",
      topic: "Change",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Write the same fact in two ways, one with a verb and one with a noun: **sales: 2010 = 10 million → 2016 = 110 million**." },
            { k: "p", text: "Answer: **Sales rose from 10 million to 110 million.** / **There was a rise in sales from 10 million to 110 million.** The model (T1-12 · Model A) says **sales soaring elevenfold from 10 million to a peak of 110 million**." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "table",
              head: ["Direction", "Verbs", "Nouns"],
              rows: [
                ["up", "rise, increase, grow, go up, climb", "a rise, an increase, growth (uncountable), a climb"],
                ["up fast and far", "soar, surge, rocket, expand dramatically", "a surge, a boom"],
                ["down", "fall, decrease, decline, drop, go down", "a fall, a decrease, a decline, a drop"],
                ["down fast and far", "plummet, slump, collapse", "a slump, a collapse"],
                ["no change", "remain stable, stay the same, level off, stabilise, plateau", "stability, a plateau"],
                ["multiply", "double, triple, halve; rise tenfold", "a twofold / tenfold increase"],
              ],
            },
            { k: "p", text: "**rise** and **fall** have no object: sales rose. **raise** and **lower** need an object: the company raised its prices. In Task 1 you almost always need rise." },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Two structures",
          body: [
            {
              k: "formula",
              rows: [
                ["subject + verb + adverb + (from … to …)", "Plastic recycling doubled from 14% to 28%.", "the clearest structure"],
                ["there was / saw + adjective + noun + in + subject", "the three airports experienced a sharp drop in passengers", "variety; good after a comma"],
                ["subject + saw / experienced + noun", "Japan has undergone the most dramatic change", "makes the subject the place or group"],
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
                  code: "T1-12",
                  where: "A",
                  quote: "E-books experienced a boom between 2010 and 2016, with sales soaring elevenfold from 10 million to a peak of 110 million, before falling back steadily to 85 million in 2025.",
                  mark: ["experienced a boom", "soaring elevenfold", "falling back steadily"],
                },
                { code: "T1-13", where: "A", quote: "In 2022, however, sales plummeted to 98 million, a fall of more than 40%.", mark: ["plummeted", "a fall of more than 40%"] },
                {
                  code: "T1-03",
                  where: "B",
                  quote: "Meanwhile, the number of landline subscriptions roughly halved between 2010 and 2020, from 41 to 21, and continued to fall to 14 in 2025.",
                  mark: ["roughly halved", "continued to fall"],
                },
                {
                  code: "T1-15",
                  where: "B",
                  quote: "It is clear that the three airports experienced a sharp drop in passengers in 2021, followed by a rapid recovery, and that each had more passengers in 2025 than at the start of the period.",
                  mark: ["experienced a sharp drop in passengers", "a rapid recovery"],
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
                ["The number of tourists was increased.", "The number of tourists increased.", "rise, increase and fall are not passive here."],
                ["Sales raised to 50 million.", "Sales rose to 50 million.", "raise needs an object."],
                ["There was an increase of sales.", "There was an increase in sales.", "a rise / fall / increase in something."],
                ["It increased 20%.", "It increased by 20%. / It increased to 20%.", "by = the amount of change; to = the final figure."],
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
              title: "by, to, from, in or of?",
              instr: "Complete each sentence with one preposition.",
              items: [
                "There was a sharp rise __ the number of cars.",
                "Sales fell __ 20%, from 50 to 40 million.",
                "Exports increased __ 30 million __ 45 million.",
                "a fall __ more than 40%",
                "Prices climbed __ a high of $900 in 2024.",
              ],
              answers: ["in", "by", "from … to", "of", "to"],
            },
          ],
        },
      ],
    },
    {
      code: "V-16",
      title: "Degree and speed: sharp, steady, slight",
      kicker: "Task 1 · Trends",
      topic: "Degree",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Put these adverbs in order from the smallest change to the biggest: **dramatically · slightly · considerably · moderately**." },
            { k: "p", text: "Answer: slightly → moderately → considerably → dramatically." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "table",
              head: ["Meaning", "Adverb (with a verb)", "Adjective (with a noun)"],
              rows: [
                ["very large", "dramatically, sharply, steeply, significantly", "dramatic, sharp, steep, significant"],
                ["large", "considerably, substantially, markedly", "considerable, substantial, marked"],
                ["medium", "moderately", "moderate"],
                ["small", "slightly, marginally", "slight, marginal, small"],
                ["fast", "rapidly, quickly, suddenly", "rapid, quick, sudden"],
                ["slow and even", "steadily, gradually, slowly, consistently", "steady, gradual, slow, consistent"],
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
                { code: "T1-01", where: "A", quote: "Overall, full-time study remained by far the most common mode throughout the period and grew gradually.", mark: ["grew gradually"] },
                {
                  code: "T1-03",
                  where: "A",
                  quote: "Overall, mobile subscriptions increased dramatically, overtaking landlines between 2000 and 2005, while landline subscriptions declined steadily after peaking in 2000.",
                  mark: ["increased dramatically", "declined steadily"],
                  note: "Two trends, two different degrees, one sentence.",
                },
                { code: "T1-06", where: "A", quote: "Nuclear generation, meanwhile, fluctuated only slightly, drifting down from around 60 TWh to 52 TWh.", mark: ["fluctuated only slightly", "drifting down"] },
                {
                  code: "T1-05",
                  where: "B",
                  quote: "Plastic recycling increased only slowly at first, adding 9 percentage points in fifteen years, but it then doubled from 14% to 28% in the final decade.",
                  mark: ["only slowly at first", "percentage points"],
                  note: "When the figures are percentages, a change from 14% to 23% is **9 percentage points**, not 9%.",
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Choosing the right word",
          body: [
            { k: "p", text: "Let the numbers choose the word. A change from 302 to 308 million is **slight** (T1-54 · Model B: “The USA saw only a slight increase, from 302 million to 308 million.”). A change from 4% to 38% is **dramatic**. Exaggerating a small change is an accuracy error, and examiners notice it." },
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
                ["There was a dramatically increase.", "There was a dramatic increase.", "Adjective before a noun."],
                ["It rose very dramatically.", "It rose dramatically.", "dramatically is already strong."],
                ["The figure increased slightly from 10% to 60%.", "The figure increased dramatically from 10% to 60%.", "The word must fit the numbers."],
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
              title: "Choose the word",
              instr: "Choose the best word for the numbers given.",
              items: [
                "Rent rose (slightly / sharply) from $500 to $1,400.",
                "Visitors fell (marginally / dramatically) from 200,000 to 198,000.",
                "The rate grew (steadily / suddenly) by about 2% every year.",
                "There was a (sudden / gradual) fall in ticket sales in 2022, from 170 to 98 million.",
                "Unemployment rose (moderately / steeply) from 6% to 8%.",
              ],
              answers: ["sharply", "marginally", "steadily", "sudden", "moderately"],
            },
          ],
        },
      ],
    },
    {
      code: "V-17",
      title: "Peaks, plateaus, fluctuations and time phrases",
      kicker: "Task 1 · Trends",
      topic: "Shape of a line",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Describe this line in one sentence: **94 (2000) → 92 → 90 → 91 → 92 (2020)**." },
            { k: "p", text: "Model (T1-04 · Model A): **This figure increased to a peak of 94 million tonnes in 2000, after which it fell slightly and then levelled off, fluctuating between 90 and 92 million tonnes for the remaining two decades.**" },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "words",
              rows: [
                ["peak", "verb / noun", "reach the highest point", "Car journeys [[peaked]] in 2010. / a [[peak]] of 110 million"],
                ["reach a low", "phrase", "reach the lowest point", "Sales [[reached a low]] of 19 million in 2020."],
                ["level off", "phrasal verb", "stop rising or falling and stay about the same", "The figure [[levelled off]] at around 240 million."],
                ["plateau", "verb / noun", "stay at the same level after a rise", "Wild catches [[plateaued]] after 2000."],
                ["fluctuate", "verb", "go up and down", "Prices [[fluctuated]] between 90 and 92."],
                ["recover / rebound", "verb", "go up again after a fall", "Passenger numbers [[rebounded]] strongly."],
                ["overtake", "verb", "become higher than another line", "Glass [[overtook]] paper in 2015."],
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
                  code: "T1-03",
                  where: "A",
                  quote: "After this, growth slowed considerably, and the figure levelled off at between 120 and 126 from 2015 onwards.",
                  mark: ["levelled off", "from 2015 onwards"],
                },
                {
                  code: "T1-13",
                  where: "A",
                  quote: "Cinema attendance fluctuated within a narrow range during the first decade, starting at 165 million tickets in 2010 and peaking at 176 million in 2019.",
                  mark: ["fluctuated within a narrow range", "peaking at"],
                },
                {
                  code: "T1-14",
                  where: "B",
                  quote: "After the 2020 slump, Japan and Vietnam remained at just 4 million in 2022, but both then rebounded strongly to new highs of 37 million and 18 million respectively.",
                  mark: ["After the 2020 slump", "rebounded strongly to new highs"],
                },
                {
                  code: "T1-02",
                  where: "A",
                  quote: "Sweden led throughout and was close to universal coverage by the end of the period, whereas India, despite accelerating in the final years, stayed far behind the other three.",
                  mark: ["throughout", "by the end of the period", "in the final years"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "colloc",
          title: "Time phrases",
          body: [
            {
              k: "table",
              head: ["Phrase", "Use"],
              rows: [
                ["over the period / throughout the period", "the whole time on the chart"],
                ["by 2020", "at or before 2020 (often with the past perfect: had risen by 2020)"],
                ["from 2015 onwards", "from 2015 to the end"],
                ["in the final decade / in the last five years", "the end of the chart"],
                ["at five-year intervals", "how often the data were measured"],
                ["after which / before + -ing", "joining two stages: peaked in 2000, after which it fell"],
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
                ["It reached the peak at 2010.", "It peaked in 2010. / It reached a peak in 2010.", "in + year."],
                ["Sales were stable from 2010 to 2016 then rose. (The line goes up and down.)", "Sales fluctuated between 2010 and 2016.", "stable means almost no change."],
                ["Until 2020 it had risen to 50%.", "By 2020 it had risen to 50%.", "by for a deadline, until for a continuing state."],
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
              id: "5.3",
              title: "Describe the line",
              instr: "Complete each sentence with one word from this unit.",
              items: [
                "Visitor numbers __ at 2.5 million in 2018 and then fell.",
                "The price went up and down: it __ between $40 and $50.",
                "After the fall in 2021, passenger numbers __ to their previous level.",
                "In 2015 solar power __ coal as the main source of electricity.",
                "After 2016, print sales __ off at around 240 million.",
              ],
              answers: ["peaked", "fluctuated", "recovered / rebounded", "overtook", "levelled"],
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
          id: "5.4",
          title: "Write the paragraph",
          instr: "Write one paragraph (3 to 4 sentences) about these figures for cinema tickets (millions): 2010: 165 · 2014: 170 · 2019: 176 · 2022: 98 · 2025: 130. A model answer is in the key.",
          lines: true,
          items: ["Cinema ticket sales, 2010 to 2025"],
          answers: [
            "Cinema ticket sales fluctuated within a narrow range in the first decade, rising gradually from 165 million in 2010 to a peak of 176 million in 2019. In 2022, however, sales plummeted to 98 million, a fall of more than 40%. They then recovered only partially, reaching 130 million by 2025, which was still well below their earlier peak.",
          ],
        },
      ],
    },
  ],
};
