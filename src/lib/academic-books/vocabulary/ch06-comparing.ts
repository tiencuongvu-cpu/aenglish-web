/** Vocabulary book, Chapter 6: Comparing figures. */
import type { LangChapterBody } from "../types";

export const COMPARING: LangChapterBody = {
  kicker: "Part B · Vocabulary for Writing Task 1",
  intro: [
    "Task 1 asks you to “make comparisons where relevant”, and comparison is what separates a list of numbers from a report. Band 9 writers compare in many ways: with comparative adjectives, with multiples (three times higher), with linking words (whereas, compared with) and with words for the gap between two figures.",
    "V-18 teaches comparison and contrast. V-19 gives the language of proportions, fractions and percentages, which every pie chart and many tables need. V-20 shows how to round a figure honestly and how to rank items from first to last.",
  ],
  covers: [
    "Comparatives, superlatives and multiples: far higher, by far the most, three times as many.",
    "Linking contrast: whereas, while, compared with, in contrast, respectively.",
    "The gap between figures: the gap narrowed, the difference widened.",
    "Proportions and shares: accounted for, made up, a quarter, the majority.",
    "Approximation and ranking: roughly, just over, nearly; the second largest, the lowest.",
  ],
  sources: [{ label: "Writing Task 1", codes: ["T1-01", "T1-02", "T1-03", "T1-04", "T1-05", "T1-06", "T1-10", "T1-11", "T1-12", "T1-19"] }],
  units: [
    {
      code: "V-18",
      title: "Comparison and contrast",
      kicker: "Task 1 · Comparing",
      topic: "Comparison",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Join these facts in one sentence that compares them: **Sweden 48% · Italy 18%**." },
            { k: "p", text: "Model (T1-02 · Model B): **Nearly half of homes in Sweden were connected, a figure almost three times higher than Italy's 18% …**" },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Ways to compare",
          body: [
            {
              k: "table",
              head: ["Tool", "Example"],
              rows: [
                ["comparative + modifier", "far higher, considerably lower, slightly more, much less"],
                ["superlative", "the highest, by far the most common, the least popular"],
                ["multiple", "three times higher than, twice as many as, roughly thirty times the number of"],
                ["linking word", "whereas, while, compared with, in contrast, by contrast"],
                ["the gap", "the gap narrowed / widened; the difference shrank / grew"],
                ["respectively", "5% and 1% in Mexico and India respectively (same order)"],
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
                  code: "T1-02",
                  where: "A",
                  quote: "In 2000, almost half of Swedish households (48%) were already online, compared with 18% in Italy and just 5% and 1% in Mexico and India respectively.",
                  mark: ["compared with", "respectively"],
                },
                {
                  code: "T1-12",
                  where: "B",
                  quote: "Printed books accounted for 300 million sales in 2010, roughly thirty times the number of e-books sold.",
                  mark: ["roughly thirty times the number of"],
                },
                {
                  code: "T1-04",
                  where: "B",
                  quote: "It is clear that wild fish catches were far higher than farmed fish production in 1990 but then plateaued, while fish farming grew rapidly throughout the period.",
                  mark: ["far higher than", "while"],
                },
                {
                  code: "T1-04",
                  where: "A",
                  quote: "As a result, the difference between the two sources shrank from 69 million tonnes at the start of the period to just 2 million tonnes at the end.",
                  mark: ["the difference between the two sources shrank"],
                },
                { code: "T1-03", where: "B", quote: "The difference widened in the following decades.", mark: ["The difference widened"] },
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
                ["Sweden was more higher than Italy.", "Sweden was much higher than Italy.", "Do not use more with -er."],
                ["three times higher as Italy", "three times higher than Italy / three times as high as Italy", "-er than; as … as."],
                ["Compare with Italy, Sweden was higher.", "Compared with Italy, Sweden was higher.", "compared with (past participle)."],
                ["Mexico and India had 5% and 1%, respectively. (order unclear)", "… 5% and 1% in Mexico and India respectively.", "respectively follows the list in the same order."],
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
              id: "6.1",
              title: "Compare the figures",
              instr: "Complete each comparison with one word.",
              items: [
                "Car journeys were __ the most common form of transport.",
                "The figure for Japan was twice as high __ the figure for Vietnam.",
                "Paper was recycled at 40%, __ only 10% of plastic was recycled.",
                "Between 2000 and 2020 the gap between the two countries __ (became smaller).",
                "Visitors to the museum and the gallery were 3 and 2 million __.",
              ],
              answers: ["by far", "as", "whereas / while", "narrowed", "respectively"],
            },
          ],
        },
      ],
    },
    {
      code: "V-19",
      title: "Proportions, fractions and percentages",
      kicker: "Task 1 · Pie charts and tables",
      topic: "Proportions",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Say each percentage as a fraction or phrase: **26% · 48% · 51% · 74% · 33%**." },
            { k: "p", text: "Answer: just over a quarter · almost half · just over half / a slight majority · nearly three quarters · a third." },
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
                ["proportion", "noun", "a part of a whole, usually as a percentage", "the [[proportion]] of the adult population classified as obese"],
                ["share", "noun", "the part that belongs to one group", "agriculture's [[share]] of jobs"],
                ["account for", "verb", "be a particular part of a total", "Agriculture [[accounted for]] just 14% of jobs."],
                ["make up", "verb", "form a part of a total", "Full-time students [[made up]] the largest group."],
                ["the majority / a minority", "noun", "more / less than half", "[[The majority]] of households were online."],
                ["percentage point", "noun", "the difference between two percentages", "rose by 15 [[percentage points]]"],
              ],
            },
            {
              k: "table",
              head: ["Percentage", "Phrase"],
              rows: [
                ["25%", "a quarter, one in four"],
                ["33%", "a third, one in three"],
                ["50%", "half"],
                ["67%", "two thirds"],
                ["75%", "three quarters"],
                ["10%", "one in ten, a tenth"],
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
                  code: "T1-10",
                  where: "B",
                  quote: "By the end of the period, agriculture accounted for just 14% of jobs, the lowest share of the three sectors.",
                  mark: ["accounted for", "the lowest share"],
                },
                { code: "T1-01", where: "B", quote: "It is clear that full-time students made up the largest group in every year shown.", mark: ["made up the largest group"] },
                {
                  code: "T1-05",
                  where: "A",
                  quote: "However, growth accelerated after that, and by 2025 more than a quarter of plastic waste was recycled (28%), although this was still far below the rates for the other materials.",
                  mark: ["more than a quarter of"],
                },
                {
                  code: "T1-02",
                  where: "B",
                  quote: "Sweden, having made its biggest gains before 2008, added only 13 percentage points in the second half of the period to reach 97%.",
                  mark: ["13 percentage points"],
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
                ["Agriculture accounted 14% of jobs.", "Agriculture accounted for 14% of jobs.", "account for."],
                ["The percentage of plastic rose by 14% (from 14% to 28%).", "… rose by 14 percentage points.", "Use percentage points for a difference between percentages."],
                ["The majority of people was online.", "The majority of people were online.", "The verb agrees with people."],
                ["The proportion of obese people were 28%.", "The proportion of obese people was 28%.", "The subject is the proportion."],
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
              id: "6.2",
              title: "Proportions",
              instr: "Rewrite the percentage in words from this unit.",
              items: ["48% of homes", "26% of workers", "67% of students", "10% of adults", "76% of the budget"],
              answers: ["almost half of homes", "just over a quarter of workers", "two thirds of students", "one in ten adults", "just over three quarters of the budget"],
            },
          ],
        },
      ],
    },
    {
      code: "V-20",
      title: "Approximation and ranking",
      kicker: "Task 1 · Accuracy",
      topic: "Approximation",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Which is more accurate for **1,020,000**? **A** about one million · **B** just over one million · **C** more than one million." },
            { k: "p", text: "B. It is honest about the size and the direction. T1-01 · Model B: **from 820,000 students in 2005 to just over one million by 2025**." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "table",
              head: ["Meaning", "Words"],
              rows: [
                ["close to the figure", "roughly, approximately, around, about, some"],
                ["a little above", "just over, slightly more than, just above"],
                ["a little below", "just under, nearly, almost, slightly less than"],
                ["ranking", "the highest, the second highest, the third largest, the lowest, at the bottom"],
                ["first to last", "led, was followed by, came next, came last, consistently had the lowest"],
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
                  where: "B",
                  quote: "Full-time enrolment showed modest but continuous growth, from 820,000 students in 2005 to just over one million by 2025, an increase of roughly a quarter.",
                  mark: ["just over one million", "roughly a quarter"],
                },
                { code: "T1-01", where: "B", quote: "Five years later, the online figure stood at 420,000, nearly twice the part-time total.", mark: ["stood at", "nearly twice"] },
                {
                  code: "T1-02",
                  where: "B",
                  quote: "Sweden was the most connected nation from start to finish, while India consistently had the lowest rate of access.",
                  mark: ["the most connected nation from start to finish", "consistently had the lowest rate"],
                },
                {
                  code: "T1-11",
                  where: "A",
                  quote: "In 1960, Italy and the USA had the largest shares of over-65s, at just over 9%, whereas the figures for Japan and Vietnam were roughly 5%.",
                  mark: ["just over 9%", "roughly 5%"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "When to round",
          body: [
            { k: "p", text: "Give the exact figure for the most important points (the highest, the lowest, the start and the end). Round the others, so the reader sees the pattern. Never round so much that the comparison becomes wrong: if two figures are 48% and 52%, do not call both “about half”." },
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
                ["approximately 52.3%", "just over half / approximately 52%", "Do not use approximately with an exact figure."],
                ["the second highest country", "the country with the second highest rate", "Rank the figure, not the country."],
                ["nearly 1.2 million (figure is 1.2 million)", "1.2 million", "nearly means a little less."],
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
              id: "6.3",
              title: "Approximate honestly",
              instr: "Write an approximate phrase for each figure.",
              items: ["9.3%", "198,000", "1,050,000", "49%", "a figure that is 2.9 times another"],
              answers: ["just over 9%", "nearly / just under 200,000", "just over one million", "almost half", "almost three times higher"],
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
          id: "6.4",
          title: "Compare in one paragraph",
          instr: "Practice figures for electric cars as a share of new car sales in one year: Norway 56% · the Netherlands 15% · China 5% · the USA 2%. Write 2 to 3 sentences that compare and rank the figures. A model answer is in the key.",
          lines: true,
          items: ["Electric car sales"],
          answers: [
            "That year, Norway was by far the leader, with electric cars accounting for more than half of new car sales (56%). This was almost four times the share in the Netherlands, which came second at 15%. China and the USA lagged far behind, at just 5% and 2% respectively.",
          ],
        },
      ],
    },
  ],
};
