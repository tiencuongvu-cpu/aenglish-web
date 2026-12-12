import type { Task1Prompt } from "../types";

export const TASK1_BAR_B: Task1Prompt[] = [
  {
    id: "t1-bar-11",
    task: 1,
    type: "bar",
    topic: "society",
    title: "Time spent on housework by men and women",
    prompt: "The bar chart below shows the average number of hours per week that men and women spent on housework in five countries in 2024.",
    visuals: [
      {
        kind: "bar",
        title: "Average weekly hours of housework, 2024",
        unit: "hours per week",
        categories: ["Sweden", "Canada", "Spain", "Japan", "Mexico"],
        series: [
          { name: "Men", values: [14, 13, 11, 5, 9] },
          { name: "Women", values: [18, 20, 24, 23, 31] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Compare men and women in each country, and countries with each other. Women did more in every country.",
        "The gap is the key: smallest in Sweden (4 hours), largest in Mexico (22 hours). Japan: men did the least, so the ratio is highest (over 4 times).",
        "Use 'spent X hours a week on housework'; 2024 is past, so past simple.",
      ],
      thesis: "Women did more housework than men in all five countries, but the gap ranged from small in Sweden to very large in Mexico and Japan.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Women more everywhere; gap smallest in Sweden, largest in Mexico/Japan.", develop: [] },
        { role: "Body 1", idea: "Countries with smaller gaps: Sweden, Canada.", develop: [] },
        { role: "Body 2", idea: "Larger gaps: Spain, Japan, Mexico.", develop: [] },
      ],
      language: ["domestic chores", "the gender gap", "more than four times as much", "the most equal division", "by contrast", "respectively"],
    },
    samples: [
      {
        approach: "Grouped by the size of the gap",
        text: `The bar chart compares the average number of hours that men and women spent on housework each week in Sweden, Canada, Spain, Japan and Mexico in 2024.

Overall, women spent more time on domestic chores than men in all five countries. However, the size of the gap varied considerably: it was smallest in Sweden and largest in Mexico, while Japanese men did the least housework of any group.

Sweden had the most equal division of housework. Swedish men spent 14 hours a week on chores, the highest figure for men, compared with 18 hours for women, a difference of only 4 hours. In Canada, men did a similar amount (13 hours), but women spent 20 hours, so the gap was slightly wider at 7 hours.

The differences were much greater in the other three countries. In Spain, women did 24 hours of housework a week, more than twice as much as men, who did 11 hours. In Japan, the figure for women was similar (23 hours), but men contributed only 5 hours, meaning that women did more than four times as much. The largest gap was in Mexico, where women spent 31 hours on housework, the highest figure on the chart, compared with 9 hours for men.`,
        notes: {
          ta: "The overview gives the main comparison and the variation in the gap without numbers. Details are accurate and well selected, including calculated differences and ratios ('a difference of only 4 hours', 'more than twice as much', 'more than four times as much').",
          cc: "Countries are grouped logically by the size of the gender gap. Comparison language connects ideas ('compared with', 'similar amount', 'The differences were much greater', 'The largest gap was').",
          lr: "Precise vocabulary: 'domestic chores', 'the most equal division of housework', 'contributed', 'the highest figure for men', 'the highest figure on the chart'.",
          gra: "Accurate range: comparatives and multiples ('more than twice as much as'), relative clauses ('who did 11 hours', 'where women spent 31 hours'), participle clause ('meaning that…'). Error-free.",
        },
        study: {
          grammar: [
            ["Multiples: 'more than twice / four times as much (as)'", "women did 24 hours of housework a week, more than twice as much as men", "The pattern is: number + times + as much/many + as."],
            ["Appositive to give the difference", "compared with 18 hours for women, a difference of only 4 hours", "Adds a calculation after a comma."],
            ["Relative clause with 'where' for a place", "The largest gap was in Mexico, where women spent 31 hours on housework", "Use 'where' after a country or city."],
          ],
          vocab: [
            ["domestic", "relating to the home"],
            ["chores", "regular jobs at home, such as cleaning"],
            ["division", "the way something is shared"],
            ["contributed", "gave or did as their part"],
            ["considerably", "a lot"],
          ],
          phrases: ["domestic chores", "the most equal division of housework", "a difference of only 4 hours", "more than twice as much as", "more than four times as much", "the highest figure on the chart"],
          sentences: ["Sweden had the most equal division of housework.", "The differences were much greater in the other three countries."],
        },
      },
      {
        approach: "Men first, then women",
        text: `The chart shows how many hours per week, on average, men and women in five countries devoted to housework in 2024.

It is clear that women carried out considerably more housework than men in every country shown. The amount of housework done by women was highest in Mexico, while the figures for men were highest in Sweden and Canada and lowest in Japan.

Looking first at men, those in Sweden and Canada did the most housework, at 14 and 13 hours per week respectively. Spanish men spent 11 hours on chores and Mexican men 9 hours. Japanese men did by far the least, at only 5 hours a week, which was less than half the figure for men in Spain.

Turning to women, the figures were higher and showed a different pattern. Mexican women spent 31 hours a week on housework, while women in Spain and Japan spent 24 and 23 hours respectively. Canadian women did 20 hours, and Swedish women did the least at 18 hours. Interestingly, the two countries where men did the most housework were also the countries where women did the least, suggesting that the work was shared more evenly there.`,
        notes: {
          ta: "A valid organisation by gender, with an accurate overview and details. The final sentence offers a sensible interpretation, carefully hedged ('suggesting that…'), which shows a mature reading of the data.",
          cc: "Clear structure signalled by 'Looking first at men' and 'Turning to women'. Ellipsis and 'respectively' make the comparisons concise and cohesive.",
          lr: "Varied vocabulary: 'devoted to', 'carried out', 'by far the least', 'less than half the figure', 'shared more evenly'.",
          gra: "Accurate range: participle phrases at the start of paragraphs ('Looking first at men', 'Turning to women'), ellipsis ('and Mexican men 9 hours'), relative clauses with 'where', participle clause ('suggesting that…'). Error-free.",
        },
        study: {
          grammar: [
            ["Participle phrases to organise paragraphs", "Looking first at men, … Turning to women, …", "A neat, formal way to introduce each group."],
            ["Ellipsis with numbers", "Spanish men spent 11 hours on chores and Mexican men 9 hours", "The verb and noun are not repeated."],
            ["'suggesting that' to interpret carefully", "suggesting that the work was shared more evenly there", "Hedged interpretation: you do not claim it as a fact."],
          ],
          vocab: [
            ["devoted", "gave time or effort to"],
            ["carried out", "did; performed"],
            ["evenly", "equally"],
            ["respectively", "in the order mentioned"],
            ["interestingly", "used to point out something surprising"],
          ],
          phrases: ["devoted to housework", "carried out", "by far the least", "less than half the figure", "shared more evenly", "a different pattern"],
          sentences: ["Interestingly, the two countries where men did the most housework were also the countries where women did the least, suggesting that the work was shared more evenly there.", "Turning to women, the figures were higher and showed a different pattern."],
        },
      },
    ],
  },
  {
    id: "t1-bar-12",
    task: 1,
    type: "bar",
    topic: "culture",
    title: "Why people use public libraries",
    prompt: "The bar chart below shows the main reasons why people used public libraries in one city in 2005 and 2025.",
    visuals: [
      {
        kind: "bar",
        title: "Main reason for using the public library",
        unit: "% of library users",
        categories: ["Borrowing books", "Studying", "Using computers/Wi-Fi", "Children's activities", "Events and classes"],
        series: [
          { name: "2005", values: [58, 18, 12, 8, 4] },
          { name: "2025", values: [27, 26, 21, 14, 12] },
        ],
        yMax: 70,
      },
    ],
    plan: {
      thinking: [
        "Percentages of library users by main reason; each year adds up to 100%.",
        "Key feature: borrowing books fell by more than half, while every other reason grew; the reasons became much more evenly spread.",
        "Events and classes tripled; studying became almost as popular as borrowing.",
      ],
      thesis: "Borrowing books was by far the main reason in 2005 but fell sharply, while all other uses grew, so by 2025 the reasons were much more evenly balanced.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Borrowing fell; all others grew; more balanced.", develop: [] },
        { role: "Body 1", idea: "Borrowing and studying.", develop: [] },
        { role: "Body 2", idea: "Computers, children's activities, events.", develop: [] },
      ],
      language: ["the main reason", "more than halved", "tripled", "almost as popular as", "evenly spread", "a sharp decline"],
    },
    samples: [
      {
        approach: "The decline, then the growth",
        text: `The bar chart compares the main reasons given by people for using public libraries in one city in 2005 and 2025.

Overall, borrowing books was by far the most common reason for visiting libraries in 2005, but its share fell sharply over the twenty years. In contrast, all of the other reasons became more important, so that by 2025 people used libraries for a much wider range of purposes.

In 2005, well over half of library users (58%) said that their main reason was borrowing books. By 2025, this proportion had more than halved to 27%. Although borrowing remained the most common single reason, it was only one percentage point ahead of studying, which had risen from 18% to 26%.

The remaining three reasons all grew significantly. Using computers or Wi-Fi was the main reason for 12% of users in 2005, but this figure increased to 21% in 2025. The proportion of people who visited mainly for children's activities rose from 8% to 14%. The most dramatic relative increase was in events and classes, which tripled from 4% to 12%, making them almost as popular as children's activities by the end of the period.`,
        notes: {
          ta: "The overview identifies the decline of borrowing, the growth of other uses and the more balanced pattern. All figures and calculations are accurate ('more than halved', 'one percentage point ahead', 'tripled').",
          cc: "A logical structure: the main change (borrowing vs studying) first, then the other reasons. Linking is varied and natural ('In contrast', 'Although', 'The remaining three reasons').",
          lr: "Precise vocabulary: 'by far the most common reason', 'a much wider range of purposes', 'well over half', 'more than halved', 'the most dramatic relative increase'.",
          gra: "Accurate range: 'so that' result clause, past perfect ('had more than halved', 'had risen'), relative clauses, participle clause ('making them almost as popular as…'). Error-free.",
        },
        study: {
          grammar: [
            ["'so that' to express a result in the overview", "all of the other reasons became more important, so that by 2025 people used libraries for a much wider range of purposes", "Shows the overall result of several changes."],
            ["Past perfect for change by a past date", "By 2025, this proportion had more than halved to 27%", "Use the past perfect with 'By' + year."],
            ["'almost as … as'", "making them almost as popular as children's activities", "Compare two similar figures."],
          ],
          vocab: [
            ["proportion", "share; part of the whole"],
            ["halved", "became half as big"],
            ["significantly", "by a large or important amount"],
            ["relative", "compared with the starting size"],
            ["tripled", "became three times as big"],
          ],
          phrases: ["by far the most common reason", "a much wider range of purposes", "well over half", "more than halved", "the most common single reason", "the most dramatic relative increase"],
          sentences: ["Although borrowing remained the most common single reason, it was only one percentage point ahead of studying", "The remaining three reasons all grew significantly."],
        },
      },
      {
        approach: "Ranking in each year",
        text: `The chart illustrates the main purposes for which people used public libraries in a particular city, comparing the years 2005 and 2025.

It is clear that the role of libraries changed significantly. In 2005, they were used mainly for borrowing books, whereas in 2025 they served as places for studying, accessing technology and community activities almost as much as for lending books.

In 2005, the pattern was dominated by a single activity. Borrowing books accounted for 58% of users, more than three times the figure for studying (18%), which was the second most common reason. Using computers or Wi-Fi (12%), children's activities (8%) and events and classes (4%) were much less significant.

Twenty years later, the five reasons were far more evenly spread, with the figures ranging from 12% to 27%. Borrowing books fell by 31 percentage points but was still narrowly the top reason, at 27%. Studying was now a close second at 26%, followed by computers and Wi-Fi at 21%. Children's activities and events and classes, which together had represented only 12% of users in 2005, accounted for 26% in 2025.`,
        notes: {
          ta: "A different, valid organisation by year, with a clear overview about the changing role of libraries. All figures and calculations are correct ('more than three times', 'fell by 31 percentage points', 12% combined in 2005 vs 26% in 2025).",
          cc: "Each body paragraph opens with a topic sentence describing the overall pattern for that year, then gives the ranking. Cohesion is strong ('Twenty years later', 'followed by', 'which together had represented…').",
          lr: "Varied vocabulary: 'served as', 'accessing technology', 'dominated by a single activity', 'far more evenly spread', 'narrowly the top reason', 'a close second'.",
          gra: "Accurate range: relative clause with 'for which', 'with the figures ranging from…', past perfect in a relative clause, passive ('was dominated by'). Error-free.",
        },
        study: {
          grammar: [
            ["Relative clause with 'for which'", "the main purposes for which people used public libraries", "A formal relative clause with a preposition."],
            ["'with' + noun + -ing for a range", "the five reasons were far more evenly spread, with the figures ranging from 12% to 27%", "Gives the range in a compact phrase."],
            ["Past perfect in a relative clause", "which together had represented only 12% of users in 2005, accounted for 26% in 2025", "Compares an earlier figure with a later one."],
          ],
          vocab: [
            ["purposes", "reasons for doing something"],
            ["dominated", "controlled by; mostly made up of"],
            ["evenly", "equally"],
            ["narrowly", "by a very small amount"],
            ["represented", "made up; was equal to"],
          ],
          phrases: ["served as", "dominated by a single activity", "far more evenly spread", "narrowly the top reason", "a close second", "much less significant"],
          sentences: ["In 2005, the pattern was dominated by a single activity.", "It is clear that the role of libraries changed significantly."],
        },
      },
    ],
  },
  {
    id: "t1-bar-13",
    task: 1,
    type: "bar",
    topic: "society",
    title: "Volunteering by age group",
    prompt: "The bar chart below shows the percentage of people in different age groups who did voluntary work in one country in 2010 and 2025.",
    visuals: [
      {
        kind: "bar",
        title: "People who did voluntary work in the past year",
        unit: "% of age group",
        categories: ["16–24", "25–34", "35–49", "50–64", "65–74", "75+"],
        series: [
          { name: "2010", values: [22, 18, 24, 27, 31, 19] },
          { name: "2025", values: [34, 17, 21, 25, 36, 15] },
        ],
        yMax: 50,
      },
    ],
    plan: {
      thinking: [
        "Two years, six age groups. Find what rose and what fell: only the youngest (16–24) and 65–74 rose; the others fell slightly.",
        "65–74 was the highest in both years. The lowest was 25–34 in 2010 (18%) but 75+ in 2025 (15%).",
        "The young group showed the biggest rise (+12 points).",
      ],
      thesis: "Volunteering rose sharply among 16–24-year-olds and slightly among 65–74-year-olds, but fell a little in all other age groups; 65–74 had the highest rate in both years.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Two groups rose; others fell; 65–74 highest.", develop: [] },
        { role: "Body 1", idea: "Increases: 16–24 and 65–74.", develop: [] },
        { role: "Body 2", idea: "Decreases: the middle groups and 75+.", develop: [] },
      ],
      language: ["voluntary work", "the highest rate", "a rise of X percentage points", "fell marginally", "age group", "in contrast"],
    },
    samples: [
      {
        approach: "Increases, then decreases",
        text: `The bar chart shows the proportion of people in six age groups who did voluntary work in one country in 2010 and in 2025.

Overall, the rate of volunteering increased in only two age groups, the youngest adults and people aged 65–74, while it fell slightly in the other four. In both years, people aged 65 to 74 were the most likely to volunteer.

The most striking change was among 16–24-year-olds. In 2010, 22% of this group did voluntary work, but by 2025 this figure had risen by 12 percentage points to 34%, making them the second most active age group. People aged 65–74 also volunteered more, with the proportion increasing from 31% to 36%, the highest figure on the chart.

In contrast, the rates for the remaining groups declined. The figure for people aged 50–64 fell from 27% to 25%, and for 35–49-year-olds from 24% to 21%. Volunteering among those aged 25–34 changed very little, dropping by just one percentage point to 17%. The oldest group, aged 75 and over, saw a fall from 19% to 15%, which made them the least likely of all groups to volunteer in 2025.`,
        notes: {
          ta: "The overview clearly identifies which groups rose and which fell, and the group with the highest rate. Details are accurate and complete, including changes in rank ('the second most active age group', 'the least likely of all groups').",
          cc: "Logical grouping by direction of change. Clear linking ('The most striking change', 'also', 'In contrast', 'The oldest group'). Ellipsis keeps comparisons concise.",
          lr: "Precise vocabulary: 'the rate of volunteering', 'the most striking change', 'the second most active age group', 'changed very little', 'the least likely of all groups'.",
          gra: "Accurate range: past perfect ('had risen'), participle clauses ('making them…', 'dropping by just one percentage point'), ellipsis ('and for 35–49-year-olds from 24% to 21%'), relative clause. Error-free.",
        },
        study: {
          grammar: [
            ["Ellipsis in comparisons", "The figure for people aged 50–64 fell from 27% to 25%, and for 35–49-year-olds from 24% to 21%", "'the figure… fell' is not repeated in the second part."],
            ["Participle clause showing a new ranking", "making them the second most active age group", "Shows what the change meant for the group's position."],
            ["'the most likely to' + verb", "people aged 65 to 74 were the most likely to volunteer", "A natural way to describe the highest percentage."],
          ],
          vocab: [
            ["voluntary", "done without being paid"],
            ["striking", "very noticeable"],
            ["declined", "went down"],
            ["proportion", "part of a group"],
            ["remaining", "the rest; the others"],
          ],
          phrases: ["the rate of volunteering", "the most likely to volunteer", "the most striking change", "the second most active age group", "changed very little", "the least likely of all groups"],
          sentences: ["The most striking change was among 16–24-year-olds.", "In contrast, the rates for the remaining groups declined."],
        },
      },
      {
        approach: "Younger, middle and older groups",
        text: `The chart compares the percentages of people of different ages who took part in voluntary work in a particular country in 2010 and 2025.

It is clear that people aged 65–74 had the highest rate of volunteering in both years. The most significant change over the period was a sharp rise among young people aged 16–24, whereas most other groups showed small declines.

Among younger adults, the two age groups followed very different trends. The proportion of 16–24-year-olds who volunteered increased from just over a fifth (22%) to around a third (34%), the largest increase of any group. By contrast, the rate for 25–34-year-olds remained almost unchanged at 18% and 17%, the lowest figures among working-age adults in both years.

The middle-aged groups both volunteered slightly less in 2025. Participation among people aged 35–49 dropped from 24% to 21%, and among those aged 50–64 from 27% to 25%. As for older people, those aged 65–74 increased their already high rate from 31% to 36%. However, among people aged 75 and over, the figure fell from 19% to 15%, meaning that the oldest group had the lowest rate overall in 2025.`,
        notes: {
          ta: "A valid organisation by life stage. The overview is clear, and figures are accurate, with fractions used correctly ('just over a fifth', 'around a third'). The writer correctly notes that 25–34 had the lowest figures among working-age adults in both years.",
          cc: "Clear grouping signalled by 'Among younger adults', 'The middle-aged groups', 'As for older people'. Contrast is handled well ('By contrast', 'However').",
          lr: "Varied vocabulary: 'took part in', 'just over a fifth', 'around a third', 'remained almost unchanged', 'working-age adults', 'Participation', 'their already high rate'.",
          gra: "Accurate range: relative clause ('who volunteered'), ellipsis, 'As for…', participle clause ('meaning that…'). Error-free.",
        },
        study: {
          grammar: [
            ["Fractions instead of percentages", "increased from just over a fifth (22%) to around a third (34%)", "Fractions make writing more varied; give the exact figure in brackets."],
            ["'As for …' to move to a new group", "As for older people, those aged 65–74 increased their already high rate from 31% to 36%", "Introduces the next topic smoothly."],
            ["'their already high rate'", "increased their already high rate from 31% to 36%", "'already' + adjective shows the starting point was high."],
          ],
          vocab: [
            ["participation", "taking part"],
            ["significant", "important or large"],
            ["working-age", "of the age when people normally work"],
            ["unchanged", "the same; not different"],
            ["sharp", "sudden and large"],
          ],
          phrases: ["took part in", "just over a fifth", "around a third", "remained almost unchanged", "working-age adults", "their already high rate"],
          sentences: ["Among younger adults, the two age groups followed very different trends.", "The middle-aged groups both volunteered slightly less in 2025."],
        },
      },
    ],
  },
];
