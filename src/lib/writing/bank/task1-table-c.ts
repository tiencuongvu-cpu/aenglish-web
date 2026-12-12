import type { Task1Prompt } from "../types";

export const TASK1_TABLE_C: Task1Prompt[] = [
  {
    id: "t1-table-10",
    task: 1,
    type: "table",
    topic: "environment",
    title: "Climate in three cities",
    prompt: "The table below shows the average temperature and rainfall in three cities in January and July.",
    visuals: [
      {
        kind: "table",
        title: "Average temperature and monthly rainfall",
        columns: ["City", "Temperature Jan (°C)", "Temperature Jul (°C)", "Rainfall Jan (mm)", "Rainfall Jul (mm)"],
        rows: [
          ["Hanoi", 17, 29, 20, 320],
          ["Moscow", -7, 19, 50, 85],
          ["Sydney", 23, 13, 100, 95],
        ],
        note: "Figures are rounded long-term averages, simplified for practice.",
      },
    ],
    plan: {
      thinking: [
        "Two variables (temperature and rainfall) for two months. Compare the seasonal pattern: Hanoi and Moscow are warmer in July; Sydney is warmer in January (southern hemisphere).",
        "Rainfall: Hanoi has a huge difference (dry January, very wet July); Sydney's rainfall is almost the same in both months.",
        "Moscow has the largest temperature range (26 °C) and is below zero in January.",
      ],
      thesis: "Hanoi and Moscow were warmer in July, whereas Sydney was warmer in January; Hanoi's rainfall varied enormously between the two months, while Sydney's hardly changed.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Opposite seasons; Hanoi's rainfall contrast.", develop: [] },
        { role: "Body 1", idea: "Temperature.", develop: [] },
        { role: "Body 2", idea: "Rainfall.", develop: [] },
      ],
      language: ["below freezing", "a range of X degrees", "the wettest month", "relatively dry", "consistent rainfall", "the reverse pattern"],
    },
    samples: [
      {
        approach: "Temperature, then rainfall",
        text: `The table compares the average temperatures and amounts of rainfall in Hanoi, Moscow and Sydney in the months of January and July.

Overall, Hanoi and Moscow were considerably warmer in July than in January, whereas Sydney showed the reverse pattern. In terms of rainfall, Hanoi experienced by far the greatest variation, being very dry in January and extremely wet in July, while Sydney received similar amounts of rain in both months.

Moscow had the coldest winter, with an average January temperature of minus 7 °C, but this rose to 19 °C in July, a range of 26 degrees. Hanoi was mild in January at 17 °C and hot in July at 29 °C, the highest temperature in the table. Sydney, in contrast, was warmer in January (23 °C) than in July (13 °C), reflecting its location in the southern hemisphere.

Rainfall in Hanoi rose from only 20 mm in January to 320 mm in July, sixteen times as much. Moscow was also wetter in summer, but the difference was much smaller, with 50 mm in January and 85 mm in July. Sydney's rainfall was the most consistent, at 100 mm in January and 95 mm in July, which made it the wettest of the three cities in January.`,
        notes: {
          ta: "The overview identifies the opposite seasonal pattern and the contrast in rainfall variation. Details are accurate, with correct calculations (a range of 26 degrees; sixteen times as much rain). The reference to the southern hemisphere is a reasonable, accurate explanation that does not go beyond common knowledge.",
          cc: "Clear organisation by variable, with comparisons in every sentence. 'In terms of rainfall', 'in contrast' and 'also… but the difference was much smaller' connect ideas logically.",
          lr: "Precise vocabulary: 'the reverse pattern', 'by far the greatest variation', 'mild', 'a range of 26 degrees', 'reflecting its location', 'the most consistent'.",
          gra: "Accurate range: participle clauses ('being very dry…', 'reflecting its location…'), 'sixteen times as much', relative clause with 'which', comparatives. Error-free.",
        },
        study: {
          grammar: [
            ["Participle clause to explain a feature", "Sydney, in contrast, was warmer in January (23 °C) than in July (13 °C), reflecting its location in the southern hemisphere", "'reflecting' = which shows / is because of."],
            ["Appositive with a calculation", "rose to 19 °C in July, a range of 26 degrees", "Adds the difference after a comma."],
            ["'X times as much' with no noun", "from only 20 mm in January to 320 mm in July, sixteen times as much", "The noun (rain) is understood."],
          ],
          vocab: [
            ["mild", "not very hot or cold"],
            ["variation", "change; difference"],
            ["consistent", "staying the same"],
            ["hemisphere", "half of the Earth (northern or southern)"],
            ["reverse", "opposite"],
          ],
          phrases: ["the reverse pattern", "by far the greatest variation", "a range of 26 degrees", "reflecting its location", "the most consistent", "the wettest of the three cities"],
          sentences: ["Overall, Hanoi and Moscow were considerably warmer in July than in January, whereas Sydney showed the reverse pattern.", "Sydney's rainfall was the most consistent, at 100 mm in January and 95 mm in July"],
        },
      },
      {
        approach: "City by city",
        text: `The table provides information about the typical temperature and rainfall in three cities, Hanoi, Moscow and Sydney, in January and July.

It is clear that the three cities have very different climates. The two northern hemisphere cities, Hanoi and Moscow, are hotter in July, while Sydney is warmer in January. Hanoi has extremely wet summers, whereas Sydney's rainfall is steady throughout the year.

Hanoi is warm all year round, with an average of 17 °C in January and 29 °C in July. Its rainfall, however, changes dramatically, from a dry 20 mm in January to 320 mm in July, the highest figure in the table.

Moscow has the most extreme temperatures of the three. In January, the average is 7 degrees below freezing, but in July it reaches a pleasant 19 °C. Rainfall is moderate in both months, rising from 50 mm to 85 mm. Sydney, by contrast, has its summer in January, when the temperature averages 23 °C, and its winter in July, when it falls to 13 °C. It is the only city where rainfall is almost the same in both months, at around 100 mm, so in January it is five times as wet as Hanoi.`,
        notes: {
          ta: "A valid city-by-city organisation. The present simple is appropriate for climate averages. The overview is clear, and all figures and comparisons are accurate ('five times as wet as Hanoi' in January: 100 mm vs 20 mm).",
          cc: "Each paragraph describes one or two cities with clear topic sentences ('Hanoi is warm all year round', 'Moscow has the most extreme temperatures of the three'). 'however' and 'by contrast' link the descriptions.",
          lr: "Varied vocabulary: 'very different climates', 'all year round', 'changes dramatically', 'below freezing', 'a pleasant 19 °C', 'moderate', 'averages 23 °C'.",
          gra: "Accurate range: present simple for general facts, relative clauses with 'when' and 'where', 'the only city where…', 'five times as wet as'. Error-free.",
        },
        study: {
          grammar: [
            ["Present simple for climate (general truth)", "Hanoi is warm all year round, with an average of 17 °C in January and 29 °C in July", "Climate averages are facts that are generally true, so the present simple is correct."],
            ["Relative clauses with 'when'", "Sydney… has its summer in January, when the temperature averages 23 °C, and its winter in July, when it falls to 13 °C", "Two parallel clauses describe two seasons."],
            ["'average' as a verb", "the temperature averages 23 °C", "'average' (verb) = has an average of."],
          ],
          vocab: [
            ["climate", "the usual weather of a place"],
            ["extreme", "very great; far from average"],
            ["freezing", "0 °C, the temperature at which water becomes ice"],
            ["moderate", "neither very large nor very small"],
            ["steady", "regular; not changing much"],
          ],
          phrases: ["very different climates", "all year round", "changes dramatically", "below freezing", "a pleasant 19 °C", "five times as wet"],
          sentences: ["Moscow has the most extreme temperatures of the three.", "It is clear that the three cities have very different climates."],
        },
      },
    ],
  },
  {
    id: "t1-table-11",
    task: 1,
    type: "table",
    topic: "government",
    title: "Satisfaction with public services by age",
    prompt: "The table below shows the results of a survey about satisfaction with four public services among three age groups in one city in 2024.",
    visuals: [
      {
        kind: "table",
        title: "People satisfied with public services, 2024 (% of each age group)",
        columns: ["Service", "18–34", "35–59", "60+"],
        rows: [
          ["Public transport", 48, 55, 74],
          ["Healthcare", 62, 58, 71],
          ["Parks and green spaces", 81, 77, 83],
          ["Rubbish collection", 66, 69, 72],
        ],
      },
    ],
    plan: {
      thinking: [
        "Percentages satisfied, by service and age. Parks: highest for all ages. Transport: lowest for the young (48%) but high for over-60s (74%), the biggest gap.",
        "Over-60s were the most satisfied with every service.",
      ],
      thesis: "Parks received the highest satisfaction in every age group, and people over 60 were the most satisfied with all four services; the biggest age difference was for public transport.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Parks top; over-60s most satisfied; transport biggest gap.", develop: [] },
        { role: "Body 1", idea: "Parks and rubbish collection (high, small gaps).", develop: [] },
        { role: "Body 2", idea: "Transport and healthcare (bigger gaps).", develop: [] },
      ],
      language: ["satisfaction levels", "the most satisfied", "a gap of X percentage points", "consistently high", "fewer than half", "rated"],
    },
    samples: [
      {
        approach: "Services with small gaps, then large gaps",
        text: `The table illustrates the percentages of people in three age groups who were satisfied with four public services in one city in 2024.

Overall, parks and green spaces received the highest levels of satisfaction across all age groups. People aged 60 and over were the most satisfied group for every service, and the greatest difference between age groups was in attitudes towards public transport.

Parks and green spaces were very popular with everyone, with satisfaction ranging from 77% among people aged 35 to 59 to 83% among the over-60s. Satisfaction with rubbish collection was also fairly consistent, increasing slightly with age from 66% of 18–34-year-olds to 69% of the middle age group and 72% of those aged 60 and over.

Opinions on public transport varied much more. Fewer than half of young adults (48%) were satisfied with it, the lowest figure in the table, compared with 55% of people aged 35 to 59 and almost three quarters of the over-60s (74%), a gap of 26 percentage points. For healthcare, the oldest group was again the most positive, at 71%. Interestingly, however, young adults were slightly more satisfied with healthcare (62%) than people in the middle age group (58%).`,
        notes: {
          ta: "The overview identifies the three key features clearly. Details are accurate and selected well, including the largest gap (26 percentage points) and an exception to the age pattern for healthcare.",
          cc: "Services are grouped by the size of the age gap, with clear topic sentences ('Parks and green spaces were very popular with everyone', 'Opinions on public transport varied much more'). 'Interestingly, however' highlights the exception.",
          lr: "Precise vocabulary: 'levels of satisfaction', 'attitudes towards', 'fairly consistent', 'increasing slightly with age', 'Fewer than half', 'the most positive'.",
          gra: "Accurate range: 'with' + noun + -ing, participle clauses, comparatives ('slightly more satisfied… than'), appositive ('a gap of 26 percentage points'). Error-free.",
        },
        study: {
          grammar: [
            ["'with satisfaction ranging from … to …'", "with satisfaction ranging from 77% among people aged 35 to 59 to 83% among the over-60s", "Gives the range in one phrase."],
            ["'increasing with age'", "increasing slightly with age from 66% of 18–34-year-olds to 69%… and 72%", "Describes a pattern across age groups."],
            ["'Fewer than half of'", "Fewer than half of young adults (48%) were satisfied with it", "Use 'fewer' with people (countable)."],
          ],
          vocab: [
            ["satisfied", "pleased; happy with something"],
            ["attitudes", "opinions and feelings"],
            ["consistent", "similar across groups"],
            ["positive", "having a good opinion"],
            ["interestingly", "used to introduce a surprising point"],
          ],
          phrases: ["levels of satisfaction", "attitudes towards", "fairly consistent", "increasing slightly with age", "Fewer than half", "the most positive"],
          sentences: ["Opinions on public transport varied much more.", "Interestingly, however, young adults were slightly more satisfied with healthcare (62%) than people in the middle age group (58%)."],
        },
      },
      {
        approach: "By age group",
        text: `The table shows what proportion of residents in three age groups in one city said they were satisfied with public transport, healthcare, parks and green spaces and rubbish collection in 2024.

It is clear that the oldest residents were the most satisfied with all four services, while the youngest group was the least satisfied with public transport. Parks and green spaces were the most highly rated service by every age group.

Among people aged 60 and over, satisfaction was high for all services, ranging from 71% for healthcare to 83% for parks. This group was particularly positive about public transport, with 74% satisfied, which was 19 percentage points higher than the middle age group.

For the two younger groups, the figures were lower and more varied. People aged 35 to 59 were most satisfied with parks (77%) and rubbish collection (69%), but less satisfied with healthcare (58%) and public transport (55%). Young adults aged 18 to 34 gave parks the highest rating of any service in their group, at 81%, but they were the only group in which fewer than half were satisfied with public transport (48%). Their satisfaction with healthcare, at 62%, was higher than that of the middle age group.`,
        notes: {
          ta: "A valid organisation by age group with an accurate overview. All figures and calculations are correct (range 71%–83% for over-60s; transport 19 points higher than the middle group; healthcare 62% vs 58%).",
          cc: "The paragraphs move from the most satisfied group to the less satisfied groups, with clear topic sentences. Comparisons between groups are included naturally ('which was 19 percentage points higher than…', 'higher than that of the middle age group').",
          lr: "Varied vocabulary: 'the most highly rated service', 'particularly positive about', 'more varied', 'gave parks the highest rating', 'the only group in which'.",
          gra: "Accurate range: relative clauses ('which was 19 percentage points higher', 'in which fewer than half…'), 'with 74% satisfied', 'that of' for comparison. Error-free.",
        },
        study: {
          grammar: [
            ["'with' + number + adjective", "with 74% satisfied", "A compact way to add a figure."],
            ["Relative clause with 'in which'", "the only group in which fewer than half were satisfied with public transport", "Formal relative clause for a group."],
            ["'the most highly rated'", "Parks and green spaces were the most highly rated service by every age group", "Superlative with an adverb + past participle."],
          ],
          vocab: [
            ["rated", "judged; given a score"],
            ["rating", "a score or judgement"],
            ["particularly", "especially"],
            ["varied", "different from each other"],
            ["residents", "people who live in a place"],
          ],
          phrases: ["the most highly rated service", "particularly positive about", "lower and more varied", "gave parks the highest rating", "the only group in which", "higher than that of"],
          sentences: ["For the two younger groups, the figures were lower and more varied.", "It is clear that the oldest residents were the most satisfied with all four services"],
        },
      },
    ],
  },
  {
    id: "t1-table-12",
    task: 1,
    type: "table",
    topic: "health",
    title: "Doctors and hospital beds in six countries",
    prompt: "The table below shows the number of doctors and hospital beds per 1,000 people and average life expectancy in six countries in 2022.",
    visuals: [
      {
        kind: "table",
        title: "Health resources and life expectancy, 2022",
        columns: ["Country", "Doctors per 1,000 people", "Hospital beds per 1,000 people", "Life expectancy (years)"],
        rows: [
          ["Austria", 5.4, 7.0, 81],
          ["Japan", 2.6, 12.6, 84],
          ["United Kingdom", 3.2, 2.4, 81],
          ["Mexico", 2.5, 1.0, 75],
          ["Vietnam", 0.9, 2.6, 74],
          ["Nigeria", 0.4, 0.5, 53],
        ],
        note: "Figures are simplified for practice.",
      },
    ],
    plan: {
      thinking: [
        "Three measures. Do not claim causes; describe relationships carefully ('tended to', 'did not always').",
        "Austria most doctors; Japan by far the most beds and highest life expectancy; Nigeria lowest in all three.",
        "Interesting: Japan had fewer doctors than the UK but more than five times as many beds; the UK had few beds but the same life expectancy as Austria.",
      ],
      thesis: "Countries with more health resources generally had longer life expectancy, with Nigeria lowest on every measure, but the relationship was not exact: Japan had few doctors yet the most beds and the longest lives.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Nigeria lowest; Japan longest lives and most beds; relationship not exact.", develop: [] },
        { role: "Body 1", idea: "The four richer-resource countries.", develop: [] },
        { role: "Body 2", idea: "Mexico, Vietnam, Nigeria.", develop: [] },
      ],
      language: ["per 1,000 people", "tend to", "not always", "by far the most", "the lowest on every measure", "life expectancy of"],
    },
    samples: [
      {
        approach: "Higher-resource countries, then lower",
        text: `The table compares six countries in terms of the number of doctors and hospital beds for every 1,000 people and average life expectancy in 2022.

Overall, countries with more medical resources tended to have higher life expectancy, and Nigeria had the lowest figures on all three measures. However, the relationship was not straightforward: Japan, which had the longest life expectancy, had relatively few doctors but by far the most hospital beds.

Austria had the most doctors, at 5.4 per 1,000 people, and 7.0 hospital beds, with a life expectancy of 81 years. The UK had the same life expectancy despite having fewer doctors (3.2) and only 2.4 beds per 1,000 people, about a third of the Austrian figure. Japan stood out with 12.6 beds per 1,000 people, more than five times the British figure, and the highest life expectancy in the table, at 84 years, even though it had only 2.6 doctors.

The remaining three countries had lower life expectancy. Mexico had a similar number of doctors to Japan (2.5) but just 1.0 bed per 1,000 people, and people there lived to 75 on average. Vietnam's life expectancy was only slightly lower, at 74, despite having fewer than one doctor per 1,000 people. Nigeria had by far the fewest resources, with 0.4 doctors and 0.5 beds per 1,000 people, and its life expectancy was only 53 years, 31 years less than in Japan.`,
        notes: {
          ta: "The overview describes the general relationship cautiously ('tended to') and highlights the clearest exception. All figures and comparisons are accurate ('about a third of the Austrian figure', 'more than five times the British figure', '31 years less than in Japan'). No unsupported claims about causes are made.",
          cc: "Logical grouping into countries with higher and lower life expectancy. Linking ('despite', 'even though', 'The remaining three countries') shows clearly where the data do not follow the general pattern.",
          lr: "Precise vocabulary: 'medical resources', 'tended to', 'not straightforward', 'stood out', 'lived to 75 on average', 'by far the fewest resources'.",
          gra: "Accurate range: 'despite having', 'even though', relative clause with 'which', comparatives ('a similar number of doctors to Japan'). Error-free.",
        },
        study: {
          grammar: [
            ["'despite' + -ing", "The UK had the same life expectancy despite having fewer doctors (3.2) and only 2.4 beds", "Shows a surprising contrast; 'despite' is followed by -ing or a noun."],
            ["Cautious language: 'tended to'", "countries with more medical resources tended to have higher life expectancy", "Describes a general pattern without claiming it is always true or causal."],
            ["'a similar number of X to Y'", "Mexico had a similar number of doctors to Japan (2.5)", "Use 'to' after 'similar number of… '."],
          ],
          vocab: [
            ["resources", "things available to use, such as doctors and beds"],
            ["straightforward", "simple; easy to understand"],
            ["relatively", "compared with others"],
            ["expectancy", "expected length (of life)"],
            ["measures", "ways of measuring; indicators"],
          ],
          phrases: ["medical resources", "tended to have", "not straightforward", "stood out", "lived to 75 on average", "by far the fewest resources"],
          idioms: [["stood out", "stand out = be very noticeable or different"]],
          sentences: ["However, the relationship was not straightforward", "Japan stood out with 12.6 beds per 1,000 people, more than five times the British figure"],
        },
      },
      {
        approach: "One measure at a time",
        text: `The table gives data on the number of doctors and hospital beds per 1,000 inhabitants and the average life expectancy in Austria, Japan, the United Kingdom, Mexico, Vietnam and Nigeria in 2022.

It is clear that there were large differences between the countries on all three measures. Austria had the most doctors, Japan had the most hospital beds and the longest life expectancy, and Nigeria had the lowest figure in every column.

The number of doctors per 1,000 people ranged from 5.4 in Austria to just 0.4 in Nigeria. The UK, Japan and Mexico had between 2.5 and 3.2 doctors, whereas Vietnam had fewer than one. The provision of hospital beds varied even more widely. Japan had 12.6 beds per 1,000 people, almost double Austria's 7.0 and more than 25 times the figure for Nigeria (0.5). The UK, Vietnam and Mexico all had 2.6 beds or fewer.

Life expectancy was highest in Japan, at 84 years, followed by Austria and the UK, both at 81. People in Mexico and Vietnam could expect to live to around 75, while in Nigeria the average was much lower, at 53. Interestingly, Vietnam had a life expectancy only one year below Mexico's, despite having far fewer doctors.`,
        notes: {
          ta: "A valid organisation by measure, with an accurate overview. All figures, ranges and multiples are correct ('almost double Austria's 7.0', 'more than 25 times the figure for Nigeria'; 'around 75' for 75 and 74).",
          cc: "Each body paragraph handles one or two measures with a clear topic sentence ('The number of doctors… ranged from…', 'The provision of hospital beds varied even more widely', 'Life expectancy was highest in Japan'). The final 'Interestingly' adds a perceptive comparison.",
          lr: "Varied vocabulary: 'inhabitants', 'large differences', 'ranged from… to…', 'The provision of hospital beds', 'varied even more widely', 'could expect to live to'.",
          gra: "Accurate range: comparatives and multiples ('almost double', 'more than 25 times'), 'both at 81', 'despite having', possessive for figures ('Austria's 7.0', 'Mexico's'). Error-free.",
        },
        study: {
          grammar: [
            ["Possessive for figures", "almost double Austria's 7.0 and more than 25 times the figure for Nigeria (0.5)", "'Austria's 7.0' = Austria's figure of 7.0."],
            ["'ranged from … to …'", "The number of doctors per 1,000 people ranged from 5.4 in Austria to just 0.4 in Nigeria", "Gives the highest and lowest at once."],
            ["'both at' + figure", "followed by Austria and the UK, both at 81", "Shows that two countries had the same figure."],
          ],
          vocab: [
            ["inhabitants", "people living in a place"],
            ["provision", "the act of supplying something"],
            ["widely", "by a large amount; in many different ways"],
            ["column", "a vertical line of figures in a table"],
            ["average", "the usual or middle amount"],
          ],
          phrases: ["large differences", "ranged from… to", "The provision of hospital beds", "varied even more widely", "could expect to live to", "in every column"],
          sentences: ["The provision of hospital beds varied even more widely.", "Interestingly, Vietnam had a life expectancy only one year below Mexico's, despite having far fewer doctors."],
        },
      },
    ],
  },
];
