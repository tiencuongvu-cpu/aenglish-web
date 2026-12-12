import type { Task1Prompt } from "../types";

export const TASK1_MIXED_C: Task1Prompt[] = [
  {
    id: "t1-mixed-10",
    task: 1,
    type: "mixed",
    topic: "technology",
    title: "Children's screen time and what they do",
    prompt: "The line graph below shows the average daily screen time of children aged 8 to 12 in one country between 2012 and 2024. The pie chart shows how this time was divided between activities in 2024.",
    visuals: [
      { kind: "line", title: "Average daily screen time, children aged 8–12", unit: "hours per day", x: ["2012", "2015", "2018", "2021", "2024"], series: [{ name: "Weekdays", values: [2.1, 2.6, 3.2, 4.4, 4.0] }, { name: "Weekends", values: [3.4, 4.1, 4.9, 6.2, 5.8] }], yMax: 7 },
      { kind: "pie", title: "Screen time by activity, 2024", pies: [{ label: "2024", slices: [{ name: "Watching videos", value: 38 }, { name: "Gaming", value: 27 }, { name: "Social media & messaging", value: 14 }, { name: "Schoolwork", value: 12 }, { name: "Video calls & other", value: 9 }] }] },
    ],
    plan: {
      thinking: [
        "Line: two lines (weekdays and weekends). Both rose to a peak in 2021, then fell slightly. Weekends always higher.",
        "Pie: entertainment dominates: videos + gaming = 65%; schoolwork only 12%.",
      ],
      thesis: "Children's screen time rose on both weekdays and weekends until 2021 before falling slightly, and in 2024 most of it was spent on videos and games.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase both.", develop: [] },
        { role: "Overview", idea: "Rise then slight fall; weekends higher; entertainment dominant.", develop: [] },
        { role: "Body 1", idea: "Line graph.", develop: [] },
        { role: "Body 2", idea: "Pie chart.", develop: [] },
      ],
      language: ["screen time", "peak", "dip slightly", "almost doubled", "account for", "nearly two thirds"],
    },
    samples: [
      {
        approach: "One visual per paragraph",
        text: `The line graph illustrates how much time children aged 8 to 12 in one country spent in front of screens each day on weekdays and at weekends between 2012 and 2024, and the pie chart shows what they used this time for in 2024.

Overall, children's screen time increased considerably on both weekdays and weekends until 2021, before falling slightly. Children always spent more time on screens at weekends. In 2024, the majority of their screen time was devoted to entertainment, particularly watching videos and gaming.

On weekdays, average screen time rose steadily from 2.1 hours in 2012 to 3.2 hours in 2018 and then jumped to a peak of 4.4 hours in 2021. Weekend screen time followed the same pattern at a higher level, climbing from 3.4 hours to 6.2 hours over the same period. By 2024, both figures had fallen a little, to 4.0 hours on weekdays and 5.8 hours at weekends, but they were still well above their 2012 levels.

As for activities in 2024, watching videos accounted for the largest share of screen time, at 38%, followed by gaming at 27%, meaning that these two activities alone made up almost two thirds of the total. Social media and messaging took up 14%, while schoolwork represented only 12%. The remaining 9% was spent on video calls and other activities.`,
        notes: {
          ta: "Both visuals are covered in balance, and the overview includes key features of each. All figures and calculations are accurate (the 2021 peaks, the slight fall by 2024, and 'almost two thirds' = 65% for videos and gaming).",
          cc: "One paragraph per visual, with 'As for activities in 2024' shifting smoothly to the pie chart. The line graph paragraph follows a clear time sequence.",
          lr: "Precise vocabulary: 'spent in front of screens', 'devoted to entertainment', 'jumped to a peak', 'followed the same pattern at a higher level', 'fallen a little', 'alone made up'.",
          gra: "Accurate range: past perfect ('had fallen'), participle clause ('meaning that…'), 'As for…', 'before falling'. Error-free.",
        },
        study: {
          grammar: [
            ["'followed the same pattern at a higher level'", "Weekend screen time followed the same pattern at a higher level", "Describes a second line that moves like the first."],
            ["'still well above' after a fall", "they were still well above their 2012 levels", "Shows that a small fall did not change the big picture."],
            ["'alone' for emphasis", "these two activities alone made up almost two thirds of the total", "'X alone' = only X, without the others."],
          ],
          vocab: [
            ["devoted", "given or used for a purpose"],
            ["peak", "the highest point"],
            ["represented", "was equal to"],
            ["remaining", "the rest"],
            ["considerably", "a lot"],
          ],
          phrases: ["in front of screens", "devoted to entertainment", "jumped to a peak", "followed the same pattern at a higher level", "fallen a little", "almost two thirds of the total"],
          sentences: ["Weekend screen time followed the same pattern at a higher level, climbing from 3.4 hours to 6.2 hours over the same period.", "In 2024, the majority of their screen time was devoted to entertainment, particularly watching videos and gaming."],
        },
      },
      {
        approach: "Trend, then how the 2024 time was used",
        text: `The two charts provide information about the screen use of children aged between 8 and 12 in a particular country. The line graph compares their average daily screen time on weekdays and at weekends from 2012 to 2024, while the pie chart breaks down their screen time in 2024 by activity.

It is clear that children's screen time grew substantially over the period, peaking in 2021, and was consistently higher at weekends than on weekdays. The pie chart shows that entertainment, rather than learning, took up most of this time.

Between 2012 and 2021, weekday screen time more than doubled, from 2.1 to 4.4 hours a day, with the sharpest increase occurring between 2018 and 2021. Weekend screen time rose by 2.8 hours to 6.2 hours. The gap between weekdays and weekends remained fairly stable, at between 1.3 and 1.8 hours. Both figures then declined slightly by 2024.

In 2024, children spent 38% of their screen time watching videos and 27% gaming. Social media and messaging accounted for 14%. In contrast, schoolwork made up just 12% of screen time, which means that, on an average weekday in 2024, children spent roughly half an hour of their four hours of screen time on schoolwork.`,
        notes: {
          ta: "A strong response that also links the visuals with a careful calculation (12% of 4.0 hours ≈ half an hour). The overview is clear, and all figures are accurate (weekday time more than doubled to 2021; weekend +2.8 hours; gap 1.3–1.8 hours).",
          cc: "Body paragraphs are organised by visual, and the final sentence connects the pie chart to the line graph meaningfully. Linking ('with the sharpest increase occurring…', 'then', 'In contrast') is precise.",
          lr: "Varied vocabulary: 'breaks down… by activity', 'grew substantially', 'peaking in 2021', 'rather than learning', 'the sharpest increase', 'remained fairly stable'.",
          gra: "Accurate range: participle clauses ('peaking in 2021'), 'with' + noun + -ing, relative clause with 'which means that', fractions of time. Error-free.",
        },
        study: {
          grammar: [
            ["Linking two visuals with a calculation", "children spent roughly half an hour of their four hours of screen time on schoolwork", "Using one visual to explain the other shows high-level analysis."],
            ["'break down … by …'", "the pie chart breaks down their screen time in 2024 by activity", "A natural way to describe what a pie chart shows."],
            ["'with the sharpest increase occurring …'", "with the sharpest increase occurring between 2018 and 2021", "Adds when the biggest change happened."],
          ],
          vocab: [
            ["substantially", "a lot"],
            ["consistently", "always"],
            ["declined", "went down"],
            ["stable", "not changing much"],
            ["roughly", "about"],
          ],
          phrases: ["breaks down… by activity", "grew substantially", "rather than learning", "the sharpest increase", "remained fairly stable", "roughly half an hour"],
          sentences: ["The pie chart shows that entertainment, rather than learning, took up most of this time.", "The gap between weekdays and weekends remained fairly stable, at between 1.3 and 1.8 hours."],
        },
      },
    ],
  },
  {
    id: "t1-mixed-11",
    task: 1,
    type: "mixed",
    topic: "culture",
    title: "Cinema screens and ticket prices",
    prompt: "The table below shows the number of cinemas and cinema screens in one country in 2000, 2010 and 2020. The line graph shows the average price of a cinema ticket over the same period.",
    visuals: [
      { kind: "table", title: "Cinemas and screens", columns: ["Year", "Number of cinemas", "Number of screens", "Average screens per cinema"], rows: [[2000, 620, 1240, 2.0], [2010, 480, 1680, 3.5], [2020, 410, 2050, 5.0]] },
      { kind: "line", title: "Average cinema ticket price", unit: "US dollars", x: ["2000", "2005", "2010", "2015", "2020"], series: [{ name: "Ticket price", values: [5.5, 6.4, 7.9, 9.1, 10.5] }], yMax: 12 },
    ],
    plan: {
      thinking: [
        "Table: fewer cinemas but more screens: cinemas became larger multiplexes (2 → 5 screens each).",
        "Line: ticket price rose steadily, almost doubling (5.5 → 10.5).",
      ],
      thesis: "The number of cinemas fell while the number of screens rose, so cinemas became much larger, and ticket prices almost doubled.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase both.", develop: [] },
        { role: "Overview", idea: "Fewer but bigger cinemas; prices up.", develop: [] },
        { role: "Body 1", idea: "Table.", develop: [] },
        { role: "Body 2", idea: "Line graph.", develop: [] },
      ],
      language: ["multiplex", "fewer but larger", "rose steadily", "almost doubled", "on average", "in contrast"],
    },
    samples: [
      {
        approach: "Table, then line graph",
        text: `The table shows the number of cinemas and screens in one country in 2000, 2010 and 2020, together with the average number of screens per cinema, while the line graph shows how the average price of a cinema ticket changed over the same twenty years.

Overall, although the number of cinemas fell, the total number of screens rose substantially, which means that cinemas became considerably larger. At the same time, ticket prices increased steadily, almost doubling over the period.

In 2000, there were 620 cinemas in the country, with 1,240 screens, an average of two screens per cinema. By 2010, the number of cinemas had fallen to 480, but screens had increased to 1,680, so each cinema had 3.5 screens on average. This trend continued in the following decade: by 2020, there were only 410 cinemas, a third fewer than in 2000, yet they had 2,050 screens, or five screens each.

The average price of a ticket rose in every five-year period. It was $5.50 in 2000 and climbed to $7.90 by 2010. Prices continued to rise, reaching $9.10 in 2015 and $10.50 in 2020, an increase of $5 over the whole period.`,
        notes: {
          ta: "Both visuals are described accurately, and the overview gives the key interpretation (fewer but larger cinemas) and the price trend. Calculations are correct ('a third fewer than in 2000': 620 → 410 is a fall of 210, about a third; 'an increase of $5'; 'almost doubling').",
          cc: "One paragraph per visual, with clear time sequencing ('By 2010', 'This trend continued in the following decade', 'continued to rise'). 'which means that' links the data to its meaning.",
          lr: "Precise vocabulary: 'rose substantially', 'considerably larger', 'almost doubling', 'on average', 'a third fewer', 'climbed'.",
          gra: "Accurate range: past perfect ('had fallen', 'had increased'), relative clause with 'which means that', appositives ('an average of two screens per cinema'), 'yet' for contrast. Error-free.",
        },
        study: {
          grammar: [
            ["'which means that' to interpret data", "the total number of screens rose substantially, which means that cinemas became considerably larger", "Shows what two figures mean when combined."],
            ["'a third fewer than'", "there were only 410 cinemas, a third fewer than in 2000", "'fewer' is used with countable nouns."],
            ["'yet' for contrast", "there were only 410 cinemas… yet they had 2,050 screens", "'yet' = but (formal), showing a surprising contrast."],
          ],
          vocab: [
            ["substantially", "a lot"],
            ["average", "the usual amount when you divide the total"],
            ["considerably", "much"],
            ["climbed", "rose"],
            ["screens", "the large surfaces where films are shown"],
          ],
          phrases: ["rose substantially", "considerably larger", "almost doubling", "on average", "a third fewer", "This trend continued in the following decade"],
          sentences: ["This trend continued in the following decade", "Overall, although the number of cinemas fell, the total number of screens rose substantially, which means that cinemas became considerably larger."],
        },
      },
      {
        approach: "Interpretation first: bigger cinemas, higher prices",
        text: `The table and line graph give information about the cinema industry in one country between 2000 and 2020. The table shows the number of cinemas and screens, and the graph shows the average price of a cinema ticket.

It is clear that the cinema industry changed from having many small cinemas to having fewer, much larger ones, and that going to the cinema became more expensive throughout the period.

The number of cinemas declined steadily, from 620 in 2000 to 480 in 2010 and 410 in 2020. Over the same period, however, the number of screens increased by 810, from 1,240 to 2,050. As a result, the average cinema went from having just two screens in 2000 to 3.5 in 2010 and five in 2020, suggesting that small single-screen cinemas were being replaced by large multi-screen complexes.

Meanwhile, the average price of a ticket rose from $5.50 to $10.50, an increase of around 90%. The rise was fairly steady, but it was fastest between 2005 and 2010, when prices went up by $1.50, from $6.40 to $7.90. In the other five-year periods, the increase was between $0.90 and $1.40.`,
        notes: {
          ta: "A strong response with a clear interpretive overview. All figures and calculations are correct (+810 screens; a price increase of around 90%; the largest five-year rise of $1.50 between 2005 and 2010; other rises of $0.90–$1.40). The interpretation is hedged appropriately ('suggesting that…').",
          cc: "The paragraphs move from the table to the graph, with 'As a result' and 'Meanwhile' linking ideas logically. The second paragraph analyses the speed of change rather than simply listing prices.",
          lr: "Varied vocabulary: 'the cinema industry', 'declined steadily', 'single-screen cinemas', 'multi-screen complexes', 'fairly steady', 'went up by'.",
          gra: "Accurate range: 'went from having… to…', past continuous passive ('were being replaced'), participle clause ('suggesting that…'), relative clause with 'when'. Error-free.",
        },
        study: {
          grammar: [
            ["Past continuous passive for a gradual process", "small single-screen cinemas were being replaced by large multi-screen complexes", "Shows a process happening over time."],
            ["'went from having … to …'", "the average cinema went from having just two screens in 2000 to 3.5 in 2010 and five in 2020", "Describes a complete change."],
            ["Hedging with 'suggesting that'", "suggesting that small single-screen cinemas were being replaced", "Interpret carefully; the table does not prove it."],
          ],
          vocab: [
            ["industry", "all the businesses of one type"],
            ["declined", "went down"],
            ["complexes", "large buildings with several parts"],
            ["steady", "regular"],
            ["meanwhile", "at the same time"],
          ],
          phrases: ["the cinema industry", "declined steadily", "multi-screen complexes", "an increase of around 90%", "fairly steady", "went up by"],
          sentences: ["It is clear that the cinema industry changed from having many small cinemas to having fewer, much larger ones", "Meanwhile, the average price of a ticket rose from $5.50 to $10.50, an increase of around 90%."],
        },
      },
    ],
  },
];
