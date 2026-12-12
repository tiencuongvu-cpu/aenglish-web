import type { Task1Prompt } from "../types";

export const TASK1_TABLE_B: Task1Prompt[] = [
  {
    id: "t1-table-08",
    task: 1,
    type: "table",
    topic: "health",
    title: "Coffee and tea consumption in five countries",
    prompt: "The table below shows the average amount of coffee and tea consumed per person in five countries in 2004 and 2024.",
    visuals: [
      {
        kind: "table",
        title: "Average consumption per person per year (kg)",
        columns: ["Country", "Coffee 2004", "Coffee 2024", "Tea 2004", "Tea 2024"],
        rows: [
          ["Finland", 11.8, 12.0, 0.3, 0.3],
          ["Brazil", 5.4, 6.2, 0.1, 0.2],
          ["United Kingdom", 2.6, 3.4, 2.4, 1.6],
          ["Japan", 3.1, 3.6, 1.1, 0.9],
          ["Vietnam", 0.6, 2.1, 0.8, 1.1],
        ],
        note: "Figures are simplified for practice.",
      },
    ],
    plan: {
      thinking: [
        "A table with two drinks and two years. Do not list every number: find the biggest and smallest, and the changes.",
        "Coffee: Finland far highest (about 12 kg); coffee rose in all five; Vietnam grew most (more than tripled).",
        "Tea: the UK highest in both years but fell by a third; tea fell in Japan; rose in Vietnam and Brazil. In 2004 the UK was the only country where tea was close to coffee.",
      ],
      thesis: "Coffee consumption rose in all five countries, with Finland far ahead and Vietnam growing fastest, while tea consumption was much lower and fell in the UK and Japan.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Coffee more popular and rising; Finland top; tea falling in its main markets.", develop: [] },
        { role: "Body 1", idea: "Coffee.", develop: [] },
        { role: "Body 2", idea: "Tea.", develop: [] },
      ],
      language: ["per capita consumption", "by far the highest", "more than tripled", "remained stable", "fell by a third", "overtake"],
    },
    samples: [
      {
        approach: "Coffee, then tea",
        text: `The table compares the average quantity of coffee and tea consumed per person each year in Finland, Brazil, the United Kingdom, Japan and Vietnam in 2004 and 2024.

Overall, people in all five countries drank more coffee in 2024 than in 2004, and coffee consumption was generally much higher than tea consumption. Finland had by far the highest coffee consumption, while the fastest growth was in Vietnam. Tea consumption, on the other hand, fell in the two countries where it had been highest.

Finns consumed 11.8 kg of coffee per person in 2004 and 12.0 kg in 2024, more than twice as much as Brazilians, who were second at 5.4 kg and 6.2 kg. Coffee consumption also rose in Japan, from 3.1 kg to 3.6 kg, and in the UK, from 2.6 kg to 3.4 kg. The most dramatic change was in Vietnam, where consumption more than tripled, from just 0.6 kg to 2.1 kg.

The UK had the highest tea consumption in both years, but it fell by a third, from 2.4 kg to 1.6 kg per person. As a result, British people, who had consumed almost as much tea as coffee in 2004, drank more than twice as much coffee as tea by 2024. Tea consumption in Japan also declined, from 1.1 kg to 0.9 kg. By contrast, it rose in Vietnam from 0.8 kg to 1.1 kg, overtaking Japan, while figures in Finland and Brazil remained very low.`,
        notes: {
          ta: "The overview selects the key features (coffee rising everywhere and higher than tea; Finland highest; Vietnam fastest; tea falling where it had been highest). Details are accurate and selective, with correct comparisons ('more than twice as much', 'more than tripled', 'fell by a third').",
          cc: "A logical structure, coffee then tea. The sentence about the UK ('who had consumed almost as much tea as coffee in 2004, drank more than twice as much coffee as tea by 2024') skilfully links the two drinks.",
          lr: "Precise vocabulary: 'the average quantity', 'by far the highest', 'the fastest growth', 'the most dramatic change', 'more than tripled', 'fell by a third', 'overtaking'.",
          gra: "Accurate range: relative clauses ('who were second', 'where consumption more than tripled', 'who had consumed…'), past perfect, comparatives ('more than twice as much coffee as tea'). Error-free.",
        },
        study: {
          grammar: [
            ["Past perfect in a non-defining relative clause", "British people, who had consumed almost as much tea as coffee in 2004, drank more than twice as much coffee as tea by 2024", "Compares an earlier and a later situation in one sentence."],
            ["'twice as much X as Y'", "drank more than twice as much coffee as tea", "Compare two amounts for the same group."],
            ["Relative clause with 'where' (two places)", "fell in the two countries where it had been highest", "'where' + past perfect refers to the earlier situation."],
          ],
          vocab: [
            ["quantity", "amount"],
            ["consumed", "ate or drank; used"],
            ["dramatic", "sudden and large"],
            ["tripled", "became three times as much"],
            ["declined", "went down"],
          ],
          phrases: ["the average quantity", "by far the highest", "the fastest growth", "the most dramatic change", "more than tripled", "fell by a third"],
          sentences: ["The most dramatic change was in Vietnam, where consumption more than tripled, from just 0.6 kg to 2.1 kg.", "Tea consumption, on the other hand, fell in the two countries where it had been highest."],
        },
      },
      {
        approach: "Countries grouped by pattern",
        text: `The table shows how much coffee and tea, in kilograms, the average person consumed in five countries in 2004 and twenty years later.

It is clear that coffee was the more popular drink in most of these countries and that its consumption increased everywhere. Tea consumption was much lower overall and moved in different directions, falling in the UK and Japan but rising in Vietnam and Brazil.

Finland and Brazil were the two biggest coffee-drinking countries, and in both, tea was hardly consumed at all. The average Finn drank about 12 kg of coffee a year in both 2004 and 2024, the highest figure in the table by a wide margin, but only 0.3 kg of tea. In Brazil, coffee consumption grew from 5.4 kg to 6.2 kg, while tea consumption doubled, but only from 0.1 kg to 0.2 kg.

In the UK and Japan, coffee gained ground at the expense of tea. British coffee consumption rose by 0.8 kg to 3.4 kg as tea fell by the same amount to 1.6 kg, and in Japan coffee increased by 0.5 kg while tea dropped by 0.2 kg. Vietnam was the only country where consumption of both drinks rose noticeably. Coffee grew from 0.6 kg to 2.1 kg, and tea from 0.8 kg to 1.1 kg, so Vietnam, where tea had been more popular than coffee in 2004, consumed nearly twice as much coffee as tea by 2024.`,
        notes: {
          ta: "A valid and insightful organisation by pattern. The overview is clear, and all figures and calculations are correct (UK coffee +0.8 kg and tea −0.8 kg; Japan +0.5 kg and −0.2 kg; Vietnam's switch from tea to coffee, ending with nearly twice as much coffee as tea).",
          cc: "Paragraphs group countries that behaved similarly, with clear topic sentences ('Finland and Brazil were the two biggest coffee-drinking countries', 'In the UK and Japan, coffee gained ground at the expense of tea'). Cohesion is strong throughout.",
          lr: "Varied, idiomatic vocabulary: 'moved in different directions', 'hardly consumed at all', 'by a wide margin', 'gained ground at the expense of', 'rose noticeably'.",
          gra: "Accurate range: relative clauses with 'where' (including past perfect), 'as' to show simultaneous change, ellipsis ('and tea from 0.8 kg to 1.1 kg'), comparatives. Error-free.",
        },
        study: {
          grammar: [
            ["'as' for two changes at the same time", "British coffee consumption rose by 0.8 kg to 3.4 kg as tea fell by the same amount to 1.6 kg", "'as' = while; shows a linked change."],
            ["'the only country where …'", "Vietnam was the only country where consumption of both drinks rose noticeably", "Highlights an exception."],
            ["'by the same amount'", "as tea fell by the same amount to 1.6 kg", "Avoids repeating a number."],
          ],
          vocab: [
            ["hardly", "almost not"],
            ["margin", "difference"],
            ["noticeably", "clearly"],
            ["expense", "cost (at the expense of = causing a loss for)"],
            ["directions", "ways of moving, e.g. up or down"],
          ],
          phrases: ["moved in different directions", "hardly consumed at all", "by a wide margin", "gained ground at the expense of", "rose noticeably", "by the same amount"],
          idioms: [["gained ground", "gain ground = become more popular or successful"], ["at the expense of", "causing a loss to something else"]],
          sentences: ["In the UK and Japan, coffee gained ground at the expense of tea.", "Vietnam was the only country where consumption of both drinks rose noticeably."],
        },
      },
    ],
  },
  {
    id: "t1-table-09",
    task: 1,
    type: "table",
    topic: "cities",
    title: "Living costs in four cities",
    prompt: "The table below shows the average monthly cost of four items for a single person living in four cities in 2024.",
    visuals: [
      {
        kind: "table",
        title: "Average monthly costs for a single person, 2024 (US dollars)",
        columns: ["City", "Rent (1-bed flat, centre)", "Food", "Transport pass", "Utilities"],
        rows: [
          ["Zurich", 2400, 620, 95, 220],
          ["Toronto", 1900, 450, 110, 160],
          ["Madrid", 1100, 330, 25, 130],
          ["Bangkok", 550, 300, 40, 75],
        ],
        note: "Figures are rounded and simplified for practice.",
      },
    ],
    plan: {
      thinking: [
        "Four cities × four items. Calculate totals: Zurich 3,335; Toronto 2,620; Madrid 1,585; Bangkok 965.",
        "Rent is the largest cost everywhere; Zurich most expensive overall, Bangkok cheapest.",
        "Interesting exception: the transport pass is most expensive in Toronto, and Madrid's is the cheapest (cheaper than Bangkok's).",
      ],
      thesis: "Zurich was the most expensive city and Bangkok the cheapest, with rent the largest cost in all four; transport was the only item that did not follow this order.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Ranking; rent biggest; transport exception.", develop: [] },
        { role: "Body 1", idea: "Rent and totals.", develop: [] },
        { role: "Body 2", idea: "Food, transport, utilities.", develop: [] },
      ],
      language: ["the cost of living", "the most expensive", "by far the largest expense", "less than a quarter of", "an exception to the pattern", "in total"],
    },
    samples: [
      {
        approach: "Rent and totals, then smaller costs",
        text: `The table compares the average monthly costs of rent, food, a transport pass and utilities for a single person living in Zurich, Toronto, Madrid and Bangkok in 2024.

Overall, Zurich was the most expensive of the four cities and Bangkok the cheapest. Rent was by far the largest expense in every city, while transport generally cost the least. However, transport costs did not follow the same pattern as the other items.

Renting a one-bedroom flat in the city centre cost $2,400 a month in Zurich and $1,900 in Toronto. These figures were much higher than in Madrid, at $1,100, and Bangkok, where rent was only $550, less than a quarter of the Zurich figure. Adding all four items together, a single person in Zurich would spend around $3,335 a month, compared with $2,620 in Toronto, $1,585 in Madrid and just $965 in Bangkok.

Food costs were highest in Zurich, at $620, and lowest in Bangkok, at $300, with Toronto and Madrid in between. Utilities followed a similar order, ranging from $220 in Zurich to $75 in Bangkok. Transport, however, was an exception: a monthly pass was most expensive in Toronto, at $110, and cheapest in Madrid, at only $25, which was even less than in Bangkok ($40).`,
        notes: {
          ta: "The overview gives the overall ranking, the largest cost and the exception. Figures are accurate, and the writer adds correct totals for each city and a comparison ('less than a quarter of the Zurich figure').",
          cc: "Logical organisation: rent and totals first (the most important data), then the smaller items. 'However, transport costs did not follow the same pattern' in the overview is picked up in the final sentence ('Transport, however, was an exception').",
          lr: "Precise vocabulary: 'by far the largest expense', 'less than a quarter of', 'Adding all four items together', 'in between', 'followed a similar order', 'an exception'.",
          gra: "Accurate range: gerund subject ('Renting a one-bedroom flat… cost'), participle clause ('Adding all four items together'), 'would' for a hypothetical total, relative clauses. Error-free.",
        },
        study: {
          grammar: [
            ["Gerund phrase as subject", "Renting a one-bedroom flat in the city centre cost $2,400 a month in Zurich", "An activity becomes the subject of 'cost'."],
            ["Participle clause to introduce a calculation", "Adding all four items together, a single person in Zurich would spend around $3,335 a month", "Shows that you calculated the total yourself."],
            ["Colon to explain an exception", "Transport, however, was an exception: a monthly pass was most expensive in Toronto", "The colon introduces the details of the exception."],
          ],
          vocab: [
            ["expense", "something you spend money on"],
            ["utilities", "services such as electricity, water and gas"],
            ["exception", "something that does not follow the general pattern"],
            ["ranging", "varying between two limits"],
            ["single", "living alone; one person"],
          ],
          phrases: ["by far the largest expense", "less than a quarter of", "Adding all four items together", "in between", "followed a similar order", "an exception"],
          sentences: ["Rent was by far the largest expense in every city, while transport generally cost the least.", "Transport, however, was an exception"],
        },
      },
      {
        approach: "City by city",
        text: `The table gives information about how much a single person typically paid each month for rent, food, public transport and utilities in four major cities in 2024.

It is clear that living costs varied enormously between the cities. Zurich was the most expensive in almost every category, while Bangkok was the cheapest in most. In all four cities, rent accounted for the largest share of monthly spending.

Zurich had the highest costs for rent ($2,400), food ($620) and utilities ($220), giving a total of about $3,335 a month. Toronto was the second most expensive city, with rent at $1,900 and food at $450, and it had the most expensive transport pass of the four, at $110.

The two remaining cities were considerably cheaper. In Madrid, the four items together cost roughly $1,585, less than half the total for Zurich. Rent there was $1,100, and a transport pass cost only $25, the lowest figure in the table. Bangkok was the least expensive city overall, at about $965 a month. Its rent of $550 was half that of Madrid, and utilities cost just $75. However, a transport pass in Bangkok, at $40, was more expensive than in Madrid.`,
        notes: {
          ta: "A valid city-by-city approach with an accurate overview. All figures and calculations are correct (totals of $3,335 and $1,585, Madrid less than half of Zurich, Bangkok's rent half that of Madrid). The exceptions to the general ranking are noted precisely.",
          cc: "Cities are presented in order of cost, with Body 2 grouping the cheaper pair under a clear topic sentence ('The two remaining cities were considerably cheaper'). Comparisons link the cities throughout.",
          lr: "Varied vocabulary: 'typically paid', 'varied enormously', 'in almost every category', 'accounted for the largest share', 'considerably cheaper', 'the least expensive city overall'.",
          gra: "Accurate range: participle clause ('giving a total of about $3,335'), 'with' + noun + 'at', 'that of' to avoid repetition, comparatives. Error-free.",
        },
        study: {
          grammar: [
            ["'that of' to avoid repetition", "Its rent of $550 was half that of Madrid", "'that of Madrid' = 'the rent in Madrid'."],
            ["'with' + noun + 'at' + figure", "with rent at $1,900 and food at $450", "A compact way to give several figures."],
            ["'less than half the total for'", "less than half the total for Zurich", "Compares totals with a fraction."],
          ],
          vocab: [
            ["typically", "usually"],
            ["enormously", "very greatly"],
            ["category", "a group or type"],
            ["considerably", "much"],
            ["roughly", "about"],
          ],
          phrases: ["typically paid", "varied enormously", "in almost every category", "accounted for the largest share", "considerably cheaper", "the least expensive city overall"],
          sentences: ["It is clear that living costs varied enormously between the cities.", "The two remaining cities were considerably cheaper."],
        },
      },
    ],
  },
];
