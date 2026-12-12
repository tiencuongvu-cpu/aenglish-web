import type { Task1Prompt } from "../types";

export const TASK1_PIE_C: Task1Prompt[] = [
  {
    id: "t1-pie-11",
    task: 1,
    type: "pie",
    topic: "cities",
    title: "Why people moved house",
    prompt: "The pie charts below show the main reasons why people moved to a new home in cities and in rural areas of one country in 2024.",
    visuals: [
      {
        kind: "pie",
        title: "Main reason for moving home, 2024",
        pies: [
          { label: "Moves within cities", slices: [{ name: "Job or study", value: 34 }, { name: "Cheaper housing", value: 22 }, { name: "Larger home", value: 15 }, { name: "Family reasons", value: 14 }, { name: "Better neighbourhood", value: 9 }, { name: "Other", value: 6 }] },
          { label: "Moves within rural areas", slices: [{ name: "Job or study", value: 12 }, { name: "Cheaper housing", value: 10 }, { name: "Larger home", value: 18 }, { name: "Family reasons", value: 37 }, { name: "Better neighbourhood", value: 13 }, { name: "Other", value: 10 }] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Compare two pies: reasons for moving in cities vs rural areas.",
        "Cities: job or study first (34%); rural: family reasons first (37%). Job and cheaper housing much more important in cities; family, larger home and neighbourhood more important in rural areas.",
      ],
      thesis: "City residents moved mainly for work, study or cheaper housing, whereas rural residents moved mainly for family reasons.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Cities: job/cost; rural: family.", develop: [] },
        { role: "Body 1", idea: "Reasons more common in cities.", develop: [] },
        { role: "Body 2", idea: "Reasons more common in rural areas.", develop: [] },
      ],
      language: ["the most common reason", "nearly three times", "account for", "a larger proportion", "economic reasons", "personal reasons"],
    },
    samples: [
      {
        approach: "City reasons, then rural reasons",
        text: `The pie charts compare the main reasons people gave for moving home within cities and within rural areas of one country in 2024.

Overall, economic reasons were the most important for people moving in cities, with job or study being the most common reason, followed by cheaper housing. In rural areas, however, family reasons were by far the most frequent motive for moving.

Job or study was the main reason for 34% of moves within cities, nearly three times the proportion in rural areas (12%). Similarly, 22% of city movers were looking for cheaper housing, compared with only 10% of those in rural areas. Together, these two economic factors accounted for more than half of all city moves but less than a quarter of rural ones.

On the other hand, family reasons were the main motive for 37% of moves in rural areas, the largest share in either chart, but for only 14% of moves in cities. People in rural areas were also slightly more likely to move to get a larger home (18% compared with 15%) or to live in a better neighbourhood (13% compared with 9%). Other reasons made up 10% of rural moves and 6% of city moves.`,
        notes: {
          ta: "The overview identifies the main reason in each area clearly. All figures and calculations are accurate ('nearly three times', 'more than half' = 56%, 'less than a quarter' = 22%).",
          cc: "Logical grouping by where reasons were more common. Linking is effective ('Similarly', 'Together', 'On the other hand', 'also'), and every sentence compares the two charts.",
          lr: "Precise vocabulary: 'economic reasons', 'the most frequent motive', 'city movers', 'economic factors', 'the largest share in either chart'.",
          gra: "Accurate range: 'with' + noun + -ing ('with job or study being the most common reason'), 'nearly three times the proportion', 'more likely to' + verb, comparisons in brackets. Error-free.",
        },
        study: {
          grammar: [
            ["'with' + noun + being", "with job or study being the most common reason, followed by cheaper housing", "Adds the top two reasons to the overview."],
            ["'nearly three times the proportion'", "nearly three times the proportion in rural areas (12%)", "Compares percentages with a multiple."],
            ["'more likely to' + verb", "People in rural areas were also slightly more likely to move to get a larger home", "A natural way to compare percentages of people."],
          ],
          vocab: [
            ["motive", "a reason for doing something"],
            ["frequent", "common; happening often"],
            ["economic", "relating to money and jobs"],
            ["factors", "things that influence a decision"],
            ["rural", "in the countryside"],
          ],
          phrases: ["economic reasons", "the most frequent motive", "city movers", "economic factors", "the largest share in either chart", "more likely to move"],
          sentences: ["Together, these two economic factors accounted for more than half of all city moves but less than a quarter of rural ones.", "In rural areas, however, family reasons were by far the most frequent motive for moving."],
        },
      },
      {
        approach: "Each chart in turn",
        text: `The two charts illustrate the proportions of people who moved home in urban and rural areas of a particular country in 2024, according to their main reason for moving.

It is clear that the reasons for moving differed considerably between the two types of area. The most common reason in cities was work or study, while in rural areas it was family, and practical and financial factors played a much greater role for city dwellers.

In cities, just over a third of moves (34%) were made for work or study, and cheaper housing was the second most common reason, at 22%. A larger home and family reasons were cited by similar proportions of movers, at 15% and 14% respectively. Only 9% of city residents moved mainly to find a better neighbourhood, and 6% gave other reasons.

In rural areas, the pattern was quite different. Family reasons accounted for 37% of moves, more than three times the share of any economic reason. A larger home was the second most important motive, at 18%, followed by a better neighbourhood (13%) and job or study (12%). Cheaper housing and other reasons were the least common, each representing 10% of moves.`,
        notes: {
          ta: "A valid organisation by chart, with an accurate overview that also adds an interpretation ('practical and financial factors played a much greater role for city dwellers'). All figures are correct, including the claim that family reasons were more than three times the share of any economic reason in rural areas.",
          cc: "Each paragraph describes one chart from the largest to the smallest share, with a clear topic sentence for the second ('In rural areas, the pattern was quite different'). Ranking language ('the second most common reason', 'followed by') makes the order easy to follow.",
          lr: "Varied vocabulary: 'urban and rural areas', 'differed considerably', 'city dwellers', 'were cited by similar proportions', 'the second most important motive', 'the least common'.",
          gra: "Accurate range: passive ('were made for', 'were cited by'), 'respectively', participle phrase ('each representing 10% of moves'), comparisons ('more than three times the share of…'). Error-free.",
        },
        study: {
          grammar: [
            ["Passive 'be cited by'", "A larger home and family reasons were cited by similar proportions of movers", "'cite' = give as a reason. Very useful for survey data."],
            ["'each' + -ing for equal figures", "Cheaper housing and other reasons were the least common, each representing 10% of moves", "Shows that two categories had the same share."],
            ["'more than three times the share of any …'", "Family reasons accounted for 37% of moves, more than three times the share of any economic reason", "Compares one category with a whole group."],
          ],
          vocab: [
            ["urban", "in towns and cities"],
            ["dwellers", "people who live in a particular place"],
            ["cited", "mentioned as a reason"],
            ["financial", "relating to money"],
            ["representing", "being equal to"],
          ],
          phrases: ["urban and rural areas", "differed considerably", "city dwellers", "cited by similar proportions", "the second most important motive", "the pattern was quite different"],
          sentences: ["In rural areas, the pattern was quite different.", "It is clear that the reasons for moving differed considerably between the two types of area."],
        },
      },
    ],
  },
  {
    id: "t1-pie-12",
    task: 1,
    type: "pie",
    topic: "energy",
    title: "How homes were heated, 1990 and 2020",
    prompt: "The pie charts below show the main sources of heating used in homes in one country in 1990 and 2020.",
    visuals: [
      {
        kind: "pie",
        title: "Main heating source in homes",
        pies: [
          { label: "1990", slices: [{ name: "Oil", value: 34 }, { name: "Natural gas", value: 29 }, { name: "Coal", value: 18 }, { name: "Electric heaters", value: 9 }, { name: "Wood", value: 8 }, { name: "Heat pumps", value: 2 }] },
          { label: "2020", slices: [{ name: "Oil", value: 12 }, { name: "Natural gas", value: 41 }, { name: "Coal", value: 2 }, { name: "Electric heaters", value: 14 }, { name: "Wood", value: 9 }, { name: "Heat pumps", value: 22 }] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Shares of homes by main heating source. Oil was first in 1990; gas in 2020.",
        "Coal almost disappeared (18 → 2). Heat pumps grew elevenfold (2 → 22). Wood almost unchanged.",
        "Fossil fuels (oil + gas + coal): 81% → 55%.",
      ],
      thesis: "Oil and gas heated most homes in 1990, but by 2020 gas was dominant, coal had almost disappeared and heat pumps had become the second most common source.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Gas dominant; coal and oil declined; heat pumps rose.", develop: [] },
        { role: "Body 1", idea: "Fossil fuels.", develop: [] },
        { role: "Body 2", idea: "Electric, wood, heat pumps.", develop: [] },
      ],
      language: ["heating source", "fossil fuels", "almost disappeared", "elevenfold", "remained almost unchanged", "the second most common"],
    },
    samples: [
      {
        approach: "Fossil fuels, then other sources",
        text: `The pie charts compare the proportions of homes in one country that used six different main sources of heating in 1990 and 2020.

Overall, fossil fuels heated the great majority of homes in 1990, but their combined share fell considerably by 2020. Within this group, natural gas replaced oil as the most common source, and coal almost disappeared. The most striking growth was in heat pumps.

In 1990, oil was the main heating source for just over a third of homes (34%), followed by natural gas at 29% and coal at 18%. Altogether, these three fuels heated 81% of homes. By 2020, the share using gas had risen to 41%, making it by far the most common source, whereas oil had fallen to 12% and coal to only 2%. As a result, fossil fuels heated just over half of homes (55%).

Among the other sources, heat pumps showed a remarkable increase, from only 2% of homes in 1990 to 22% in 2020, which made them the second most common heating source. The share of homes relying on electric heaters also rose, from 9% to 14%. Wood was the only source whose share remained almost unchanged, at 8% in 1990 and 9% in 2020.`,
        notes: {
          ta: "The overview identifies the main changes (fossil fuels down, gas replacing oil, coal disappearing, heat pumps rising). All figures and calculations are accurate (81% and 55% combined; heat pumps becoming the second most common source).",
          cc: "Logical grouping into fossil fuels and other sources, with each paragraph comparing the two years. 'Altogether', 'As a result' and 'Among the other sources' create clear connections.",
          lr: "Precise vocabulary: 'the great majority', 'their combined share', 'replaced oil as', 'almost disappeared', 'a remarkable increase', 'relying on'.",
          gra: "Accurate range: past perfect ('had risen', 'had fallen'), ellipsis ('and coal to only 2%'), relative clauses with 'which' and 'whose', participle clause ('making it…'). Error-free.",
        },
        study: {
          grammar: [
            ["Ellipsis with past perfect", "oil had fallen to 12% and coal to only 2%", "'had fallen' is not repeated for coal."],
            ["Relative clause with 'whose'", "Wood was the only source whose share remained almost unchanged", "'whose share' = the share of which."],
            ["'the second most common' + noun", "which made them the second most common heating source", "Ordinal + superlative for ranking."],
          ],
          vocab: [
            ["fossil fuels", "fuels such as coal, oil and gas"],
            ["remarkable", "unusual and surprising"],
            ["relying", "depending on"],
            ["majority", "most"],
            ["striking", "very noticeable"],
          ],
          phrases: ["the great majority", "their combined share", "replaced oil as", "almost disappeared", "a remarkable increase", "the second most common heating source"],
          sentences: ["Altogether, these three fuels heated 81% of homes.", "Wood was the only source whose share remained almost unchanged, at 8% in 1990 and 9% in 2020."],
        },
      },
      {
        approach: "Rises, falls and no change",
        text: `The charts show what proportion of homes in a particular country relied on each of six main heating sources in 1990, compared with 2020.

It is clear that the way homes were heated changed substantially over the thirty years. Natural gas became the dominant source, oil and coal declined sharply, and heat pumps, which were rare in 1990, became widespread.

Three sources increased their share. Natural gas rose from 29% to 41% of homes, overtaking oil to become the leading source. Heat pumps grew elevenfold, from 2% to 22%, and electric heaters also became more common, rising from 9% to 14%.

On the other hand, the share of homes heated by oil fell by 22 percentage points, from 34% to 12%, so that oil dropped from first to fourth place. Coal declined even more dramatically in relative terms, from 18% to just 2%. Wood, by contrast, remained stable, used in 8% of homes in 1990 and 9% in 2020. In 2020, heat pumps and electric heaters together heated more than a third of homes (36%), compared with only 11% in 1990.`,
        notes: {
          ta: "A valid organisation by direction of change. The overview summarises the main shifts clearly, and all figures and calculations are accurate (heat pumps elevenfold; oil −22 points and down from first to fourth; electric sources 11% → 36%).",
          cc: "Clear topic sentences ('Three sources increased their share', 'On the other hand…'). Linking is precise ('so that', 'even more dramatically in relative terms', 'by contrast').",
          lr: "Varied vocabulary: 'relied on', 'changed substantially', 'the dominant source', 'became widespread', 'the leading source', 'elevenfold', 'remained stable'.",
          gra: "Accurate range: non-defining relative clause ('which were rare in 1990'), participle clauses ('overtaking oil to become…', 'used in 8% of homes…'), 'so that' clause, passive participle. Error-free.",
        },
        study: {
          grammar: [
            ["Non-defining relative clause in an overview", "heat pumps, which were rare in 1990, became widespread", "Adds background between commas."],
            ["'so that' + ranking change", "fell by 22 percentage points, from 34% to 12%, so that oil dropped from first to fourth place", "Shows the result of a fall."],
            ["Participle clause for a stable figure", "Wood, by contrast, remained stable, used in 8% of homes in 1990 and 9% in 2020", "The past participle adds the figures."],
          ],
          vocab: [
            ["substantially", "a lot"],
            ["dominant", "the most important or largest"],
            ["widespread", "found in many places"],
            ["elevenfold", "eleven times as much"],
            ["stable", "not changing"],
          ],
          phrases: ["changed substantially", "the dominant source", "became widespread", "the leading source", "from first to fourth place", "in relative terms"],
          sentences: ["Three sources increased their share.", "It is clear that the way homes were heated changed substantially over the thirty years."],
        },
      },
    ],
  },
  {
    id: "t1-pie-13",
    task: 1,
    type: "pie",
    topic: "globalisation",
    title: "Where residents went on holiday",
    prompt: "The pie charts below show the destinations chosen by residents of one country for their main holiday in 2010 and 2025.",
    visuals: [
      {
        kind: "pie",
        title: "Destination of main holiday",
        pies: [
          { label: "2010", slices: [{ name: "Own country", value: 48 }, { name: "Neighbouring countries", value: 26 }, { name: "Rest of Asia", value: 12 }, { name: "Europe", value: 8 }, { name: "Americas", value: 4 }, { name: "Other", value: 2 }] },
          { label: "2025", slices: [{ name: "Own country", value: 31 }, { name: "Neighbouring countries", value: 24 }, { name: "Rest of Asia", value: 21 }, { name: "Europe", value: 14 }, { name: "Americas", value: 6 }, { name: "Other", value: 4 }] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Shares of main holidays by destination. Domestic holidays still largest but fell (48 → 31). Neighbouring countries almost stable.",
        "Long-distance destinations all grew: rest of Asia nearly doubled, Europe almost doubled, Americas and other grew.",
        "In 2010 nearly half stayed at home; in 2025 more than two thirds went abroad (69%).",
      ],
      thesis: "Holidays in the home country remained the most common choice but fell sharply in share, while trips to more distant destinations grew.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Domestic still first but down; distant up.", develop: [] },
        { role: "Body 1", idea: "Home and neighbouring countries.", develop: [] },
        { role: "Body 2", idea: "More distant destinations.", develop: [] },
      ],
      language: ["domestic holidays", "travel abroad", "long-haul destinations", "nearly doubled", "remain the most popular", "a slight fall"],
    },
    samples: [
      {
        approach: "Near, then far",
        text: `The pie charts illustrate where residents of one country went for their main holiday in 2010 and 2025.

Overall, holidays within the country remained the most common choice in both years, but their share fell considerably. At the same time, more distant destinations became more popular, so by 2025 a much larger proportion of people were travelling abroad.

In 2010, almost half of residents (48%) spent their main holiday in their own country, and just over a quarter (26%) visited neighbouring countries. By 2025, the proportion holidaying at home had dropped by 17 percentage points to 31%. The share travelling to neighbouring countries, however, changed very little, falling slightly to 24%.

All of the more distant destinations gained in popularity. The rest of Asia saw the largest increase, from 12% to 21%, while the share of people choosing Europe rose from 8% to 14%. The Americas and other destinations remained the least popular, but their shares also grew, from 4% to 6% and from 2% to 4% respectively. In total, more than two thirds of residents (69%) took their main holiday abroad in 2025, compared with just over half (52%) in 2010.`,
        notes: {
          ta: "The overview identifies the decline of domestic holidays (still first) and the rise of distant destinations. All figures and calculations are accurate (−17 points; 69% vs 52% abroad).",
          cc: "Logical grouping from nearer to more distant destinations. Linking is clear ('At the same time', 'however', 'All of the more distant destinations', 'In total').",
          lr: "Precise vocabulary: 'the most common choice', 'more distant destinations', 'holidaying at home', 'changed very little', 'gained in popularity', 'took their main holiday abroad'.",
          gra: "Accurate range: past continuous for a situation ('were travelling abroad'), past perfect ('had dropped'), participles ('holidaying at home', 'choosing Europe'), 'respectively'. Error-free.",
        },
        study: {
          grammar: [
            ["Participle phrases after 'the proportion / share'", "the proportion holidaying at home had dropped by 17 percentage points", "'holidaying at home' = who were holidaying at home."],
            ["'In total' + a calculated figure", "In total, more than two thirds of residents (69%) took their main holiday abroad in 2025", "Adds slices together to make a big point."],
            ["'gain in popularity'", "All of the more distant destinations gained in popularity.", "A natural phrase for increasing shares."],
          ],
          vocab: [
            ["residents", "people who live in a place"],
            ["destinations", "places people travel to"],
            ["distant", "far away"],
            ["neighbouring", "next to or near"],
            ["popularity", "the state of being liked by many people"],
          ],
          phrases: ["the most common choice", "more distant destinations", "holidaying at home", "changed very little", "gained in popularity", "took their main holiday abroad"],
          sentences: ["All of the more distant destinations gained in popularity.", "In total, more than two thirds of residents (69%) took their main holiday abroad in 2025, compared with just over half (52%) in 2010."],
        },
      },
      {
        approach: "Ranking in each year",
        text: `The charts compare the proportions of a country's residents who chose different destinations for their main holiday in 2010 and in 2025.

It is clear that people became much more likely to travel further afield for their main holiday. Although the home country was the most popular destination in both years, its share fell substantially, while the shares of all long-distance destinations increased.

In 2010, the home country was clearly the leading destination, chosen by 48% of residents. Neighbouring countries came second at 26%, so these two nearby options together accounted for almost three quarters of all main holidays. The rest of Asia (12%), Europe (8%), the Americas (4%) and other destinations (2%) were far less common.

By 2025, the gap between destinations had narrowed. The home country was still in first place, but with only 31%, followed closely by neighbouring countries at 24% and the rest of Asia at 21%. Europe's share had risen to 14%, while the Americas and other destinations had grown to 6% and 4%. Strikingly, the proportion of residents travelling to Europe or the Americas combined rose from 12% to 20%.`,
        notes: {
          ta: "A valid organisation by year with an accurate overview. Calculations are correct (74% ≈ almost three quarters; Europe + Americas 12% → 20%), and the ranking in each year is described precisely.",
          cc: "Each body paragraph describes one year, with clear ranking language ('the leading destination', 'came second', 'followed closely by'). 'By 2025, the gap between destinations had narrowed' is an effective topic sentence.",
          lr: "Varied vocabulary: 'travel further afield', 'fell substantially', 'long-distance destinations', 'the leading destination', 'nearby options', 'followed closely by', 'Strikingly'.",
          gra: "Accurate range: past participle phrase ('chosen by 48% of residents'), past perfect ('had narrowed', 'had risen', 'had grown'), 'but with only 31%'. Error-free.",
        },
        study: {
          grammar: [
            ["Past participle phrase", "the home country was clearly the leading destination, chosen by 48% of residents", "'chosen by…' = which was chosen by…"],
            ["'but with only' + figure", "The home country was still in first place, but with only 31%", "Shows that something stayed first but became weaker."],
            ["Sentence adverb 'Strikingly'", "Strikingly, the proportion of residents travelling to Europe or the Americas combined rose from 12% to 20%.", "Highlights a surprising point."],
          ],
          vocab: [
            ["afield", "far away from home (further afield = to more distant places)"],
            ["substantially", "a lot"],
            ["leading", "first; most important"],
            ["nearby", "close"],
            ["strikingly", "in a very noticeable way"],
          ],
          phrases: ["travel further afield", "fell substantially", "long-distance destinations", "the leading destination", "nearby options", "followed closely by"],
          idioms: [["further afield", "to places further away"]],
          sentences: ["By 2025, the gap between destinations had narrowed.", "It is clear that people became much more likely to travel further afield for their main holiday."],
        },
      },
    ],
  },
];
