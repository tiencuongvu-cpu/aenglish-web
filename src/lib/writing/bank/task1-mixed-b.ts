import type { Task1Prompt } from "../types";

export const TASK1_MIXED_B: Task1Prompt[] = [
  {
    id: "t1-mixed-08",
    task: 1,
    type: "mixed",
    topic: "cities",
    title: "Cycling to work and cycle lanes",
    prompt: "The line graph below shows the percentage of workers who cycled to work in one city between 2010 and 2025. The bar chart shows the length of protected cycle lanes in the city in the same years.",
    visuals: [
      { kind: "line", title: "Workers who cycled to work", unit: "% of workers", x: ["2010", "2013", "2016", "2019", "2022", "2025"], series: [{ name: "Cycled to work", values: [3, 4, 6, 9, 13, 16] }], yMax: 20 },
      { kind: "bar", title: "Protected cycle lanes", unit: "kilometres", categories: ["2010", "2013", "2016", "2019", "2022", "2025"], series: [{ name: "Length of protected lanes", values: [12, 20, 45, 90, 150, 210] }] },
    ],
    plan: {
      thinking: [
        "Two related visuals with the same years: the share of cyclists and the length of lanes. Both rose throughout, and both accelerated after 2013.",
        "Do not claim that lanes caused more cycling; say they 'rose together' or 'in parallel'.",
        "Key numbers: cycling more than fivefold (3% → 16%); lanes 12 km → 210 km (seventeen and a half times).",
      ],
      thesis: "Both the share of workers cycling to work and the length of protected cycle lanes rose continuously, with the fastest growth in both after 2016.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase both visuals.", develop: [] },
        { role: "Overview", idea: "Both rose; faster after 2016.", develop: [] },
        { role: "Body 1", idea: "Cycling share.", develop: [] },
        { role: "Body 2", idea: "Lanes and the connection.", develop: [] },
      ],
      language: ["in parallel", "more than fivefold", "the network expanded", "accelerate", "protected cycle lanes", "rose hand in hand"],
    },
    samples: [
      {
        approach: "One visual per paragraph, then link",
        text: `The line graph shows the proportion of workers in one city who cycled to work from 2010 to 2025, and the bar chart shows how many kilometres of protected cycle lanes the city had over the same period.

Overall, both figures increased continuously, and the growth of each accelerated noticeably in the second half of the period. By 2025, a much larger share of workers were cycling to work, and the cycle lane network was many times longer than in 2010.

In 2010, only 3% of workers cycled to their jobs. This figure rose gradually to 6% by 2016 and then more quickly, reaching 9% in 2019 and 13% in 2022. By 2025, 16% of workers were commuting by bike, more than five times the proportion at the start of the period.

The length of protected cycle lanes grew even more dramatically. The city had just 12 kilometres of such lanes in 2010 and 45 kilometres in 2016. After this, the network expanded rapidly, doubling to 90 kilometres in 2019 and reaching 210 kilometres by 2025. In other words, cycling and the provision of protected lanes rose in parallel, with the largest increases in both occurring from 2016 onwards.`,
        notes: {
          ta: "Both visuals are covered with accurate figures, and the overview gives a key feature of each and how they relate. The writer links the visuals carefully ('rose in parallel') without claiming a cause the data cannot prove. Calculations ('more than five times', 'doubling to 90') are correct.",
          cc: "One paragraph per visual, with a final sentence that connects them ('In other words…'). Time expressions are varied and precise ('by 2016', 'then more quickly', 'After this', 'from 2016 onwards').",
          lr: "Precise vocabulary: 'protected cycle lanes', 'accelerated noticeably', 'commuting by bike', 'the network expanded rapidly', 'the provision of protected lanes', 'rose in parallel'.",
          gra: "Accurate range: past continuous for a situation at a point in time ('were cycling', 'were commuting'), participle clauses ('doubling to 90 kilometres', 'reaching 210'), 'with' + noun + -ing. Error-free.",
        },
        study: {
          grammar: [
            ["Cautious linking of two visuals", "cycling and the provision of protected lanes rose in parallel", "Describes a connection without saying one caused the other."],
            ["'with' + noun + -ing to add a final detail", "with the largest increases in both occurring from 2016 onwards", "Adds when the biggest changes happened."],
            ["Past continuous with 'By' + year", "By 2025, 16% of workers were commuting by bike", "Describes the situation at that time."],
          ],
          vocab: [
            ["protected", "kept safe (here: separated from cars)"],
            ["commuting", "travelling regularly to work"],
            ["network", "a system of connected lines or routes"],
            ["provision", "the act of providing something"],
            ["parallel", "happening at the same time and in the same way"],
          ],
          phrases: ["accelerated noticeably", "commuting by bike", "more than five times the proportion", "the network expanded rapidly", "rose in parallel", "from 2016 onwards"],
          sentences: ["The length of protected cycle lanes grew even more dramatically.", "In other words, cycling and the provision of protected lanes rose in parallel, with the largest increases in both occurring from 2016 onwards."],
        },
      },
      {
        approach: "Period by period, both visuals together",
        text: `The two charts give information about cycling in one city between 2010 and 2025: the line graph shows the percentage of workers who travelled to work by bicycle, while the bar chart shows the total length of protected cycle lanes.

It is clear that cycling to work became far more common and that the network of protected lanes grew enormously over the fifteen years. Both measures rose slowly at first and then much faster after 2016.

From 2010 to 2016, change was relatively modest. The proportion of workers cycling to work doubled from 3% to 6%, while the length of protected lanes increased from 12 to 45 kilometres. Even so, cycling remained a minority choice, used by only about one worker in seventeen in 2016.

The years after 2016 saw much faster growth in both measures. The city added 165 kilometres of protected lanes in nine years, so that by 2025 the network was 210 kilometres long, more than seventeen times its length in 2010. Over the same period, the share of workers cycling to work rose by 10 percentage points to 16%, which means that roughly one in six workers commuted by bike by the end of the period.`,
        notes: {
          ta: "A valid approach that integrates the two visuals by period. The overview is clear, and all calculations are correct (cycling doubled to 6%; +165 km; more than seventeen times; +10 percentage points; roughly one in six).",
          cc: "Clear chronological structure with topic sentences ('From 2010 to 2016, change was relatively modest', 'The years after 2016 saw much faster growth in both measures'). The visuals are compared within each paragraph.",
          lr: "Varied vocabulary: 'grew enormously', 'relatively modest', 'a minority choice', 'one worker in seventeen', 'much faster growth', 'roughly one in six'.",
          gra: "Accurate range: participle phrase ('used by only about one worker in seventeen'), 'so that' result clause, relative clause with 'which means that'. Error-free.",
        },
        study: {
          grammar: [
            ["'one in X' to express a proportion", "roughly one in six workers commuted by bike by the end of the period", "16% ≈ one in six. This makes numbers easy to imagine."],
            ["'so that' + result", "The city added 165 kilometres of protected lanes in nine years, so that by 2025 the network was 210 kilometres long", "Shows the result of the additions."],
            ["'Even so' for concession", "Even so, cycling remained a minority choice", "Admits the growth but limits it."],
          ],
          vocab: [
            ["enormously", "very greatly"],
            ["modest", "small; not large"],
            ["minority", "less than half; a small part"],
            ["measures", "things being measured"],
            ["roughly", "about"],
          ],
          phrases: ["grew enormously", "relatively modest", "a minority choice", "much faster growth", "roughly one in six", "over the same period"],
          sentences: ["The years after 2016 saw much faster growth in both measures.", "Even so, cycling remained a minority choice, used by only about one worker in seventeen in 2016."],
        },
      },
    ],
  },
  {
    id: "t1-mixed-09",
    task: 1,
    type: "mixed",
    topic: "globalisation",
    title: "Tourist arrivals and hotel prices by season",
    prompt: "The bar chart below shows the number of tourist arrivals in a coastal town in each season of 2024. The table shows the average hotel room price in each season.",
    visuals: [
      { kind: "bar", title: "Tourist arrivals by season, 2024", unit: "thousands of tourists", categories: ["Spring", "Summer", "Autumn", "Winter"], series: [{ name: "Domestic", values: [45, 120, 35, 15] }, { name: "International", values: [30, 65, 40, 20] }] },
      { kind: "table", title: "Average hotel room price per night, 2024", columns: ["Season", "Price (US$)"], rows: [["Spring", 70], ["Summer", 140], ["Autumn", 75], ["Winter", 50]] },
    ],
    plan: {
      thinking: [
        "Bar: domestic and international tourists by season. Summer was the peak for both; domestic tourists dominated in summer, but international tourists outnumbered domestic ones in autumn and winter.",
        "Table: prices followed the same seasonal pattern; summer price double spring and almost three times winter.",
        "Totals: spring 75k, summer 185k, autumn 75k, winter 35k.",
      ],
      thesis: "Summer was by far the busiest and most expensive season, and both arrivals and hotel prices were lowest in winter.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Summer peak in arrivals and prices; winter lowest.", develop: [] },
        { role: "Body 1", idea: "Arrivals.", develop: [] },
        { role: "Body 2", idea: "Prices and link.", develop: [] },
      ],
      language: ["peak season", "off-season", "domestic and international", "outnumber", "double", "followed the same pattern"],
    },
    samples: [
      {
        approach: "Arrivals, then prices",
        text: `The bar chart compares the numbers of domestic and international tourists who arrived in a coastal town in each season of 2024, while the table gives the average price of a hotel room per night in each season.

Overall, summer was by far the busiest season for both types of tourist, and it was also the most expensive time to stay. Winter, on the other hand, attracted the fewest visitors and had the lowest hotel prices.

Domestic tourists were the larger group in spring and especially in summer, when their number reached 120,000, compared with 65,000 international visitors. In total, the town received 185,000 tourists in summer, exactly as many as in the other three seasons combined. However, in autumn and winter, international tourists slightly outnumbered domestic ones, at 40,000 versus 35,000 and 20,000 versus 15,000 respectively. Winter was the quietest season, with only 35,000 arrivals in total.

Hotel prices followed the same seasonal pattern. A room cost an average of $140 a night in summer, double the spring price of $70 and almost three times the winter price of $50. Prices in autumn ($75) were similar to those in spring, and these two seasons also received the same total number of tourists, 75,000 each.`,
        notes: {
          ta: "Both visuals are covered accurately, and the overview includes a key feature of each. Calculations are correct (185,000 in summer, exactly as many as the other three seasons combined; the summer price double spring and almost three times winter). The writer notes that international tourists outnumbered domestic ones in autumn and winter, a less obvious but important feature.",
          cc: "One paragraph per visual, with 'Hotel prices followed the same seasonal pattern' linking the second visual to the first. The final sentence connects the two visuals without claiming a cause.",
          lr: "Precise vocabulary: 'by far the busiest season', 'attracted the fewest visitors', 'slightly outnumbered', 'the quietest season', 'followed the same seasonal pattern'.",
          gra: "Accurate range: relative clause with 'when', 'exactly as many as', 'respectively', comparisons with multiples ('almost three times the winter price'). Error-free.",
        },
        study: {
          grammar: [
            ["'exactly as many as … combined'", "the town received 185,000 tourists in summer, exactly as many as in the other three seasons combined", "A striking comparison based on your own calculation."],
            ["'outnumber' for countable groups", "international tourists slightly outnumbered domestic ones", "'outnumber' = be more in number than."],
            ["'double' and 'three times' with prices", "$140 a night in summer, double the spring price of $70 and almost three times the winter price of $50", "Compares prices with multiples."],
          ],
          vocab: [
            ["domestic", "from the same country"],
            ["outnumbered", "were more in number than"],
            ["seasonal", "changing with the seasons"],
            ["quietest", "with the fewest people"],
            ["combined", "added together"],
          ],
          phrases: ["by far the busiest season", "attracted the fewest visitors", "slightly outnumbered", "the quietest season", "followed the same seasonal pattern", "almost three times"],
          sentences: ["Hotel prices followed the same seasonal pattern.", "Winter, on the other hand, attracted the fewest visitors and had the lowest hotel prices."],
        },
      },
      {
        approach: "Season by season",
        text: `The charts show how many domestic and international tourists visited a seaside town in each season of 2024, together with the average nightly cost of a hotel room in each season.

It is clear that the number of tourists and the price of accommodation both peaked in summer and were lowest in winter. Domestic tourists made up the majority of visitors in the warmer months, whereas international tourists were the larger group in the cooler ones.

Spring and autumn were similar in several ways. In both seasons, the town received 75,000 tourists in total, and hotel rooms cost around $70 to $75 a night. The main difference was the mix of visitors: in spring, domestic tourists outnumbered international ones by 45,000 to 30,000, but in autumn the balance shifted, with 40,000 international tourists and 35,000 domestic ones.

Summer and winter represented the two extremes. In summer, arrivals rose to 185,000, of whom almost two thirds (120,000) were domestic tourists, and the average room price doubled from the spring level to $140. In winter, by contrast, only 35,000 tourists came, less than a fifth of the summer figure, and a hotel room cost only $50, the lowest price of the year.`,
        notes: {
          ta: "A valid approach that integrates both visuals season by season. The overview is accurate and well chosen, and all calculations are correct (75,000 in spring and autumn; domestic share almost two thirds in summer; winter less than a fifth of summer arrivals).",
          cc: "Seasons are grouped insightfully into similar pairs and extremes, with clear topic sentences ('Spring and autumn were similar in several ways', 'Summer and winter represented the two extremes'). The two visuals are compared within each paragraph.",
          lr: "Varied vocabulary: 'seaside town', 'average nightly cost', 'accommodation', 'the mix of visitors', 'the balance shifted', 'the two extremes'.",
          gra: "Accurate range: relative clause 'of whom', 'with' + noun phrases, comparisons ('by 45,000 to 30,000'), fractions. Error-free.",
        },
        study: {
          grammar: [
            ["Relative clause with 'of whom'", "arrivals rose to 185,000, of whom almost two thirds (120,000) were domestic tourists", "'of whom' introduces a part of a group of people."],
            ["'by X to Y' for a comparison", "domestic tourists outnumbered international ones by 45,000 to 30,000", "Gives both figures in a compact way."],
            ["Grouping similar categories", "Spring and autumn were similar in several ways.", "Pairing similar data shows the examiner you can see patterns."],
          ],
          vocab: [
            ["accommodation", "a place to stay, such as a hotel"],
            ["nightly", "for each night"],
            ["extremes", "the highest and lowest points"],
            ["shifted", "changed"],
            ["majority", "more than half"],
          ],
          phrases: ["average nightly cost", "the mix of visitors", "the balance shifted", "the two extremes", "less than a fifth", "the lowest price of the year"],
          sentences: ["Summer and winter represented the two extremes.", "Spring and autumn were similar in several ways."],
        },
      },
    ],
  },
];
