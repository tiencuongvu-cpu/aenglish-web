/** Grammar book, Chapter 17: Comparison. */
import type { LangChapterBody } from "../types";

export const COMPARISON: LangChapterBody = {
  kicker: "Part D · Sentences",
  intro: [
    "Comparison is the core skill of Task 1, where almost every sentence compares two figures, and a constant tool in Task 2, where you weigh one option against another. Band 9 comparison is precise: it says how big a difference is (far more, slightly lower, twice as many), not just that there is one.",
    "G-40 covers the forms: comparatives, superlatives and as … as, with the words that grade them. G-41 covers comparing data: multiples (twice as much as), fractions, ranking (the second highest) and the double comparative (the more …, the more …).",
  ],
  covers: [
    "-er / more, -est / most, and irregular forms.",
    "Grading a comparison: far, much, considerably, significantly, slightly, a little, even.",
    "as … as, not as … as, just as … as, almost as … as.",
    "Superlatives with by far, one of the, the second / third.",
    "Multiples: twice as many as, three times as much as, more than four times as much.",
    "The more …, the more … and comparatives in Task 2 arguments.",
  ],
  sources: [
    { label: "Writing Task 1", codes: ["T1-06", "T1-09", "T1-12", "T1-14", "T1-15", "T1-17", "T1-22", "T1-30", "T1-34", "T1-57", "T1-58", "T1-60"] },
    { label: "Writing Task 2", codes: ["T2-01", "T2-03", "T2-07", "T2-12", "T2-13", "T2-17", "T2-20", "T2-23", "T2-24", "T2-31", "T2-61"] },
    { label: "Speaking", codes: ["P1-20", "P2-34"] },
  ],
  units: [
    {
      code: "G-40",
      title: "Comparatives, superlatives and as … as",
      kicker: "Comparison · Writing and Speaking",
      topic: "Comparison",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Make each comparison more precise: **“Capital Airport was the busiest.”** · **“A mix of renewables and nuclear is more likely to meet demand.”** · **“Online learning is as effective as classroom study.”**" },
            { k: "p", text: "Model versions: Capital Airport was **by far** the busiest throughout (T1-15 · Model A); a combination of renewables, storage and … some nuclear power is **far** more likely to meet growing demand (T2-13 · Model A); many people now claim that it is **just as** effective as studying in a classroom (T2-31 · Model B)." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "One-syllable adjectives (and two-syllable ones ending in -y) take **-er / -est**: higher, busiest. Longer adjectives take **more / most**: more effective, most reliable. Irregular: good – better – best, bad – worse – worst, far – further – furthest, little – less – least, much/many – more – most. Use **fewer** with countable nouns (fewer cars) and **less** with uncountable nouns (less traffic)." },
            { k: "p", text: "**Grade every important comparison.** A big difference: **far, much, considerably, significantly, a great deal**. A small difference: **slightly, marginally, a little**. More than expected: **even** (even harder). Never use very with a comparative. With superlatives: **by far** the most, **one of the** most + plural noun, **the second / third** highest." },
            { k: "p", text: "**as + adjective + as** shows equality; **not as / not so … as** shows that the first is lower; **just as** stresses equality; **almost / nearly as** shows a small gap; **not nearly as** shows a big gap." },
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
                ["far / much + comparative", "[[far more likely]], [[far less likely]]", "A large difference."],
                ["slightly / marginally + comparative", "[[slightly higher]] than in 2010", "A small difference."],
                ["by far + superlative", "[[by far the most common]] mode", "Far ahead of the rest."],
                ["one of the + superlative + plural", "[[one of the most ambitious projects]]", "Plural noun after one of."],
                ["the second / third + superlative", "[[the second most expensive]] city", "Ranking."],
                ["(not / just / almost) as + adj + as", "[[just as effective as]] studying in a classroom", "Equality and near-equality."],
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
                { code: "T1-12", where: "A", quote: "Overall, printed books remained by far the best-selling format throughout the period, despite a fall in the early years.", mark: ["by far the best-selling format"] },
                { code: "T1-17", where: "A", quote: "It more than doubled from $650 to $1,450, overtaking Tokyo around 2021 and finishing the period as the second most expensive city.", mark: ["the second most expensive city"] },
                { code: "T2-24", where: "A", quote: "A fee, however small, makes this kind of casual, repeated use far less likely.", mark: ["far less likely"] },
                { code: "T2-17", where: "B", quote: "In countries where youth unemployment is already high, this could make it even harder for graduates to find secure work.", mark: ["even harder"], note: "even: harder than the already difficult situation." },
                { code: "T2-61", where: "B", quote: "Hosting the Olympic Games or a football World Cup is one of the most ambitious projects a country can undertake.", mark: ["one of the most ambitious projects"] },
                { code: "P2-34", where: "P3Q2B", quote: "It's not as popular as it used to be in daily life, but there's growing pride in it.", mark: ["not as popular as it used to be"], note: "Speaking: not as … as + clause compares now with the past." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "T1-15 · Model A sums up three airports in one sentence: Capital Airport was **by far the busiest** throughout, while Lakeside, although **the smallest**, grew **the fastest**. Three superlatives, each with a different job: the overall size, the starting point and the rate of change. This is the selection of key features that the Task 1 descriptors reward, and the grammar makes the comparison exact." },
            { k: "p", text: "In Task 2, graded comparatives are a way of hedging and of strengthening a claim at the same time: “far more likely” is confident, but it still says likely. A Band 7 answer often says “better” or “more effective” with no degree, so the reader cannot tell how strong the writer's claim is." },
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
                ["very higher, very more expensive", "much higher, far more expensive", "No very before a comparative."],
                ["more cheaper, the most biggest", "cheaper, the biggest", "Do not double the comparison."],
                ["less cars, less people", "fewer cars, fewer people", "fewer with countable nouns."],
                ["one of the most important problem", "one of the most important problems", "Plural after one of the."],
                ["as same as, the same with", "the same as", "Fixed form: the same as."],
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
              id: "17.1",
              title: "Grade the comparison",
              instr: "Rewrite each sentence with the word in brackets.",
              items: [
                "Rents in Hanoi were lower than in London. (considerably)",
                "Spain was the most visited country. (by far)",
                "Cycling is safe. It is as safe as driving. (just)",
                "Tokyo was the second expensive city. (correct the mistake)",
                "There were less accidents in 2020. (correct the mistake)",
              ],
              answers: [
                "Rents in Hanoi were considerably lower than in London.",
                "Spain was by far the most visited country.",
                "Cycling is just as safe as driving.",
                "Tokyo was the second most expensive city.",
                "There were fewer accidents in 2020.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
    {
      code: "G-41",
      title: "Comparing data: twice as many, the more … the more",
      kicker: "Comparing data · Writing Task 1 and Task 2",
      topic: "Comparison",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Compare the figures in one clause: **Spain: women 24 hours of housework a week, men 11 hours.** · **2015: holiday visitors 14.2 million, business visitors 6.8 million.**" },
            { k: "p", text: "Model versions: In Spain, women did 24 hours of housework a week, **more than twice as much as men**, who did 11 hours (T1-30 · Model A). In 2015, 14.2 million visitors came on holiday, **more than twice as many as** the 6.8 million business visitors (T1-34 · Model A). much for an amount (hours of housework), many for a number of people." },
          ],
        },
        {
          k: "panel",
          tone: "info",
          title: "The rule",
          body: [
            { k: "p", text: "**Multiples** use as … as: **twice / three times / ten times + as many / as much / as high / as likely + as**. Use **as many** with countable nouns and **as much** with uncountable amounts. Add more than, almost, roughly or about for accuracy: more than twice as many, roughly twice as high. For fractions: **half as many as**, **a third as much as**." },
            { k: "p", text: "A multiple can also be a verb or an adverb: the figure **doubled / tripled / quadrupled**, rose **almost sixfold**, increased **ninefold**. Do not write two times; use **twice**." },
            { k: "p", text: "**The double comparative** shows that two things change together: **the + comparative + clause, the + comparative + clause**. The earlier children start reading, the stronger their vocabulary becomes. The longer people wait, the more expensive the solution will be. It is a strong, natural way to state a trend in Task 2 and Part 3, and the comma between the two halves is part of the form." },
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
                ["(more than) twice as many + noun + as", "[[more than twice as many arrivals as]] any of the others", "Countable."],
                ["(more than) twice as much (+ noun) + as", "[[twice as much as]] nuclear energy", "Uncountable or amounts."],
                ["X times as + adj + as", "[[twice as high]] in Japan … [[as]] in Vietnam", "With an adjective."],
                ["twice as likely as + noun + to + verb", "[[more than twice as likely as boys to gain]] a top grade", "Probability."],
                ["verb: doubled, tripled, rose X-fold", "rose [[almost sixfold]] to 35%", "Change over time."],
                ["The + comparative …, the + comparative …", "[[The longer]] people wait, [[the more expensive]] the solution", "Two changes linked."],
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
                { code: "T1-06", where: "B", quote: "In 1995, coal produced 120 TWh, three times as much as gas (40 TWh) and twice as much as nuclear energy (60 TWh), while renewables contributed a mere 5 TWh.", mark: ["three times as much as gas", "twice as much as nuclear energy"], note: "Two multiples in an appositive after the main figure." },
                { code: "T1-14", where: "A", quote: "Spain was by far the most visited destination throughout, attracting more than twice as many arrivals as any of the others in almost every year shown.", mark: ["more than twice as many arrivals as any of the others"] },
                { code: "T1-22", where: "A", quote: "This meant that girls were more than twice as likely as boys to gain a top grade in this subject.", mark: ["more than twice as likely as boys to gain"] },
                { code: "T1-60", where: "A", quote: "Leisure spending was relatively low everywhere, but it was roughly twice as high in Japan, Germany and the USA, at 10% to 11%, as in Vietnam and India, at 5% to 6%.", mark: ["roughly twice as high in Japan, Germany and the USA", "as in Vietnam and India"], note: "as … as split by a long phrase; the reader still follows it because both halves start with in." },
                { code: "T1-30", where: "A", quote: "In Japan, the figure for women was similar (23 hours), but men contributed only 5 hours, meaning that women did more than four times as much.", mark: ["more than four times as much"], note: "The second as … is left out because it is clear (as men)." },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "In T1-22 · Model A the raw figures for art were 34% of girls and 15% of boys. The writer does not repeat them; the sentence interprets them: girls were **more than twice as likely as boys** to gain a top grade. That turns data into meaning, which is what the Band 9 Task 1 descriptor asks for when it rewards a clear overview and well-selected key features." },
            { k: "p", text: "Accuracy matters as much as range: more than twice, roughly twice, almost four times. A Band 6 report often says “two times more than” for any large gap. Calculate before you write, and choose the word that matches the number." },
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
                ["two times more than men", "twice as much as men", "twice, and as … as."],
                ["twice as many money as", "twice as much money as", "much for uncountable nouns."],
                ["The more you practise, you will be better.", "The more you practise, the better you become.", "Both halves start with the + comparative."],
                ["three times higher as in 2010", "three times as high as in 2010", "as … as, not … as."],
                ["The price doubled to twice.", "The price doubled.", "doubled already means became twice as high."],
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
              id: "17.2",
              title: "Multiples",
              instr: "Write one comparison sentence for each pair of figures.",
              items: [
                "Car owners: city A 600,000, city B 200,000.",
                "Water used per person: Canada 300 litres, Vietnam 150 litres.",
                "Chance of finding a job: graduates 80%, non-graduates 38%.",
                "Sales: 2010 4 million, 2020 12 million.",
              ],
              answers: [
                "City A had three times as many car owners as city B.",
                "Canadians used twice as much water per person as Vietnamese people.",
                "Graduates were more than twice as likely as non-graduates to find a job.",
                "Sales tripled from 4 million in 2010 to 12 million in 2020.",
              ],
              lines: true,
            },
            {
              k: "exercise",
              id: "17.3",
              title: "The more …, the more …",
              instr: "Join the ideas with a double comparative.",
              items: [
                "People earn more. They spend more.",
                "A city grows bigger. Traffic gets worse.",
                "You start a language early. It is easy to learn.",
              ],
              answers: [
                "The more people earn, the more they spend.",
                "The bigger a city grows, the worse its traffic gets.",
                "The earlier you start a language, the easier it is to learn.",
              ],
              lines: true,
            },
          ],
        },
      ],
    },
  ],
};
