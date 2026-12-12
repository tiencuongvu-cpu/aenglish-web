import type { Task1Prompt } from "../types";

export const TASK1_MIXED_D: Task1Prompt[] = [
  {
    id: "t1-mixed-12",
    task: 1,
    type: "mixed",
    topic: "energy",
    title: "Solar and wind capacity and the electricity mix",
    prompt: "The bar chart below shows the installed capacity of solar and wind power in one country between 2015 and 2025. The pie charts show the sources of the country's electricity in 2015 and 2025.",
    visuals: [
      { kind: "bar", title: "Installed solar and wind capacity", unit: "gigawatts (GW)", categories: ["2015", "2017", "2019", "2021", "2023", "2025"], series: [{ name: "Solar", values: [1, 3, 9, 17, 24, 30] }, { name: "Wind", values: [4, 5, 6, 8, 11, 15] }] },
      { kind: "pie", title: "Sources of electricity", pies: [{ label: "2015", slices: [{ name: "Coal", value: 52 }, { name: "Gas", value: 20 }, { name: "Hydro", value: 18 }, { name: "Solar", value: 1 }, { name: "Wind", value: 4 }, { name: "Other", value: 5 }] }, { label: "2025", slices: [{ name: "Coal", value: 33 }, { name: "Gas", value: 22 }, { name: "Hydro", value: 15 }, { name: "Solar", value: 16 }, { name: "Wind", value: 10 }, { name: "Other", value: 4 }] }] },
    ],
    plan: {
      thinking: [
        "Bar: capacity (GW) of solar and wind. Solar grew thirtyfold and overtook wind in 2017; wind more than tripled.",
        "Pies: shares of electricity. Coal still largest but fell from over half to a third; solar 1% → 16%; wind 4% → 10%.",
        "Capacity (GW) and share (%) are different units: describe each correctly.",
      ],
      thesis: "Solar and wind capacity grew rapidly, especially solar, and their share of electricity rose from 5% to 26%, although coal remained the largest single source.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase both.", develop: [] },
        { role: "Overview", idea: "Rapid growth; renewables share up; coal still largest.", develop: [] },
        { role: "Body 1", idea: "Bar: capacity.", develop: [] },
        { role: "Body 2", idea: "Pies: electricity mix.", develop: [] },
      ],
      language: ["installed capacity", "gigawatts", "thirtyfold", "the electricity mix", "the largest single source", "a combined share"],
    },
    samples: [
      {
        approach: "Capacity, then the electricity mix",
        text: `The bar chart compares the installed capacity of solar and wind power in one country from 2015 to 2025, while the two pie charts show the proportion of the country's electricity generated from different sources at the beginning and end of that period.

Overall, both solar and wind capacity expanded considerably, with solar growing far faster. As a result, these two sources produced a much larger share of the country's electricity in 2025, although coal remained the largest single source.

In 2015, the country had only 1 gigawatt (GW) of solar capacity and 4 GW of wind. Solar overtook wind in 2017, when it reached 3 GW, and then grew rapidly to 17 GW in 2021 and 30 GW in 2025, a thirtyfold increase. Wind capacity grew more slowly, rising gradually to 8 GW in 2021 before accelerating to 15 GW in 2025.

In terms of electricity generation, coal provided just over half of the country's electricity in 2015 (52%), but this share fell to a third in 2025. Over the same period, solar's contribution rose from 1% to 16%, and wind's from 4% to 10%, so together they accounted for over a quarter of the electricity supply. The shares of gas, hydro and other sources changed relatively little, at 22%, 15% and 4% respectively in 2025.`,
        notes: {
          ta: "Both visuals are covered accurately, and the overview includes key features of each and their connection. Units are handled correctly (GW for capacity; percentages for shares). Calculations are correct ('a thirtyfold increase'; solar and wind together 26% = 'over a quarter').",
          cc: "One paragraph per visual, with 'As a result' in the overview and 'In terms of electricity generation' introducing the pies. Each paragraph follows a clear time order.",
          lr: "Precise vocabulary: 'installed capacity', 'expanded considerably', 'a thirtyfold increase', 'before accelerating', 'contribution', 'the electricity supply', 'changed relatively little'.",
          gra: "Accurate range: relative clause with 'when', 'with' + noun + -ing, ellipsis ('and wind's from 4% to 10%'), 'respectively'. Error-free.",
        },
        study: {
          grammar: [
            ["Ellipsis with a possessive", "solar's contribution rose from 1% to 16%, and wind's from 4% to 10%", "'wind's contribution rose' is shortened to 'wind's'."],
            ["Relative clause with 'when' for a crossing point", "Solar overtook wind in 2017, when it reached 3 GW", "Gives the figure at the moment one line passed the other."],
            ["'before accelerating'", "rising gradually to 8 GW in 2021 before accelerating to 15 GW in 2025", "Shows two stages of growth."],
          ],
          vocab: [
            ["capacity", "the maximum amount that can be produced"],
            ["installed", "put in place and ready to use"],
            ["thirtyfold", "thirty times as much"],
            ["contribution", "the part that something adds"],
            ["generation", "the production of electricity"],
          ],
          phrases: ["installed capacity", "expanded considerably", "a thirtyfold increase", "before accelerating", "the largest single source", "changed relatively little"],
          sentences: ["Overall, both solar and wind capacity expanded considerably, with solar growing far faster.", "Solar overtook wind in 2017, when it reached 3 GW, and then grew rapidly to 17 GW in 2021 and 30 GW in 2025, a thirtyfold increase."],
        },
      },
      {
        approach: "Renewables first, then fossil fuels and hydro",
        text: `The charts give information about electricity in one country. The bar chart shows how much solar and wind generating capacity was installed every two years between 2015 and 2025, and the pie charts compare the sources of electricity in 2015 and 2025.

It is clear that solar and wind power grew dramatically and took a much larger share of electricity generation. Coal, though still the main source in 2025, lost a large part of its share.

Solar power showed the most remarkable growth. Its capacity rose from just 1 GW to 30 GW, and its share of electricity increased from 1% to 16%, making it the third-largest source by 2025, just ahead of hydro. Wind power also expanded, though less spectacularly: its capacity almost quadrupled from 4 GW to 15 GW, and its share of electricity grew from 4% to 10%. Taken together, solar and wind provided 26% of the country's electricity in 2025, compared with only 5% ten years earlier.

The other sources show a different picture. Coal's share dropped by 19 percentage points, from 52% to 33%. Gas, by contrast, increased slightly from 20% to 22%, whereas hydro fell from 18% to 15%. Other sources accounted for 5% in 2015 and 4% in 2025.`,
        notes: {
          ta: "A valid approach that integrates the visuals by source. The overview is clear, and all figures and calculations are accurate (solar becoming the third-largest source, just ahead of hydro; wind capacity almost quadrupled; 26% vs 5%; coal −19 percentage points).",
          cc: "The paragraphs are organised logically: renewables (both visuals together), then other sources. Linking ('also… though less spectacularly', 'Taken together', 'by contrast', 'whereas') is precise.",
          lr: "Varied vocabulary: 'generating capacity', 'grew dramatically', 'the most remarkable growth', 'less spectacularly', 'almost quadrupled', 'Taken together', 'a different picture'.",
          gra: "Accurate range: concessive 'though still the main source', participle clauses ('making it the third-largest source'), colon introducing details, comparatives. Error-free.",
        },
        study: {
          grammar: [
            ["Concessive 'though' + phrase", "Coal, though still the main source in 2025, lost a large part of its share.", "Adds a contrast inside the sentence."],
            ["'Taken together' to combine data", "Taken together, solar and wind provided 26% of the country's electricity in 2025", "Introduces a combined figure."],
            ["'though less spectacularly' + colon", "Wind power also expanded, though less spectacularly: its capacity almost quadrupled", "Compares the size of growth before giving details."],
          ],
          vocab: [
            ["remarkable", "unusual and impressive"],
            ["spectacularly", "in a very impressive way"],
            ["quadrupled", "became four times as large"],
            ["generating", "producing (electricity)"],
            ["picture", "situation (a different picture = a different situation)"],
          ],
          phrases: ["generating capacity", "grew dramatically", "the most remarkable growth", "less spectacularly", "Taken together", "a different picture"],
          sentences: ["Solar power showed the most remarkable growth.", "The other sources show a different picture."],
        },
      },
    ],
  },
  {
    id: "t1-mixed-13",
    task: 1,
    type: "mixed",
    topic: "society",
    title: "A city's population and age structure",
    prompt: "The line graph below shows the population of one city from 1960 to 2020. The bar chart shows the age structure of the city's population in 1960 and 2020.",
    visuals: [
      { kind: "line", title: "City population, 1960–2020", unit: "millions", x: ["1960", "1970", "1980", "1990", "2000", "2010", "2020"], series: [{ name: "Population", values: [1.2, 1.9, 2.8, 3.6, 4.1, 4.4, 4.5] }] },
      { kind: "bar", title: "Population by age group", unit: "% of population", categories: ["0–14", "15–29", "30–44", "45–64", "65+"], series: [{ name: "1960", values: [38, 27, 18, 12, 5] }, { name: "2020", values: [14, 19, 24, 26, 17] }], yMax: 40 },
    ],
    plan: {
      thinking: [
        "Line: rapid growth 1960–1990, then slowing almost to a stop; population almost quadrupled (1.2 → 4.5 million).",
        "Bar: the population aged. Children 38% → 14%; 65+ 5% → 17%. In 1960 the largest group was 0–14; in 2020 it was 45–64.",
      ],
      thesis: "The city's population almost quadrupled, growing fastest before 1990, and it became much older, with children's share falling sharply and the share of older people more than tripling.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase both.", develop: [] },
        { role: "Overview", idea: "Growth slowing; ageing.", develop: [] },
        { role: "Body 1", idea: "Population growth.", develop: [] },
        { role: "Body 2", idea: "Age structure.", develop: [] },
      ],
      language: ["almost quadrupled", "level off", "an ageing population", "the largest age group", "more than tripled", "fell to less than half"],
    },
    samples: [
      {
        approach: "Growth, then age structure",
        text: `The line graph shows how the population of one city changed between 1960 and 2020, and the bar chart compares the proportions of the population in five age groups in 1960 and 2020.

Overall, the city's population grew substantially over the sixty years, although growth slowed considerably after 1990. At the same time, the population aged significantly, with a much smaller share of children and a much larger share of people aged 45 and over in 2020.

In 1960, the city had 1.2 million inhabitants. The population grew rapidly over the next three decades, reaching 3.6 million in 1990, three times its 1960 size. After that, growth slowed markedly, with the population rising to 4.1 million in 2000 and only 4.5 million in 2020. Over the whole period, it almost quadrupled.

In 1960, the city's population was very young: children under 15 made up 38% of residents, the largest group, while only 5% were aged 65 or over. By 2020, the proportion of children had fallen to 14%, less than half its earlier level, and the share of people aged 65 and over had more than tripled to 17%. The 45–64 age group had also grown from 12% to 26%, becoming the largest group, and the share of 30–44-year-olds rose from 18% to 24%. In contrast, young adults aged 15 to 29 fell from 27% to 19%.`,
        notes: {
          ta: "Both visuals are covered accurately, and the overview includes a key feature of each. Calculations are correct ('three times its 1960 size' by 1990; 'almost quadrupled'; 'less than half'; 'more than tripled').",
          cc: "One paragraph per visual, each following a logical order. The second body paragraph contrasts 1960 and 2020 clearly, ending with the one group that fell besides children ('In contrast').",
          lr: "Precise vocabulary: 'grew substantially', 'the population aged significantly', 'inhabitants', 'slowed markedly', 'very young', 'more than tripled'.",
          gra: "Accurate range: 'with' + noun phrases in the overview, past perfect ('had fallen', 'had more than tripled', 'had also grown'), participle clauses ('reaching…', 'becoming the largest group'). Error-free.",
        },
        study: {
          grammar: [
            ["'with' + noun + -ing to show slowing growth", "growth slowed markedly, with the population rising to 4.1 million in 2000 and only 4.5 million in 2020", "Adds the figures that prove the claim."],
            ["Past perfect with 'By' + year (several verbs)", "By 2020, the proportion of children had fallen to 14%… and the share of people aged 65 and over had more than tripled to 17%", "Several changes completed by 2020."],
            ["Colon to explain 'very young'", "the city's population was very young: children under 15 made up 38% of residents", "The colon introduces evidence."],
          ],
          vocab: [
            ["inhabitants", "people who live in a place"],
            ["markedly", "clearly; noticeably"],
            ["quadrupled", "became four times as large"],
            ["aged", "became older (as a population)"],
            ["proportion", "share"],
          ],
          phrases: ["grew substantially", "the population aged significantly", "slowed markedly", "three times its 1960 size", "less than half its earlier level", "more than tripled"],
          sentences: ["At the same time, the population aged significantly, with a much smaller share of children and a much larger share of people aged 45 and over in 2020.", "Over the whole period, it almost quadrupled."],
        },
      },
      {
        approach: "Two periods of growth, then the changing age profile",
        text: `The two charts give information about the population of a city. The line graph shows the total population from 1960 to 2020, while the bar chart compares the age profile of the population in the first and last years of this period.

It is clear that the city grew very quickly until 1990 and much more slowly afterwards, and that its residents became considerably older on average. Children formed the largest age group in 1960, but by 2020 they were one of the smallest.

The population increased by 2.4 million between 1960 and 1990, from 1.2 million to 3.6 million, with the fastest growth occurring in the 1970s, when it rose by 0.9 million. In the following three decades, the city added only 0.9 million people in total, and growth almost stopped after 2010, with an increase of just 0.1 million to 4.5 million.

The age structure changed dramatically. In 1960, almost two thirds of residents (65%) were under 30, but in 2020 this figure was only a third (33%). Meanwhile, the proportion of people aged 45 or over rose from 17% to 43%. The most striking change was at the two ends of the age range: the share of children fell from 38% to 14%, while the share of those aged 65 and above grew from 5% to 17%, so that by 2020 people aged 65 and over outnumbered children.`,
        notes: {
          ta: "A strong response with an analytical overview and accurate, well-selected calculations: +2.4 million from 1960 to 1990; the largest ten-year rise (+0.9 million in the 1970s); only +0.9 million from 1990 to 2020; under-30s falling from 65% to 33%; over-45s rising from 17% to 43%. The final point (older people outnumbering children) is correct and significant.",
          cc: "Body 1 is organised by period, Body 2 by age, both with clear topic sentences ('The age structure changed dramatically'). 'Meanwhile' and 'The most striking change was at the two ends of the age range' guide the reader skilfully.",
          lr: "Varied vocabulary: 'age profile', 'considerably older on average', 'one of the smallest', 'growth almost stopped', 'changed dramatically', 'at the two ends of the age range', 'outnumbered'.",
          gra: "Accurate range: 'with' + noun + -ing, relative clause with 'when', 'so that' result clause, combined percentages expressed as fractions. Error-free.",
        },
        study: {
          grammar: [
            ["Combining categories to make a point", "In 1960, almost two thirds of residents (65%) were under 30, but in 2020 this figure was only a third (33%)", "Adding bars together gives a clearer picture of change."],
            ["'so that' + 'outnumber'", "so that by 2020 people aged 65 and over outnumbered children", "Shows the result of two opposite changes."],
            ["Relative clause with 'when' for the fastest period", "with the fastest growth occurring in the 1970s, when it rose by 0.9 million", "Gives the figure for the key decade."],
          ],
          vocab: [
            ["profile", "a description of the main features"],
            ["structure", "the way something is organised"],
            ["outnumbered", "were more in number than"],
            ["striking", "very noticeable"],
            ["dramatically", "by a large amount"],
          ],
          phrases: ["age profile", "considerably older on average", "one of the smallest", "growth almost stopped", "changed dramatically", "at the two ends of the age range"],
          sentences: ["The age structure changed dramatically.", "The most striking change was at the two ends of the age range"],
        },
      },
    ],
  },
];
