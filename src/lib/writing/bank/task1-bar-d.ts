import type { Task1Prompt } from "../types";

export const TASK1_BAR_D: Task1Prompt[] = [
  {
    id: "t1-bar-17",
    task: 1,
    type: "bar",
    topic: "health",
    title: "Drinks sold in a café chain by quarter",
    prompt: "The bar chart below shows the number of hot drinks, cold drinks and smoothies sold by a café chain in each quarter of 2024.",
    visuals: [
      {
        kind: "bar",
        title: "Drinks sold by a café chain, 2024",
        unit: "thousands of drinks",
        categories: ["Jan–Mar", "Apr–Jun", "Jul–Sep", "Oct–Dec"],
        series: [
          { name: "Hot drinks", values: [520, 380, 260, 560] },
          { name: "Cold drinks", values: [140, 310, 470, 160] },
          { name: "Smoothies", values: [60, 120, 180, 80] },
        ],
      },
    ],
    plan: {
      thinking: [
        "A seasonal pattern within one year. Hot drinks are the opposite of cold drinks and smoothies.",
        "Hot drinks led in three quarters; cold drinks led only in July–September.",
        "Calculate totals if helpful: 720, 810, 910, 800 thousand. Sales were highest in Jul–Sep overall.",
      ],
      thesis: "Hot drinks sold best in the colder months and cold drinks and smoothies in summer; hot drinks were the top seller except in July–September.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Opposite seasonal patterns; hot drinks lead except Q3.", develop: [] },
        { role: "Body 1", idea: "Hot drinks.", develop: [] },
        { role: "Body 2", idea: "Cold drinks and smoothies; total.", develop: [] },
      ],
      language: ["quarter", "seasonal pattern", "a mirror image", "the best-selling", "trough", "pick up again"],
    },
    samples: [
      {
        approach: "Hot drinks, then cold drinks and smoothies",
        text: `The bar chart shows how many hot drinks, cold drinks and smoothies a café chain sold in each three-month period of 2024.

Overall, sales followed a clear seasonal pattern. Hot drinks were most popular in the colder months at the beginning and end of the year, whereas cold drinks and smoothies sold best in the summer. Hot drinks were the best-selling category in every quarter except July to September.

The café chain sold 520,000 hot drinks in the first quarter. This figure fell to 380,000 between April and June and reached its lowest point of 260,000 in the third quarter. However, sales then picked up sharply, reaching 560,000 in the final quarter, the highest figure on the chart.

Cold drinks followed almost the opposite pattern. Sales rose from 140,000 in the first quarter to 310,000 in the second and peaked at 470,000 in July to September, when they overtook hot drinks. They then dropped back to 160,000 at the end of the year. Smoothies sold in much smaller numbers but showed the same trend, increasing from 60,000 to a peak of 180,000 in the third quarter before falling to 80,000. Total drink sales were therefore highest in the summer quarter, at 910,000.`,
        notes: {
          ta: "The overview summarises the seasonal pattern and the exception (Q3) clearly. Details are accurate, and the writer adds a useful calculation of total sales in the summer quarter (910,000).",
          cc: "Logical grouping: hot drinks in Body 1; cold drinks and smoothies, which share a pattern, in Body 2. Linking ('However', 'Cold drinks followed almost the opposite pattern', 'but showed the same trend', 'therefore') is effective.",
          lr: "Precise vocabulary: 'three-month period', 'a clear seasonal pattern', 'the best-selling category', 'its lowest point', 'picked up sharply', 'dropped back'.",
          gra: "Accurate range: relative clause with 'when', participle clauses ('reaching 560,000…', 'increasing from 60,000…'), 'before falling', 'except'. Error-free.",
        },
        study: {
          grammar: [
            ["Relative clause with 'when' for an important moment", "peaked at 470,000 in July to September, when they overtook hot drinks", "Adds what happened at that time."],
            ["'except' for an exception in the overview", "Hot drinks were the best-selling category in every quarter except July to September.", "A clear way to give a general rule and its exception."],
            ["'picked up' (phrasal verb)", "sales then picked up sharply, reaching 560,000 in the final quarter", "'pick up' = start to rise again."],
          ],
          vocab: [
            ["quarter", "a three-month period of a year"],
            ["seasonal", "changing with the seasons"],
            ["peaked", "reached the highest point"],
            ["overtook", "went past"],
            ["therefore", "for that reason"],
          ],
          phrases: ["a clear seasonal pattern", "the best-selling category", "its lowest point", "picked up sharply", "dropped back", "in much smaller numbers"],
          idioms: [["picked up", "pick up = start to improve or rise again"]],
          sentences: ["Cold drinks followed almost the opposite pattern.", "Overall, sales followed a clear seasonal pattern."],
        },
      },
      {
        approach: "Quarter by quarter",
        text: `The chart compares the quarterly sales of three types of drink, namely hot drinks, cold drinks and smoothies, at a café chain in 2024.

It is clear that the demand for each type of drink changed with the seasons. Sales of hot drinks were lowest in the summer, while sales of cold drinks and smoothies were at their highest then. In the first and last quarters, hot drinks sold more than the other two categories combined.

In the first quarter, hot drinks dominated, with 520,000 sold, compared with 140,000 cold drinks and only 60,000 smoothies. In the second quarter, the gap narrowed considerably: hot drink sales fell to 380,000, while cold drinks more than doubled to 310,000 and smoothies doubled to 120,000.

The third quarter saw a reversal. Cold drinks became the most popular, at 470,000, and smoothies reached their highest level of 180,000, whereas hot drinks fell to 260,000. In the final quarter, the pattern returned to that of the start of the year. Hot drinks rose to 560,000, more than twice the figure for July to September, and sales of cold drinks and smoothies declined to 160,000 and 80,000 respectively.`,
        notes: {
          ta: "A valid chronological approach with an accurate overview and a perceptive, correctly limited calculation: hot drinks outsold the other two categories combined only in the first and last quarters. All figures and multiples ('more than doubled', 'more than twice the figure') are accurate.",
          cc: "Paragraphs follow the quarters in pairs, with clear topic sentences ('the gap narrowed considerably', 'The third quarter saw a reversal', 'the pattern returned to that of the start of the year'). Linking is varied and precise.",
          lr: "Varied vocabulary: 'quarterly sales', 'changed with the seasons', 'dominated', 'narrowed considerably', 'a reversal', 'returned to that of', 'declined'.",
          gra: "Accurate range: 'with' + noun + past participle ('with 520,000 sold'), colon introducing details, 'that of' to avoid repetition, 'respectively'. Error-free.",
        },
        study: {
          grammar: [
            ["'with' + number + past participle", "hot drinks dominated, with 520,000 sold", "A compact way to give a figure."],
            ["'that of' to avoid repeating a noun", "the pattern returned to that of the start of the year", "'that of' = 'the pattern of'."],
            ["Colon to introduce evidence", "the gap narrowed considerably: hot drink sales fell to 380,000, while cold drinks more than doubled to 310,000", "The colon introduces the figures that prove the claim."],
          ],
          vocab: [
            ["quarterly", "every three months"],
            ["demand", "how much people want to buy"],
            ["dominated", "were the largest or strongest"],
            ["reversal", "a change to the opposite"],
            ["combined", "added together"],
          ],
          phrases: ["quarterly sales", "changed with the seasons", "at their highest", "narrowed considerably", "The third quarter saw a reversal", "more than twice the figure"],
          sentences: ["The third quarter saw a reversal.", "In the final quarter, the pattern returned to that of the start of the year."],
        },
      },
    ],
  },
  {
    id: "t1-bar-18",
    task: 1,
    type: "bar",
    topic: "education",
    title: "Top grades by subject for boys and girls",
    prompt: "The bar chart below shows the percentage of boys and girls who achieved top grades in five school subjects in one country in 2024.",
    visuals: [
      {
        kind: "bar",
        title: "Students achieving top grades, 2024",
        unit: "% of students taking the subject",
        categories: ["English", "Maths", "Physics", "History", "Art"],
        series: [
          { name: "Boys", values: [18, 27, 31, 21, 15] },
          { name: "Girls", values: [29, 26, 33, 28, 34] },
        ],
        yMax: 40,
      },
    ],
    plan: {
      thinking: [
        "Percentages of students taking each subject. Compare boys and girls in each subject.",
        "Girls did better in four of five subjects; maths was the only exception (boys 27%, girls 26%). Physics: high for both.",
        "Largest gap: art (19 points), then English (11). Smallest: maths (1) and physics (2).",
      ],
      thesis: "Girls achieved more top grades than boys in every subject except maths, with the biggest gaps in art and English and almost no difference in maths and physics.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Girls ahead in 4/5; biggest gaps in art and English.", develop: [] },
        { role: "Body 1", idea: "Large gaps: art, English, history.", develop: [] },
        { role: "Body 2", idea: "Small gaps: physics, maths.", develop: [] },
      ],
      language: ["top grades", "outperform", "the gender gap", "a narrow lead", "more than twice as likely", "percentage points"],
    },
    samples: [
      {
        approach: "Large gaps, then small gaps",
        text: `The bar chart compares the proportions of boys and girls who achieved top grades in English, maths, physics, history and art in one country in 2024.

Overall, girls outperformed boys in four of the five subjects, the exception being maths, where boys were very slightly ahead. The gender gap was widest in art and English, while there was almost no difference in maths and physics.

The largest difference was in art, where 34% of girls achieved top grades, the highest figure on the chart, compared with only 15% of boys. This meant that girls were more than twice as likely as boys to gain a top grade in this subject. In English, girls were also well ahead, at 29% compared with 18%, a gap of 11 percentage points. History showed a smaller but still clear difference, with 28% of girls and 21% of boys gaining top grades.

The results in maths and physics were much more balanced. Physics had the highest success rates among boys, at 31%, and girls performed only slightly better, at 33%. Maths was the only subject in which boys did better than girls, but their lead was just one percentage point, at 27% compared with 26%.`,
        notes: {
          ta: "The overview identifies the general pattern, the one exception and where gaps were largest and smallest. All figures and comparisons are accurate ('more than twice as likely', 'a gap of 11 percentage points', a lead of 'just one percentage point').",
          cc: "Subjects are grouped logically by the size of the gap. Linking and reference ('This meant that…', 'also', 'a smaller but still clear difference', 'much more balanced') guide the reader.",
          lr: "Precise vocabulary: 'outperformed', 'the gender gap was widest', 'more than twice as likely', 'well ahead', 'much more balanced', 'success rates'.",
          gra: "Accurate range: absolute phrase ('the exception being maths'), relative clauses with 'where' and 'in which', comparative and multiple structures. Error-free.",
        },
        study: {
          grammar: [
            ["Absolute phrase 'the exception being …'", "girls outperformed boys in four of the five subjects, the exception being maths", "A formal way to mention the one exception."],
            ["'twice as likely as … to' + verb", "girls were more than twice as likely as boys to gain a top grade in this subject", "Compares chances between groups."],
            ["Relative clause with 'in which'", "Maths was the only subject in which boys did better than girls", "Formal alternative to 'where'."],
          ],
          vocab: [
            ["outperformed", "did better than"],
            ["exception", "something that does not follow the rule"],
            ["balanced", "nearly equal"],
            ["lead", "the amount by which someone is ahead"],
            ["proportions", "shares; percentages"],
          ],
          phrases: ["the gender gap", "more than twice as likely", "well ahead", "a smaller but still clear difference", "much more balanced", "success rates"],
          sentences: ["Overall, girls outperformed boys in four of the five subjects, the exception being maths, where boys were very slightly ahead.", "The results in maths and physics were much more balanced."],
        },
      },
      {
        approach: "Rank order for each gender",
        text: `The chart shows what percentage of male and female students gained top grades in five subjects at school in one country in 2024.

It is clear that girls generally achieved better results than boys, with a higher proportion of top grades in every subject apart from maths. The subjects in which each group did best were different: boys did best in physics, whereas girls did best in art.

For boys, the highest proportion of top grades was in physics, at 31%, followed by maths at 27%. Around a fifth of boys achieved top grades in history (21%), but fewer did so in English (18%), and art had the lowest figure, at 15%.

Girls' results were more even across the subjects, ranging from 26% to 34%. Art was their strongest subject, with just over a third of girls gaining top grades, closely followed by physics at 33%. Girls also performed well in English (29%) and history (28%). Maths was their weakest subject, at 26%, which was slightly below the figure for boys. Consequently, the biggest differences between the genders were in art and English, where girls' success rates exceeded boys' by 19 and 11 percentage points respectively.`,
        notes: {
          ta: "A valid alternative that ranks the subjects for each gender. The overview gives a clear comparison and notes the different strongest subjects. All figures, ranges and differences are accurate.",
          cc: "Paragraphs are organised by gender with clear topic sentences ('For boys, the highest proportion…', 'Girls' results were more even across the subjects'). The final sentence draws the comparison together with 'Consequently'.",
          lr: "Varied vocabulary: 'gained top grades', 'apart from', 'around a fifth', 'more even across the subjects', 'just over a third', 'closely followed by', 'exceeded'.",
          gra: "Accurate range: relative clauses ('in which each group did best', 'which was slightly below'), 'did so' to avoid repetition, participle phrases ('ranging from 26% to 34%', 'closely followed by'). Error-free.",
        },
        study: {
          grammar: [
            ["'did so' to avoid repeating a verb phrase", "fewer did so in English (18%)", "'did so' = achieved top grades."],
            ["'closely followed by'", "Art was their strongest subject, with just over a third of girls gaining top grades, closely followed by physics at 33%", "Introduces the second-highest figure."],
            ["'exceed … by … respectively'", "girls' success rates exceeded boys' by 19 and 11 percentage points respectively", "Gives two differences in one sentence."],
          ],
          vocab: [
            ["generally", "in most cases"],
            ["even", "similar; balanced (more even = less varied)"],
            ["exceeded", "were greater than"],
            ["consequently", "as a result"],
            ["strongest", "best (for a subject)"],
          ],
          phrases: ["gained top grades", "apart from", "around a fifth", "more even across the subjects", "just over a third", "closely followed by"],
          sentences: ["Girls' results were more even across the subjects, ranging from 26% to 34%.", "The subjects in which each group did best were different: boys did best in physics, whereas girls did best in art."],
        },
      },
    ],
  },
  {
    id: "t1-bar-19",
    task: 1,
    type: "bar",
    topic: "globalisation",
    title: "Overseas visitors by purpose of visit",
    prompt: "The bar chart below shows the number of overseas visitors to one country by the main purpose of their visit in 2015, 2020 and 2025.",
    visuals: [
      {
        kind: "bar",
        title: "Overseas visitors by main purpose of visit",
        unit: "millions of visitors",
        categories: ["Holiday", "Business", "Visiting friends/relatives", "Study"],
        series: [
          { name: "2015", values: [14.2, 6.8, 5.1, 1.2] },
          { name: "2020", values: [3.6, 1.5, 2.4, 0.6] },
          { name: "2025", values: [16.8, 5.2, 6.3, 2.1] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Three years, four purposes, in millions (with decimals). All fell sharply in 2020, then recovered.",
        "Holiday, friends/relatives and study ended above 2015; business did not recover fully.",
        "Holiday was always the largest; study the smallest but grew fastest (1.2 → 2.1).",
      ],
      thesis: "Visitor numbers for all purposes collapsed in 2020 and then recovered; by 2025 every category except business travel had exceeded its 2015 level.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Collapse in 2020, recovery; business the exception; holiday largest.", develop: [] },
        { role: "Body 1", idea: "2015 and the 2020 fall.", develop: [] },
        { role: "Body 2", idea: "2025 recovery.", develop: [] },
      ],
      language: ["overseas visitors", "purpose of visit", "a dramatic fall", "recover fully", "exceed the previous level", "account for"],
    },
    samples: [
      {
        approach: "By year: before, during and after the fall",
        text: `The bar chart compares the number of overseas visitors to one country according to the main purpose of their trip in 2015, 2020 and 2025.

Overall, visitor numbers fell dramatically in all four categories in 2020 before recovering strongly by 2025. Holidays were the most common reason for visiting in all three years, and by the end of the period every category had exceeded its 2015 level except business travel.

In 2015, 14.2 million visitors came on holiday, more than twice as many as the 6.8 million business visitors. A further 5.1 million came to visit friends or relatives, and 1.2 million came to study. In 2020, however, numbers dropped sharply across the board. Holiday visitors fell by about three quarters to 3.6 million, and business trips declined even more steeply to 1.5 million.

By 2025, the picture had changed again. Holiday visits had risen to 16.8 million, 2.6 million more than in 2015, and visits to friends and relatives reached 6.3 million, overtaking business travel. Student numbers showed the strongest recovery, rising from 0.6 million to 2.1 million, which was almost double the 2015 figure. In contrast, business visitors increased to only 5.2 million, still 1.6 million below their 2015 level.`,
        notes: {
          ta: "The overview gives the three key features (fall and recovery, holidays largest, business the exception). All figures and calculations are accurate ('more than twice as many', 'about three quarters', '2.6 million more', 'almost double', '1.6 million below').",
          cc: "Chronological organisation suits the data. Each paragraph has a clear focus, and linking is precise ('A further', 'however', 'By 2025, the picture had changed again', 'In contrast').",
          lr: "Precise vocabulary: 'according to the main purpose', 'across the board', 'declined even more steeply', 'overtaking business travel', 'the strongest recovery'.",
          gra: "Accurate range: past perfect ('had exceeded', 'had risen', 'had changed'), comparatives ('more than twice as many as'), participle clauses, relative clause with 'which'. Error-free.",
        },
        study: {
          grammar: [
            ["Past perfect in the overview", "by the end of the period every category had exceeded its 2015 level except business travel", "Summarises the final position."],
            ["'twice as many as' with nouns", "more than twice as many as the 6.8 million business visitors", "Use 'many' for countable nouns like visitors."],
            ["'still' + amount + 'below'", "still 1.6 million below their 2015 level", "Shows that the recovery was not complete."],
          ],
          vocab: [
            ["overseas", "from other countries"],
            ["purpose", "reason for doing something"],
            ["steeply", "quickly and by a large amount"],
            ["recovery", "a return to a normal or higher level"],
            ["exceeded", "went above"],
          ],
          phrases: ["according to the main purpose", "across the board", "declined even more steeply", "the picture had changed again", "the strongest recovery", "below their 2015 level"],
          idioms: [["across the board", "affecting everyone or everything"]],
          sentences: ["In 2020, however, numbers dropped sharply across the board.", "By 2025, the picture had changed again."],
        },
      },
      {
        approach: "By purpose: holiday and business, then personal reasons",
        text: `The chart illustrates how many people travelled to a particular country from abroad for four main purposes in 2015, 2020 and 2025.

It is clear that all types of visit fell sharply in 2020 and then increased again. Holidaymakers formed the largest group of visitors throughout, while the number of business visitors was the only figure that did not return to its original level by 2025.

Holiday visitors numbered 14.2 million in 2015 but dropped to just 3.6 million in 2020. They then rebounded to 16.8 million in 2025, the highest figure on the chart. Business travel followed a similar pattern at first, falling from 6.8 million to 1.5 million, but its recovery was weaker, reaching only 5.2 million in 2025, roughly three quarters of the 2015 figure.

The two categories related to personal links and education both ended the period higher than they started. The number of people visiting friends or relatives fell from 5.1 million to 2.4 million in 2020, a smaller relative decrease than for holidays or business, and then rose to 6.3 million. Students were the smallest group, but their numbers grew the most in relative terms, from 1.2 million in 2015 to 2.1 million in 2025, an increase of 75%.`,
        notes: {
          ta: "A valid organisation by purpose with an accurate overview. Details are well selected, with accurate calculations ('roughly three quarters', 'a smaller relative decrease', 'an increase of 75%').",
          cc: "Logical grouping: holiday and business (large categories with contrasting recoveries), then personal visits and study. Topic sentences and reference ('followed a similar pattern at first', 'The two categories related to…') make the text cohesive.",
          lr: "Varied vocabulary: 'travelled… from abroad', 'Holidaymakers', 'numbered', 'rebounded', 'its recovery was weaker', 'personal links', 'in relative terms'.",
          gra: "Accurate range: relative clause ('that did not return…'), participle clauses ('falling from…', 'reaching only…'), reduced relative ('related to personal links'), appositives. Error-free.",
        },
        study: {
          grammar: [
            ["'number' as a verb", "Holiday visitors numbered 14.2 million in 2015", "'number' (verb) = be a total of. Formal and useful."],
            ["Reduced relative clause", "The two categories related to personal links and education", "'related to…' = 'which are related to…'."],
            ["Appositive with a percentage change", "from 1.2 million in 2015 to 2.1 million in 2025, an increase of 75%", "Adds the calculation after a comma."],
          ],
          vocab: [
            ["holidaymakers", "people on holiday"],
            ["numbered", "were in total"],
            ["rebounded", "rose again after falling"],
            ["relative", "compared with the starting figure"],
            ["original", "first; earlier"],
          ],
          phrases: ["from abroad", "formed the largest group", "followed a similar pattern at first", "its recovery was weaker", "in relative terms", "an increase of 75%"],
          sentences: ["Business travel followed a similar pattern at first, falling from 6.8 million to 1.5 million, but its recovery was weaker", "The two categories related to personal links and education both ended the period higher than they started."],
        },
      },
    ],
  },
];
