import type { Task1Prompt } from "../types";

export const TASK1_PIE: Task1Prompt[] = [
  {
    id: "t1-pie-01",
    task: 1,
    type: "pie",
    topic: "energy",
    title: "How homes used energy, 2000 and 2020",
    prompt: "The pie charts below show how energy was used in an average household in one country in 2000 and 2020.",
    visuals: [
      {
        kind: "pie",
        title: "Household energy use",
        pies: [
          { label: "2000", slices: [{ name: "Heating", value: 45 }, { name: "Water heating", value: 25 }, { name: "Appliances & electronics", value: 12 }, { name: "Lighting", value: 10 }, { name: "Cooking", value: 8 }, { name: "Cooling", value: 0 }] },
          { label: "2020", slices: [{ name: "Heating", value: 38 }, { name: "Water heating", value: 22 }, { name: "Appliances & electronics", value: 20 }, { name: "Lighting", value: 4 }, { name: "Cooking", value: 6 }, { name: "Cooling", value: 10 }] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Pie charts show shares, not amounts. Never write 'energy use for heating fell'; write 'the share of energy used for heating fell'.",
        "Heating and water heating together are the majority in both years (70% → 60%).",
        "Biggest changes: appliances almost doubled (12 → 20); cooling appeared (0 → 10); lighting fell (10 → 4).",
      ],
      thesis: "Heating and hot water used the largest share in both years, but the proportion for appliances and cooling grew, while lighting's share fell sharply.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["energy was used → 'the proportions of household energy consumed by different purposes'"] },
        { role: "Overview", idea: "Heating dominant; appliances/cooling up.", develop: ["Heating biggest share both years.", "Newer uses grew; lighting shrank."] },
        { role: "Body 1", idea: "The two largest uses.", develop: ["Heating 45% → 38%.", "Water heating 25% → 22%.", "Together 70% → 60%."] },
        { role: "Body 2", idea: "The smaller uses.", develop: ["Appliances 12% → 20%.", "Cooling 0% → 10%.", "Lighting 10% → 4%; cooking 8% → 6%."] },
      ],
      language: ["the share / proportion of", "accounted for", "almost doubled", "fell to less than half", "did not feature at all", "a combined share"],
    },
    samples: [
      {
        approach: "Main uses, then smaller uses",
        text: `The pie charts compare the proportions of energy that an average household in one country used for different purposes in 2000 and 2020.

Overall, heating the home and heating water accounted for the majority of household energy use in both years, although their combined share decreased. The most notable changes were the growing proportions used for appliances and cooling, and the sharp fall in the share used for lighting.

In 2000, heating was by far the largest category, at 45% of total energy use, and water heating accounted for a further quarter. By 2020, both proportions had declined, to 38% and 22% respectively, so that together they made up 60% of household energy, compared with 70% twenty years earlier.

Among the smaller categories, appliances and electronics saw the largest increase, from 12% to 20%, making them almost as significant as water heating. Cooling, which did not feature at all in 2000, represented a tenth of energy use in 2020. By contrast, the share used for lighting fell from 10% to just 4%, and cooking also declined slightly, from 8% to 6%, becoming the second smallest category.`,
        notes: {
          ta: "The writer correctly describes shares, never amounts, which is the most common Task 1 error with pie charts. The overview captures the main uses and the main changes; 'their combined share decreased' (70% → 60%) is an insightful, accurate key feature.",
          cc: "Two body paragraphs: the large categories, then 'Among the smaller categories'. 'so that together they made up 60%… compared with 70% twenty years earlier' links the two figures logically in one sentence.",
          lr: "Varied, precise expression of proportion: 'accounted for a further quarter', 'made up', 'represented a tenth', 'did not feature at all', 'the second smallest category'.",
          gra: "Past perfect with 'By 2020', result clause with 'so that', non-defining relative clause ('which did not feature at all in 2000'), and participle clauses. Error-free.",
        },
      },
      {
        approach: "Falling shares, then rising shares",
        text: `The two pie charts illustrate how energy consumption in a typical home in one country was divided between six uses in 2000 and 2020.

It is clear that the pattern of energy use changed significantly over the period. Although heating remained the largest single use of energy, traditional uses such as heating, hot water and lighting took a smaller share in 2020, while appliances and cooling took a larger one.

Four of the six categories decreased as a proportion of total energy use. The share devoted to heating dropped by seven percentage points from 45% to 38%, and water heating fell from 25% to 22%. The most dramatic proportional decline was in lighting, whose share shrank from a tenth to only 4%. Cooking also accounted for a slightly smaller share, 6% compared with 8%.

The remaining two categories grew. The proportion of energy used to power appliances and electronic devices rose from 12% to 20%, a fifth of the total. Even more striking was the emergence of cooling, which accounted for no energy at all in 2000 but 10% in 2020, more than double the share for lighting.`,
        notes: {
          ta: "Groups the categories by direction of change and uses accurate comparisons ('more than double the share for lighting': 10% vs 4%). The overview balances the stable leader (heating) with the changing pattern.",
          cc: "Clear structure: 'Four of the six categories decreased…' / 'The remaining two categories grew.' 'Even more striking was…' uses inversion to build from one rising category to the next, a natural cohesive device.",
          lr: "'Devoted to', 'shrank', 'proportional decline', 'the emergence of cooling' are precise and less common. 'A tenth' and 'a fifth' vary the expression of percentages naturally.",
          gra: "Inversion for emphasis ('Even more striking was the emergence of cooling'), relative 'whose' clause, and contrast within a relative clause ('no energy at all in 2000 but 10% in 2020'). Fully controlled.",
        },
      },
    ],
  },
  {
    id: "t1-pie-02",
    task: 1,
    type: "pie",
    topic: "education",
    title: "University income sources",
    prompt: "The pie charts below show the sources of income for a university in 2005 and 2025.",
    visuals: [
      {
        kind: "pie",
        title: "University income by source",
        pies: [
          { label: "2005", slices: [{ name: "Government grants", value: 55 }, { name: "Tuition fees", value: 25 }, { name: "Research contracts", value: 12 }, { name: "Other", value: 5 }, { name: "Donations", value: 3 }] },
          { label: "2025", slices: [{ name: "Government grants", value: 30 }, { name: "Tuition fees", value: 45 }, { name: "Research contracts", value: 15 }, { name: "Other", value: 6 }, { name: "Donations", value: 4 }] },
        ],
      },
    ],
    plan: {
      thinking: [
        "The key feature is a swap: government grants (55% → 30%) and tuition fees (25% → 45%) changed places as the main source.",
        "The other three sources changed only slightly (+1 to +3 points).",
        "Do not guess the reasons (e.g. 'because the government cut funding'). Task 1 reports data only.",
      ],
      thesis: "Tuition fees replaced government grants as the university's main source of income, while the smaller sources changed little.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["sources of income → 'where its money came from'"] },
        { role: "Overview", idea: "The swap + stable small sources.", develop: ["Grants → fees as main source.", "Others small and stable."] },
        { role: "Body 1", idea: "Grants and fees.", develop: ["Grants 55% → 30% (more than half → under a third).", "Fees 25% → 45% (a quarter → almost half)."] },
        { role: "Body 2", idea: "Smaller sources.", develop: ["Research 12% → 15%.", "Other 5% → 6%; donations 3% → 4%."] },
      ],
      language: ["source of income / funding", "the main source", "more than half → less than a third", "changed places", "a marginal increase"],
    },
    samples: [
      {
        approach: "The swap, then the rest",
        text: `The pie charts compare the proportions of a university's income that came from five different sources in 2005 and 2025.

Overall, the university's funding changed considerably over the twenty years, as tuition fees replaced government grants as its main source of income. The three smaller sources, namely research contracts, donations and other income, changed only slightly.

In 2005, government grants provided more than half of the university's income (55%), over twice the share contributed by tuition fees (25%). By 2025, however, these two sources had changed places. The proportion coming from the government had fallen to less than a third, at 30%, while tuition fees had risen to 45%, almost half of all income.

The remaining sources made up a fifth of the university's income in 2005 and a quarter in 2025. Research contracts were the largest of these, and their share rose from 12% to 15%. Other income and donations each increased by just one percentage point, to 6% and 4% respectively, so donations remained the smallest source of funding in both years.`,
        notes: {
          ta: "The key feature (fees replacing grants) is identified clearly and supported precisely. 'The remaining sources made up a fifth… and a quarter' (20% → 25%) is an insightful grouping of the small categories. No speculation about causes.",
          cc: "'By 2025, however, these two sources had changed places.' is a short, powerful topic sentence that the rest of the paragraph explains. Reference words ('these two sources', 'these', 'their share') keep the text tightly connected.",
          lr: "'Provided', 'contributed', 'changed places', 'made up a fifth', 'funding' show a wide, accurate range. The task is paraphrased naturally.",
          gra: "Past perfect for changes completed by 2025, comparatives ('over twice the share contributed by'), and a result clause ('so donations remained…'). Error-free.",
        },
      },
      {
        approach: "Growing vs shrinking sources",
        text: `The charts illustrate where a university's income came from in 2005 and how this had changed by 2025.

It is clear that the university became much more dependent on tuition fees over the period, while its reliance on government grants fell sharply. All the other sources of income grew slightly, but none of them accounted for more than 15% in either year.

The only source of income to decline was government funding. Grants represented 55% of total income in 2005 but just 30% in 2025, a fall of 25 percentage points.

Every other source increased its share. The most significant rise was in tuition fees, which went from a quarter of the university's income to 45%, making them the largest single source by 2025. Research contracts grew more modestly, from 12% to 15%. Donations and other income, the two smallest categories, also rose marginally, from 3% to 4% and from 5% to 6% respectively. Taken together, these minor sources still provided only a tenth of the university's income at the end of the period.`,
        notes: {
          ta: "Organises the data by direction of change and identifies the key features accurately, including the 25-point fall in grants. 'Taken together, these minor sources still provided only a tenth' (4% + 6%) shows careful analysis.",
          cc: "A short single-idea paragraph for the one falling source, then 'Every other source increased its share' for the rest. This is skilful paragraphing: each paragraph has one clear central topic.",
          lr: "'Dependent on', 'reliance on', 'represented', 'rose marginally', 'minor sources' are precise and natural.",
          gra: "Accurate infinitive after 'the only source… to decline', relative clause with 'which went from…', participle 'Taken together', and correct 'none of them… either year'.",
        },
      },
    ],
  },
  {
    id: "t1-pie-03",
    task: 1,
    type: "pie",
    topic: "work",
    title: "Why people left their jobs",
    prompt: "The pie charts below show the main reasons employees gave for leaving their jobs in one country in 2015 and 2025.",
    visuals: [
      {
        kind: "pie",
        title: "Main reason for leaving a job",
        pies: [
          { label: "2015", slices: [{ name: "Pay", value: 34 }, { name: "Lack of progression", value: 24 }, { name: "Poor management", value: 18 }, { name: "Work-life balance", value: 14 }, { name: "Relocation", value: 10 }] },
          { label: "2025", slices: [{ name: "Pay", value: 26 }, { name: "Lack of progression", value: 20 }, { name: "Poor management", value: 15 }, { name: "Work-life balance", value: 27 }, { name: "Relocation", value: 12 }] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Find the change at the top: pay was the main reason in 2015; work-life balance (14% → 27%) became the main reason in 2025, just ahead of pay (26%).",
        "Three reasons fell (pay, progression, management) and two rose (work-life balance, relocation).",
      ],
      thesis: "Work-life balance overtook pay as the most common reason for leaving a job, almost doubling its share, while most other reasons became less common.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["main reasons employees gave for leaving → 'why workers said they had resigned'"] },
        { role: "Overview", idea: "Work-life balance up to first place.", develop: ["Pay lost its top position.", "Most other reasons shrank."] },
        { role: "Body 1", idea: "The top two reasons.", develop: ["Pay 34% → 26%.", "Work-life balance 14% → 27%."] },
        { role: "Body 2", idea: "The other three.", develop: ["Lack of progression 24% → 20%.", "Poor management 18% → 15%.", "Relocation 10% → 12%."] },
      ],
      language: ["cited as the main reason", "resign / quit", "overtook", "almost doubled its share", "slipped to second place"],
    },
    samples: [
      {
        approach: "Top reasons, then the others",
        text: `The pie charts compare the main reasons that employees in one country gave for leaving their jobs in 2015 and 2025.

Overall, the most significant change was the growing importance of work-life balance, which overtook pay as the most frequently cited reason. Meanwhile, most of the other reasons became slightly less common, with the exception of relocation.

In 2015, a third of employees (34%) said they had left their job mainly because of pay, making it by far the most common reason. Only 14% mentioned work-life balance at that time. Ten years later, however, the share of people citing work-life balance had almost doubled to 27%, putting it narrowly ahead of pay, which had fallen to 26%.

Of the remaining reasons, lack of opportunities for progression was the most common in both years, although its share fell from 24% to 20%. Poor management also declined slightly, from 18% to 15%. Relocation was the least frequent reason in 2015, at 10%, and although its share rose a little to 12% in 2025, it remained in last place, behind poor management.`,
        notes: {
          ta: "Captures the key change at the top precisely ('narrowly ahead of pay': 27% vs 26%). All five reasons are covered with accurate data. The final detail is checked carefully: relocation rose but stayed last (12%), behind poor management (15%).",
          cc: "'Of the remaining reasons' clearly introduces the second group. Information flows from 2015 to 2025 within each paragraph, and 'however' marks the one genuine turning point.",
          lr: "'Most frequently cited reason', 'opportunities for progression', 'narrowly ahead of', 'slipped' and 'least frequent' show precise, natural vocabulary for survey data.",
          gra: "Reported speech with past perfect ('said they had left'), non-defining relative clauses, participle clauses ('putting it narrowly ahead'), and a cleft sentence ('it was poor management that came fourth').",
        },
      },
      {
        approach: "Rising reasons vs falling reasons",
        text: `The charts show the proportions of workers in a particular country who gave each of five reasons as the main cause of leaving their job, in 2015 and in 2025.

It is evident that concerns about work-life balance became far more common over the decade, to the point where they replaced pay as the leading reason. Apart from relocation, all of the other reasons declined in importance.

Two reasons increased their share. Work-life balance rose most dramatically, from 14% of responses in 2015, the second lowest figure, to 27% in 2025, the highest. Relocation also grew, but only by two percentage points, to 12%.

The three remaining reasons all fell. Pay, which had been named by just over a third of respondents in 2015, was cited by about a quarter (26%) ten years later and therefore slipped to second place. The proportion of employees who left because of a lack of progression decreased from 24% to 20%, while poor management fell by three percentage points to 15%.`,
        notes: {
          ta: "A rising/falling structure that still makes the change in first place the central feature. Details such as 'the second lowest figure… the highest' show careful reading of both charts.",
          cc: "Each body paragraph opens with a summary sentence ('Two reasons increased their share.' / 'The three remaining reasons all fell.'), which makes the logic transparent. 'therefore' marks a genuine consequence.",
          lr: "'To the point where', 'leading reason', 'declined in importance', 'named by just over a third of respondents' show sophisticated, natural control.",
          gra: "Past perfect in a non-defining relative clause, passive ('was cited by'), noun phrases in apposition, and correct quantity expressions. No errors.",
        },
      },
    ],
  },
  {
    id: "t1-pie-04",
    task: 1,
    type: "pie",
    topic: "society",
    title: "World population by region",
    prompt: "The pie charts below show the distribution of the world's population by region in 1950 and 2025, with a projection for 2100.",
    visuals: [
      {
        kind: "pie",
        title: "Share of world population by region (2100 = projection)",
        pies: [
          { label: "1950", slices: [{ name: "Asia", value: 55 }, { name: "Europe", value: 22 }, { name: "Africa", value: 9 }, { name: "Latin America", value: 7 }, { name: "North America", value: 7 }] },
          { label: "2025", slices: [{ name: "Asia", value: 60 }, { name: "Europe", value: 9 }, { name: "Africa", value: 18 }, { name: "Latin America", value: 8 }, { name: "North America", value: 5 }] },
          { label: "2100 (projected)", slices: [{ name: "Asia", value: 45 }, { name: "Europe", value: 6 }, { name: "Africa", value: 38 }, { name: "Latin America", value: 6 }, { name: "North America", value: 5 }] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Three pies including a projection: use past tense for 1950/2025 and future forms for 2100.",
        "Asia always the largest, but its share is projected to fall after 2025.",
        "Africa: 9% → 18% → 38%, the biggest growth. Europe: 22% → 9% → 6%, the biggest fall.",
      ],
      thesis: "Asia has the largest share throughout, but Africa's share has doubled and is expected to double again, while Europe's has shrunk dramatically.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["distribution by region → 'how the world's population was divided between five regions'"] },
        { role: "Overview", idea: "Asia largest; Africa up; Europe down.", develop: ["Asia largest in all three.", "Africa rising; Europe falling."] },
        { role: "Body 1", idea: "Asia and Africa.", develop: ["Asia 55% → 60% → 45%.", "Africa 9% → 18% → 38%."] },
        { role: "Body 2", idea: "Europe and the Americas.", develop: ["Europe 22% → 9% → 6%.", "Latin America 7–8% → 6%; North America 7% → 5% → 5%."] },
      ],
      language: ["share of the world's population", "is projected to", "more than four times", "shrink", "remain broadly stable"],
    },
    samples: [
      {
        approach: "Growing regions, then shrinking regions",
        text: `The pie charts show how the world's population was distributed across five regions in 1950 and 2025, and how it is projected to be distributed in 2100.

Overall, Asia has been home to the largest share of the world's population and is expected to remain so, although its share is projected to fall after 2025. The most striking trends are the rapid growth of Africa's share and the steep decline in Europe's.

In 1950, Asia accounted for 55% of the world's population, and this figure rose to 60% in 2025. By 2100, however, it is predicted to drop to 45%. Africa's share, by contrast, has risen continuously: it doubled from 9% to 18% between 1950 and 2025, and it is expected to more than double again to 38% by 2100, meaning that Africa would be home to almost as many people as Asia.

Europe has followed the opposite path. In 1950, it was the second most populous region, with 22% of the world's people, but its share fell to just 9% in 2025 and is projected to shrink further to 6%. The shares of Latin America and North America have been, and are expected to remain, small and relatively stable, at between 5% and 8% throughout.`,
        notes: {
          ta: "Handles three charts and a projection with correct tenses. The overview contains the three key features (Asia largest; Africa up; Europe down), and the comment 'almost as many people as Asia' (38% vs 45%) is a reasonable, accurate interpretation.",
          cc: "Asia and Africa are grouped because their stories interact; 'Europe has followed the opposite path' introduces the contrasting group. Within paragraphs, colons and 'meaning that' create precise logical links.",
          lr: "'Home to', 'the most populous region', 'is predicted to', 'shrink further', 'relatively stable' show a wide, accurate range. The writer avoids repeating 'percentage'.",
          gra: "Sophisticated tense control: present perfect for change up to now ('has risen continuously'), past simple for 1950–2025 facts, future forms for 2100, and a shared verb construction ('have been, and are expected to remain, small').",
        },
      },
      {
        approach: "Chart by chart",
        text: `The three charts compare the proportion of the global population living in Asia, Europe, Africa, Latin America and North America in 1950 and 2025, together with a forecast for 2100.

What stands out is the changing balance between Africa and Europe. While Asia has the largest population share in all three charts, Africa's share is expected to grow more than fourfold over the 150 years, whereas Europe's is projected to fall to around a quarter of its 1950 level.

In 1950, more than half of all people (55%) lived in Asia, and Europe was the second largest region with 22%. Africa, Latin America and North America each accounted for less than a tenth of the total, at 9%, 7% and 7% respectively.

By 2025, Asia's share had increased to 60%, and Africa had overtaken Europe to become the second most populous region, with 18% compared with Europe's 9%. Latin America's share edged up to 8%, while North America's fell to 5%. Looking ahead to 2100, Asia's dominance is forecast to weaken, with its share falling to 45%, while Africa's is projected to reach 38%. Europe and Latin America are both expected to account for only 6%, and North America's share is predicted to stay at 5%.`,
        notes: {
          ta: "A chart-by-chart approach with an analytical overview ('more than fourfold': 9% → 38%; 'around a quarter of its 1950 level': 22% → 6%). The body notes Africa overtaking Europe, a key feature that is easy to miss.",
          cc: "Time phrases ('In 1950', 'By 2025', 'Looking ahead to 2100') give a clear progression. 'What stands out is…' focuses the overview on the single most important relationship.",
          lr: "'The changing balance', 'Asia's dominance is forecast to weaken', 'edged up', 'the global population' are natural, precise and varied.",
          gra: "Cleft sentence ('What stands out is…'), past perfect ('Africa had overtaken Europe'), passive future forms ('is forecast to', 'are both expected to'), and 'with + noun + -ing'. Full control.",
        },
      },
    ],
  },
  {
    id: "t1-pie-05",
    task: 1,
    type: "pie",
    topic: "environment",
    title: "What is in a city's household waste",
    prompt: "The pie charts below show the composition of household waste collected in one city in 2005 and 2025.",
    visuals: [
      {
        kind: "pie",
        title: "Composition of household waste",
        pies: [
          { label: "2005", slices: [{ name: "Food", value: 40 }, { name: "Paper", value: 22 }, { name: "Plastics", value: 10 }, { name: "Glass", value: 8 }, { name: "Metal", value: 5 }, { name: "Electronics", value: 2 }, { name: "Other", value: 13 }] },
          { label: "2025", slices: [{ name: "Food", value: 28 }, { name: "Paper", value: 14 }, { name: "Plastics", value: 20 }, { name: "Glass", value: 6 }, { name: "Metal", value: 5 }, { name: "Electronics", value: 9 }, { name: "Other", value: 18 }] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Seven categories: group them. Falling: food, paper, glass. Rising: plastics, electronics, other. Unchanged: metal.",
        "Food remains the largest category, but plastics doubled to become second, overtaking paper.",
        "Shares again: 'made up a larger proportion of the waste', not 'people threw away more plastic'.",
      ],
      thesis: "Food remained the largest component of household waste, but plastics and electronic waste took much larger shares, while food and paper took smaller ones.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["composition → 'what household waste was made up of'"] },
        { role: "Overview", idea: "Food largest; plastics/electronics up.", develop: ["Food still largest.", "Plastics and electronics grew; food and paper shrank."] },
        { role: "Body 1", idea: "Shrinking shares.", develop: ["Food 40% → 28%.", "Paper 22% → 14%.", "Glass 8% → 6%."] },
        { role: "Body 2", idea: "Growing and stable shares.", develop: ["Plastics 10% → 20%, now second.", "Electronics 2% → 9%.", "Metal unchanged at 5%; other 13% → 18%."] },
      ],
      language: ["the composition of", "made up", "component", "doubled its share", "more than quadrupled", "remained unchanged"],
    },
    samples: [
      {
        approach: "Falling, rising, unchanged",
        text: `The pie charts compare the composition of the household waste collected in one city in 2005 and 2025.

Overall, food waste made up the largest proportion of household rubbish in both years, although its share declined considerably. The most significant changes were the growing shares of plastics and electronic waste and the shrinking share of paper.

In 2005, food accounted for 40% of household waste, followed by paper at 22%. Twenty years later, both proportions had fallen markedly, to 28% and 14% respectively. Glass also made up a slightly smaller share, decreasing from 8% to 6%.

In contrast, the proportion of plastic waste doubled from a tenth to a fifth, which meant that plastics overtook paper to become the second largest category. Electronic waste showed an even more dramatic proportional rise, more than quadrupling from just 2% to 9%. The share of metal, meanwhile, remained exactly the same at 5%, while miscellaneous 'other' waste grew from 13% to 18%.`,
        notes: {
          ta: "Groups seven categories efficiently by direction of change, and identifies the change in ranking (plastics overtaking paper). Every figure is accurate and expressed as a share, not an amount.",
          cc: "The body paragraphs follow the groups in the overview. 'In contrast' introduces the rising categories; 'meanwhile' adds the one unchanged category without a mechanical linker.",
          lr: "'Composition', 'rubbish', 'markedly', 'doubled from a tenth to a fifth', 'proportional rise', 'more than quadrupling' are varied and precise.",
          gra: "Past perfect with a time phrase, relative clause of consequence ('which meant that…'), participle clause ('more than quadrupling'), and an inserted adverb ('meanwhile'). Error-free.",
        },
      },
      {
        approach: "Largest categories, then smaller categories",
        text: `The charts show what percentage of the household waste collected in a city consisted of food, paper, plastics, glass, metal, electronics and other materials in 2005 and 2025.

It is clear that the make-up of household waste changed noticeably over the twenty years. Food remained the biggest single component, but plastics and electronic items came to account for a much larger share of the total.

The three largest categories in 2025 were food, plastics and paper. Food's share fell from two fifths to 28%, while that of paper dropped from 22% to 14%. Plastics moved in the opposite direction, rising from 10% to 20%, and consequently overtook paper as the second largest type of waste.

Among the smaller categories, electronic waste grew the most, from a negligible 2% to 9%, so that by 2025 it formed a larger share than glass, which had declined from 8% to 6%. Metal accounted for 5% of the waste in both years, whereas the 'other' category grew from 13% to 18%.`,
        notes: {
          ta: "Organises by size and notices a precise detail: electronics overtook glass (9% vs 6%). All seven categories are covered accurately without listing them mechanically.",
          cc: "Substitution ('that of paper') and reference ('consequently overtook paper') create tight cohesion. 'Among the smaller categories' clearly marks the second half of the report.",
          lr: "'Make-up', 'came to account for', 'moved in the opposite direction', 'a negligible 2%' are natural, precise items.",
          gra: "'So that' result clause, past perfect in a relative clause ('which had declined'), and accurate use of possessives with shares ('Food's share', 'that of paper'). Fully controlled.",
        },
      },
    ],
  },
  {
    id: "t1-pie-06",
    task: 1,
    type: "pie",
    topic: "cities",
    title: "How children travel to school",
    prompt: "The pie charts below show how primary school children in one town travelled to school in 1995 and 2025.",
    visuals: [
      {
        kind: "pie",
        title: "Main way of travelling to school",
        pies: [
          { label: "1995", slices: [{ name: "Walk", value: 46 }, { name: "Bus", value: 22 }, { name: "Car", value: 18 }, { name: "Bicycle", value: 12 }, { name: "Other", value: 2 }] },
          { label: "2025", slices: [{ name: "Walk", value: 24 }, { name: "Bus", value: 20 }, { name: "Car", value: 42 }, { name: "Bicycle", value: 8 }, { name: "Other", value: 6 }] },
        ],
      },
    ],
    plan: {
      thinking: [
        "The key feature is a swap between walking (46% → 24%) and travelling by car (18% → 42%).",
        "Bus is almost unchanged; cycling fell; 'other' rose from a tiny share.",
        "Children: write 'the proportion of children who walked'.",
      ],
      thesis: "Car travel replaced walking as the most common way of getting to school, with the car's share more than doubling and walking's almost halving.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["how children travelled to school → 'the means of transport primary pupils used for the school journey'"] },
        { role: "Overview", idea: "Car replaces walking.", develop: ["Car most common in 2025.", "Bus stable."] },
        { role: "Body 1", idea: "Walking and car.", develop: ["Walk 46% → 24%.", "Car 18% → 42%."] },
        { role: "Body 2", idea: "Bus, bicycle, other.", develop: ["Bus 22% → 20%.", "Bicycle 12% → 8%.", "Other 2% → 6%."] },
      ],
      language: ["the school run", "pupils", "more than doubled", "almost halved", "changed places", "a third"],
    },
    samples: [
      {
        approach: "The swap first",
        text: `The pie charts compare the main ways in which primary school pupils in one town travelled to school in 1995 and 2025.

Overall, the most significant change was that travelling by car replaced walking as the most common way of getting to school. The share of children who went by bus remained fairly stable, while cycling became less common.

In 1995, almost half of all pupils (46%) walked to school, while fewer than one in five (18%) were driven. Thirty years later, these positions had been reversed. The proportion of children travelling by car had more than doubled to 42%, whereas the share of those walking had almost halved to 24%.

The other means of transport changed far less. The bus was used by 22% of pupils in 1995 and by a similar proportion, 20%, in 2025, so it remained the third most common option. Cycling, however, became less popular, falling from 12% to 8%, while 'other' forms of transport grew from a mere 2% to 6%, leaving them only slightly behind the bicycle.`,
        notes: {
          ta: "The overview names the key swap (car replacing walking) and the stable and falling minor categories. The body supports it precisely: 'more than doubled' (18% → 42%) and 'almost halved' (46% → 24%) are both accurate, and the final comparison of cycling and 'other' (8% vs 6%) is correct.",
          cc: "'Thirty years later, these positions had been reversed.' links the two years in one short, clear sentence. 'The other means of transport changed far less' opens the second body paragraph by contrasting it with the first.",
          lr: "Natural, precise phrasing for this topic: 'pupils', 'were driven', 'means of transport', 'a mere 2%', 'the third most common option'. Fractions ('fewer than one in five') vary the expression of data.",
          gra: "Passive forms ('were driven', 'had been reversed', 'was used by'), past perfect, participle clauses ('travelling by car', 'leaving them only slightly behind'), and correct use of 'whereas' and 'while'. Error-free.",
        },
      },
      {
        approach: "Active travel vs motorised travel",
        text: `The charts illustrate the proportions of primary school children in a town who used different forms of transport to get to school in 1995 and in 2025.

It is evident that the school journey became far less active over the thirty-year period. Walking and cycling together accounted for almost three fifths of journeys in 1995 but less than a third in 2025, largely because many more children were taken to school by car.

Active travel declined sharply. In 1995, walking was by far the most popular way of getting to school, with 46% of pupils going on foot, and a further 12% cycled. By 2025, the proportion of walkers had fallen to 24%, and cyclists made up only 8%, so the combined share of these two modes dropped from 58% to 32%.

Motorised travel, on the other hand, grew in importance. The share of children who travelled by car rose from 18% to 42%, making the car the most common choice by a wide margin. Bus use, by contrast, remained almost unchanged, at 22% and 20%, and the small 'other' category increased from 2% to 6%.`,
        notes: {
          ta: "Groups the data into 'active' and 'motorised' travel, an insightful way to select key features. The combined figures (58% → 32%; 'almost three fifths' and 'less than a third') are calculated accurately. The phrase 'largely because many more children were taken to school by car' describes the data relationship, not an outside cause.",
          cc: "Two parallel topic sentences ('Active travel declined sharply.' / 'Motorised travel, on the other hand, grew in importance.') make the organisation crystal clear. Each paragraph then gives the evidence in logical order.",
          lr: "Precise, less common items used naturally: 'the school journey', 'active travel', 'going on foot', 'motorised travel', 'by a wide margin'.",
          gra: "Accurate passive ('were taken to school'), 'with + noun + -ing', result clauses with 'so', and participle clauses of result ('making the car the most common choice'). No errors.",
        },
      },
    ],
  },
];
