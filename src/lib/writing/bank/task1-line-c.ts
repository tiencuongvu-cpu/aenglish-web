import type { Task1Prompt } from "../types";

export const TASK1_LINE_C: Task1Prompt[] = [
  {
    id: "t1-line-13",
    task: 1,
    type: "line",
    topic: "cities",
    title: "Electric cars in new car sales",
    prompt: "The graph below shows the percentage of new cars sold that were electric in four countries between 2015 and 2025.",
    visuals: [
      {
        kind: "line",
        title: "Electric cars as a share of new car sales, 2015–2025",
        unit: "% of new cars sold",
        x: ["2015", "2017", "2019", "2021", "2023", "2025"],
        series: [
          { name: "Norway", values: [22, 39, 56, 86, 90, 96] },
          { name: "China", values: [1, 2, 5, 16, 35, 48] },
          { name: "Germany", values: [1, 2, 3, 26, 24, 20] },
          { name: "USA", values: [1, 1, 2, 5, 9, 10] },
        ],
        yMax: 100,
      },
    ],
    plan: {
      thinking: [
        "A percentage of new car sales, not the number of cars. Use 'share' or 'proportion'; changes are in percentage points.",
        "Norway led from start to finish and almost reached 100%. China grew fastest after 2019. Germany jumped in 2021 then fell back. The USA stayed low.",
        "Find a crossing point: China overtook Germany after 2021.",
      ],
      thesis: "Electric cars gained market share in all four countries, but Norway was far ahead, China rose fastest late in the period, Germany peaked in 2021, and the USA remained low.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Norway far ahead; China fast; Germany peak; USA low.", develop: [] },
        { role: "Body 1", idea: "Norway.", develop: ["22% → 96%; biggest jump 2019–2021."] },
        { role: "Body 2", idea: "The other three.", develop: ["China 1% → 48%, overtaking Germany.", "Germany 3% → 26% (2021) → 20%.", "USA ≤10%."] },
      ],
      language: ["market share", "percentage points", "overtake", "peak and then decline", "remain marginal", "near-total"],
    },
    samples: [
      {
        approach: "The leader, then the rest",
        text: `The line graph shows the proportion of new cars sold that were electric in Norway, China, Germany and the USA between 2015 and 2025.

Overall, electric cars took a larger share of the market in all four countries, but Norway was far ahead of the others throughout. China experienced the fastest growth in the second half of the period, whereas Germany's share peaked in 2021 and the USA lagged behind the rest.

Norway already had a substantial share of 22% in 2015, and this figure rose rapidly to 56% by 2019. The most dramatic increase came over the next two years, when the share jumped by 30 percentage points to 86%. By 2025, almost all new cars sold in Norway were electric, at 96%.

In the other three countries, electric cars accounted for only 1% of sales in 2015. China's share remained small until 2019 but then grew sharply, reaching 48% by the end of the period. Germany saw a sudden rise from 3% to 26% between 2019 and 2021, but its figure then declined to 20%, allowing China to overtake it. The USA showed the slowest progress, with electric cars making up just 10% of new car sales in 2025.`,
        notes: {
          ta: "A clear overview identifies the four different patterns without numbers. Data are accurate and well selected, including the 30-percentage-point jump in Norway and the crossing point where China overtook Germany.",
          cc: "Logical structure: the leader in Body 1, the three countries that began at 1% in Body 2. Time references ('over the next two years', 'By 2025', 'then') and contrast ('but') make the progression clear.",
          lr: "Precise vocabulary: 'took a larger share of the market', 'lagged behind', 'a substantial share', 'percentage points', 'accounted for', 'overtake', 'making up'.",
          gra: "Accurate range: relative clause with 'when', past simple and past perfect-like time phrases, participle clauses ('allowing China to overtake it', 'with electric cars making up…'). Error-free.",
        },
        study: {
          grammar: [
            ["Relative clause with 'when' for a time period", "The most dramatic increase came over the next two years, when the share jumped by 30 percentage points to 86%", "Adds detail about what happened in that period."],
            ["Participle clause showing a result", "its figure then declined to 20%, allowing China to overtake it", "Shows the consequence of the fall."],
            ["'with' + noun + -ing", "with electric cars making up just 10% of new car sales in 2025", "A compact way to add a final figure."],
          ],
          vocab: [
            ["substantial", "large in amount"],
            ["lagged", "moved more slowly than others"],
            ["overtake", "go past something that was ahead"],
            ["peaked", "reached the highest point"],
            ["proportion", "a part of the whole"],
          ],
          phrases: ["took a larger share of the market", "lagged behind", "a substantial share", "percentage points", "accounted for", "making up"],
          sentences: ["The most dramatic increase came over the next two years, when the share jumped by 30 percentage points to 86%.", "By 2025, almost all new cars sold in Norway were electric, at 96%."],
        },
      },
      {
        approach: "Grouped by pattern: steady growth vs rise and fall",
        text: `The graph compares the percentage of new car sales accounted for by electric vehicles in four countries over the decade from 2015 to 2025.

It is clear that the share of electric cars increased in every country, although the scale and pattern of growth differed widely. Norway reached near-total adoption, while in the USA electric cars remained a small minority of sales.

Three countries saw continuous growth. Norway's figure rose in every period, from 22% to 96%, more than quadrupling over the decade. China started at only 1% and changed little until 2019, after which its share climbed steeply to 16% in 2021 and 48% in 2025. The USA also grew without interruption, but extremely slowly, reaching only 10% by the end.

Germany followed a different pattern. Its share was just 3% in 2019 but increased almost ninefold to 26% in only two years, briefly making it the second-highest of the four. However, the figure then fell back to 24% in 2023 and 20% in 2025. As a result, Germany ended the period well behind China, which had been below it in 2021.`,
        notes: {
          ta: "A different but valid grouping (continuous growth vs rise and fall). The overview is clear, and figures are accurate, including derived comparisons ('more than quadrupling', 'almost ninefold') that are mathematically correct.",
          cc: "Topic sentences control each paragraph ('Three countries saw continuous growth', 'Germany followed a different pattern'). Cohesion is achieved through 'after which', 'also', 'However' and 'As a result'.",
          lr: "Accurate, varied vocabulary: 'near-total adoption', 'a small minority', 'more than quadrupling', 'climbed steeply', 'without interruption', 'almost ninefold', 'fell back'.",
          gra: "Accurate range: participle clauses ('more than quadrupling over the decade', 'briefly making it the second-highest'), past perfect in a relative clause ('which had been below it in 2021'). Error-free.",
        },
        study: {
          grammar: [
            ["Past perfect in a relative clause", "Germany ended the period well behind China, which had been below it in 2021", "Shows an earlier situation that later changed."],
            ["Participle phrase with a multiplier", "from 22% to 96%, more than quadrupling over the decade", "'quadruple' = become four times bigger."],
            ["'Three countries saw …' as a topic sentence", "Three countries saw continuous growth.", "Groups data before giving details."],
          ],
          vocab: [
            ["adoption", "starting to use something new"],
            ["minority", "a smaller part of a group"],
            ["quadrupling", "becoming four times as large"],
            ["ninefold", "nine times as much"],
            ["briefly", "for a short time"],
          ],
          phrases: ["near-total adoption", "a small minority", "climbed steeply", "without interruption", "fell back", "well behind"],
          sentences: ["Three countries saw continuous growth.", "Germany followed a different pattern."],
        },
      },
    ],
  },
  {
    id: "t1-line-14",
    task: 1,
    type: "line",
    topic: "culture",
    title: "Monthly visitors to three museums",
    prompt: "The graph below shows the number of visitors to three museums in a city in each month of one year.",
    visuals: [
      {
        kind: "line",
        title: "Monthly visitors to three museums",
        unit: "thousands of visitors",
        x: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        series: [
          { name: "Art Museum", values: [42, 38, 45, 52, 60, 78, 95, 98, 70, 55, 44, 50] },
          { name: "Science Museum", values: [58, 64, 70, 66, 50, 46, 72, 75, 48, 62, 60, 68] },
          { name: "History Museum", values: [20, 22, 25, 28, 30, 32, 35, 36, 30, 27, 24, 22] },
        ],
      },
    ],
    plan: {
      thinking: [
        "This is a seasonal pattern within one year, not a long-term trend. Talk about months and seasons (summer peak, school holidays).",
        "Art Museum: strong summer peak (98k in August). Science: two higher periods (spring/school terms and July–August) and dips in May–June and September. History: lowest and most stable.",
        "Crossing points: the Science Museum led from January to April and again from October; the Art Museum led from May to September.",
      ],
      thesis: "The Art Museum had a strong summer peak, the Science Museum fluctuated with higher figures during school terms and holidays, and the History Museum was the least visited and most stable.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Summer peak; Science fluctuates; History lowest.", develop: [] },
        { role: "Body 1", idea: "Art Museum.", develop: [] },
        { role: "Body 2", idea: "Science and History.", develop: [] },
      ],
      language: ["seasonal variation", "peak in August", "dip", "overtake", "the busiest month", "the quietest month", "remain relatively stable"],
    },
    samples: [
      {
        approach: "Most variable to most stable",
        text: `The line graph illustrates how many people visited three museums in one city each month over the course of a year.

Overall, the Art Museum showed the greatest seasonal variation, with a sharp peak in summer, while visitor numbers at the Science Museum fluctuated throughout the year. The History Museum was consistently the least popular and experienced the smallest changes.

The Art Museum attracted 42,000 visitors in January, and after a slight dip in February, its numbers climbed steadily through spring. Growth accelerated in summer, reaching a peak of 98,000 in August, more than two and a half times the February low of 38,000. Attendance then fell sharply to 44,000 in November, before recovering slightly to 50,000 in December.

The Science Museum was the busiest of the three in the first part of the year, rising to 70,000 in March. However, it saw a dip in May and June, falling as low as 46,000, before a second peak of 75,000 in August and another fall to 48,000 in September. The History Museum, by contrast, followed a gentle curve, increasing from 20,000 in January to a high of 36,000 in August and then returning to 22,000 by December.`,
        notes: {
          ta: "The overview compares the three patterns clearly. Details are accurate and well chosen: peaks, lows and the key calculation ('more than two and a half times the February low'). The writer notes when the Science Museum led.",
          cc: "The paragraphs move from the most variable museum to the others, and each paragraph follows the year in order. Linking is natural ('after a slight dip', 'then', 'However', 'by contrast').",
          lr: "Appropriate vocabulary for a seasonal graph: 'over the course of a year', 'seasonal variation', 'a slight dip', 'Growth accelerated', 'the February low', 'followed a gentle curve'.",
          gra: "Accurate range: relative clause with 'when', participle clause ('reaching a peak of 98,000'), comparison with 'more than two and a half times', 'before recovering'. Error-free.",
        },
        study: {
          grammar: [
            ["Comparison with a multiple", "a peak of 98,000 in August, more than two and a half times the February low of 38,000", "Compare the highest and lowest points with a multiple."],
            ["Participle clause for a low point", "it saw a dip in May and June, falling as low as 46,000", "'as low as' stresses how small the figure became."],
            ["'by contrast' in the middle of a sentence", "The History Museum, by contrast, followed a gentle curve", "Signals a different pattern smoothly."],
          ],
          vocab: [
            ["variation", "change; difference"],
            ["dip", "a small, short fall"],
            ["attendance", "the number of people who go to an event or place"],
            ["curve", "a line that bends gradually"],
            ["consistently", "always; in every case"],
          ],
          phrases: ["over the course of a year", "seasonal variation", "a slight dip", "reaching a peak of", "the February low", "followed a gentle curve"],
          sentences: ["Overall, the Art Museum showed the greatest seasonal variation, with a sharp peak in summer", "The History Museum, by contrast, followed a gentle curve"],
        },
      },
      {
        approach: "Grouped by season",
        text: `The graph shows the monthly number of visitors to an art museum, a science museum and a history museum in one city over a twelve-month period.

It is clear that summer was the busiest season for all three museums, particularly for the Art Museum. The Science Museum attracted the most visitors for much of the year, but the Art Museum overtook it in the summer months, while the History Museum remained in third place throughout.

From January to April, the Science Museum was clearly the most popular, receiving between 58,000 and 70,000 visitors a month, compared with 38,000 to 52,000 at the Art Museum and fewer than 30,000 at the History Museum. In May, however, Science Museum attendance fell to 50,000, and the Art Museum moved into first place with 60,000.

The summer brought the highest figures. The Art Museum's numbers almost doubled between April and July, peaking at 98,000 in August. The Science Museum also recovered strongly to 75,000 in that month, and the History Museum reached its highest point of 36,000. In the autumn, all three declined, and the Science Museum regained the lead in October, staying ahead until the end of the year with 60,000 and 68,000 visitors in November and December respectively.`,
        notes: {
          ta: "A valid organisation by season, with an accurate overview and well-chosen comparisons. The writer identifies the changes in leadership (Art Museum taking the lead in May; Science Museum regaining it in October), and all figures are correct.",
          cc: "Clear chronological grouping (January–April, summer, autumn) with topic sentences. Comparisons are made within each period, so the reader can easily follow the three lines.",
          lr: "Varied vocabulary: 'the busiest season', 'overtook', 'moved into first place', 'almost doubled', 'recovered strongly', 'regained the lead', 'respectively'.",
          gra: "Accurate range: participle clause ('receiving between 58,000 and 70,000 visitors a month'), 'compared with', participle clause ('staying ahead until…'), 'respectively'. Error-free.",
        },
        study: {
          grammar: [
            ["'compared with' to put figures side by side", "receiving between 58,000 and 70,000 visitors a month, compared with 38,000 to 52,000 at the Art Museum", "Compares ranges for different lines."],
            ["'respectively' to match two figures", "with 60,000 and 68,000 visitors in November and December respectively", "'respectively' = in the same order as the months mentioned."],
            ["'The summer brought …'", "The summer brought the highest figures.", "A season as subject is natural and varied."],
          ],
          vocab: [
            ["overtook", "went past (past of overtake)"],
            ["regained", "got back"],
            ["respectively", "in the order mentioned"],
            ["declined", "went down"],
            ["popular", "liked or visited by many people"],
          ],
          phrases: ["the busiest season", "moved into first place", "almost doubled", "recovered strongly", "its highest point", "regained the lead"],
          sentences: ["The summer brought the highest figures.", "It is clear that summer was the busiest season for all three museums, particularly for the Art Museum."],
        },
      },
    ],
  },
  {
    id: "t1-line-15",
    task: 1,
    type: "line",
    topic: "environment",
    title: "Wild fish catches and fish farming",
    prompt: "The graph below shows world fish production from wild catches and from fish farming between 1990 and 2020.",
    visuals: [
      {
        kind: "line",
        title: "World fish production, 1990–2020",
        unit: "million tonnes",
        x: ["1990", "1995", "2000", "2005", "2010", "2015", "2020"],
        series: [
          { name: "Wild catch", values: [86, 92, 94, 92, 90, 91, 90] },
          { name: "Fish farming", values: [17, 25, 34, 44, 59, 77, 88] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Two sources of fish in million tonnes. Wild catch levels off; farming grows fivefold and almost catches up.",
        "Calculate the total if useful (103 → 178) and the gap (69 → 2).",
      ],
      thesis: "Wild catches levelled off at around 90 million tonnes, while fish farming grew rapidly and had almost caught up by 2020.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Wild stable; farming rose sharply; nearly equal.", develop: [] },
        { role: "Body 1", idea: "Wild catch.", develop: [] },
        { role: "Body 2", idea: "Farming and the gap.", develop: [] },
      ],
      language: ["level off", "plateau", "fivefold", "catch up with", "the gap narrowed", "total production"],
    },
    samples: [
      {
        approach: "One line per paragraph",
        text: `The line graph compares the amount of fish produced worldwide from wild catches and from fish farming over a thirty-year period from 1990 to 2020.

Overall, the quantity of fish caught in the wild rose slightly at first and then remained almost unchanged, whereas fish farming expanded dramatically. By the end of the period, the two sources were producing almost the same amount.

In 1990, wild catches amounted to 86 million tonnes. This figure increased to a peak of 94 million tonnes in 2000, after which it fell slightly and then levelled off, fluctuating between 90 and 92 million tonnes for the remaining two decades. It stood at 90 million tonnes in 2020.

Fish farming, on the other hand, started at a much lower level of 17 million tonnes in 1990. It grew in every five-year period, and the pace of growth increased over time: production doubled to 34 million tonnes by 2000 and then rose to 59 million tonnes by 2010, before reaching 88 million tonnes in 2020. This was more than five times the 1990 figure. As a result, the difference between the two sources shrank from 69 million tonnes at the start of the period to just 2 million tonnes at the end.`,
        notes: {
          ta: "The overview captures both trends and the key result (near equality by 2020). Figures and calculations are accurate (a peak of 94 in 2000; more than fivefold growth; the gap shrinking from 69 to 2 million tonnes).",
          cc: "Clear organisation, one source per paragraph. 'after which', 'on the other hand', the colon introducing details and 'As a result' create logical flow.",
          lr: "Precise vocabulary: 'amounted to', 'levelled off', 'fluctuating between', 'the pace of growth increased', 'more than five times', 'shrank'.",
          gra: "Accurate range: past continuous for a state at the end of a period ('were producing'), relative clause ('after which it fell slightly'), participle clause, colon followed by a sequence. Error-free.",
        },
        study: {
          grammar: [
            ["Colon to introduce supporting details", "the pace of growth increased over time: production doubled to 34 million tonnes by 2000 and then rose to 59 million tonnes by 2010", "The colon promises evidence for the claim before it."],
            ["'amount to' for a total", "In 1990, wild catches amounted to 86 million tonnes", "'amount to' = add up to; reach a total of."],
            ["Participle clause for a range", "levelled off, fluctuating between 90 and 92 million tonnes for the remaining two decades", "Describes a stable line precisely."],
          ],
          vocab: [
            ["quantity", "amount"],
            ["levelled off", "stopped rising and stayed at the same level"],
            ["expanded", "grew larger"],
            ["remaining", "left; still to come"],
            ["shrank", "became smaller"],
          ],
          phrases: ["amounted to", "levelled off", "fluctuating between", "the pace of growth", "more than five times", "almost the same amount"],
          sentences: ["By the end of the period, the two sources were producing almost the same amount.", "It grew in every five-year period, and the pace of growth increased over time"],
        },
      },
      {
        approach: "Comparison by period",
        text: `The graph illustrates changes in global fish production from two sources, wild catches and fish farming, between 1990 and 2020.

It is clear that wild fish catches were far higher than farmed fish production in 1990 but then plateaued, while fish farming grew rapidly throughout the period. As a result, total fish production rose considerably, and farming almost matched wild catches by 2020.

During the first decade, both sources increased. Wild catches went up from 86 to 94 million tonnes, while farmed fish production doubled from 17 to 34 million tonnes. Combined, the two sources produced 103 million tonnes in 1990 and 128 million tonnes in 2000.

After 2000, however, their paths diverged. Wild catches stopped growing and dipped slightly, remaining at around 90 million tonnes until 2020. Fish farming, in contrast, continued to expand at an increasing rate, adding 25 million tonnes between 2000 and 2010 and a further 29 million tonnes in the following decade to reach 88 million tonnes. Consequently, total production climbed to 178 million tonnes in 2020, with almost half coming from fish farms, compared with only about one sixth in 1990.`,
        notes: {
          ta: "A different but valid approach, comparing the periods before and after 2000 and adding totals. All calculations are correct (103, 128 and 178 million tonnes; increases of 25 and 29 million tonnes; farming's share rising from about one sixth to almost half).",
          cc: "Each body paragraph covers a period, with a clear topic sentence ('During the first decade, both sources increased', 'After 2000, however, their paths diverged'). Cohesive devices are well chosen.",
          lr: "Varied and precise vocabulary: 'plateaued', 'almost matched', 'Combined', 'their paths diverged', 'dipped slightly', 'at an increasing rate', 'a further 29 million tonnes'.",
          gra: "Accurate range: past participle at the start ('Combined, …'), participle clauses ('remaining at around 90 million tonnes', 'adding 25 million tonnes…'), 'with almost half coming from…'. Error-free.",
        },
        study: {
          grammar: [
            ["Past participle at the start of a sentence", "Combined, the two sources produced 103 million tonnes in 1990", "'Combined' = when added together."],
            ["'with' + noun + -ing for a proportion", "with almost half coming from fish farms, compared with only about one sixth in 1990", "Adds a share at the end of the sentence."],
            ["'their paths diverged'", "After 2000, however, their paths diverged.", "A clear topic sentence for two lines that start to move differently."],
          ],
          vocab: [
            ["plateaued", "stayed at the same level after rising"],
            ["diverged", "moved in different directions"],
            ["combined", "added together"],
            ["consequently", "as a result"],
            ["global", "of the whole world"],
          ],
          phrases: ["almost matched", "their paths diverged", "dipped slightly", "at an increasing rate", "a further 29 million tonnes", "about one sixth"],
          sentences: ["After 2000, however, their paths diverged.", "During the first decade, both sources increased."],
        },
      },
    ],
  },
  {
    id: "t1-line-16",
    task: 1,
    type: "line",
    topic: "environment",
    title: "Recycling rates for four materials",
    prompt: "The graph below shows the percentage of four types of household waste that was recycled in one country between 2000 and 2025.",
    visuals: [
      {
        kind: "line",
        title: "Household waste recycled by material, 2000–2025",
        unit: "% recycled",
        x: ["2000", "2005", "2010", "2015", "2020", "2025"],
        series: [
          { name: "Paper", values: [45, 55, 64, 70, 72, 73] },
          { name: "Glass", values: [30, 42, 55, 66, 74, 80] },
          { name: "Metal cans", values: [20, 28, 38, 50, 58, 62] },
          { name: "Plastic", values: [5, 7, 10, 14, 20, 28] },
        ],
        yMax: 100,
      },
    ],
    plan: {
      thinking: [
        "Percentages of each material that was recycled. All four rose. Paper led until glass overtook it between 2015 and 2020.",
        "Plastic remained far lower, but its growth sped up at the end.",
      ],
      thesis: "Recycling rates rose for all four materials; glass overtook paper to become the most recycled, while plastic remained by far the lowest.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "All rose; glass overtook paper; plastic lowest.", develop: [] },
        { role: "Body 1", idea: "Paper and glass.", develop: [] },
        { role: "Body 2", idea: "Metal and plastic.", develop: [] },
      ],
      language: ["recycling rate", "overtake", "slow down", "lag far behind", "more than fivefold", "percentage points"],
    },
    samples: [
      {
        approach: "Top two, then bottom two",
        text: `The line graph shows the proportion of paper, glass, metal cans and plastic from households that was recycled in one country at five-year intervals between 2000 and 2025.

Overall, recycling rates increased for all four materials. Paper was the most recycled material at the start of the period, but it was overtaken by glass, while plastic had by far the lowest recycling rate throughout.

In 2000, 45% of household paper was recycled, compared with 30% of glass. The rate for paper rose quickly to 70% in 2015 but then grew only slightly, reaching 73% in 2025. Glass recycling, in contrast, continued to increase strongly. It climbed by 36 percentage points in the first fifteen years and overtook paper between 2015 and 2020, finishing at 80%, the highest figure on the graph.

Metal cans followed a steady upward trend, with their recycling rate more than tripling from 20% to 62% over the period. Plastic started from just 5%, and its rate remained low for many years, reaching only 14% in 2015. However, growth accelerated after that, and by 2025 more than a quarter of plastic waste was recycled (28%), although this was still far below the rates for the other materials.`,
        notes: {
          ta: "The overview highlights the three key features clearly. Details are accurate, including calculations ('36 percentage points', 'more than tripling') and the crossing point where glass overtook paper.",
          cc: "Logical grouping (higher pair, lower pair) with good use of contrast ('in contrast', 'However', 'although'). Each paragraph moves chronologically.",
          lr: "Precise data vocabulary: 'recycling rates', 'was overtaken by', 'percentage points', 'a steady upward trend', 'more than tripling', 'growth accelerated', 'more than a quarter'.",
          gra: "Accurate range: passive ('was overtaken by', 'was recycled'), participle clause ('finishing at 80%'), 'with' + noun + -ing, and 'although' clause. Error-free.",
        },
        study: {
          grammar: [
            ["Passive with 'by' for a change in ranking", "it was overtaken by glass", "Keeps the first subject (paper) while showing the change."],
            ["'more than' + fraction", "by 2025 more than a quarter of plastic waste was recycled (28%)", "Fractions make figures easier to read."],
            ["'with' + noun + -ing for a change", "with their recycling rate more than tripling from 20% to 62% over the period", "Adds a calculation at the end of a sentence."],
          ],
          vocab: [
            ["proportion", "part of the whole"],
            ["overtaken", "passed by something that was behind"],
            ["tripling", "becoming three times as large"],
            ["accelerated", "became faster"],
            ["steady", "regular and gradual"],
          ],
          phrases: ["recycling rates", "by far the lowest", "percentage points", "a steady upward trend", "more than tripling", "growth accelerated"],
          sentences: ["Paper was the most recycled material at the start of the period, but it was overtaken by glass, while plastic had by far the lowest recycling rate throughout.", "However, growth accelerated after that"],
        },
      },
      {
        approach: "By growth: slowing vs speeding up",
        text: `The graph compares the percentages of four household materials (paper, glass, metal cans and plastic) that were recycled in one country from 2000 to 2025.

It is clear that the recycling of every material improved considerably over the twenty-five years. While paper recycling slowed down after 2015, the rates for glass, metal and especially plastic continued to rise, and glass replaced paper as the most recycled material.

Paper showed rapid growth in the early years, from 45% in 2000 to 64% in 2010, but its rate of increase then slowed, with a rise of only 3 percentage points between 2015 and 2025. By contrast, glass recycling rose by between 11 and 13 percentage points in every five-year period until 2015, and it continued to grow afterwards, ending at 80%, which was 7 percentage points above paper.

Metal cans and plastic were recycled at lower rates. The figure for metal cans rose consistently, reaching 50% in 2015 and 62% in 2025. Plastic recycling increased only slowly at first, adding 9 percentage points in fifteen years, but it then doubled from 14% to 28% in the final decade. Even so, plastic remained the least recycled material by a wide margin.`,
        notes: {
          ta: "A valid alternative organised by the pattern of growth. The overview is clear, and all figures and calculations are accurate (paper +3 points 2015–2025; glass +11 to +13 points each period to 2015; 7 points above paper; plastic +9 points then doubling).",
          cc: "Clear structure with contrast between slowing and accelerating growth. Topic sentences and linkers ('By contrast', 'afterwards', 'at first', 'Even so') guide the reader.",
          lr: "Accurate, varied vocabulary: 'improved considerably', 'slowed down', 'its rate of increase', 'replaced paper as', 'rose consistently', 'by a wide margin'.",
          gra: "Accurate range: 'with a rise of only…', relative clause ('which was 7 percentage points above paper'), passive ('were recycled at lower rates'), past simple throughout. Error-free.",
        },
        study: {
          grammar: [
            ["'by between X and Y' for a range of changes", "glass recycling rose by between 11 and 13 percentage points in every five-year period until 2015", "Summarises several changes at once."],
            ["Relative clause comparing two lines", "ending at 80%, which was 7 percentage points above paper", "Adds a comparison to a final figure."],
            ["'Even so' for concession", "Even so, plastic remained the least recycled material by a wide margin.", "Admits progress but keeps the main point."],
          ],
          vocab: [
            ["considerably", "a lot"],
            ["replaced", "took the place of"],
            ["consistently", "regularly, without change in direction"],
            ["margin", "the difference between two amounts"],
            ["afterwards", "after that time"],
          ],
          phrases: ["improved considerably", "slowed down", "its rate of increase", "replaced paper as", "rose consistently", "by a wide margin"],
          sentences: ["Even so, plastic remained the least recycled material by a wide margin.", "Metal cans and plastic were recycled at lower rates."],
        },
      },
    ],
  },
];
