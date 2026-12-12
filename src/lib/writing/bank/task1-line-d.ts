import type { Task1Prompt } from "../types";

export const TASK1_LINE_D: Task1Prompt[] = [
  {
    id: "t1-line-17",
    task: 1,
    type: "line",
    topic: "globalisation",
    title: "Passengers at three airports",
    prompt: "The graph below shows the number of passengers using three airports in one country between 2015 and 2025.",
    visuals: [
      {
        kind: "line",
        title: "Annual passengers at three airports, 2015–2025",
        unit: "million passengers",
        x: ["2015", "2017", "2019", "2021", "2023", "2025"],
        series: [
          { name: "Capital Airport", values: [42, 47, 52, 18, 45, 56] },
          { name: "Northport", values: [15, 18, 21, 8, 19, 24] },
          { name: "Lakeside", values: [4, 6, 9, 5, 12, 17] },
        ],
      },
    ],
    plan: {
      thinking: [
        "The obvious feature: all three fell sharply in 2021, then recovered. Do not guess the reason as a fact; describe the data.",
        "Compare recovery: Capital and Northport ended above 2019; Lakeside more than quadrupled overall and fell least in 2021.",
        "Ranking never changed: Capital ≫ Northport > Lakeside.",
      ],
      thesis: "Passenger numbers at all three airports grew, fell sharply in 2021 and then recovered to new highs, with Capital Airport by far the busiest and Lakeside growing fastest.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Growth–fall–recovery; ranking; Lakeside fastest.", develop: [] },
        { role: "Body 1", idea: "2015–2019 growth and the 2021 fall.", develop: [] },
        { role: "Body 2", idea: "Recovery to 2025.", develop: [] },
      ],
      language: ["a sharp fall", "rebound", "surpass the previous peak", "by far the busiest", "more than fourfold", "recover strongly"],
    },
    samples: [
      {
        approach: "Grouped by period: growth, fall, recovery",
        text: `The line graph shows how many passengers used three airports in one country, Capital Airport, Northport and Lakeside, every two years from 2015 to 2025.

Overall, all three airports followed a similar pattern of growth, a sudden fall in 2021 and a strong recovery, ending the period with more passengers than ever before. Capital Airport was by far the busiest throughout, while Lakeside, although the smallest, grew the fastest.

Between 2015 and 2019, passenger numbers rose steadily at every airport. Capital Airport increased from 42 to 52 million, Northport from 15 to 21 million and Lakeside from 4 to 9 million. In 2021, however, traffic fell dramatically. Capital Airport lost almost two thirds of its passengers, dropping to 18 million, and Northport fell to 8 million. Lakeside's decline was smaller in proportion, to 5 million.

From 2021 onwards, all three airports recovered rapidly. By 2023, Capital Airport had returned to 45 million, and two years later it reached a new peak of 56 million. Northport similarly rebounded to 24 million in 2025, slightly above its 2019 level. The most impressive growth was at Lakeside, which climbed to 17 million, almost double its 2019 figure and more than four times its total in 2015.`,
        notes: {
          ta: "The overview clearly identifies the shared pattern, the unchanged ranking and Lakeside's fastest growth. All figures are accurate, and proportional comparisons ('almost two thirds', 'almost double its 2019 figure', 'more than four times') are correct.",
          cc: "Paragraphs follow the three stages of the pattern, which suits this data. Linking is clear ('however', 'From 2021 onwards', 'similarly', 'The most impressive growth').",
          lr: "Precise vocabulary: 'by far the busiest', 'traffic fell dramatically', 'smaller in proportion', 'recovered rapidly', 'a new peak', 'rebounded'.",
          gra: "Accurate range: ellipsis ('Northport from 15 to 21 million and Lakeside from 4 to 9 million'), past perfect ('had returned'), participle clauses ('dropping to 18 million'), non-defining relative clause. Error-free.",
        },
        study: {
          grammar: [
            ["Ellipsis of the verb in a list", "Capital Airport increased from 42 to 52 million, Northport from 15 to 21 million and Lakeside from 4 to 9 million", "The verb 'increased' is not repeated: concise and natural."],
            ["Past perfect with 'By' + year", "By 2023, Capital Airport had returned to 45 million", "A change completed before a past point."],
            ["Non-defining relative clause with comparisons", "Lakeside, which climbed to 17 million, almost double its 2019 figure and more than four times its total in 2015", "Adds two comparisons after the figure."],
          ],
          vocab: [
            ["traffic", "the movement of passengers or vehicles"],
            ["proportion", "relative size compared with the whole"],
            ["rebounded", "went back up after falling"],
            ["onwards", "from that time and continuing"],
            ["impressive", "very large or good"],
          ],
          phrases: ["by far the busiest", "traffic fell dramatically", "smaller in proportion", "From 2021 onwards", "a new peak", "more than four times"],
          sentences: ["From 2021 onwards, all three airports recovered rapidly.", "Lakeside's decline was smaller in proportion, to 5 million."],
        },
      },
      {
        approach: "One airport at a time",
        text: `The graph compares annual passenger numbers at three airports in one country over a ten-year period beginning in 2015.

It is clear that the three airports experienced a sharp drop in passengers in 2021, followed by a rapid recovery, and that each had more passengers in 2025 than at the start of the period. Capital Airport handled far more passengers than the other two in every year shown.

Capital Airport served 42 million passengers in 2015, and this figure grew to 52 million by 2019. Two years later, it had plunged by 34 million to just 18 million. However, it then rebounded strongly, and by 2025 it had surpassed its previous peak, reaching 56 million passengers.

Northport, the second-largest airport, followed almost exactly the same pattern on a smaller scale. Its passenger numbers rose from 15 to 21 million, fell to 8 million in 2021 and then increased to 24 million in 2025. Lakeside, by contrast, was much smaller but showed the strongest overall growth. Its traffic more than doubled from 4 to 9 million between 2015 and 2019, fell only to 5 million in 2021 and then rose rapidly to 17 million, which was more than four times its 2015 level.`,
        notes: {
          ta: "A clear overview with the shared pattern and the dominant airport. Details are accurate and selected purposefully, with correct calculations (a fall of 34 million; 'more than doubled'; 'more than four times').",
          cc: "Organised by airport, with comparisons connecting the paragraphs ('followed almost exactly the same pattern on a smaller scale', 'by contrast'). Each paragraph is chronological.",
          lr: "Varied vocabulary: 'handled', 'served', 'plunged', 'rebounded strongly', 'surpassed its previous peak', 'on a smaller scale', 'overall growth'.",
          gra: "Accurate range: past perfect ('had plunged', 'had surpassed'), appositive ('the second-largest airport'), a series of three verbs, relative clause with 'which'. Error-free.",
        },
        study: {
          grammar: [
            ["Appositive after the subject", "Northport, the second-largest airport, followed almost exactly the same pattern on a smaller scale", "Gives extra information about the subject between commas."],
            ["Past perfect for a change over two years", "Two years later, it had plunged by 34 million to just 18 million", "Shows the change was complete by that time."],
            ["'surpass its previous peak'", "by 2025 it had surpassed its previous peak, reaching 56 million passengers", "A precise phrase for going higher than the earlier maximum."],
          ],
          vocab: [
            ["handled", "dealt with (here: had as passengers)"],
            ["plunged", "fell suddenly and by a large amount"],
            ["surpassed", "went higher than"],
            ["scale", "size or level"],
            ["annual", "happening once a year; for one year"],
          ],
          phrases: ["a sharp drop", "followed by a rapid recovery", "rebounded strongly", "surpassed its previous peak", "on a smaller scale", "the strongest overall growth"],
          sentences: ["Northport, the second-largest airport, followed almost exactly the same pattern on a smaller scale.", "However, it then rebounded strongly, and by 2025 it had surpassed its previous peak, reaching 56 million passengers."],
        },
      },
    ],
  },
  {
    id: "t1-line-18",
    task: 1,
    type: "line",
    topic: "technology",
    title: "Mobile and landline phone subscriptions",
    prompt: "The graph below shows the number of mobile phone and landline phone subscriptions per 100 people in one country from 1995 to 2025.",
    visuals: [
      {
        kind: "line",
        title: "Phone subscriptions per 100 people, 1995–2025",
        unit: "subscriptions per 100 people",
        x: ["1995", "2000", "2005", "2010", "2015", "2020", "2025"],
        series: [
          { name: "Mobile", values: [4, 30, 85, 112, 120, 124, 126] },
          { name: "Landline", values: [52, 55, 50, 41, 30, 21, 14] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Unit: subscriptions per 100 people. More than 100 means some people have more than one mobile subscription; say so carefully.",
        "Mobile overtook landline between 2000 and 2005. Landline peaked in 2000, then declined steadily.",
      ],
      thesis: "Mobile subscriptions rose rapidly and overtook landlines between 2000 and 2005, while landline subscriptions declined steadily after 2000.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Opposite trends; crossover.", develop: [] },
        { role: "Body 1", idea: "Mobile.", develop: [] },
        { role: "Body 2", idea: "Landline and comparison.", develop: [] },
      ],
      language: ["per 100 people", "overtake", "exceed 100", "steady decline", "level off", "a reversal"],
    },
    samples: [
      {
        approach: "Each line, then the comparison",
        text: `The line graph compares the number of mobile phone and landline subscriptions for every 100 people in one country between 1995 and 2025.

Overall, mobile subscriptions increased dramatically, overtaking landlines between 2000 and 2005, while landline subscriptions declined steadily after peaking in 2000. By the end of the period, mobile subscriptions were around nine times as common as landlines.

In 1995, there were only 4 mobile subscriptions per 100 people. This figure rose rapidly to 30 in 2000 and then almost tripled to 85 in 2005. By 2010, the number had passed 100, reaching 112, which indicates that some people had more than one mobile subscription. After this, growth slowed considerably, and the figure levelled off at between 120 and 126 from 2015 onwards.

Landline subscriptions followed the opposite path. They stood at 52 per 100 people in 1995 and rose slightly to a peak of 55 in 2000. From then on, however, they fell in every period, dropping to 41 in 2010 and to just 14 in 2025, which was roughly a quarter of their peak level.`,
        notes: {
          ta: "The overview gives the opposite trends and the crossover point. The writer interprets the data accurately ('which indicates that some people had more than one mobile subscription') and uses correct calculations ('almost tripled', 'around nine times', 'roughly a quarter of their peak level').",
          cc: "Clear structure, one line per paragraph, with the second paragraph introduced by 'Landline subscriptions followed the opposite path'. Time expressions are varied and precise.",
          lr: "Precise vocabulary: 'overtaking', 'after peaking', 'almost tripled', 'passed 100', 'levelled off', 'followed the opposite path', 'From then on'.",
          gra: "Accurate range: participle clauses ('overtaking landlines…', 'after peaking in 2000'), past perfect ('had passed 100'), relative clauses with 'which' for interpretation. Error-free.",
        },
        study: {
          grammar: [
            ["'which indicates that …' for interpretation", "reaching 112, which indicates that some people had more than one mobile subscription", "Explains what a surprising number means."],
            ["'after' + -ing in the overview", "landline subscriptions declined steadily after peaking in 2000", "Shows two stages in one clause."],
            ["'times as common as'", "mobile subscriptions were around nine times as common as landlines", "Compare two amounts with a multiplier."],
          ],
          vocab: [
            ["subscriptions", "agreements to pay regularly for a service"],
            ["overtaking", "going past"],
            ["indicates", "shows; suggests"],
            ["levelled off", "became stable after rising"],
            ["roughly", "about; approximately"],
          ],
          phrases: ["after peaking", "almost tripled", "passed 100", "levelled off", "followed the opposite path", "From then on"],
          sentences: ["Landline subscriptions followed the opposite path.", "By 2010, the number had passed 100, reaching 112, which indicates that some people had more than one mobile subscription."],
        },
      },
      {
        approach: "Three stages: landline era, crossover, mobile era",
        text: `The graph illustrates changes in the number of mobile and landline phone subscriptions per 100 people in one country over a thirty-year period.

It is clear that the country moved from a situation in which landlines were far more common than mobile phones to one in which the reverse was true. Mobile subscriptions grew rapidly before levelling off, whereas landline subscriptions declined continuously from 2000.

In 1995, landlines dominated, with 52 subscriptions per 100 people compared with only 4 for mobile phones. Five years later, landlines had reached their highest point of 55, but mobile subscriptions had grown more than sevenfold to 30, and the gap had narrowed to 25.

Between 2000 and 2005, mobile phones overtook landlines, and by 2005 there were 85 mobile subscriptions per 100 people, compared with 50 for landlines. The difference widened in the following decades. Mobile subscriptions exceeded 100 in 2010 and rose more slowly to 126 by 2025. Meanwhile, the number of landline subscriptions roughly halved between 2010 and 2020, from 41 to 21, and continued to fall to 14 in 2025. At the end of the period, the gap between the two types of subscription was 112 per 100 people.`,
        notes: {
          ta: "A valid organisation by stages. The overview summarises the reversal clearly, and all figures and calculations are accurate ('more than sevenfold', the gap of 25 in 2000 and 112 in 2025, 'roughly halved').",
          cc: "The paragraphs follow a logical story (landline era → crossover → mobile era). Reference phrases ('Five years later', 'The difference widened in the following decades', 'Meanwhile') connect the ideas smoothly.",
          lr: "Varied, accurate vocabulary: 'the reverse was true', 'dominated', 'their highest point', 'more than sevenfold', 'exceeded 100', 'roughly halved'.",
          gra: "Accurate range: relative clauses with 'in which', past perfect ('had reached', 'had grown', 'had narrowed'), comparison structures, participle clause ('before levelling off'). Error-free.",
        },
        study: {
          grammar: [
            ["Relative clauses with 'in which' to describe a change", "moved from a situation in which landlines were far more common than mobile phones to one in which the reverse was true", "A sophisticated way to summarise a reversal."],
            ["Past perfect for several completed changes", "landlines had reached their highest point of 55, but mobile subscriptions had grown more than sevenfold to 30, and the gap had narrowed to 25", "Three past perfect verbs describe the situation by 2000."],
            ["'roughly halved' for an approximate change", "the number of landline subscriptions roughly halved between 2010 and 2020, from 41 to 21", "Use 'roughly' when the change is close but not exact."],
          ],
          vocab: [
            ["reverse", "the opposite"],
            ["dominated", "were the largest or most important"],
            ["sevenfold", "seven times as much"],
            ["exceeded", "went above"],
            ["halved", "became half as large"],
          ],
          phrases: ["the reverse was true", "landlines dominated", "their highest point", "more than sevenfold", "exceeded 100", "roughly halved"],
          sentences: ["It is clear that the country moved from a situation in which landlines were far more common than mobile phones to one in which the reverse was true.", "The difference widened in the following decades."],
        },
      },
    ],
  },
  {
    id: "t1-line-19",
    task: 1,
    type: "line",
    topic: "work",
    title: "Employment by sector",
    prompt: "The graph below shows the percentage of workers employed in agriculture, industry and services in one country from 1970 to 2020.",
    visuals: [
      {
        kind: "line",
        title: "Share of employment by sector, 1970–2020",
        unit: "% of workers",
        x: ["1970", "1980", "1990", "2000", "2010", "2020"],
        series: [
          { name: "Agriculture", values: [62, 54, 44, 32, 22, 14] },
          { name: "Industry", values: [14, 19, 24, 27, 26, 24] },
          { name: "Services", values: [24, 27, 32, 41, 52, 62] },
        ],
        yMax: 100,
      },
    ],
    plan: {
      thinking: [
        "Three shares of employment that add up to 100% in each year. When one falls, others must rise.",
        "Agriculture and services swapped places exactly (62% → 14%; 24% → 62%). Industry rose then fell slightly.",
        "Crossing points: services overtook agriculture between 1990 and 2000; industry overtook agriculture between 2000 and 2010.",
      ],
      thesis: "The economy shifted from agriculture to services: farming's share fell from 62% to 14%, services rose from 24% to 62%, and industry grew until 2000 before declining slightly.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Agriculture → services; industry peak.", develop: [] },
        { role: "Body 1", idea: "Agriculture and services.", develop: [] },
        { role: "Body 2", idea: "Industry and crossing points.", develop: [] },
      ],
      language: ["share of employment", "a structural shift", "swap places", "overtake", "peak at", "decline gradually"],
    },
    samples: [
      {
        approach: "The two big changes, then industry",
        text: `The line graph shows how the proportion of workers employed in agriculture, industry and services changed in one country between 1970 and 2020.

Overall, there was a major shift in employment from agriculture to services over the fifty-year period. Agriculture went from being the largest sector to the smallest, while services became the main source of jobs. Industry's share grew until 2000 and then fell slightly.

In 1970, agriculture employed 62% of the workforce, more than the other two sectors combined. However, its share fell steadily in every decade, by between 8 and 12 percentage points, and by 2020 only 14% of workers were employed on farms. Services followed almost exactly the opposite pattern. Starting at 24%, their share grew slowly at first and then more quickly after 1990, reaching 62% in 2020, the same proportion that agriculture had held fifty years earlier.

Industry experienced more modest changes. Its share rose from 14% in 1970 to a peak of 27% in 2000, and during the following decade it overtook agriculture, even though it declined gradually to 24% by 2020. Services had already overtaken agriculture between 1990 and 2000 and remained the largest sector for the rest of the period.`,
        notes: {
          ta: "The overview identifies the main shift and the different pattern for industry. Details are accurate and insightful, noting that services in 2020 held exactly the share agriculture had in 1970, and identifying both crossing points.",
          cc: "Logical grouping: the two sectors that swapped places, then industry. Cohesion through reference ('its share', 'their share', 'the same proportion') and time markers.",
          lr: "Precise vocabulary: 'a major shift in employment', 'the workforce', 'more than the other two sectors combined', 'by between 8 and 12 percentage points', 'more modest changes', 'declined gradually'.",
          gra: "Accurate range: gerund after 'went from being', past perfect ('had held', 'had already overtaken'), participle clause ('Starting at 24%'), concession with 'even though'. Error-free.",
        },
        study: {
          grammar: [
            ["'go from being X to Y'", "Agriculture went from being the largest sector to the smallest", "Describes a complete change of position."],
            ["Past perfect for an earlier state", "the same proportion that agriculture had held fifty years earlier", "Refers back to a time before another past time."],
            ["'more than … combined'", "agriculture employed 62% of the workforce, more than the other two sectors combined", "Shows how dominant one category was."],
          ],
          vocab: [
            ["workforce", "all the people who work in a country"],
            ["sector", "a part of the economy"],
            ["modest", "fairly small"],
            ["gradually", "slowly over time"],
            ["shift", "a change in position or direction"],
          ],
          phrases: ["a major shift in employment", "the main source of jobs", "more than the other two sectors combined", "by between 8 and 12 percentage points", "more modest changes", "declined gradually"],
          sentences: ["Agriculture went from being the largest sector to the smallest, while services became the main source of jobs.", "Industry experienced more modest changes."],
        },
      },
      {
        approach: "By period: before and after 1990",
        text: `The graph compares the percentages of the workforce employed in three sectors of the economy, namely agriculture, industry and services, in one country from 1970 to 2020.

It is clear that the structure of employment changed fundamentally. In 1970, most people worked in agriculture, but by 2020 the services sector employed the majority of workers. Industry played a smaller role throughout, rising in the first half of the period and declining slightly in the second.

From 1970 to 1990, agriculture remained the largest employer, although its share dropped from 62% to 44%. Over the same twenty years, both other sectors grew: services increased from 24% to 32%, and industry from 14% to 24%. As a result, agriculture's lead over services shrank from 38 percentage points to 12.

The period after 1990 saw a reversal of the original situation. Services overtook agriculture during the 1990s and continued to expand rapidly, gaining 30 percentage points in thirty years to reach 62% in 2020. Agriculture, in contrast, kept falling, and by 2010 its share of 22% was lower than that of industry, which had peaked at 27% in 2000 before slipping back to 24% in 2020. By the end of the period, agriculture accounted for just 14% of jobs, the lowest share of the three sectors.`,
        notes: {
          ta: "A clear overview and accurate, well-selected detail organised by period. Calculations are correct (lead shrinking from 38 to 12 percentage points; services gaining 30 points from 1990 to 2020), and the crossing points are identified precisely.",
          cc: "Clear chronological organisation, with topic sentences ('From 1970 to 1990, agriculture remained the largest employer', 'The period after 1990 saw a reversal'). 'As a result' and 'in contrast' make relationships clear.",
          lr: "Accurate, varied vocabulary: 'the structure of employment changed fundamentally', 'the largest employer', 'agriculture's lead', 'a reversal of the original situation', 'slipping back', 'accounted for'.",
          gra: "Accurate range: ellipsis ('and industry from 14% to 24%'), comparison with 'lower than that of industry', past perfect in a relative clause, 'before slipping back'. Error-free.",
        },
        study: {
          grammar: [
            ["'that of' to avoid repetition", "its share of 22% was lower than that of industry", "'that of industry' = 'the share of industry'."],
            ["Ellipsis after a colon", "services increased from 24% to 32%, and industry from 14% to 24%", "The verb 'increased' is not repeated."],
            ["Past perfect + 'before' + -ing", "industry, which had peaked at 27% in 2000 before slipping back to 24% in 2020", "Describes two stages of a trend in one clause."],
          ],
          vocab: [
            ["fundamentally", "in a basic and important way"],
            ["majority", "more than half"],
            ["reversal", "a change to the opposite"],
            ["slipping", "falling slightly"],
            ["expand", "grow larger"],
          ],
          phrases: ["changed fundamentally", "the largest employer", "over the same twenty years", "agriculture's lead", "a reversal of the original situation", "slipping back"],
          sentences: ["The period after 1990 saw a reversal of the original situation.", "It is clear that the structure of employment changed fundamentally."],
        },
      },
    ],
  },
];
