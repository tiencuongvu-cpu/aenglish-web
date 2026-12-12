import type { Task1Prompt } from "../types";

export const TASK1_BAR_C: Task1Prompt[] = [
  {
    id: "t1-bar-14",
    task: 1,
    type: "bar",
    topic: "cities",
    title: "Car ownership in six cities",
    prompt: "The bar chart below shows the number of private cars per 1,000 residents in six cities in 2005 and 2025.",
    visuals: [
      {
        kind: "bar",
        title: "Private cars per 1,000 residents",
        unit: "cars per 1,000 residents",
        categories: ["Houston", "Rome", "Berlin", "Seoul", "London", "Singapore"],
        series: [
          { name: "2005", values: [720, 690, 360, 250, 330, 110] },
          { name: "2025", values: [760, 610, 330, 310, 290, 100] },
        ],
        horizontal: true,
      },
    ],
    plan: {
      thinking: [
        "Unit: cars per 1,000 residents, a rate, not a total. Write 'there were 760 cars for every 1,000 people'.",
        "Two cities rose (Houston, Seoul), four fell. Houston highest in both years, Singapore lowest.",
        "Seoul overtook London; Rome fell the most (−80).",
      ],
      thesis: "Houston and Rome had by far the highest car ownership and Singapore the lowest; ownership rose in Houston and Seoul but fell in the other four cities.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Big gap between cities; rises in two, falls in four.", develop: [] },
        { role: "Body 1", idea: "High-ownership cities: Houston, Rome.", develop: [] },
        { role: "Body 2", idea: "The other four.", develop: [] },
      ],
      language: ["per 1,000 residents", "car ownership", "the highest rate", "a modest fall", "overtake", "seven times as many"],
    },
    samples: [
      {
        approach: "High, middle and low groups",
        text: `The bar chart compares the number of privately owned cars for every 1,000 residents in six cities, Houston, Rome, Berlin, Seoul, London and Singapore, in 2005 and 2025.

Overall, car ownership varied enormously between the cities, with Houston and Rome having far higher rates than the others and Singapore having by far the lowest. Over the twenty years, the rate increased in Houston and Seoul but declined in the remaining four cities.

Houston had the highest level of car ownership in both years, and its figure rose from 720 to 760 cars per 1,000 people. Rome had a similar rate in 2005, at 690, but this fell by 80 to 610 in 2025, which was the largest decrease among the six cities.

The other cities had much lower rates. In Berlin, ownership fell slightly from 360 to 330, and in London it dropped from 330 to 290. Seoul, however, moved in the opposite direction, increasing from 250 to 310 and overtaking London. Singapore had the fewest cars by a wide margin, with only around 100 per 1,000 residents in both years, meaning that there were more than seven times as many cars per person in Houston as in Singapore by 2025.`,
        notes: {
          ta: "The overview captures the large differences and the direction of change in each group. Data are accurate, including the largest decrease (Rome, −80), Seoul overtaking London and the correct ratio ('more than seven times as many').",
          cc: "Logical grouping by level of ownership, with clear comparison throughout ('a similar rate', 'much lower rates', 'however', 'in the opposite direction').",
          lr: "Precise vocabulary: 'privately owned cars', 'varied enormously', 'the largest decrease', 'moved in the opposite direction', 'by a wide margin'.",
          gra: "Accurate range: 'with' + noun + -ing in the overview, participle clauses ('overtaking London', 'meaning that…'), relative clause with 'which'. Error-free.",
        },
        study: {
          grammar: [
            ["'with' + noun + -ing in an overview", "car ownership varied enormously between the cities, with Houston and Rome having far higher rates than the others", "Adds the main detail to a general statement."],
            ["Multiple comparison 'as many … as'", "there were more than seven times as many cars per person in Houston as in Singapore", "number + times + as many + noun + as."],
            ["'moved in the opposite direction'", "Seoul, however, moved in the opposite direction, increasing from 250 to 310", "Shows a contrasting trend clearly."],
          ],
          vocab: [
            ["residents", "people who live in a place"],
            ["enormously", "very much"],
            ["decrease", "a fall"],
            ["margin", "difference"],
            ["privately", "by individuals, not the state or companies"],
          ],
          phrases: ["privately owned cars", "varied enormously", "the largest decrease", "moved in the opposite direction", "by a wide margin", "seven times as many"],
          sentences: ["Seoul, however, moved in the opposite direction, increasing from 250 to 310 and overtaking London.", "The other cities had much lower rates."],
        },
      },
      {
        approach: "Rises vs falls",
        text: `The chart shows how many private cars there were per 1,000 inhabitants in six major cities in 2005 and twenty years later.

It is clear that there were huge differences in car ownership between these cities, with Houston at the top and Singapore at the bottom in both years. While ownership grew in two cities, it fell in the other four.

The two cities where car ownership increased were Houston and Seoul. Houston, which already had the highest rate in 2005 at 720 cars per 1,000 people, rose further to 760. Seoul saw a larger increase of 60, from 250 to 310, moving it from fifth place to fourth.

In the other four cities, ownership declined, although mostly only slightly. Rome experienced the biggest fall, from 690 to 610, but it still had the second-highest rate. Berlin and London both decreased by between 30 and 40 cars per 1,000 people, to 330 and 290 respectively. Singapore's rate was extremely low throughout and fell only marginally, from 110 to 100, which was less than a seventh of the figure for Houston in 2025.`,
        notes: {
          ta: "A valid organisation by direction of change, with an accurate overview. Figures and calculations are correct (Seoul +60, Berlin −30 and London −40, Singapore less than a seventh of Houston), and changes in rank are noted precisely.",
          cc: "Body paragraphs open with clear topic sentences ('The two cities where car ownership increased…', 'In the other four cities, ownership declined…'). 'respectively' and 'although' are used accurately.",
          lr: "Varied vocabulary: 'inhabitants', 'huge differences', 'rose further', 'moving it from fifth place to fourth', 'fell only marginally', 'less than a seventh'.",
          gra: "Accurate range: relative clauses ('where car ownership increased', 'which already had the highest rate'), participle clause ('moving it from fifth place to fourth'), 'by between… and…'. Error-free.",
        },
        study: {
          grammar: [
            ["Relative clause as part of the subject", "The two cities where car ownership increased were Houston and Seoul.", "Starts a paragraph by naming the group."],
            ["'by between X and Y'", "Berlin and London both decreased by between 30 and 40 cars per 1,000 people", "Summarises two similar changes together."],
            ["Fractions for comparison", "which was less than a seventh of the figure for Houston in 2025", "A fraction can replace a ratio."],
          ],
          vocab: [
            ["inhabitants", "people who live in a place"],
            ["further", "more; to a greater degree"],
            ["marginally", "by a very small amount"],
            ["major", "large and important"],
            ["respectively", "in the order mentioned"],
          ],
          phrases: ["huge differences", "rose further", "from fifth place to fourth", "the biggest fall", "fell only marginally", "the second-highest rate"],
          sentences: ["In the other four cities, ownership declined, although mostly only slightly.", "The two cities where car ownership increased were Houston and Seoul."],
        },
      },
    ],
  },
  {
    id: "t1-bar-15",
    task: 1,
    type: "bar",
    topic: "education",
    title: "Reading for pleasure by age group",
    prompt: "The bar chart below shows the average number of minutes per day that people in different age groups spent reading for pleasure in one country in 2005 and 2025.",
    visuals: [
      {
        kind: "bar",
        title: "Average daily time spent reading for pleasure",
        unit: "minutes per day",
        categories: ["10–14", "15–19", "20–34", "35–54", "55–69", "70+"],
        series: [
          { name: "2005", values: [32, 24, 20, 22, 34, 48] },
          { name: "2025", values: [18, 11, 14, 17, 31, 52] },
        ],
        yMax: 60,
      },
    ],
    plan: {
      thinking: [
        "Minutes per day. Reading time fell in every group except 70+, which rose.",
        "Steepest proportional fall: teenagers 15–19 (more than halved); the biggest fall in minutes is 10–14 (−14). Older people read the most in both years; the age gap widened.",
        "Shape: in 2025, reading time increases steadily with age after 15–19.",
      ],
      thesis: "Reading for pleasure declined in every age group except the over-70s, with the steepest fall among teenagers, so the gap between young and old readers widened.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Fell for all but 70+; older people read most; teenagers fell most.", develop: [] },
        { role: "Body 1", idea: "Younger groups.", develop: [] },
        { role: "Body 2", idea: "Older groups.", develop: [] },
      ],
      language: ["read for pleasure", "more than halved", "the only group to", "the steepest decline", "the gap widened", "increase with age"],
    },
    samples: [
      {
        approach: "Younger groups, then older groups",
        text: `The bar chart compares the average amount of time that people in six age groups spent reading for pleasure each day in one country in 2005 and 2025.

Overall, the time spent reading fell in every age group except the over-70s, who were also the most enthusiastic readers in both years. The sharpest declines were among young people, especially teenagers aged 15 to 19, whose reading time more than halved.

In 2005, children aged 10 to 14 read for 32 minutes a day, but by 2025 this had dropped to 18 minutes. In proportional terms, the fall was even sharper among 15–19-year-olds, whose time dropped from 24 to 11 minutes, the lowest figure on the chart. Young adults aged 20 to 34 also read less, at 14 minutes a day in 2025 compared with 20 minutes in 2005.

The figures for older age groups changed less. People aged 35 to 54 read for 22 minutes in 2005 and 17 minutes in 2025, while the 55–69 group saw only a small decline, from 34 to 31 minutes. The over-70s were the only group to read more, increasing their daily reading from 48 to 52 minutes. As a result, by 2025 the oldest group spent more than four times as long reading as teenagers aged 15–19.`,
        notes: {
          ta: "The overview identifies the main trend, the exception and the group with the steepest proportional fall. All figures and calculations are accurate ('more than halved', 'more than four times as long'), and the conclusion about the widening gap is well supported.",
          cc: "A logical grouping by age, moving from younger to older. Comparisons link the paragraphs ('even sharper', 'also', 'changed less', 'the only group to', 'As a result').",
          lr: "Precise vocabulary: 'reading for pleasure', 'the most enthusiastic readers', 'more than halved', 'the lowest figure on the chart', 'the only group to read more'.",
          gra: "Accurate range: relative clauses ('who were also…', 'whose reading time…'), past perfect ('had dropped'), 'the only group to + verb', multiple comparison ('more than four times as long… as'). Error-free.",
        },
        study: {
          grammar: [
            ["'the only group to' + verb", "The over-70s were the only group to read more", "Highlights an exception clearly."],
            ["Relative clause with 'whose'", "15–19-year-olds, whose time dropped from 24 to 11 minutes", "'whose' shows possession."],
            ["'times as long … as'", "the oldest group spent more than four times as long reading as teenagers aged 15–19", "A multiple comparison for time."],
          ],
          vocab: [
            ["enthusiastic", "showing great interest"],
            ["decline", "a fall"],
            ["halved", "became half as much"],
            ["sharper", "faster or bigger (for a fall)"],
            ["proportional", "measured as a share of the starting amount"],
          ],
          phrases: ["reading for pleasure", "the most enthusiastic readers", "more than halved", "the lowest figure on the chart", "the only group to read more", "four times as long"],
          sentences: ["The over-70s were the only group to read more, increasing their daily reading from 48 to 52 minutes.", "The figures for older age groups changed less."],
        },
      },
      {
        approach: "Comparing the shape of each year",
        text: `The chart shows how many minutes a day, on average, people of different ages read for pleasure in a particular country, comparing 2005 with 2025.

It is clear that reading time decreased for all age groups apart from people aged 70 and over. In both years, the oldest people read the most, but the difference between them and younger readers became considerably larger.

In 2005, reading time followed a U-shaped pattern. Children aged 10 to 14 read for 32 minutes a day, but the figure fell to between 20 and 24 minutes for teenagers and adults up to the age of 54, before rising again to 34 minutes for those aged 55 to 69 and 48 minutes for the over-70s.

By 2025, the pattern had changed, and reading time rose steadily with age after the teenage years. The lowest figure was 11 minutes for 15–19-year-olds, followed by 14 minutes for 20–34-year-olds and 17 minutes for 35–54-year-olds. The figure for children aged 10 to 14 had fallen by 14 minutes to 18 minutes, so younger children no longer read noticeably more than adults. At the other end of the scale, people aged 55 to 69 read for 31 minutes, and the over-70s for 52 minutes, a slight increase.`,
        notes: {
          ta: "An insightful approach describing the shape of the data in each year (a U-shape in 2005; rising with age in 2025). The overview is clear and all figures are accurate (the fall of 14 minutes for children; ranges given correctly).",
          cc: "Each body paragraph describes one year and begins with a sentence summarising the pattern. Sequencing ('before rising again', 'followed by', 'At the other end of the scale') makes the description easy to follow.",
          lr: "Varied, precise vocabulary: 'apart from', 'considerably larger', 'a U-shaped pattern', 'rose steadily with age', 'noticeably more', 'At the other end of the scale'.",
          gra: "Accurate range: past perfect ('had changed', 'had fallen'), 'before rising again', ellipsis ('and the over-70s for 52 minutes'), appositive ('a slight increase'). Error-free.",
        },
        study: {
          grammar: [
            ["Describing the shape of data", "In 2005, reading time followed a U-shaped pattern.", "A summary sentence about shape helps the examiner see your overview of details."],
            ["'rose steadily with age'", "reading time rose steadily with age after the teenage years", "Links a number to a category that increases (age)."],
            ["Ellipsis at the end of a list", "people aged 55 to 69 read for 31 minutes, and the over-70s for 52 minutes", "The verb 'read' is not repeated."],
          ],
          vocab: [
            ["apart from", "except"],
            ["noticeably", "in a way that is easy to see"],
            ["steadily", "gradually and regularly"],
            ["scale", "a range from low to high"],
            ["considerably", "a lot"],
          ],
          phrases: ["apart from", "a U-shaped pattern", "rose steadily with age", "noticeably more", "At the other end of the scale", "a slight increase"],
          sentences: ["In 2005, reading time followed a U-shaped pattern.", "By 2025, the pattern had changed, and reading time rose steadily with age after the teenage years."],
        },
      },
    ],
  },
  {
    id: "t1-bar-16",
    task: 1,
    type: "bar",
    topic: "energy",
    title: "Energy use per person in five countries",
    prompt: "The bar chart below shows energy consumption per person in five countries in 2000 and 2020.",
    visuals: [
      {
        kind: "bar",
        title: "Energy consumption per person",
        unit: "gigajoules (GJ) per person",
        categories: ["Canada", "Australia", "Germany", "China", "India"],
        series: [
          { name: "2000", values: [350, 240, 170, 40, 15] },
          { name: "2020", values: [310, 220, 140, 100, 25] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Unit: gigajoules per person. The three richer countries fell; China and India rose.",
        "Canada highest in both years; India lowest. China grew 2.5 times; the gap narrowed but stayed large.",
      ],
      thesis: "Energy use per person fell in Canada, Australia and Germany but rose in China and India, although Canada still used far more than the others.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Falls in three, rises in two; Canada highest.", develop: [] },
        { role: "Body 1", idea: "Canada, Australia, Germany.", develop: [] },
        { role: "Body 2", idea: "China, India; comparison.", develop: [] },
      ],
      language: ["energy consumption", "per capita", "two and a half times", "the gap narrowed", "remain far higher", "a modest decline"],
    },
    samples: [
      {
        approach: "Falls, then rises",
        text: `The bar chart illustrates how much energy, measured in gigajoules, was consumed per person in Canada, Australia, Germany, China and India in 2000 and 2020.

Overall, energy consumption per person fell in the three countries with the highest levels of use, while it increased in China and India. Despite these changes, Canada remained by far the largest consumer per person, and India the smallest.

In 2000, an average Canadian used 350 GJ of energy, compared with 240 GJ in Australia and 170 GJ in Germany. All three countries reduced their consumption over the following twenty years. Canada's figure fell by 40 GJ to 310 GJ, and Australia's decreased by 20 GJ to 220 GJ. Germany saw the largest proportional decline, of around 18%, to 140 GJ.

By contrast, consumption rose substantially in the two Asian countries. In China, the figure increased two and a half times, from 40 GJ to 100 GJ per person. India's consumption also grew, from 15 GJ to 25 GJ, but it was still extremely low compared with the others. In 2020, a person in Canada still used more than twelve times as much energy as a person in India.`,
        notes: {
          ta: "The overview contrasts the falls and rises and notes the unchanged extremes. All figures and calculations are accurate (Germany's proportional decline of around 18%; China's two-and-a-half-fold increase; Canada more than twelve times India in 2020).",
          cc: "Logical grouping by direction of change; 'By contrast' links the paragraphs. Each paragraph moves from the largest to the smallest figure.",
          lr: "Precise vocabulary: 'measured in gigajoules', 'consumed per person', 'by far the largest consumer', 'the largest proportional decline', 'rose substantially'.",
          gra: "Accurate range: passive ('was consumed'), ellipsis ('and India the smallest'), multiple comparison ('more than twelve times as much energy as'), varied verbs for change. Error-free.",
        },
        study: {
          grammar: [
            ["Proportional vs absolute change", "Germany saw the largest proportional decline, of around 18%, to 140 GJ", "'Proportional' = as a percentage of the starting figure, not the biggest number."],
            ["Ellipsis in the overview", "Canada remained by far the largest consumer per person, and India the smallest", "'remained' is not repeated."],
            ["'increased two and a half times'", "the figure increased two and a half times, from 40 GJ to 100 GJ per person", "Describes growth with a multiplier."],
          ],
          vocab: [
            ["consumed", "used"],
            ["consumer", "a person or country that uses something"],
            ["proportional", "measured as a part of the original amount"],
            ["substantially", "by a large amount"],
            ["measured", "calculated using a unit"],
          ],
          phrases: ["measured in gigajoules", "consumed per person", "by far the largest consumer", "the largest proportional decline", "rose substantially", "twelve times as much energy"],
          sentences: ["Despite these changes, Canada remained by far the largest consumer per person, and India the smallest.", "By contrast, consumption rose substantially in the two Asian countries."],
        },
      },
      {
        approach: "The gap between countries",
        text: `The chart compares the average amount of energy used per person in five countries in the years 2000 and 2020.

It is clear that there were very large differences in energy use between the countries, with Canada consuming the most and India the least. Over the two decades, these differences narrowed, as consumption fell in the three countries with the highest figures and rose in the two with the lowest.

The gap between the highest and lowest consumers was enormous. In 2000, Canadians used 350 GJ per person, more than twenty times the figure for India, at 15 GJ. Australia and Germany had lower but still high levels, at 240 GJ and 170 GJ respectively, whereas consumption in China was only 40 GJ.

By 2020, the countries had moved somewhat closer together. Consumption per person in Canada, Australia and Germany fell to 310 GJ, 220 GJ and 140 GJ, decreases of between 20 and 40 GJ. At the same time, China's consumption grew by 60 GJ to 100 GJ, and India's rose by 10 GJ to 25 GJ. As a result, the difference between Canada and India fell from 335 GJ to 285 GJ, and Germany used only 40 GJ more per person than China, compared with 130 GJ more in 2000.`,
        notes: {
          ta: "A valid organisation focusing on the gaps between countries. The overview is clear, and all calculations are accurate (more than twenty times; decreases of 20–40 GJ; Canada–India gap from 335 to 285 GJ; Germany–China gap from 130 to 40 GJ).",
          cc: "Body paragraphs are organised by year with clear topic sentences ('The gap between the highest and lowest consumers was enormous', 'By 2020, the countries had moved somewhat closer together'). 'At the same time' and 'As a result' link ideas logically.",
          lr: "Varied vocabulary: 'very large differences', 'narrowed', 'lower but still high levels', 'moved somewhat closer together', 'decreases of between 20 and 40 GJ'.",
          gra: "Accurate range: 'with' + noun + -ing, past perfect ('had moved'), appositive ('decreases of between…'), comparisons ('40 GJ more per person than China'). Error-free.",
        },
        study: {
          grammar: [
            ["'with' + noun + -ing for extremes", "with Canada consuming the most and India the least", "Names the highest and lowest in one phrase."],
            ["Comparative with an amount", "Germany used only 40 GJ more per person than China, compared with 130 GJ more in 2000", "Number + more + than for exact differences."],
            ["Appositive to sum up several changes", "fell to 310 GJ, 220 GJ and 140 GJ, decreases of between 20 and 40 GJ", "Summarises three falls after a comma."],
          ],
          vocab: [
            ["enormous", "extremely large"],
            ["somewhat", "a little; to some degree"],
            ["narrowed", "became smaller (for a gap)"],
            ["consuming", "using"],
            ["differences", "ways in which things are not the same"],
          ],
          phrases: ["very large differences", "lower but still high levels", "moved somewhat closer together", "decreases of between 20 and 40 GJ", "At the same time", "As a result"],
          sentences: ["The gap between the highest and lowest consumers was enormous.", "By 2020, the countries had moved somewhat closer together."],
        },
      },
    ],
  },
];
