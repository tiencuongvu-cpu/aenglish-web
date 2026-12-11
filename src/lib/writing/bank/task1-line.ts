import type { Task1Prompt } from "../types";

export const TASK1_LINE: Task1Prompt[] = [
  {
    id: "t1-line-01",
    task: 1,
    type: "line",
    topic: "technology",
    title: "Home internet access in four countries",
    prompt: "The line graph below shows the percentage of households with internet access in four countries between 2000 and 2020.",
    visuals: [
      {
        kind: "line",
        title: "Households with internet access, 2000–2020",
        unit: "% of households",
        x: ["2000", "2004", "2008", "2012", "2016", "2020"],
        series: [
          { name: "Sweden", values: [48, 72, 84, 92, 95, 97] },
          { name: "Italy", values: [18, 32, 47, 63, 79, 88] },
          { name: "Mexico", values: [5, 10, 18, 30, 47, 62] },
          { name: "India", values: [1, 2, 4, 9, 20, 38] },
        ],
        yMax: 100,
      },
    ],
    plan: {
      thinking: [
        "What is measured? A percentage of households, so write 'the proportion of households', not 'the number of people'.",
        "Time: 2000 to 2020, all in the past, so use the past simple throughout.",
        "Two big features to notice before writing: every line goes up, and the gap between the leader and the last country stays huge.",
        "Group the lines: Sweden is the 'early leader that levels off'; Italy and Mexico climb steadily; India starts late but accelerates.",
      ],
      thesis: "Internet access rose in all four countries, but Sweden led throughout and neared 100%, while India stayed far behind despite rapid late growth.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase the task: what, where, when.", develop: ["'percentage of households with internet access' → 'the proportion of homes that were connected to the internet'", "'between 2000 and 2020' → 'over a twenty-year period'"] },
        { role: "Overview", idea: "Two key features, no numbers.", develop: ["Universal upward trend.", "Ranking unchanged: Sweden first, India last; gaps persisted."] },
        { role: "Body 1", idea: "The starting point and the leader.", develop: ["2000: Sweden 48%, Italy 18%, Mexico 5%, India 1%.", "Sweden: steep rise to 84% by 2008, then slower growth to 97% (approaching saturation)."] },
        { role: "Body 2", idea: "The three followers and how their growth differed.", develop: ["Italy: about +15 points every four years to 88%.", "Mexico: from 5% to 62%, more than twelvefold.", "India: negligible until 2008 (4%), then roughly doubled every interval to 38%."] },
      ],
      language: ["near-universal coverage", "approach saturation", "climb steeply / level off", "remain far behind", "a twelvefold increase", "percentage points (not 'percent') for a change in a percentage"],
    },
    samples: [
      {
        approach: "Leader first, then the followers",
        text: `The line graph compares the proportion of homes with internet access in Sweden, Italy, Mexico and India at four-year intervals between 2000 and 2020.

Overall, access expanded in all four countries over the two decades, but the gaps between them remained wide. Sweden led throughout and was close to universal coverage by the end of the period, whereas India, despite accelerating in the final years, stayed far behind the other three.

In 2000, almost half of Swedish households (48%) were already online, compared with 18% in Italy and just 5% and 1% in Mexico and India respectively. Sweden's figure climbed steeply to 84% by 2008, after which growth slowed as it approached saturation, finishing at 97%.

Italy and Mexico followed broadly similar upward paths. Italian access rose by around 15 percentage points every four years until 2016 before easing to reach 88%, while the Mexican rate grew more than twelvefold to 62%. India's trajectory was different: connection levels were negligible until 2008, at only 4%, but then roughly doubled in each subsequent interval, ending the period at 38%.`,
        notes: {
          ta: "The overview names the two features that matter most (all rose; the ranking and gaps persisted) without any numbers, and every figure afterwards is accurate. It selects rather than lists: Sweden's 'levelling off', Italy's steady '15 percentage points' and India's late doubling are the key features, so nothing is just copied off the axis.",
          cc: "Paragraphs are grouped by pattern (leader → followers), not by year. Reference is invisible but precise: 'Sweden's figure', 'the Mexican rate', 'India's trajectory was different:' signals contrast with the two countries just described, so no 'Moreover/Furthermore' is needed.",
          lr: "Precise data vocabulary used naturally: 'approached saturation', 'more than twelvefold', 'negligible', 'trajectory', 'percentage points' (correct for a change in a percentage). The writer varies the subject (households, access, the Mexican rate) instead of repeating 'the percentage of'.",
          gra: "A wide range under full control: 'after which growth slowed as it approached saturation' (relative + time clause), 'despite accelerating' (preposition + -ing), participle 'ending the period at 38%'. Past simple is consistent and every sentence is error-free.",
        },
      },
      {
        approach: "Grouped by time: start, then change",
        text: `The graph illustrates how the share of households that could access the internet changed in four countries, namely Sweden, Italy, Mexico and India, from 2000 to 2020.

It is clear that connectivity improved considerably everywhere, yet the order of the four countries never changed. Sweden was the most connected nation from start to finish, while India consistently had the lowest rate of access.

At the start of the century, the four countries were at very different stages. Nearly half of homes in Sweden were connected, a figure almost three times higher than Italy's 18%, whereas internet access was still rare in Mexico (5%) and almost non-existent in India (1%).

Over the following twenty years, the pace of change varied markedly. Sweden, having made its biggest gains before 2008, added only 13 percentage points in the second half of the period to reach 97%. By contrast, Italy and Mexico expanded steadily throughout, finishing at 88% and 62% respectively. The most dramatic late surge occurred in India, where the figure rose almost tenfold between 2008 and 2020, from 4% to 38%, although this still left more than six in ten households offline.`,
        notes: {
          ta: "A different but equally valid selection: the writer compares the starting positions and then the speed of change. 'More than six in ten households offline' is an accurate inference from 38%, which shows a mature reading of the data rather than repeating numbers.",
          cc: "Each body paragraph opens with a sentence that controls it ('the four countries were at very different stages' / 'the pace of change varied markedly'), so the reader knows exactly what the paragraph will prove. 'By contrast' and 'The most dramatic late surge' move the reader from one country group to the next.",
          lr: "Natural paraphrase from the first line ('the share of households that could access the internet', 'connectivity'), and less common but precise items such as 'varied markedly', 'a late surge', 'almost non-existent'.",
          gra: "Complex structures used flexibly: participle clause 'having made its biggest gains before 2008', relative clause 'where the figure rose almost tenfold', concession 'although this still left…'. Comparatives with numbers ('almost three times higher than Italy's 18%') are fully accurate.",
        },
      },
    ],
  },
  {
    id: "t1-line-02",
    task: 1,
    type: "line",
    topic: "energy",
    title: "Electricity generation by source",
    prompt: "The graph below shows the amount of electricity generated from four different sources in one country between 1995 and 2025.",
    visuals: [
      {
        kind: "line",
        title: "Electricity generated by source, 1995–2025",
        unit: "terawatt hours (TWh)",
        x: ["1995", "2000", "2005", "2010", "2015", "2020", "2025"],
        series: [
          { name: "Coal", values: [120, 128, 130, 118, 92, 60, 35] },
          { name: "Natural gas", values: [40, 55, 72, 90, 96, 88, 80] },
          { name: "Nuclear", values: [60, 62, 61, 58, 55, 54, 52] },
          { name: "Renewables", values: [5, 8, 14, 26, 48, 80, 118] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Unit: terawatt hours (TWh). Write the unit at least once and keep it.",
        "The headline story is a swap: coal goes from first to last, renewables from last to first.",
        "Find the crossing points: gas overtakes coal by 2015; renewables overtake coal by 2020 and gas by 2025.",
        "Nuclear is the 'stable' line, so one sentence is enough for it.",
      ],
      thesis: "Coal and renewables swapped places: coal fell from the largest source to the smallest, while renewables rose from the smallest to the largest; nuclear barely changed.",
      paragraphs: [
        { role: "Introduction", idea: "What, where, when, unit.", develop: ["'amount of electricity generated' → 'how much electricity was produced'", "four sources, one country, 1995–2025"] },
        { role: "Overview", idea: "The reversal + the stable source.", develop: ["Coal: dominant → least used.", "Renewables: marginal → leading.", "Nuclear: steady."] },
        { role: "Body 1", idea: "The fossil fuels: coal's decline and gas's rise and fall.", develop: ["Coal: 120 TWh → peak 130 (2005) → 35 TWh.", "Gas: 40 → peak 96 (2015), overtaking coal → 80."] },
        { role: "Body 2", idea: "Low-carbon sources: renewables' surge and nuclear's stability.", develop: ["Renewables: 5 → 26 (2010) → 80 (2020) → 118, the largest by 2025.", "Nuclear: 60–62 then a slight fall to 52."] },
      ],
      language: ["overtake", "peak at", "plummet / a steep decline", "a negligible share", "remain broadly stable", "the leading source of"],
    },
    samples: [
      {
        approach: "Fossil fuels vs low-carbon sources",
        text: `The line graph shows how much electricity one country produced from coal, natural gas, nuclear power and renewable sources between 1995 and 2025, measured in terawatt hours (TWh).

Overall, the period saw a complete reversal in the country's energy mix: coal went from being the main source of electricity to the least important, while renewables rose from a negligible share to become the largest. Nuclear output, by contrast, remained broadly stable.

Coal generation began at 120 TWh and edged up to a peak of 130 TWh in 2005, before entering a sustained decline that left it at just 35 TWh in 2025. Natural gas filled much of this gap at first. Its output more than doubled from 40 TWh to a high of 96 TWh in 2015, by which point it had overtaken coal, although it then eased back to 80 TWh.

The most striking growth was in renewable energy. Starting from only 5 TWh, it expanded slowly until 2010 and then accelerated, reaching 80 TWh in 2020 and 118 TWh by the end of the period, well ahead of every other source. Nuclear generation, meanwhile, fluctuated only slightly, drifting down from around 60 TWh to 52 TWh.`,
        notes: {
          ta: "The overview captures the single most important idea, a complete reversal, plus the stable exception. Body paragraphs give the turning points that make the story (coal's 2005 peak, gas overtaking coal by 2015, renewables 'well ahead' by 2025) instead of every value.",
          cc: "Grouping by fuel type (fossil vs low-carbon) gives each paragraph a clear purpose. 'Natural gas filled much of this gap at first' links gas to the coal sentence before it through meaning, not a linking word, which is cohesion that 'attracts no attention'.",
          lr: "Varied, exact verbs of change matched to the size of change: 'edged up', 'a sustained decline', 'eased back', 'accelerated', 'fluctuated only slightly', 'drifting down'. Collocations such as 'energy mix' and 'negligible share' are natural and topic-precise.",
          gra: "Range with control: 'by which point it had overtaken coal' (past perfect in a relative clause), 'before entering a sustained decline that left it at…' (-ing clause + relative clause), and accurate comparatives ('well ahead of every other source'). No errors.",
        },
      },
      {
        approach: "Rise and fall, then the crossing points",
        text: `The graph compares the quantity of electricity generated from four energy sources in a single country over a thirty-year period from 1995 to 2025.

The most noticeable trend is the shift from coal to renewable energy. Whereas coal was the largest source of power at the beginning of the period, it was the smallest by the end, with renewables following the opposite path. Gas rose and then fell, and nuclear power changed little.

In 1995, coal produced 120 TWh, three times as much as gas (40 TWh) and twice as much as nuclear energy (60 TWh), while renewables contributed a mere 5 TWh. Over the next decade, all of the fossil fuels grew, with gas showing the fastest increase.

After 2005, however, the picture changed considerably. Coal output fell steadily and was overtaken first by gas around 2015 and then by renewables, which, at 80 TWh in 2020, generated 20 TWh more than coal. By 2025, renewable sources supplied 118 TWh, roughly three and a half times the output of coal, and had also overtaken gas, whose production had declined to 80 TWh. Nuclear generation slipped gradually from 62 TWh at its highest to 52 TWh.`,
        notes: {
          ta: "Chooses a chronological approach (the 1995 snapshot, then what changed after 2005) and highlights the crossing points, which are the key features of a 'swap' graph. Calculations ('three times as much as gas', 'roughly three and a half times the output of coal': 118 vs 35) are all accurate.",
          cc: "'After 2005, however, the picture changed considerably' is a perfect pivot: it tells the reader the first body paragraph was 'before' and this one is 'after'. 'which… generated 20 TWh more' and 'whose production' keep the sentences tightly linked without repeating nouns.",
          lr: "Comparison language is wide and exact: 'three times as much as', 'a mere 5 TWh', 'slipped gradually', 'followed the opposite path'. There is no repetition of 'increase/decrease'.",
          gra: "Flexible complex sentences: non-defining relative clauses ('which, at 80 TWh in 2020, generated…', 'whose production had declined to 80 TWh'), passive ('was overtaken first by gas'), and correct past perfect for an earlier change. Punctuation of the inserted phrase is exact.",
        },
      },
    ],
  },
  {
    id: "t1-line-03",
    task: 1,
    type: "line",
    topic: "globalisation",
    title: "International tourist arrivals",
    prompt: "The graph below shows the number of international tourist arrivals in four countries between 2010 and 2024.",
    visuals: [
      {
        kind: "line",
        title: "International tourist arrivals, 2010–2024",
        unit: "millions of arrivals",
        x: ["2010", "2012", "2014", "2016", "2018", "2020", "2022", "2024"],
        series: [
          { name: "Spain", values: [53, 58, 65, 75, 83, 19, 72, 94] },
          { name: "Thailand", values: [16, 22, 25, 33, 38, 7, 11, 35] },
          { name: "Japan", values: [9, 8, 13, 24, 31, 4, 4, 37] },
          { name: "Vietnam", values: [5, 7, 8, 10, 15, 4, 4, 18] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Three phases: growth (2010–2018), collapse (2020), recovery (2022–2024). Your body paragraphs can follow these phases.",
        "Spain is in a different league (tens of millions more), so treat it separately or use it as the comparison point.",
        "Recovery was uneven: Spain and Japan beat their old records by 2024, Thailand did not quite recover.",
        "Units: millions of arrivals. Say '94 million arrivals', not '94 tourists'.",
      ],
      thesis: "All four countries grew until 2018, collapsed in 2020 and then recovered at different speeds; Spain received by far the most visitors throughout.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["'number of international tourist arrivals' → 'how many visitors from abroad arrived'"] },
        { role: "Overview", idea: "Shared pattern + Spain's dominance.", develop: ["Growth → sharp fall in 2020 → recovery.", "Spain far ahead of the others in every year."] },
        { role: "Body 1", idea: "Before 2020: steady growth.", develop: ["Spain 53m → 83m.", "Japan most rapid: 9m → 31m, overtaking nothing but closing the gap with Thailand (38m).", "Vietnam 5m → 15m."] },
        { role: "Body 2", idea: "2020 collapse and uneven recovery.", develop: ["2020: Spain 19m, Thailand 7m, Japan and Vietnam 4m.", "2024: Spain record 94m, Japan record 37m (now above Thailand's 35m), Vietnam record 18m, Thailand below its 2018 peak."] },
      ],
      language: ["plummet / collapse", "rebound / recover", "surpass a previous peak", "in a different league", "pre-2020 levels", "a threefold rise"],
    },
    samples: [
      {
        approach: "Three phases",
        text: `The line graph illustrates the number of international visitors who arrived in Spain, Thailand, Japan and Vietnam between 2010 and 2024.

Overall, the four countries followed a similar three-stage pattern: steady growth until 2018, a dramatic collapse in 2020 and a recovery afterwards. Spain was by far the most visited destination throughout, attracting more than twice as many arrivals as any of the others in almost every year shown.

Between 2010 and 2018, tourism expanded in every country. Spain's arrivals rose from 53 million to 83 million, and Thailand's more than doubled from 16 million to 38 million. Japan saw the fastest growth, with visitor numbers more than tripling from 9 million to 31 million, while Vietnam, although much smaller, also tripled its figure to 15 million.

In 2020, arrivals plummeted everywhere, falling to 19 million in Spain, 7 million in Thailand and only 4 million in both Japan and Vietnam. The rebound was uneven, however. By 2024, Spain had reached a record 94 million visitors and Japan an all-time high of 37 million, which put it ahead of Thailand for the first time. Vietnam also surpassed its previous peak with 18 million, whereas Thailand, at 35 million, remained slightly below its 2018 level.`,
        notes: {
          ta: "The three-stage overview is exactly what an examiner looks for: the big shape of the data in one sentence, plus Spain's dominance. The final paragraph identifies a subtle but key feature, Japan overtaking Thailand for the first time, and the uneven recovery, all with correct figures.",
          cc: "Each body paragraph matches a stage named in the overview, so the essay's structure is announced and then delivered. 'The rebound was uneven, however.' is a short topic sentence that sets up the contrasts which follow (Spain and Japan vs Thailand).",
          lr: "A wide range of verbs and nouns for change used precisely: 'plummeted', 'rebound', 'all-time high', 'surpassed its previous peak', 'more than tripling'. The writer never says 'number of tourists' twice in the same way.",
          gra: "Accurate use of past perfect for a state reached by a point in time ('By 2024, Spain had reached'), ellipsis ('and Japan an all-time high of 37 million'), relative clause 'which put it ahead of Thailand', and concession 'although much smaller'.",
        },
      },
      {
        approach: "Spain first, then the Asian destinations",
        text: `The graph compares the number of foreign tourist arrivals recorded in four countries, one in Europe and three in Asia, over the fourteen years from 2010 to 2024.

It is immediately apparent that Spain was in a different league from the three Asian destinations. In addition, all four countries experienced the same sudden drop in 2020, after which their recoveries varied considerably.

Spain welcomed 53 million international visitors in 2010, and this figure climbed steadily to 83 million by 2018. Although arrivals fell by more than three quarters to 19 million in 2020, the country recovered remarkably quickly, recovering most of its losses by 2022 (72 million) and setting a new record of 94 million two years later.

Among the Asian countries, Thailand initially attracted the most visitors, rising from 16 million to 38 million before 2020. Japan's growth was even more rapid, from 9 million to 31 million, whereas Vietnam's arrivals rose more modestly to 15 million. After the 2020 slump, Japan and Vietnam remained at just 4 million in 2022, but both then rebounded strongly to new highs of 37 million and 18 million respectively. Thailand's recovery, in contrast, stopped short of its earlier peak, at 35 million.`,
        notes: {
          ta: "A valid alternative grouping (Spain alone, then the three Asian countries) that still covers every key feature. The calculation 'fell by more than three quarters' (83m → 19m is a 77% drop) shows confident, accurate interpretation of the data.",
          cc: "'Among the Asian countries' signposts the new group without a mechanical linker, and the paragraph moves logically from before 2020 to after it. Contrast is handled with variety ('whereas', 'but', 'in contrast'), each in a natural position.",
          lr: "'In a different league', 'slump', 'stopped short of its earlier peak', 'recovered remarkably quickly' and 'setting a new record' are idiomatic and precise. Paraphrase of the task is complete ('foreign tourist arrivals recorded').",
          gra: "Mix of complex sentences: concessive clause ('Although arrivals fell by more than three quarters…'), participle clauses ('almost returning…', 'setting a new record'), and a relative clause after a comma ('after which their recoveries varied'). All error-free.",
        },
      },
    ],
  },
  {
    id: "t1-line-04",
    task: 1,
    type: "line",
    topic: "cities",
    title: "Monthly rent in four cities",
    prompt: "The graph below shows the average monthly rent for a one-bedroom flat in four cities between 2012 and 2024.",
    visuals: [
      {
        kind: "line",
        title: "Average monthly rent, one-bedroom flat",
        unit: "US dollars per month",
        x: ["2012", "2014", "2016", "2018", "2020", "2022", "2024"],
        series: [
          { name: "London", values: [1900, 2050, 2200, 2150, 2100, 2400, 2750] },
          { name: "Tokyo", values: [1250, 1200, 1180, 1200, 1150, 1100, 1120] },
          { name: "Berlin", values: [650, 720, 850, 1000, 1100, 1250, 1450] },
          { name: "Hanoi", values: [420, 450, 500, 560, 540, 620, 700] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Money in US dollars: write '$2,750', and compare with 'more than twice', 'roughly a third of'.",
        "London is always the most expensive; Tokyo is the only city where rent fell; Berlin more than doubled and overtook Tokyo.",
        "Find the crossing: Berlin passes Tokyo between 2018 and 2020 ($1,100 vs $1,150 in 2020, $1,250 vs $1,100 in 2022).",
      ],
      thesis: "Rents rose in three cities, most dramatically in Berlin, but fell slightly in Tokyo; London remained by far the most expensive.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["average monthly rent → 'the typical cost of renting', one-bedroom flat, four cities, 2012–2024"] },
        { role: "Overview", idea: "Ranking + the exception.", develop: ["London most expensive throughout.", "Rents up everywhere except Tokyo."] },
        { role: "Body 1", idea: "The two most expensive cities: London and Tokyo.", develop: ["London: $1,900 → $2,200 (2016) → dip to $2,100 (2020) → $2,750.", "Tokyo: $1,250 → slow decline to $1,120."] },
        { role: "Body 2", idea: "The fastest risers: Berlin and Hanoi.", develop: ["Berlin: $650 → $1,450, more than doubling; overtook Tokyo by 2022.", "Hanoi: $420 → $700, the cheapest throughout, with a small dip in 2020."] },
      ],
      language: ["the most expensive / the least costly", "more than doubled", "dipped slightly", "edged down", "overtook", "a modest rise"],
    },
    samples: [
      {
        approach: "Expensive cities, then fast risers",
        text: `The graph shows the average monthly cost of renting a one-bedroom flat in London, Tokyo, Berlin and Hanoi between 2012 and 2024, given in US dollars.

Overall, renting became more expensive in three of the four cities, with Berlin seeing by far the largest increase, whereas Tokyo was the only city where rents fell. London remained the most expensive place to rent throughout the period, and Hanoi the cheapest.

In 2012, a one-bedroom flat in London cost $1,900 a month on average. This rose to $2,200 in 2016, dipped slightly to $2,100 in 2020 and then climbed sharply to $2,750 by 2024. Tokyo followed a very different path: its average rent, initially the second highest at $1,250, edged down over the twelve years to end at $1,120.

Rent in Berlin grew much faster than in any other city. It more than doubled from $650 to $1,450, overtaking Tokyo around 2021 and finishing the period as the second most expensive city. Hanoi, meanwhile, remained by far the most affordable of the four, although its rents also increased steadily, apart from a minor fall in 2020, from $420 to $700.`,
        notes: {
          ta: "Clear overview with ranking and the one exception (Tokyo). Key details are accurate and well chosen: London's 2020 dip, Berlin overtaking Tokyo, Hanoi's 2020 fall. 'Around 2021' is a sensible estimate from the graph rather than an invented exact year.",
          cc: "Logical pairing (the two most expensive cities, then the two fastest risers). 'Tokyo followed a very different path:' uses a colon to introduce the contrast; 'It', 'its', 'This' are clear references that keep sentences short and connected.",
          lr: "Accurate collocations for money and housing: 'the cost of renting', 'the most affordable', 'edged down', 'climbed sharply', 'a minor fall'. Comparative vocabulary ('by far the largest', 'much faster than any other') is precise.",
          gra: "Varied structures under control: ellipsis ('and Hanoi the cheapest'), participle clauses ('overtaking Tokyo… and finishing…'), concession with an inserted exception ('although its rents also increased steadily, apart from a minor fall in 2020,'). Error-free.",
        },
      },
      {
        approach: "Compare the start and end, then the movements",
        text: `The line graph compares how the average monthly rent for a one-bedroom flat changed in four major cities over a twelve-year period starting in 2012.

The clearest feature is that London was consistently the costliest city to rent in, by a wide margin. Furthermore, rents rose in London, Berlin and Hanoi, whereas they declined slightly in Tokyo, with the result that Berlin moved from third to second place.

At the beginning of the period, renting in London cost $1,900 per month, around one and a half times the Tokyo average of $1,250 and almost three times the figure for Berlin ($650). Hanoi was the least expensive city, with a typical rent of $420.

The four cities then developed in contrasting ways. Berlin experienced the steepest and most consistent growth, with rents rising by $800 to reach $1,450 in 2024. London's increase was less steady, as prices levelled off and fell slightly between 2016 and 2020 before surging by $650 in the final four years. Hanoi's average rose gradually to $700, while Tokyo's drifted downwards to $1,120, leaving it below Berlin by the end of the period.`,
        notes: {
          ta: "This sample compares the opening position with calculations ('around one and a half times', 'almost three times', 'rising by $800', 'surging by $650'), all correct. The overview includes the result of the trends (Berlin moving from third to second), which is a genuinely key feature.",
          cc: "The topic sentence 'The four cities then developed in contrasting ways' controls the whole final paragraph. 'with the result that' links cause and consequence inside the overview without a separate sentence. Even the one 'Furthermore' is used naturally, adding a second key feature.",
          lr: "Precise, less common items: 'by a wide margin', 'the costliest', 'levelled off', 'surging', 'drifted downwards'. Natural word variety: 'renting cost', 'typical rent', 'average', 'prices'.",
          gra: "Accurate comparisons with numbers, reason clause ('as prices levelled off and fell…'), time clause ('before surging'), and a result participle ('leaving it below Berlin'). The range is wide and the control is complete.",
        },
      },
    ],
  },
  {
    id: "t1-line-05",
    task: 1,
    type: "line",
    topic: "health",
    title: "Adult obesity in five countries",
    prompt: "The graph below shows the percentage of adults classified as obese in five countries from 1980 to 2020.",
    visuals: [
      {
        kind: "line",
        title: "Adults classified as obese, 1980–2020",
        unit: "% of adults",
        x: ["1980", "1990", "2000", "2010", "2020"],
        series: [
          { name: "USA", values: [15, 23, 31, 36, 42] },
          { name: "Mexico", values: [9, 15, 24, 32, 36] },
          { name: "UK", values: [7, 14, 21, 25, 28] },
          { name: "France", values: [6, 7, 9, 15, 17] },
          { name: "Japan", values: [2, 2.5, 3, 3.5, 4.5] },
        ],
        yMax: 50,
      },
    ],
    plan: {
      thinking: [
        "Five lines: too many to describe one by one with every number. Group them: the high and fast-rising group (USA, Mexico, UK) vs the low group (France, Japan).",
        "Everything rose. The USA always had the highest rate; Japan the lowest by far.",
        "Precision: Japan's rise is tiny in points (2 → 4.5) but more than doubles in relative terms. Mention both if useful.",
      ],
      thesis: "Obesity rose in all five countries, sharply in the USA, Mexico and the UK, and only slightly in France and Japan, where rates stayed far lower.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["'percentage of adults classified as obese' → 'the proportion of the adult population who were obese'"] },
        { role: "Overview", idea: "Universal rise + two groups.", develop: ["All up.", "USA highest, Japan lowest; three high-growth countries vs two low ones."] },
        { role: "Body 1", idea: "The fast-rising group.", develop: ["USA 15% → 42%.", "Mexico 9% → 36%, the steepest rise (fourfold).", "UK 7% → 28%."] },
        { role: "Body 2", idea: "The low group.", develop: ["France 6% → 17%, slow until 2000 then faster.", "Japan 2% → 4.5%, under 5% throughout."] },
      ],
      language: ["the obesity rate", "classified as obese", "a fourfold increase", "remain well below", "by a wide margin", "the steepest rise"],
    },
    samples: [
      {
        approach: "High group vs low group",
        text: `The line graph shows the proportion of the adult population classified as obese in the USA, Mexico, the UK, France and Japan at ten-year intervals between 1980 and 2020.

Overall, obesity became more common in all five countries over the forty years. However, the rise was far steeper in the USA, Mexico and the UK than in France and Japan, and the USA had the highest rate throughout, while Japan's remained by far the lowest.

In 1980, 15% of American adults were obese, a figure that climbed steadily to reach 42% in 2020. Mexico started from a lower base of 9%, but its rate quadrupled to 36%, the largest relative increase of any country, closing much of the gap with the USA. In the UK, the proportion rose from 7% to 28%, growing fastest in the 1980s and 1990s before slowing after 2000.

France and Japan followed a very different pattern. The French obesity rate remained below 10% until 2000 and, although it then increased more quickly, it reached only 17% by 2020. Japan's figure was strikingly low and stable by comparison: it never exceeded 5%, inching up from 2% to 4.5% over the whole period.`,
        notes: {
          ta: "Five lines are handled by grouping, not by listing. Key features (universal rise, the two groups, highest and lowest) are in the overview; details such as Mexico 'quadrupled… closing much of the gap' and the UK's slowdown after 2000 show real selection.",
          cc: "The second body paragraph opens with 'France and Japan followed a very different pattern', which ties back to the overview's 'far steeper… than in France and Japan'. Referencing ('a figure that', 'its rate', 'Japan's figure') keeps every sentence anchored.",
          lr: "Topic-precise language ('classified as obese', 'obesity rate', 'from a lower base') and graded verbs for different speeds of change ('climbed steadily', 'quadrupled', 'inching up'). 'Strikingly low' is a natural, sophisticated collocation.",
          gra: "Complex structures used accurately: appositive noun phrase ('a figure that climbed…'), embedded concession inside a coordinated clause ('and, although it then increased more quickly, it reached only 17%'), and correct use of 'never exceeded'.",
        },
      },
      {
        approach: "By decade, comparing the gap",
        text: `The graph compares changes in the percentage of adults who were obese in five countries over a forty-year period from 1980 to 2020.

What stands out is that obesity increased in every country shown, although at very different speeds. The United States consistently recorded the highest rate, whereas Japan's remained exceptionally low, so the gap between the two widened considerably over time.

At the beginning of the period, rates of obesity were relatively similar in four of the countries, ranging from 6% in France to 15% in the USA, with Japan lower still at 2%. Over the next two decades, the figures in the USA, Mexico and the UK roughly doubled or tripled, reaching 31%, 24% and 21% respectively by 2000, while France's rate barely moved, rising by just three percentage points to 9%.

From 2000 onwards, growth continued in all five countries but slowed in the three leading ones. By 2020, more than four in ten American adults (42%) were obese, compared with 36% in Mexico and 28% in the UK. France's figure almost doubled in this period to 17%, while Japan, at 4.5%, was the only country where fewer than one adult in twenty was obese.`,
        notes: {
          ta: "A chronological approach that still compares the countries at every stage. Interpretations such as 'more than four in ten American adults' and 'fewer than one adult in twenty' (under 5%) are accurate and help the reader see the significance of the numbers.",
          cc: "Clear progression: the starting point, the first two decades, then 2000 onwards. Time phrases ('At the beginning of the period', 'Over the next two decades', 'From 2000 onwards') do the cohesive work, so linking words are hardly needed.",
          lr: "Natural, flexible expression: 'exceptionally low', 'barely moved', 'the gap… widened considerably', 'lower still'. The writer switches between 'rate', 'figure' and 'proportion' with no loss of precision.",
          gra: "Wide range: 'What stands out is that…' (cleft sentence), 'ranging from… to…' (participle phrase), 'roughly doubled or tripled, reaching…', and 'the only country where…'. Every structure is controlled.",
        },
      },
    ],
  },
  {
    id: "t1-line-06",
    task: 1,
    type: "line",
    topic: "education",
    title: "Students by mode of study",
    prompt: "The graph below shows the number of students in higher education in one country by mode of study between 2005 and 2025.",
    visuals: [
      {
        kind: "line",
        title: "Students in higher education by mode of study",
        unit: "thousands of students",
        x: ["2005", "2010", "2015", "2020", "2025"],
        series: [
          { name: "Full-time", values: [820, 900, 960, 980, 1010] },
          { name: "Part-time", values: [410, 380, 300, 250, 230] },
          { name: "Online", values: [15, 40, 110, 260, 420] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Unit is thousands: 820 means 820,000 students. Convert once so the reader understands.",
        "Three different directions: full-time up gently, part-time down, online up very fast.",
        "Crossing point: online overtook part-time around 2020 (260 vs 250).",
      ],
      thesis: "Full-time study grew slightly and remained dominant, part-time study declined, and online study rose dramatically, overtaking part-time study by 2020.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["'mode of study' → 'whether students studied full-time, part-time or online'"] },
        { role: "Overview", idea: "Three directions; full-time always largest.", develop: ["Full-time largest throughout.", "Online overtakes part-time."] },
        { role: "Body 1", idea: "The traditional modes.", develop: ["Full-time 820,000 → 1.01 million.", "Part-time 410,000 → 230,000 (almost halved)."] },
        { role: "Body 2", idea: "The rise of online study.", develop: ["15,000 → 420,000 (28 times).", "Fastest after 2015; overtook part-time around 2020."] },
      ],
      language: ["enrolment", "mode of study", "almost halved", "a twenty-eightfold increase", "overtake", "remain the most popular"],
    },
    samples: [
      {
        approach: "Traditional modes, then online",
        text: `The line graph shows how many students were enrolled in higher education in one country between 2005 and 2025, divided into full-time, part-time and online learners.

Overall, full-time study remained by far the most common mode throughout the period and grew gradually. Part-time enrolment, by contrast, fell steadily, while online study expanded dramatically, overtaking part-time study by 2020.

In 2005, there were 820,000 full-time students, twice the number studying part-time (410,000). Over the following two decades, full-time numbers rose slowly but consistently, passing the one million mark in 2025. Part-time study moved in the opposite direction, declining at each interval until it had almost halved to 230,000.

The most remarkable change, however, was in online learning. Only 15,000 students studied in this way in 2005, and the figure grew relatively slowly to 110,000 over the next ten years. After 2015, though, online enrolment surged, more than doubling to 260,000 by 2020, just above the part-time total of 250,000, and reaching 420,000 in 2025. This represents a twenty-eightfold increase over the period as a whole.`,
        notes: {
          ta: "Every key feature is present: three different directions, full-time dominance, and the crossing point. The calculation 'a twenty-eightfold increase' (15 → 420) and 'almost halved' (410 → 230) are precise, and the writer converts thousands into real numbers correctly.",
          cc: "Paragraph 3 covers the two traditional modes and paragraph 4 the new one, which matches the story of the graph. 'The most remarkable change, however,' signals that the writer has kept the most important feature for its own paragraph.",
          lr: "Accurate topic vocabulary ('enrolment', 'mode', 'learners', 'passing the one million mark') and vivid but precise verbs ('surged', 'expanded dramatically'). 'Moved in the opposite direction' avoids repeating 'decreased'.",
          gra: "Accurate time clauses ('until it had almost halved'), participle clauses ('passing…', 'overtaking…', 'reaching…'), and a demonstrative summary ('This represents…'). Sentences vary in length and structure with no errors.",
        },
      },
      {
        approach: "Compare 2005 and 2025, then explain the path",
        text: `The graph illustrates changes in the number of people studying in higher education in a particular country, according to whether they studied full-time, part-time or online, over the twenty years from 2005.

It is clear that full-time students made up the largest group in every year shown. The other two groups, however, swapped positions: part-time study became less popular as online learning grew rapidly.

Full-time enrolment showed modest but continuous growth, from 820,000 students in 2005 to just over one million by 2025, an increase of roughly a quarter. Most of this growth occurred in the first decade, after which the figure levelled off somewhat.

In contrast, the number of part-time students fell from 410,000 to 230,000, with the sharpest drop of 80,000 between 2010 and 2015. Online study, which attracted a mere 15,000 students in 2005, followed the reverse trend. Its growth was gradual at first but accelerated rapidly after 2015, and by 2020 online learners (260,000) slightly outnumbered part-time students (250,000). Five years later, the online figure stood at 420,000, nearly twice the part-time total.`,
        notes: {
          ta: "Highlights the 'swap' as the key feature in the overview, then supports it with the sharpest part-time drop (80,000 in 2010–2015), the crossing point, and a final comparison ('nearly twice the part-time total': 420 vs 230). All figures are accurate.",
          cc: "'In contrast' opens the second body paragraph because the two declining/rising lines are the contrast to full-time's steady growth. Within it, 'followed the reverse trend', 'Its growth', 'Five years later' carry the reader smoothly.",
          lr: "Natural range: 'made up the largest group', 'swapped positions', 'outnumbered', 'levelled off somewhat', 'an increase of roughly a quarter'. Every word is chosen for precision, not to look impressive.",
          gra: "Non-defining relative clause ('Online study, which attracted a mere 15,000 students in 2005, followed…'), noun phrase in apposition ('an increase of roughly a quarter'), and a relative 'after which' clause. All punctuated correctly.",
        },
      },
    ],
  },
  {
    id: "t1-line-07",
    task: 1,
    type: "line",
    topic: "cities",
    title: "How people travel in a city",
    prompt: "The graph below shows the number of passenger journeys made by four types of transport in a European city between 2000 and 2025.",
    visuals: [
      {
        kind: "line",
        title: "Passenger journeys per year by type of transport",
        unit: "millions of journeys",
        x: ["2000", "2005", "2010", "2015", "2020", "2025"],
        series: [
          { name: "Car", values: [410, 440, 450, 420, 380, 340] },
          { name: "Bus", values: [220, 230, 250, 260, 240, 230] },
          { name: "Metro", values: [0, 0, 60, 150, 210, 290] },
          { name: "Bicycle", values: [30, 25, 28, 45, 80, 110] },
        ],
      },
    ],
    plan: {
      thinking: [
        "The metro shows 0 in 2000 and 2005, so it did not exist yet: say it 'opened' between 2005 and 2010.",
        "Car is still the largest at the end, but it peaked in 2010 and then fell. Metro and bicycle grew fast.",
        "Bus rose and fell back to roughly where it started.",
      ],
      thesis: "Car journeys peaked in 2010 and then declined but remained the most common, while the new metro and cycling grew rapidly; bus use changed little overall.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["passenger journeys → 'trips', four modes, European city, 2000–2025"] },
        { role: "Overview", idea: "Car still first but falling; metro and bike rising.", develop: ["Car peaked then fell, still highest.", "Metro and cycling grew most."] },
        { role: "Body 1", idea: "The older modes: car and bus.", develop: ["Car 410m → 450m (2010) → 340m.", "Bus 220m → 260m (2015) → 230m."] },
        { role: "Body 2", idea: "The growing modes: metro and bicycle.", develop: ["Metro opened after 2005: 60m (2010) → 290m, overtaking the bus by 2015.", "Bicycle dipped to 25m then rose to 110m."] },
      ],
      language: ["passenger journeys / trips", "the metro opened", "peaked at", "fell back to", "overtook", "the most widely used"],
    },
    samples: [
      {
        approach: "Established modes, then growing modes",
        text: `The line graph shows the number of passenger journeys made by car, bus, metro and bicycle in a European city over a twenty-five-year period from 2000 to 2025.

Overall, the car remained the most widely used form of transport, although car journeys peaked in 2010 and then declined. The most notable growth was in metro and bicycle travel, while bus use was relatively stable.

Car journeys rose from 410 million in 2000 to a peak of 450 million in 2010, before falling continuously to 340 million by 2025. Bus travel followed a gentler curve, increasing from 220 million journeys to 260 million in 2015 and then returning almost to its original level, at 230 million.

The metro, which opened between 2005 and 2010, grew extremely quickly. It carried 60 million passengers in 2010, and this figure almost quintupled to 290 million by 2025, overtaking the bus in 2015. Cycling also became far more popular: after a slight dip to 25 million journeys in 2005, the number of bicycle trips nearly quadrupled, from 28 million in 2010 to 110 million at the end of the period.`,
        notes: {
          ta: "The writer correctly interprets the zero values as the metro not yet existing ('which opened between 2005 and 2010'), a key feature many candidates miss. The overview balances the car's continued lead with its decline.",
          cc: "Grouping by 'established' vs 'growing' modes gives each paragraph a single focus. The colon in 'Cycling also became far more popular:' introduces the evidence for that claim, a clean, unforced link.",
          lr: "Precise number words ('almost quintupled', 'nearly quadrupled'), transport collocations ('carried 60 million passengers', 'bicycle trips', 'the most widely used form of transport'), and 'followed a gentler curve'.",
          gra: "Range and accuracy: non-defining relative clause, 'before falling continuously', participle 'overtaking the bus', and a time phrase fronted for emphasis ('after a slight dip to 25 million journeys in 2005,').",
        },
      },
      {
        approach: "The shift away from the car",
        text: `The graph compares how many journeys people made using four different modes of transport in a European city between 2000 and 2025.

The main trend is a gradual shift away from car travel towards public transport and cycling, especially after 2010. Even so, more journeys were still made by car than by any other means at the end of the period.

During the first decade, car use increased slightly from 410 million to 450 million journeys, and bus journeys also rose modestly to 250 million. Cycling was the least common option at this time, with fewer than 30 million trips a year, and the city had no metro until after 2005.

From 2010 onwards, however, the pattern changed significantly. Car journeys fell by over 100 million to 340 million, while the newly opened metro expanded rapidly from 60 million to 290 million journeys, overtaking the bus by 2015 and coming within 50 million journeys of the car by 2025. Bicycle use also took off, reaching 110 million trips, nearly four times its 2010 level. Bus travel, in contrast, peaked at 260 million in 2015 and then fell back slightly to 230 million.`,
        notes: {
          ta: "Frames the whole report around the most meaningful key feature, the shift away from the car, then proves it with a before/after structure. 'Coming within 50 million journeys of the car' (290 vs 340) is an accurate and insightful comparison.",
          cc: "'From 2010 onwards, however, the pattern changed significantly' marks the turning point and divides the data in a way that mirrors the overview. Each sentence in the final paragraph adds one mode, with contrast ('in contrast') reserved for the one that behaved differently.",
          lr: "Natural, varied phrasing: 'a gradual shift away from', 'by any other means', 'took off', 'the newly opened metro', 'fell back slightly'. No word is repeated mechanically.",
          gra: "Accurate complex sentences with multiple participle clauses ('overtaking… and coming within…'), comparatives ('more journeys… than by any other means'), and correct prepositions with numbers ('fell by over 100 million to 340 million').",
        },
      },
    ],
  },
  {
    id: "t1-line-08",
    task: 1,
    type: "line",
    topic: "work",
    title: "Unemployment rates in four countries",
    prompt: "The graph below shows unemployment rates in four countries between 2006 and 2018.",
    visuals: [
      {
        kind: "line",
        title: "Unemployment rate, 2006–2018",
        unit: "% of the labour force",
        x: ["2006", "2008", "2010", "2012", "2014", "2016", "2018"],
        series: [
          { name: "Spain", values: [8.5, 11.3, 19.9, 24.8, 24.4, 19.6, 15.3] },
          { name: "USA", values: [4.6, 5.8, 9.6, 8.1, 6.2, 4.9, 3.9] },
          { name: "Germany", values: [10.1, 7.4, 7.0, 5.4, 5.0, 4.1, 3.4] },
          { name: "Japan", values: [4.1, 4.0, 5.1, 4.3, 3.6, 3.1, 2.4] },
        ],
        yMax: 30,
      },
    ],
    plan: {
      thinking: [
        "Spain is the outlier: unemployment almost tripled, peaked around a quarter of the workforce, and stayed high.",
        "Germany is the opposite: it started highest of the three others but fell almost every period.",
        "USA and Japan: a rise to 2010, then recovery to lower levels than at the start.",
        "Decimal values: round sensibly ('almost 25%') but be accurate.",
      ],
      thesis: "Spain's unemployment rose dramatically and remained by far the highest, whereas the other three countries ended with lower rates than they started with, Germany's falling almost continuously.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["'unemployment rates' → 'the proportion of the workforce without a job'"] },
        { role: "Overview", idea: "Spain the outlier; others ended lower.", develop: ["Spain much higher.", "Three others below starting point by 2018; Germany steadiest fall."] },
        { role: "Body 1", idea: "Spain.", develop: ["8.5% → 24.8% (2012), almost a quarter, then down to 15.3%, still almost double its 2006 rate."] },
        { role: "Body 2", idea: "The other three.", develop: ["USA 4.6% → 9.6% (2010) → 3.9%.", "Japan 4.1% → 5.1% (2010) → 2.4% (lowest).", "Germany 10.1% → 3.4%, the only steady fall."] },
      ],
      language: ["the labour force / workforce", "almost tripled", "peaked at almost a quarter", "recover", "an outlier", "fall back below its starting point"],
    },
    samples: [
      {
        approach: "The outlier, then the rest",
        text: `The line graph compares the proportion of the labour force who were unemployed in Spain, the USA, Germany and Japan every two years from 2006 to 2018.

Overall, Spain stands out as the exception: its unemployment rate rose dramatically and remained by far the highest of the four countries. In contrast, the other three nations all finished the period with lower unemployment than they had started with, and Germany was the only country where the rate fell almost continuously.

In 2006, 8.5% of Spain's workforce had no job, a figure that almost tripled to 24.8% in 2012, meaning that nearly a quarter of potential workers were unemployed. Although the rate then declined, it was still 15.3% in 2018, almost double its initial level.

The USA and Japan followed a similar pattern on a much smaller scale. American unemployment more than doubled from 4.6% to a peak of 9.6% in 2010, while the Japanese rate rose only slightly to 5.1%, after which both fell steadily to finish at 3.9% and 2.4% respectively. Germany, meanwhile, began with the second-highest rate, at 10.1%, but this fell at every interval to just 3.4%, leaving it lower than the American rate.`,
        notes: {
          ta: "The overview immediately identifies the outlier (Spain) and the general pattern for the others, including the subtle feature that Germany fell almost continuously. Interpretations ('nearly a quarter of potential workers', 'almost double its initial level') are accurate.",
          cc: "Spain gets its own paragraph because it is the main story; the second body paragraph moves from the similar pair (USA, Japan) to the different one (Germany) with 'meanwhile'. 'after which both fell' joins two countries in one clause, a skilful use of reference.",
          lr: "Exact labour-market vocabulary ('labour force', 'workforce', 'potential workers') and data language ('stands out as the exception', 'on a much smaller scale', 'at every interval').",
          gra: "Wide range: comparative clause 'lower unemployment than they had started with', result participle 'meaning that…', concession 'Although the rate then declined', and 'after which both fell steadily'. No errors, including with decimals and percentages.",
        },
      },
      {
        approach: "Three phases over time",
        text: `The graph shows how unemployment rates changed in four countries over a twelve-year period beginning in 2006.

It is evident that the rates moved in broadly similar directions in Spain, the USA and Japan, rising until around 2010 or 2012 and then falling, while Germany saw an almost uninterrupted decline. Spain, however, experienced a far more severe rise than any other country and had the highest rate in every year after 2006.

At the start of the period, Germany's unemployment rate (10.1%) was actually higher than Spain's (8.5%), while the figures for the USA and Japan were much lower, at under 5%. Over the next four to six years, joblessness increased sharply in Spain, peaking at 24.8% in 2012, and in the USA, which reached 9.6% in 2010. Japan recorded only a small rise, to 5.1%.

In the second half of the period, unemployment fell in all four countries. By 2018, the rates in the USA, Germany and Japan had dropped to between 2.4% and 3.9%, all below their 2006 levels. Spain's rate also decreased considerably, but at 15.3% it remained around four to six times higher than those of the other countries.`,
        notes: {
          ta: "Notices an important detail many writers miss: Germany's rate was higher than Spain's in 2006. The final comparison ('around four to six times higher': 15.3 vs 3.9 to 2.4) is calculated correctly and shows the scale of Spain's problem.",
          cc: "A clear time-based structure (start → rise → fall) announced in the overview. Within paragraphs, ideas are linked by reference ('which reached 9.6%', 'those of the other countries') rather than by stacked connectors.",
          lr: "'Joblessness', 'an almost uninterrupted decline', 'far more severe', 'peaking at' and 'dropped to between 2.4% and 3.9%' show a flexible, precise range used naturally.",
          gra: "Past perfect for a state reached by 2018 ('had dropped'), correct comparison of possessives ('Germany's… was higher than Spain's'), and a non-defining relative clause attached to a coordinated noun ('and in the USA, which reached…'). Error-free.",
        },
      },
    ],
  },
  {
    id: "t1-line-09",
    task: 1,
    type: "line",
    topic: "society",
    title: "Ageing populations (with projections)",
    prompt: "The graph below shows the proportion of the population aged 65 and over in four countries between 1960 and 2020, with projections to 2060.",
    visuals: [
      {
        kind: "line",
        title: "Population aged 65 and over (2040 and 2060 are projections)",
        unit: "% of total population",
        x: ["1960", "1980", "2000", "2020", "2040*", "2060*"],
        series: [
          { name: "Japan", values: [5.7, 9.1, 17.4, 28.6, 35.3, 37.9] },
          { name: "Italy", values: [9.5, 13.1, 18.1, 23.3, 31.0, 33.5] },
          { name: "USA", values: [9.2, 11.3, 12.4, 16.6, 21.6, 23.5] },
          { name: "Vietnam", values: [4.8, 5.0, 6.4, 7.9, 15.4, 23.0] },
        ],
        yMax: 40,
      },
    ],
    plan: {
      thinking: [
        "Two time frames: past (1960–2020, past simple) and projections (2040–2060, future forms: 'is expected to', 'is projected to', 'will have').",
        "Japan: lowest-but-one in 1960 → highest from 2000, a dramatic change.",
        "Vietnam: almost flat until 2020, then projected to triple by 2060 to the same level as the USA.",
      ],
      thesis: "The share of older people has risen in all four countries and is projected to keep rising; Japan moved from one of the youngest to the oldest population, and Vietnam is expected to age fastest in the future.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase + mention projections.", develop: ["aged 65 and over → 'older people', 'senior citizens'"] },
        { role: "Overview", idea: "Universal ageing; Japan highest; Vietnam's future surge.", develop: ["All increasing, projected to continue.", "Japan oldest from 2000.", "Vietnam: slow, then fastest."] },
        { role: "Body 1", idea: "The past: 1960–2020.", develop: ["Japan 5.7% → 28.6%.", "Italy 9.5% → 23.3%; USA 9.2% → 16.6%.", "Vietnam 4.8% → 7.9%."] },
        { role: "Body 2", idea: "The projections: 2040–2060.", develop: ["Japan 37.9% (almost two in five).", "Italy 33.5%.", "USA and Vietnam converge at about 23%."] },
      ],
      language: ["is projected to / is expected to", "the elderly population", "an ageing society", "converge", "almost two in five", "remain relatively stable"],
    },
    samples: [
      {
        approach: "Past, then future",
        text: `The line graph shows the percentage of people aged 65 or over in the populations of Japan, Italy, the USA and Vietnam from 1960 to 2020, together with projections for 2040 and 2060.

Overall, the proportion of older people has increased in all four countries and is expected to continue rising until 2060. Japan has undergone the most dramatic change, becoming the country with the oldest population, while Vietnam, despite ageing slowly in the past, is projected to see the fastest growth in the coming decades.

In 1960, Italy and the USA had the largest shares of over-65s, at just over 9%, whereas the figures for Japan and Vietnam were roughly 5%. Over the following sixty years, Japan's elderly population grew rapidly, reaching 17.4% in 2000, only just below Italy, and 28.6% in 2020, by which time it was clearly the oldest of the four. Italy's share also rose considerably, to 23.3%, but the increase was more moderate in the USA (16.6%) and very slight in Vietnam (7.9%).

Looking ahead, Japan's figure is predicted to climb to almost 38% by 2060, meaning that nearly two in five Japanese people will be 65 or older, and Italy's to reach 33.5%. The most striking projected change is in Vietnam, where the share of older people is expected to almost triple to 23%, catching up with the USA (23.5%).`,
        notes: {
          ta: "Handles the two time frames correctly and identifies the three key features: universal ageing, Japan's dramatic rise to first place, and Vietnam's projected surge. 'Catching up with the USA' accurately compares 23% and 23.5%.",
          cc: "'Looking ahead' is a natural transition from past to future, much smoother than 'In terms of the future'. Ellipsis ('and Italy's to reach 33.5%') avoids repetition while staying perfectly clear.",
          lr: "Precise demographic vocabulary ('over-65s', 'elderly population', 'undergone the most dramatic change', 'ageing slowly') and varied future verbs ('is expected to', 'is predicted to', 'is projected to').",
          gra: "Accurate tense shifts: present perfect for a change up to now ('has undergone'), past simple for the data, future forms for the projections, and 'will be' in the inference. Includes a non-defining relative clause and two participle clauses.",
        },
      },
      {
        approach: "Country groups across the whole period",
        text: `The graph illustrates how the share of the population aged 65 and above changed in four countries between 1960 and 2020, and how it is forecast to change by 2060.

It is clear that all four populations are ageing and will continue to do so. The most significant developments are Japan's rise from one of the youngest populations to the oldest, and the expected rapid ageing of Vietnam after 2020.

Japan and Italy have followed and are projected to follow similar upward paths, although Japan's has been steeper. Japan's share of over-65s, at 5.7% in 1960, overtook Italy's shortly after 2000 and stood at 28.6% in 2020, compared with 23.3% in Italy. By 2060, these figures are forecast to rise to 37.9% and 33.5% respectively, though growth is expected to slow after 2040.

The USA and Vietnam, by contrast, have so far aged more gradually. The American proportion rose by just over seven percentage points between 1960 and 2020, to 16.6%, while Vietnam's increased by only three points, to 7.9%. In the future, however, Vietnam's older population is projected to grow much faster than that of the USA, almost doubling to 15.4% by 2040 and reaching 23% by 2060, almost the same as the American figure of 23.5%.`,
        notes: {
          ta: "Groups the countries by pattern across past and future, which is an efficient way to cover all the key features. Calculations ('just over seven percentage points', 'only three points', 'doubling to 15.4%') are accurate, and the slowdown after 2040 is noticed.",
          cc: "'Japan and Italy… The USA and Vietnam, by contrast…' gives two parallel paragraphs. Substitution ('Japan's has been steeper', 'that of the USA', 'these figures') shows skilled cohesion that never draws attention to itself.",
          lr: "'Forecast', 'projected', 'expected' are used with exact meaning; 'aged more gradually', 'so far', 'overtook Italy's shortly after 2000' are natural and precise.",
          gra: "Sophisticated structure 'have followed and are projected to follow' (two verb forms sharing one object), concessive 'though', and correct present perfect for change up to the present. Full control throughout.",
        },
      },
    ],
  },
  {
    id: "t1-line-10",
    task: 1,
    type: "line",
    topic: "media",
    title: "Sales of print books, e-books and audiobooks",
    prompt: "The graph below shows sales of printed books, e-books and audiobooks in one country between 2010 and 2025.",
    visuals: [
      {
        kind: "line",
        title: "Book sales by format, 2010–2025",
        unit: "millions of units sold",
        x: ["2010", "2013", "2016", "2019", "2022", "2025"],
        series: [
          { name: "Printed books", values: [300, 265, 240, 235, 245, 240] },
          { name: "E-books", values: [10, 85, 110, 100, 90, 85] },
          { name: "Audiobooks", values: [2, 5, 12, 30, 62, 95] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Printed books always far ahead, but fell and then levelled off: 'stabilised'.",
        "E-books: a boom then a slow decline (peak 2016).",
        "Audiobooks: slow start, then exponential growth; overtook e-books between 2022 and 2025.",
      ],
      thesis: "Printed books remained by far the best-selling format despite an early fall; e-books boomed and then declined, while audiobooks grew steadily to overtake e-books.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["sales → 'units sold', three formats, 2010–2025"] },
        { role: "Overview", idea: "Print dominant; e-book rise-and-fall; audiobook surge.", develop: ["Print far ahead throughout.", "Audiobooks overtook e-books by 2025."] },
        { role: "Body 1", idea: "Print.", develop: ["300m → 240m (2016), then stable around 235–245m."] },
        { role: "Body 2", idea: "Digital formats.", develop: ["E-books 10m → 110m (2016) → 85m.", "Audiobooks 2m → 95m; fastest after 2016; overtook e-books."] },
      ],
      language: ["best-selling format", "stabilise / level off", "a boom", "exponential growth", "overtake", "units sold"],
    },
    samples: [
      {
        approach: "Print, then the two digital formats",
        text: `The line graph illustrates the number of printed books, e-books and audiobooks sold in a country between 2010 and 2025.

Overall, printed books remained by far the best-selling format throughout the period, despite a fall in the early years. E-book sales rose rapidly and then gradually declined, whereas audiobooks grew from a very low base to overtake e-books by the end of the period.

In 2010, 300 million printed books were sold, but this figure dropped by 60 million over the next six years. After 2016, however, print sales stabilised, fluctuating between 235 and 245 million units and finishing at 240 million.

The two digital formats followed contrasting paths. E-books experienced a boom between 2010 and 2016, with sales soaring elevenfold from 10 million to a peak of 110 million, before falling back steadily to 85 million in 2025. Audiobooks, by contrast, were barely sold at the start of the period, at just 2 million units. Their growth was slow until 2016 but then accelerated markedly: sales more than doubled in each of the next two three-year periods, reaching 62 million in 2022 and 95 million in 2025, which meant that audiobooks had overtaken e-books.`,
        notes: {
          ta: "Every key feature is covered with accurate support: print's fall then stability, the e-book boom and decline ('elevenfold' from 10 to 110), audiobooks' acceleration and overtaking. The writer does not speculate about why, which is correct for Task 1.",
          cc: "'The two digital formats followed contrasting paths' is a topic sentence that sets up the whole paragraph. The contrast is then delivered with 'by contrast', while 'which meant that…' makes the consequence clear without a new sentence.",
          lr: "Precise and less common items: 'a very low base', 'stabilised', 'fluctuating between', 'soaring elevenfold', 'barely sold', 'accelerated markedly'. Each verb matches the size of the change.",
          gra: "Varied structures: 'despite a fall', 'with sales soaring…' (with + noun + -ing), 'before falling back', a colon introducing evidence, and past perfect in the result clause. All accurate.",
        },
      },
      {
        approach: "Rise and fall of the market leader positions",
        text: `The graph compares sales of three book formats, namely printed books, e-books and audiobooks, in a single country at three-year intervals from 2010 to 2025.

It is clear that, although printed books dominated the market throughout, the digital market changed considerably. E-books enjoyed early popularity before losing ground, while audiobooks, initially almost non-existent, became the second most popular format by 2025.

Printed books accounted for 300 million sales in 2010, roughly thirty times the number of e-books sold. Over the next six years, print sales fell by a fifth to 240 million, while e-book sales rose more than tenfold, peaking at 110 million in 2016. During the same period, audiobooks remained a niche product, with annual sales increasing only from 2 million to 12 million.

From 2016 to 2025, the situation was largely reversed. Print sales levelled off at around 240 million, and e-book sales slowly decreased by 25 million. Audiobooks, on the other hand, expanded at a remarkable rate, more than doubling between 2019 and 2022 alone, from 30 million to 62 million. By 2025, 95 million audiobooks were sold, 10 million more than e-books, although this was still only around 40% of print sales.`,
        notes: {
          ta: "A time-based approach with accurate, well-chosen comparisons: 'roughly thirty times the number of e-books' (300 vs 10), 'fell by a fifth' (300 → 240), '10 million more than e-books' and 'around 40% of print sales' (95 vs 240). These show real analysis of the key relationships.",
          cc: "Two clearly divided periods (2010–2016 and 2016–2025) with 'the situation was largely reversed' as the turning point. 'During the same period' and 'On the other hand' are used precisely, not as decoration.",
          lr: "Topic-appropriate business vocabulary: 'dominated the market', 'losing ground', 'a niche product', 'expanded at a remarkable rate', 'accounted for'.",
          gra: "Complex sentences with embedded participle phrases ('audiobooks, initially almost non-existent, became…'), correct use of 'by' for size of change, and a final concessive clause. No errors.",
        },
      },
    ],
  },
];
