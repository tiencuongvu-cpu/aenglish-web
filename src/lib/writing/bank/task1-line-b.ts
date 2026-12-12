import type { Task1Prompt } from "../types";

export const TASK1_LINE_B: Task1Prompt[] = [
  {
    id: "t1-line-11",
    task: 1,
    type: "line",
    topic: "media",
    title: "Cinema tickets and streaming subscriptions",
    prompt: "The graph below shows the number of cinema tickets sold and the number of video streaming subscriptions in one country between 2010 and 2025.",
    visuals: [
      {
        kind: "line",
        title: "Cinema tickets and streaming subscriptions, 2010–2025",
        unit: "millions",
        x: ["2010", "2013", "2016", "2019", "2022", "2025"],
        series: [
          { name: "Cinema tickets sold", values: [165, 172, 168, 176, 98, 120] },
          { name: "Streaming subscriptions", values: [2, 9, 24, 41, 63, 74] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Two lines in the same unit (millions), but they measure different things: tickets (each visit) and subscriptions (each paying account). Name them precisely.",
        "Key features: cinema stable, then a sharp fall in 2022 and a partial recovery; streaming grows every period. There is no crossing point: cinema stays higher.",
        "Past simple for the whole period, because 2025 is the end of the data.",
      ],
      thesis: "Streaming subscriptions rose continuously, while cinema ticket sales were stable until a sharp drop in 2022 and only partly recovered, though they remained higher throughout.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase: what, where, when.", develop: ["'number of cinema tickets sold' → 'how many cinema tickets were bought'"] },
        { role: "Overview", idea: "Opposite patterns; cinema still higher.", develop: ["Streaming: uninterrupted growth.", "Cinema: stable, collapse, partial recovery."] },
        { role: "Body 1", idea: "Cinema.", develop: ["165m → 176m (2019): narrow range.", "Fell to 98m in 2022, recovered to 120m."] },
        { role: "Body 2", idea: "Streaming.", develop: ["2m → 41m by 2019 → 74m in 2025.", "Gap narrowed from 163m to 46m."] },
      ],
      language: ["fluctuate within a narrow range", "plummet", "recover partially", "uninterrupted growth", "the gap narrowed", "remain ahead"],
    },
    samples: [
      {
        approach: "One paragraph per line",
        text: `The line graph compares the number of cinema tickets sold with the number of video streaming subscriptions in one country from 2010 to 2025.

Overall, streaming subscriptions grew continuously throughout the period, whereas cinema ticket sales were broadly stable until a sudden fall in 2022, after which they recovered only partially. Despite these opposite trends, cinema tickets outnumbered subscriptions in every year shown.

Cinema attendance fluctuated within a narrow range during the first decade, starting at 165 million tickets in 2010 and peaking at 176 million in 2019. In 2022, however, sales plummeted to 98 million, a fall of more than 40%. By 2025, the figure had climbed back to 120 million, which was still well below its earlier level.

Streaming, by contrast, began from a very low base of just 2 million subscriptions in 2010. The total rose steadily to 41 million by 2019 and then accelerated, reaching 63 million in 2022 and 74 million at the end of the period. As a result, the gap between the two lines narrowed dramatically, from 163 million in 2010 to only 46 million in 2025.`,
        notes: {
          ta: "The overview identifies the opposite trends and the key fact that cinema stayed ahead, without numbers. Figures are accurate and well selected, including calculated comparisons ('a fall of more than 40%', the gap narrowing from 163 million to 46 million) that show real analysis.",
          cc: "Each body paragraph deals with one line and ends with a meaningful comparison. 'however', 'By 2025', 'by contrast' and 'As a result' guide the reader logically.",
          lr: "Precise trend vocabulary: 'fluctuated within a narrow range', 'peaking at', 'plummeted', 'climbed back', 'from a very low base', 'accelerated', 'narrowed dramatically'.",
          gra: "Accurate range: past perfect ('had climbed back'), relative clauses ('after which they recovered only partially', 'which was still well below'), appositive ('a fall of more than 40%'). Error-free.",
        },
        study: {
          grammar: [
            ["Past perfect with 'By' + year", "By 2025, the figure had climbed back to 120 million", "Use the past perfect for a change completed before a point in the past."],
            ["'after which' to continue a time sequence", "a sudden fall in 2022, after which they recovered only partially", "Links two events without starting a new sentence."],
            ["Appositive to comment on a number", "sales plummeted to 98 million, a fall of more than 40%", "Adds a calculation after a comma."],
          ],
          vocab: [
            ["outnumbered", "were more in number than"],
            ["fluctuated", "went up and down"],
            ["plummeted", "fell very quickly and suddenly"],
            ["accelerated", "increased at a faster rate"],
            ["base", "starting level"],
          ],
          phrases: ["fluctuated within a narrow range", "peaking at", "climbed back to", "from a very low base", "the gap between the two lines", "narrowed dramatically"],
          sentences: ["Despite these opposite trends, cinema tickets outnumbered subscriptions in every year shown.", "As a result, the gap between the two lines narrowed dramatically, from 163 million in 2010 to only 46 million in 2025."],
        },
      },
      {
        approach: "Grouped by time: before and after 2019",
        text: `The graph illustrates how cinema ticket sales and video streaming subscriptions changed in one country over a fifteen-year period beginning in 2010.

It is clear that streaming expanded rapidly and without interruption, while cinema-going was steady for most of the decade before declining sharply. Nevertheless, more cinema tickets than streaming subscriptions were sold in every year.

Between 2010 and 2019, the two markets behaved very differently. Ticket sales hardly changed, moving between 165 and 176 million, while streaming grew from a negligible 2 million subscriptions to 41 million. In other words, the new service was spreading quickly without reducing the number of cinema visits.

The period after 2019 saw much more dramatic change. Cinema ticket sales fell by 78 million to 98 million in 2022, the lowest figure on the graph, before rising to 120 million by 2025. Meanwhile, streaming subscriptions continued their upward climb, increasing by 33 million over the same six years to finish at 74 million. Consequently, the cinema's lead shrank from 135 million in 2019 to 46 million at the end of the period.`,
        notes: {
          ta: "A different, equally valid organisation by time, with an insightful observation ('the new service was spreading quickly without reducing the number of cinema visits'). All figures and calculations are accurate (fall of 78 million; increase of 33 million; lead of 135 million in 2019).",
          cc: "Body paragraphs open with clear topic sentences ('the two markets behaved very differently', 'The period after 2019 saw much more dramatic change'). 'In other words', 'Meanwhile' and 'Consequently' link ideas logically.",
          lr: "Varied, accurate vocabulary: 'without interruption', 'cinema-going', 'hardly changed', 'a negligible 2 million', 'upward climb', 'the cinema's lead shrank'.",
          gra: "Accurate range: 'more… than…' comparison, past simple and time phrases, participle clause ('increasing by 33 million…'), 'before rising'. Error-free.",
        },
        study: {
          grammar: [
            ["'The period after … saw …'", "The period after 2019 saw much more dramatic change.", "A time period as the subject of 'saw' is a natural way to start a paragraph."],
            ["'before' + -ing", "fell by 78 million to 98 million in 2022, the lowest figure on the graph, before rising to 120 million by 2025", "Shows the next stage of a trend."],
            ["'by' (amount) and 'to' (final level)", "fell by 78 million to 98 million", "'by' = the size of the change; 'to' = the new level."],
          ],
          vocab: [
            ["negligible", "very small; not important"],
            ["interruption", "a break or stop"],
            ["shrank", "became smaller (past of shrink)"],
            ["dramatic", "sudden and large"],
            ["consequently", "as a result"],
          ],
          phrases: ["without interruption", "hardly changed", "a negligible 2 million", "upward climb", "over the same six years", "the lowest figure on the graph"],
          sentences: ["In other words, the new service was spreading quickly without reducing the number of cinema visits.", "The period after 2019 saw much more dramatic change."],
        },
      },
    ],
  },
  {
    id: "t1-line-12",
    task: 1,
    type: "line",
    topic: "health",
    title: "Life expectancy in four countries",
    prompt: "The graph below shows average life expectancy at birth in four countries from 1960 to 2020.",
    visuals: [
      {
        kind: "line",
        title: "Life expectancy at birth, 1960–2020",
        unit: "years",
        x: ["1960", "1970", "1980", "1990", "2000", "2010", "2020"],
        series: [
          { name: "Japan", values: [68, 72, 76, 79, 81, 83, 84] },
          { name: "Brazil", values: [54, 59, 63, 66, 70, 73, 75] },
          { name: "India", values: [41, 48, 54, 58, 63, 67, 70] },
          { name: "Nigeria", values: [37, 41, 45, 46, 47, 51, 53] },
        ],
        yMax: 90,
        yLabel: "years",
      },
    ],
    plan: {
      thinking: [
        "Unit: years. Write 'life expectancy rose to 84 years', not '84%'.",
        "All four rose; the ranking never changed. India gained the most (29 years); Nigeria the least and slowed in 1980–2000.",
        "Gaps: India caught up with Brazil (13 years behind → 5), while Nigeria fell further behind Japan.",
      ],
      thesis: "Life expectancy increased in all four countries, with Japan highest throughout, but progress was fastest in India and slowest in Nigeria.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Rise everywhere; ranking fixed; India fastest, Nigeria slowest.", develop: [] },
        { role: "Body 1", idea: "Japan and Brazil.", develop: ["Japan 68 → 84 (slowing).", "Brazil 54 → 75."] },
        { role: "Body 2", idea: "India and Nigeria.", develop: ["India 41 → 70 (+29).", "Nigeria 37 → 53; stagnation 1980–2000."] },
      ],
      language: ["life expectancy at birth", "a gain of X years", "stagnate", "close the gap", "lag behind", "remain at the top"],
    },
    samples: [
      {
        approach: "Leaders, then followers",
        text: `The line graph shows how long people in Japan, Brazil, India and Nigeria could expect to live at birth, at ten-year intervals between 1960 and 2020.

Overall, life expectancy rose in all four countries, and their order remained unchanged, with Japan at the top and Nigeria at the bottom throughout. However, the pace of improvement varied considerably, being fastest in India and slowest in Nigeria.

In 1960, a baby born in Japan could expect to live 68 years, compared with 54 years in Brazil. Japanese life expectancy rose steadily to 81 years by 2000, after which gains slowed, reaching 84 years in 2020. Brazil followed a similar but lower path, climbing steadily by a total of 21 years to finish at 75.

The two remaining countries started from much lower levels. India recorded the most impressive improvement, from just 41 years to 70, a gain of 29 years, which reduced its gap with Brazil from 13 years to only 5. Nigeria, in contrast, made slower progress. After rising from 37 to 45 years by 1980, its figure almost stagnated for two decades, reaching only 47 in 2000, before increasing again to 53 by the end of the period.`,
        notes: {
          ta: "The overview gives the three key features (universal rise, unchanged ranking, different pace) clearly. Details are accurate and selected meaningfully, such as India's gain of 29 years and its narrowing gap with Brazil, and Nigeria's period of stagnation.",
          cc: "Grouping by level (higher pair, lower pair) gives a clear structure. Linking is natural ('after which gains slowed', 'The two remaining countries', 'in contrast').",
          lr: "Precise vocabulary for this data: 'could expect to live', 'the pace of improvement', 'followed a similar but lower path', 'the most impressive improvement', 'almost stagnated'.",
          gra: "Accurate range: participle clause ('being fastest in India…'), relative clauses ('which reduced its gap…'), 'compared with', past simple and past participle forms. Error-free.",
        },
        study: {
          grammar: [
            ["Participle clause to add detail to the overview", "the pace of improvement varied considerably, being fastest in India and slowest in Nigeria", "'being…' adds a precise explanation."],
            ["'a gain of' + amount after a comma", "from just 41 years to 70, a gain of 29 years", "Turns two numbers into one clear change."],
            ["'After rising …, its figure …'", "After rising from 37 to 45 years by 1980, its figure almost stagnated for two decades", "Shows one stage followed by another."],
          ],
          vocab: [
            ["expectancy", "the expected length (life expectancy = how long people are expected to live)"],
            ["considerably", "a lot"],
            ["impressive", "very good; deserving admiration"],
            ["stagnated", "stopped growing or developing"],
            ["remaining", "the others that are left"],
          ],
          phrases: ["could expect to live", "the pace of improvement", "followed a similar but lower path", "the most impressive improvement", "made slower progress", "by the end of the period"],
          sentences: ["Overall, life expectancy rose in all four countries, and their order remained unchanged, with Japan at the top and Nigeria at the bottom throughout.", "The two remaining countries started from much lower levels."],
        },
      },
      {
        approach: "Grouped by the size of the change",
        text: `The graph compares average life expectancy at birth in four countries, namely Japan, Brazil, India and Nigeria, over the sixty years from 1960 to 2020.

It is evident that people in all four nations were living considerably longer by 2020 than in 1960. Japan consistently had the highest life expectancy and Nigeria the lowest, and, perhaps surprisingly, the gap between these two countries was exactly the same at the end of the period as at the beginning.

The largest gains were seen in India and Brazil. Indian life expectancy rose almost without pause, from 41 years in 1960 to 70 in 2020, meaning that a child born at the end of the period could expect to live 29 years longer than one born at the start. Brazil's figure increased by 21 years, from 54 to 75, so the two countries ended the period much closer together.

Japan and Nigeria both gained 16 years, but in very different ways. Japan, which already had a relatively high life expectancy of 68 years in 1960, improved steadily to reach 84, with growth slowing as the figure approached the mid-eighties. Nigeria, starting from just 37 years, made rapid progress until 1980 but then gained only two years over the next two decades, which widened its gap with Japan to 34 years in 2000. Faster growth after that date brought the difference back down to 31 years, the same as in 1960.`,
        notes: {
          ta: "The overview gives the key features and an accurate, insightful observation: the Japan–Nigeria gap was 31 years in both 1960 and 2020. The body groups countries by the size of their gains, and every figure and calculation is correct (29, 21 and 16-year gains; the gap peaking at 34 years in 2000).",
          cc: "Clear organisation by size of change, with strong topic sentences ('The largest gains were seen in India and Brazil', 'Japan and Nigeria both gained 16 years, but in very different ways'). Reference words ('one born at the start', 'after that date') keep the text cohesive.",
          lr: "Precise, varied vocabulary: 'considerably longer', 'perhaps surprisingly', 'almost without pause', 'approached the mid-eighties', 'made rapid progress', 'brought the difference back down'.",
          gra: "Accurate range: comparative with 'than', 'the same… as…', participle clauses ('meaning that…', 'starting from just 37 years'), non-defining relative clauses. Error-free.",
        },
        study: {
          grammar: [
            ["'the same … as …' for an exact comparison", "the gap between these two countries was exactly the same at the end of the period as at the beginning", "Compare two times with 'the same… as…'."],
            ["Participle clause 'meaning that …'", "from 41 years in 1960 to 70 in 2020, meaning that a child born at the end of the period could expect to live 29 years longer", "Explains what the numbers mean for real people."],
            ["Non-defining relative clause with a number", "Japan, which already had a relatively high life expectancy of 68 years in 1960, improved steadily", "Adds background information about the subject."],
          ],
          vocab: [
            ["evident", "clear; easy to see"],
            ["consistently", "all the time, without change"],
            ["pause", "a short stop"],
            ["relatively", "when compared with others"],
            ["approached", "came close to"],
          ],
          phrases: ["considerably longer", "perhaps surprisingly", "almost without pause", "much closer together", "made rapid progress", "brought the difference back down"],
          sentences: ["Japan and Nigeria both gained 16 years, but in very different ways.", "The largest gains were seen in India and Brazil."],
        },
      },
    ],
  },
];
