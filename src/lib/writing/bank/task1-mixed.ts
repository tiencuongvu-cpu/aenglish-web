import type { Task1Prompt } from "../types";

export const TASK1_MIXED: Task1Prompt[] = [
  {
    id: "t1-mixed-01",
    task: 1,
    type: "mixed",
    topic: "globalisation",
    title: "Visitors to a national park and their activities",
    prompt: "The bar chart below shows the number of visitors to a national park between 2016 and 2024. The pie chart shows the main activities of visitors in 2024.",
    visuals: [
      { kind: "bar", title: "Visitors to the national park", unit: "thousands of visitors", categories: ["2016", "2018", "2020", "2022", "2024"], series: [{ name: "Visitors", values: [120, 150, 60, 180, 240] }] },
      { kind: "pie", title: "Main activity of visitors, 2024", pies: [{ label: "2024", slices: [{ name: "Hiking", value: 42 }, { name: "Camping", value: 15 }, { name: "Wildlife watching", value: 23 }, { name: "Cycling", value: 12 }, { name: "Other", value: 8 }] }] },
    ],
    plan: {
      thinking: [
        "Two visuals, two jobs: the bar chart shows change over time; the pie chart shows proportions in one year.",
        "Bar: rise, sharp fall in 2020, then strong recovery to a record (240,000 = double 2016).",
        "Pie: hiking was the main activity (42%), followed by wildlife watching (23%).",
      ],
      thesis: "Visitor numbers doubled overall despite a sharp fall in 2020, and hiking was by far the most popular activity in 2024.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase both visuals in one sentence.", develop: ["number of visitors → 'how many people visited'; main activities → 'what visitors mainly did'"] },
        { role: "Overview", idea: "One key feature from each chart.", develop: ["Doubled, with a dip in 2020.", "Hiking most popular."] },
        { role: "Body 1", idea: "Bar chart: visitor numbers.", develop: ["120k → 150k → 60k (2020) → 180k → 240k."] },
        { role: "Body 2", idea: "Pie chart: activities.", develop: ["Hiking 42%, wildlife 23%, camping 15%, cycling 12%, other 8%."] },
      ],
      language: ["visitor numbers", "fell by 60%", "rebounded", "a record high", "accounted for", "nearly two thirds combined"],
    },
    samples: [
      {
        approach: "One chart per paragraph",
        text: `The bar chart illustrates how many people visited a national park every two years between 2016 and 2024, while the pie chart shows what visitors mainly did there in 2024.

Overall, the number of visitors doubled over the period, despite a sharp temporary fall in 2020. In 2024, hiking was by far the most popular activity, followed by wildlife watching.

In 2016, the park received 120,000 visitors, and this figure rose to 150,000 two years later. In 2020, however, visitor numbers fell dramatically by 60% to just 60,000, the lowest level in the period. The park then recovered strongly, attracting 180,000 visitors in 2022 and reaching a record 240,000 in 2024, exactly twice the 2016 figure.

As for visitors' activities in 2024, hiking accounted for 42% of visits, almost twice the proportion for wildlife watching (23%). Together, these two activities represented nearly two thirds of all visits. Camping and cycling were less common, at 15% and 12% respectively, while other activities made up the remaining 8%.`,
        notes: {
          ta: "Both visuals are covered in balance, and the overview contains a key feature from each. Calculations ('by 60%', 'exactly twice', 'almost twice the proportion', 'nearly two thirds' = 65%) are accurate. The writer does not invent a reason for the 2020 fall.",
          cc: "One paragraph per chart is the clearest structure for unrelated visuals. 'As for visitors' activities in 2024' shifts to the second chart smoothly; 'Together, these two activities…' links the figures in a meaningful way.",
          lr: "'Received', 'attracting', 'a record 240,000', 'recovered strongly', 'represented', 'the remaining 8%' are varied and exact.",
          gra: "Contrast within a sentence ('despite a sharp temporary fall'), participle clauses ('attracting… and reaching…'), apposition ('the lowest level in the period'). Error-free.",
        },
      },
      {
        approach: "Trend then profile, with comparisons",
        text: `The charts give information about a national park: the bar chart shows visitor numbers at two-year intervals from 2016 to 2024, and the pie chart shows the proportion of visitors who took part in different activities in 2024.

It is clear that the park became much more popular over the period as a whole, although there was a steep drop in 2020. Hiking and wildlife watching were the main reasons for visiting in 2024, while cycling and other activities were the least common.

Visitor numbers grew steadily at first, from 120,000 in 2016 to 150,000 in 2018. This upward trend was interrupted in 2020, when only 60,000 people visited, exactly half the number recorded four years earlier. After this, the number of visitors increased rapidly, overtaking its previous peak in 2022, at 180,000, and climbing to 240,000 in 2024.

Of these 240,000 visitors, the largest group came mainly to hike, at 42%. The second most popular activity was watching wildlife, chosen by almost a quarter of visitors (23%). Camping and cycling attracted smaller shares of 15% and 12%, and the remaining 8% of visitors came for other purposes.`,
        notes: {
          ta: "Covers both visuals with well-selected detail. 'Overtaking its previous peak in 2022' is an accurate key feature, and 'exactly half the number recorded four years earlier' (60,000 vs 120,000) is a precise comparison. Both main and minor activities are reported with correct figures.",
          cc: "'Of these 240,000 visitors' links the pie chart directly to the last figure of the bar chart, a skilful connection between two visuals that are genuinely related. 'This upward trend was interrupted' refers back to the previous sentence precisely.",
          lr: "'Took part in', 'the upward trend was interrupted', 'overtaking its previous peak', 'came for other purposes' show natural, precise vocabulary.",
          gra: "Relative clause with 'when', participle clauses, passive participle ('chosen by almost a quarter'), and a fronted prepositional phrase ('Of these 240,000 visitors'). Full control.",
        },
      },
    ],
  },
  {
    id: "t1-mixed-02",
    task: 1,
    type: "mixed",
    topic: "technology",
    title: "Smartphone ownership and screen time",
    prompt: "The line graph below shows the percentage of adults in four age groups who owned a smartphone between 2012 and 2024. The table shows average daily time spent on a smartphone by each age group in 2024.",
    visuals: [
      { kind: "line", title: "Adults who own a smartphone", unit: "% of age group", x: ["2012", "2016", "2020", "2024"], series: [{ name: "18–29", values: [66, 88, 95, 97] }, { name: "30–49", values: [52, 80, 91, 95] }, { name: "50–64", values: [30, 58, 79, 88] }, { name: "65+", values: [12, 32, 58, 76] }], yMax: 100 },
      { kind: "table", title: "Average daily smartphone use, 2024", columns: ["Age group", "Hours per day"], rows: [["18–29", 5.1], ["30–49", 3.9], ["50–64", 2.8], ["65+", 1.9]] },
    ],
    plan: {
      thinking: [
        "Line graph: ownership rose in every group; the older the group, the faster the catch-up, so the gap narrowed.",
        "Table: daily use falls with age; the youngest spend more than two and a half times as long as the oldest.",
        "Link the visuals: by 2024 ownership was similar across most ages, but use still differed a lot.",
      ],
      thesis: "Smartphone ownership rose in every age group and the age gap narrowed, but in 2024 younger adults still used their phones far more each day.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase both.", develop: ["owned a smartphone → 'smartphone ownership'; time spent → 'daily usage'"] },
        { role: "Overview", idea: "One feature from each + link.", develop: ["Ownership up everywhere, gap narrower.", "Use declines with age."] },
        { role: "Body 1", idea: "Ownership trends.", develop: ["18–29: 66% → 97%.", "65+: 12% → 76% (more than sixfold).", "Gap 54 → 21 points."] },
        { role: "Body 2", idea: "Daily use in 2024.", develop: ["5.1 h → 3.9 → 2.8 → 1.9 h."] },
      ],
      language: ["smartphone ownership", "near-universal", "catch up", "the gap narrowed from… to…", "more than two and a half times as long"],
    },
    samples: [
      {
        approach: "Ownership, then usage",
        text: `The line graph shows the proportion of adults in four age groups who owned a smartphone between 2012 and 2024, and the table shows how many hours a day each group spent using one in 2024.

Overall, smartphone ownership increased in every age group, and the gap between younger and older adults narrowed considerably. However, the amount of time people spent on their phones in 2024 still declined clearly with age.

In 2012, two thirds of 18- to 29-year-olds (66%) owned a smartphone, compared with just 12% of people aged 65 and over. Ownership then grew rapidly in all groups, and by 2024 it was almost universal among adults under 50, at 97% and 95%. The older groups caught up quickly: the figure for 50- to 64-year-olds almost tripled to 88%, and that for the over-65s rose more than sixfold to 76%. As a result, the difference between the youngest and oldest groups fell from 54 to 21 percentage points.

Daily usage, by contrast, varied widely by age in 2024. The youngest adults spent an average of 5.1 hours a day on their smartphones, more than two and a half times as long as people aged 65 and over (1.9 hours). Usage fell steadily across the age groups in between, from 3.9 hours for 30- to 49-year-olds to 2.8 hours for those aged 50 to 64.`,
        notes: {
          ta: "The overview connects the two visuals meaningfully: ownership converged, but usage did not. Calculations ('almost tripled': 30 → 88; 'more than sixfold': 12 → 76; 'from 54 to 21 percentage points'; 'more than two and a half times') are all accurate.",
          cc: "One paragraph per visual, linked by 'Daily usage, by contrast, varied widely', which contrasts the second visual with the conclusion of the first. Substitution ('that for the over-65s') and the colon in 'The older groups caught up quickly:' create tight cohesion.",
          lr: "'Almost universal', 'caught up quickly', 'daily usage', 'the age groups in between' are natural and precise.",
          gra: "Accurate time reference ('by 2024 it was almost universal'), comparatives with multiples ('more than two and a half times as long as'), and substitution with 'that'. Error-free.",
        },
      },
      {
        approach: "Young vs old across both visuals",
        text: `The graph compares smartphone ownership among adults of four age groups from 2012 to 2024, while the table gives the average number of hours per day that each group spent on a smartphone in 2024.

It is clear that smartphones became far more common among adults of all ages over the twelve years, with the fastest growth among older people. Nevertheless, in 2024 younger adults used their phones for much longer each day than older adults did.

Younger adults were the earliest adopters. Over half of those aged 18 to 49 owned a smartphone in 2012, and ownership in both groups reached at least 95% by 2024. These two groups also spent the most time on their phones in 2024, at 5.1 hours a day for 18- to 29-year-olds and 3.9 hours for 30- to 49-year-olds.

Older adults started from a much lower level but showed the most dramatic growth. Ownership among 50- to 64-year-olds rose from 30% to 88%, while among people aged 65 and over it increased from only 12% to 76%, overtaking the 2012 level of the youngest group. Despite this, older adults remained much lighter users in 2024, spending 2.8 and 1.9 hours a day on their phones respectively, roughly half the time of the youngest adults or less.`,
        notes: {
          ta: "Organises both visuals around age groups, an efficient way to link them. Details such as the over-65s 'overtaking the 2012 level of the youngest group' (76% vs 66%) and 'roughly half the time… or less' (2.8 and 1.9 vs 5.1) are accurate, insightful comparisons.",
          cc: "'Younger adults were the earliest adopters.' / 'Older adults started from a much lower level…' give two parallel paragraphs. 'Despite this' links ownership growth to usage in a logically precise way.",
          lr: "'Earliest adopters', 'lighter users', 'the most dramatic growth', 'started from a much lower level' are idiomatic and accurate.",
          gra: "Comparative clause with auxiliary ('than older adults did'), 'at least 95%', participle clauses, and accurate 'respectively'. Fully controlled.",
        },
      },
    ],
  },
  {
    id: "t1-mixed-03",
    task: 1,
    type: "mixed",
    topic: "energy",
    title: "Electricity sources and consumption",
    prompt: "The pie chart below shows the sources of electricity in one country in 2024. The bar chart shows electricity consumption by sector in 2014 and 2024.",
    visuals: [
      { kind: "pie", title: "Sources of electricity, 2024", pies: [{ label: "2024", slices: [{ name: "Coal", value: 32 }, { name: "Hydropower", value: 28 }, { name: "Natural gas", value: 15 }, { name: "Solar", value: 14 }, { name: "Wind", value: 8 }, { name: "Other", value: 3 }] }] },
      { kind: "bar", title: "Electricity consumption by sector", unit: "terawatt hours (TWh)", categories: ["Industry", "Households", "Commerce & services", "Agriculture"], series: [{ name: "2014", values: [90, 40, 18, 4] }, { name: "2024", values: [130, 70, 32, 5] }] },
    ],
    plan: {
      thinking: [
        "Pie (one year): coal is the largest single source, but renewables (hydro + solar + wind = 50%) together make up half.",
        "Bar (two years): consumption rose in every sector and industry used the most. Households grew most after industry in absolute terms (+30 TWh); households (+75%) and commerce (+78%) grew at a similar rate.",
        "Total consumption: 152 → 237 TWh (+56%). Only mention if accurate.",
      ],
      thesis: "Coal was the largest single source of electricity in 2024, although renewables together supplied half; consumption rose in every sector, led by industry.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase both.", develop: ["sources → 'how electricity was generated'; consumption by sector → 'how much each part of the economy used'"] },
        { role: "Overview", idea: "One feature from each.", develop: ["Coal first; renewables half.", "All sectors up; industry largest."] },
        { role: "Body 1", idea: "Sources in 2024.", develop: ["Coal 32%, hydro 28%, gas 15%, solar 14%, wind 8%, other 3%."] },
        { role: "Body 2", idea: "Consumption 2014 vs 2024.", develop: ["Industry 90 → 130.", "Households 40 → 70; commerce 18 → 32.", "Agriculture 4 → 5."] },
      ],
      language: ["generated from", "renewable sources combined", "the largest single source", "consumption", "rose by three quarters"],
    },
    samples: [
      {
        approach: "Supply, then demand",
        text: `The pie chart shows how electricity was generated in one country in 2024, and the bar chart compares the amount of electricity consumed by four sectors of the economy in 2014 and 2024.

Overall, coal was the largest single source of electricity in 2024, although renewable sources combined accounted for half of the total. Electricity consumption increased in all four sectors over the decade, and industry was by far the biggest user in both years.

In 2024, almost a third of the country's electricity (32%) came from coal, while hydropower provided 28%. Natural gas and solar power made similar contributions, at 15% and 14% respectively, followed by wind at 8%. Other sources generated only 3%. Taken together, hydropower, solar and wind power produced 50% of the country's electricity.

Industrial consumption rose from 90 to 130 terawatt hours (TWh) between 2014 and 2024. Households used 40 TWh in 2014, and their consumption grew by three quarters to 70 TWh. Commerce and services saw a similarly rapid rise, from 18 to 32 TWh, whereas agriculture remained by far the smallest consumer, increasing only marginally from 4 to 5 TWh.`,
        notes: {
          ta: "Each visual's key feature is in the overview, including the insightful calculation that renewables 'combined accounted for half' (28 + 14 + 8 = 50%). All consumption figures are accurate, and growth is described proportionately ('by three quarters': 40 → 70).",
          cc: "'Supply, then demand' gives a logical order. 'Taken together' signals a summary of the figures just given; 'a similarly rapid rise' links commerce to households by comparison rather than by a stock phrase.",
          lr: "'Generated', 'made similar contributions', 'the smallest consumer', 'increasing only marginally', 'sectors of the economy' are precise and appropriate.",
          gra: "Passive in the introduction ('was generated'), participle phrases ('Taken together', 'increasing only marginally'), and correct 'respectively'. The unit is defined once and then abbreviated correctly.",
        },
      },
      {
        approach: "Overview of the system, then details",
        text: `The two charts give information about electricity in a particular country. The pie chart breaks down its sources of electricity in 2024, while the bar chart shows how much electricity was used by industry, households, commerce and services, and agriculture in 2014 and 2024.

It is evident that the country relied on a mix of fossil fuels and renewable energy in 2024, with coal and hydropower together supplying three fifths of its electricity. Meanwhile, demand for electricity grew in every sector, rising most in industry and households.

Coal was the most important source of electricity in 2024, at 32%, just ahead of hydropower at 28%. The remaining 40% came from a range of smaller sources: natural gas (15%), solar power (14%), wind (8%) and other sources (3%).

Turning to consumption, industry used 90 TWh in 2014, more than all the other sectors combined, and this rose by 40 TWh to 130 TWh in 2024. Household use increased by 30 TWh to 70 TWh, and commerce and services almost doubled their consumption, from 18 to 32 TWh. Agriculture used very little electricity in either year, just 4 TWh in 2014 and 5 TWh in 2024. In total, consumption grew from 152 TWh to 237 TWh, an increase of more than half.`,
        notes: {
          ta: "Accurate overview ('three fifths': 32 + 28 = 60%) and well-chosen supporting calculations: industry used 'more than all the other sectors combined' in 2014 (90 vs 62) and total use rose from 152 to 237 TWh, 'more than half'. Every figure is correct.",
          cc: "'Turning to consumption' is a clear, natural transition between visuals. The colon introducing the list of smaller sources organises dense data efficiently.",
          lr: "'Breaks down', 'relied on a mix of', 'demand for electricity', 'a range of smaller sources' show a wide and accurate range.",
          gra: "A wide range: participle phrases, a colon followed by a list, comparatives ('more than all the other sectors combined'), and an appositive summary ('an increase of more than half').",
        },
      },
    ],
  },
  {
    id: "t1-mixed-04",
    task: 1,
    type: "mixed",
    topic: "environment",
    title: "New car sales and emissions",
    prompt: "The table below shows sales of new cars by type of engine in one country in 2015 and 2025. The bar chart shows the average carbon dioxide emissions of new cars sold between 2015 and 2025.",
    visuals: [
      { kind: "table", title: "New car sales by engine type (thousands)", columns: ["Engine type", "2015", "2025"], rows: [["Petrol", 1800, 1100], ["Diesel", 900, 250], ["Hybrid", 60, 520], ["Electric", 10, 730]] },
      { kind: "bar", title: "Average CO₂ emissions of new cars sold", unit: "grams of CO₂ per km", categories: ["2015", "2017", "2019", "2021", "2023", "2025"], series: [{ name: "Average emissions", values: [130, 126, 118, 104, 88, 72] }] },
    ],
    plan: {
      thinking: [
        "Table: petrol and diesel fell; hybrid and electric grew enormously. Electric went from 10,000 to 730,000, overtaking diesel and hybrid.",
        "Total sales: 2,770k → 2,600k (slight fall).",
        "Bar: average emissions fell every period, slowly at first and then faster after 2019; overall down 58 g/km (about 45%).",
      ],
      thesis: "Sales shifted from petrol and diesel cars towards hybrid and electric models, and the average emissions of new cars fell steadily, especially after 2019.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase both.", develop: ["engine type → 'what kind of engine they had'"] },
        { role: "Overview", idea: "Shift to cleaner cars + falling emissions.", develop: ["Petrol still largest but falling.", "Emissions down every period."] },
        { role: "Body 1", idea: "Sales by type.", develop: ["Petrol 1.8m → 1.1m; diesel 900k → 250k.", "Hybrid 60k → 520k; electric 10k → 730k (73 times)."] },
        { role: "Body 2", idea: "Emissions.", develop: ["130 → 118 (2019): slow.", "→ 72 g/km by 2025: faster.", "Overall: 130 → 72 g/km, a fall of about 45%."] },
      ],
      language: ["sales of new cars", "engine type", "seventy-three times as many", "fell at an accelerating rate", "grams per kilometre"],
    },
    samples: [
      {
        approach: "Sales, then emissions",
        text: `The table compares sales of new cars with four types of engine in one country in 2015 and 2025, and the bar chart shows how the average carbon dioxide emissions of new cars changed over the same period.

Overall, there was a clear shift away from petrol and diesel cars towards hybrid and electric models, although petrol cars remained the best sellers. At the same time, the average emissions of new cars fell continuously, and the decline became faster after 2019.

In 2015, petrol cars dominated the market, with 1.8 million sold, twice as many as diesel cars (900,000). Hybrid and electric cars accounted for only a tiny share of sales, at 60,000 and 10,000 respectively. Ten years later, sales of petrol cars had fallen to 1.1 million and diesel sales had collapsed to 250,000. In contrast, sales of hybrids increased almost ninefold to 520,000, while electric car sales soared to 730,000, making electric cars the second most popular type.

The average new car emitted 130 grams of carbon dioxide per kilometre in 2015. This figure fell only gradually at first, to 118 grams by 2019, but then dropped much more quickly, reaching 88 grams in 2023 and 72 grams in 2025. Overall, average emissions decreased by 58 grams per kilometre, a reduction of almost 45%.`,
        notes: {
          ta: "The overview links the two visuals logically (a shift to cleaner cars; falling emissions) without claiming a cause the data cannot prove. Figures are accurate: 'almost ninefold' (60k → 520k ≈ 8.7×), '58 grams', 'almost 45%' (58/130 = 44.6%), electric cars becoming second.",
          cc: "One paragraph per visual, each moving chronologically. 'In contrast' marks the switch from falling to rising sales; 'This figure fell only gradually at first… but then…' builds the time sequence clearly.",
          lr: "'Dominated the market', 'best sellers', 'collapsed', 'soared', 'grams of carbon dioxide per kilometre' show precise, varied vocabulary.",
          gra: "Past perfect for 2025 results, participle clause of result ('making electric cars the second most popular type'), and appositive ('a reduction of almost 45%'). Error-free.",
        },
      },
      {
        approach: "Old technology vs new technology",
        text: `The table shows the number of new petrol, diesel, hybrid and electric cars sold in a country in 2015 and 2025, while the bar chart illustrates the average amount of carbon dioxide emitted per kilometre by new cars every two years over the same decade.

It is clear that buyers moved strongly towards low-emission vehicles over the period. Sales of hybrid and electric cars rose dramatically, while sales of petrol and diesel cars declined, and average emissions from new cars fell by nearly half.

Conventional cars lost a large part of their market. Petrol car sales decreased by 700,000 to 1.1 million, and diesel sales fell even more steeply, from 900,000 to 250,000, a drop of more than 70%. Despite this, petrol cars were still the most popular type in 2025.

Sales of newer technologies, meanwhile, grew spectacularly. Hybrid sales rose from 60,000 to 520,000, and electric car sales from just 10,000 to 730,000, seventy-three times the 2015 level. As these cars became more common, the average emissions of new cars fell from 130 grams per kilometre in 2015 to 72 grams in 2025. The decline was modest until 2019, at 12 grams in four years, but much sharper afterwards, at 46 grams in six years.`,
        notes: {
          ta: "Groups the data into 'conventional' and 'newer technologies' and connects emissions to the second group carefully ('As these cars became more common' describes timing, not proven cause). Calculations ('more than 70%': 900 → 250; 'seventy-three times'; 12 g then 46 g) are accurate. 'Nearly half' for a 45% fall is reasonable.",
          cc: "Two contrasting topic sentences ('Conventional cars lost a large part of their market.' / 'Sales of newer technologies, meanwhile, grew spectacularly.'). The final two sentences compare two periods in parallel form, which is cohesion through structure.",
          lr: "'Low-emission vehicles', 'conventional cars', 'grew spectacularly', 'modest… much sharper' are natural and precise.",
          gra: "Accurate ellipsis ('and electric car sales from just 10,000 to 730,000'), 'despite this', time clause with 'As', and parallel prepositional phrases. Full control.",
        },
      },
    ],
  },
  {
    id: "t1-mixed-05",
    task: 1,
    type: "mixed",
    topic: "education",
    title: "Adults learning English in the evening",
    prompt: "The line graph below shows the number of adults attending evening English classes in a city between 2010 and 2025. The pie chart shows their main reasons for studying in 2025.",
    visuals: [
      { kind: "line", title: "Adults attending evening English classes", unit: "thousands of learners", x: ["2010", "2013", "2016", "2019", "2022", "2025"], series: [{ name: "Learners", values: [12, 15, 19, 16, 24, 31] }] },
      { kind: "pie", title: "Main reason for studying English, 2025", pies: [{ label: "2025", slices: [{ name: "Career", value: 46 }, { name: "Exams (e.g. IELTS)", value: 21 }, { name: "Travel", value: 18 }, { name: "Personal interest", value: 15 }] }] },
    ],
    plan: {
      thinking: [
        "Line: overall growth (12k → 31k, more than doubled), with a dip in 2019.",
        "Pie: career reasons almost half; exams second.",
        "Combine: in 2025, about 14,000 learners (46% of 31,000) studied for their careers. Only include if calculated correctly: 0.46 × 31,000 ≈ 14,300.",
      ],
      thesis: "Evening English classes became much more popular, more than doubling despite a dip in 2019, and in 2025 almost half of learners studied mainly for their careers.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase both.", develop: ["attending → 'enrolled in'"] },
        { role: "Overview", idea: "Growth + career dominant.", develop: ["More than doubled overall.", "Career almost half."] },
        { role: "Body 1", idea: "The trend.", develop: ["12k → 19k (2016) → 16k (2019) → 31k."] },
        { role: "Body 2", idea: "Reasons.", develop: ["Career 46% (~14,000 people).", "Exams 21%, travel 18%, personal interest 15%."] },
      ],
      language: ["enrolment", "more than doubled", "a temporary dip", "the most common motivation", "almost half"],
    },
    samples: [
      {
        approach: "Trend, then reasons",
        text: `The line graph shows how many adults attended evening English classes in a city between 2010 and 2025, and the pie chart shows the main reasons why they were studying in 2025.

Overall, the number of adult learners more than doubled over the fifteen years, despite a temporary fall in 2019. In 2025, career-related reasons were by far the most common motivation for learning English.

In 2010, 12,000 adults were enrolled in evening classes, and this number rose steadily to 19,000 in 2016. Enrolment then dipped to 16,000 in 2019, but this was followed by a period of rapid growth, with the figure reaching 24,000 in 2022 and 31,000 in 2025, more than two and a half times the 2010 level.

Almost half of the learners in 2025 (46%) said that their main reason for studying was their career, which means that more than 14,000 people were learning English mainly for work. Preparing for exams such as IELTS was the second most common reason, at 21%, followed closely by travel (18%). The smallest group, 15%, studied English mainly out of personal interest.`,
        notes: {
          ta: "Both visuals are summarised in the overview and described accurately. The combined calculation ('more than 14,000 people': 46% of 31,000 ≈ 14,260) links the two visuals correctly, and 'more than two and a half times' (31 vs 12 ≈ 2.6) is accurate.",
          cc: "A clear time sequence in the first body paragraph ('then dipped… but this was followed by…'). The second paragraph moves from the largest to the smallest reason, with 'followed closely by' showing the near-tie precisely.",
          lr: "'Enrolled in', 'career-related reasons', 'motivation', 'dipped', 'out of personal interest' are natural and precise.",
          gra: "Passive ('were enrolled', 'was followed by'), reported speech, relative clause of consequence ('which means that…'), and gerund subject ('Preparing for exams… was'). No errors.",
        },
      },
      {
        approach: "Learners now and why",
        text: `The two charts give information about adults learning English at evening classes in one city: the first shows the number of learners from 2010 to 2025, and the second breaks down their main reasons for studying in 2025.

What stands out is the strong overall growth in the number of adult learners, from 12,000 to 31,000. In addition, the pie chart reveals that work was the main reason for studying for almost half of these learners, whereas personal interest motivated the fewest.

The number of adults attending evening classes increased by 7,000 between 2010 and 2016. This upward trend briefly reversed in the next three years, when numbers fell by 3,000, but growth resumed strongly after 2019. Between 2019 and 2025, the number of learners almost doubled, from 16,000 to 31,000, which was the fastest growth of the whole period.

By 2025, 46% of learners named their career as their main reason for learning English, more than twice the proportion who were preparing for exams (21%). Travel was the main motivation for 18%, slightly more than the 15% who studied mainly for personal interest. In other words, practical goals such as work and exams together accounted for two thirds of all learners.`,
        notes: {
          ta: "Selects meaningful changes ('increased by 7,000', 'fell by 3,000', 'almost doubled… the fastest growth of the whole period') and an accurate combination in the pie ('two thirds': 46 + 21 = 67%). Both visuals are covered fully.",
          cc: "'This upward trend briefly reversed' refers back precisely; 'In other words' introduces a genuine reformulation of the data, not a repetition. Paragraphing follows the two visuals.",
          lr: "'Growth resumed strongly', 'named their career as', 'practical goals', 'motivated the fewest' are idiomatic and exact.",
          gra: "Cleft sentence ('What stands out is…'), relative clause with 'when', comparatives ('more than twice the proportion who…'), and a relative clause of comment ('which was the fastest growth'). Full control.",
        },
      },
    ],
  },
  {
    id: "t1-mixed-06",
    task: 1,
    type: "mixed",
    topic: "environment",
    title: "Recycling rates and collection rules",
    prompt: "The bar chart below shows the percentage of household waste recycled in five cities in 2025. The table shows how often waste was collected and whether sorting waste at home was compulsory in each city.",
    visuals: [
      { kind: "bar", title: "Household waste recycled, 2025", unit: "% of household waste", categories: ["City A", "City B", "City C", "City D", "City E"], series: [{ name: "Recycled", values: [64, 58, 44, 21, 18] }], yMax: 100 },
      { kind: "table", title: "Waste collection in each city, 2025", columns: ["City", "Collections per week", "Sorting at home compulsory?"], rows: [["City A", 3, "Yes"], ["City B", 5, "Yes"], ["City C", 1, "Yes"], ["City D", 7, "No"], ["City E", 7, "No"]] },
    ],
    plan: {
      thinking: [
        "Bar: A and B recycle most (over half), C in the middle, D and E about a fifth.",
        "Table: the three cities where sorting is compulsory have the highest recycling rates; the two with daily collection and no sorting rule have the lowest.",
        "Describe the link carefully: 'the cities where… had the highest rates'. Don't claim the rule causes it.",
      ],
      thesis: "Recycling rates were much higher in the three cities where sorting waste at home was compulsory, even though two of them collected waste less often.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase both.", develop: ["compulsory → 'required by law'"] },
        { role: "Overview", idea: "Link between the visuals.", develop: ["A and B highest, D and E lowest.", "Compulsory sorting cities recycle more."] },
        { role: "Body 1", idea: "Recycling rates.", develop: ["A 64%, B 58%, C 44%, D 21%, E 18%."] },
        { role: "Body 2", idea: "Collection rules.", develop: ["A, B, C: sorting compulsory; A 3/week, B 5, C 1.", "D, E: daily, no sorting."] },
      ],
      language: ["compulsory / required", "recycling rate", "collected daily", "just under two thirds", "the opposite was true"],
    },
    samples: [
      {
        approach: "Rates, then rules",
        text: `The bar chart compares the proportion of household waste that was recycled in five cities in 2025, while the table shows how many times a week waste was collected in each city and whether residents were required to sort their waste at home.

Overall, the three cities where sorting waste at home was compulsory had much higher recycling rates than the two where it was not. Interestingly, the cities with the lowest recycling rates had the most frequent waste collections.

City A recycled the largest share of its household waste, just under two thirds (64%), followed by City B with 58%. City C recycled 44%, while Cities D and E recycled far less, at around a fifth of their waste (21% and 18% respectively).

In Cities A, B and C, residents had to sort their waste at home, and collections took place between once and five times a week, with City C having only one weekly collection. In Cities D and E, by contrast, sorting was not compulsory, yet waste was collected every day of the week. In other words, the two cities with daily collections recycled less than a third as much of their waste as City A.`,
        notes: {
          ta: "The overview identifies the relationship between the two visuals without claiming cause ('had much higher recycling rates than'), which is exactly right for Task 1. The final comparison ('less than a third as much': 21 and 18 vs 64) is accurate.",
          cc: "One paragraph per visual, with the second paragraph linking back to the first through 'In other words', which restates the key relationship using both visuals. 'Interestingly' is used once, for a genuinely surprising feature.",
          lr: "'Residents were required to', 'compulsory', 'collections took place', 'just under two thirds' are accurate and natural.",
          gra: "Embedded question ('whether residents were required to sort…'), relative clauses with 'where' and ellipsis ('the two where it was not'), 'with + noun + -ing', and the contrastive 'yet'. Error-free.",
        },
      },
      {
        approach: "Two groups of cities",
        text: `The charts provide information about household waste in five cities in 2025: the bar chart shows the percentage of waste recycled, and the table gives the number of collections per week and states whether sorting waste at home was compulsory.

It is clear that the cities fell into two groups. Cities A, B and C, which all required households to sort their waste, recycled between 44% and 64% of it, whereas Cities D and E, which had no such rule but collected waste daily, recycled only around a fifth.

The first group had the highest recycling rates. City A recycled 64% of its household waste with three collections a week, and City B recycled 58% with five. City C collected waste only once a week, the least frequent service of the five cities, and its recycling rate of 44% was the lowest of this group, although it was still more than twice that of City E.

The second group, Cities D and E, had very different arrangements. Waste was collected seven days a week, but residents were not required to separate it at home, and their recycling rates were by far the lowest, at 21% and 18% respectively. City E recycled the smallest share of its waste of all five cities.`,
        notes: {
          ta: "Combines both visuals into two groups of cities, which is the most efficient and insightful way to present this data. 'More than twice that of City E' (44% vs 18%) is accurate, and no cause is claimed beyond the data.",
          cc: "'The first group…' and 'The second group…' create a clear, parallel structure set up by the overview. Non-defining relative clauses carry information from the table into sentences about the bar chart, linking the visuals within sentences.",
          lr: "'Fell into two groups', 'no such rule', 'arrangements', 'the least frequent service', 'separate it at home' are precise and natural.",
          gra: "Non-defining relative clauses, ellipsis ('and City B recycled 58% with five'), passive ('Waste was collected'), and concession. Fully controlled.",
        },
      },
    ],
  },
  {
    id: "t1-mixed-07",
    task: 1,
    type: "mixed",
    topic: "cities",
    title: "House prices and home ownership",
    prompt: "The line graph below shows the ratio of average house prices to average annual income in one city between 2000 and 2025. The bar chart shows the percentage of people in four age groups who owned their home in 2000 and 2025.",
    visuals: [
      { kind: "line", title: "Average house price as a multiple of average annual income", unit: "times annual income", x: ["2000", "2005", "2010", "2015", "2020", "2025"], series: [{ name: "Price-to-income ratio", values: [4.2, 5.0, 6.1, 7.5, 9.0, 10.4] }], yMax: 12 },
      { kind: "bar", title: "Home ownership by age group", unit: "% who own their home", categories: ["25–34", "35–44", "45–54", "55+"], series: [{ name: "2000", values: [52, 68, 75, 80] }, { name: "2025", values: [31, 52, 70, 82] }], yMax: 100 },
    ],
    plan: {
      thinking: [
        "Line: the ratio rose every five years, from 4.2 to 10.4 (about two and a half times). A home cost about 4 years' income in 2000 and over 10 in 2025.",
        "Bar: ownership fell among younger groups (25–34: 52% → 31%), barely changed for 45–54, rose slightly for 55+.",
        "The link: homes became less affordable, and young people's ownership fell most. Describe together, without claiming proven cause.",
      ],
      thesis: "Housing became far less affordable, and home ownership fell sharply among younger adults while it stayed stable or rose among older people.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase both.", develop: ["ratio → 'how many years of average income an average house cost'"] },
        { role: "Overview", idea: "Affordability worse; young people lose out.", develop: ["Ratio rose continuously.", "Ownership down for under-45s."] },
        { role: "Body 1", idea: "Affordability.", develop: ["4.2 → 6.1 (2010) → 10.4.", "Fastest after 2010."] },
        { role: "Body 2", idea: "Ownership by age.", develop: ["25–34: 52% → 31%.", "35–44: 68% → 52%.", "45–54: 75% → 70%; 55+: 80% → 82%."] },
      ],
      language: ["affordability", "price-to-income ratio", "a multiple of", "on the property ladder (use carefully)", "the gap between generations widened"],
    },
    samples: [
      {
        approach: "Prices, then ownership",
        text: `The line graph shows how average house prices in one city compared with average annual incomes between 2000 and 2025, and the bar chart shows the proportion of people in four age groups who owned their homes in 2000 and 2025.

Overall, housing in the city became much less affordable over the period, as average prices rose far faster than incomes. Over the same years, home ownership fell sharply among younger adults, while it changed little among people aged 45 and over.

In 2000, an average house cost 4.2 times the average annual income. This ratio increased at every five-year interval, reaching 6.1 in 2010 and rising more steeply thereafter to 10.4 in 2025. In other words, by the end of the period a typical home cost more than ten years' average income, around two and a half times the ratio in 2000.

Home ownership declined most among the youngest group. In 2000, just over half of 25- to 34-year-olds (52%) owned their homes, but by 2025 this had fallen to 31%. Ownership among 35- to 44-year-olds also dropped, from 68% to 52%. By contrast, the rate for 45- to 54-year-olds fell only slightly, from 75% to 70%, and among people aged 55 and over it actually rose a little, from 80% to 82%, making them the only group with higher ownership in 2025.`,
        notes: {
          ta: "Interprets the ratio correctly ('a typical home cost more than ten years' average income') and links the two visuals in the overview carefully ('Over the same years…') without asserting a cause. Calculations are accurate ('around two and a half times': 10.4 / 4.2 = 2.5).",
          cc: "'In other words' restates the meaning of the ratio for the reader, a purposeful use of a linker. The ownership paragraph moves from the youngest to the oldest group, with 'By contrast' marking the change in pattern.",
          lr: "'Less affordable', 'rising more steeply thereafter', 'a typical home', 'actually rose a little' are precise and natural.",
          gra: "Clause of reason ('as average prices rose far faster than incomes'), past perfect ('had fallen'), and a participle of result ('making them the only group…'). Error-free.",
        },
      },
      {
        approach: "Generational comparison",
        text: `The two charts relate to housing in a particular city. The line graph tracks the average house price as a multiple of average yearly income from 2000 to 2025, while the bar chart compares rates of home ownership among four age groups at the beginning and end of that period.

The most significant trend is the steady decline in housing affordability, with the price-to-income ratio rising every five years. At the same time, the gap in home ownership between younger and older adults widened considerably.

The ratio of house prices to income grew from 4.2 in 2000 to 5.0 in 2005 and 6.1 in 2010. After that, it climbed by roughly 1.5 points every five years, reaching 7.5 in 2015, 9.0 in 2020 and 10.4 in 2025, almost two and a half times its original level.

In 2000, home ownership already increased with age, from 52% of 25- to 34-year-olds to 80% of people aged 55 and over, a difference of 28 percentage points. By 2025, the youngest group's rate had fallen to less than a third (31%) and that of the 35 to 44 age group to 52%, whereas the rates for the two older groups were broadly unchanged, at 70% and 82%. As a result, the difference between the youngest and oldest groups had grown to 51 percentage points.`,
        notes: {
          ta: "Highlights a sophisticated key feature, the widening ownership gap (28 → 51 points), and supports it accurately. The description of the ratio's growth ('roughly 1.5 points every five years' after 2010: +1.4, +1.5, +1.4) is precise.",
          cc: "'At the same time' links the two visuals in the overview; 'As a result' introduces a genuine arithmetical consequence. Substitution ('that of the 35 to 44 age group') avoids repetition skilfully.",
          lr: "'Tracks', 'housing affordability', 'broadly unchanged', 'its original level' are precise and natural. The unit is explained clearly for the reader.",
          gra: "Past perfect for a state reached by 2025, ellipsis with 'that of', comparative structures with numbers, and correct use of 'already' with past simple. Full control.",
        },
      },
    ],
  },
];
