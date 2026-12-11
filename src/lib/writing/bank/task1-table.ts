import type { Task1Prompt } from "../types";

export const TASK1_TABLE: Task1Prompt[] = [
  {
    id: "t1-table-01",
    task: 1,
    type: "table",
    topic: "cities",
    title: "Metro systems in six Asian cities",
    prompt: "The table below gives information about the metro (underground railway) systems in six Asian cities.",
    visuals: [
      {
        kind: "table",
        title: "Metro systems in six Asian cities (approximate figures)",
        columns: ["City", "Year opened", "Length of network (km)", "Passengers per year (millions)"],
        rows: [
          ["Tokyo", 1927, 304, 3500],
          ["Seoul", 1974, 330, 2700],
          ["Shanghai", 1993, 800, 3600],
          ["Singapore", 1987, 230, 1100],
          ["Hanoi", 2021, 21, 25],
          ["Ho Chi Minh City", 2024, 20, 20],
        ],
        note: "Figures are rounded and simplified for practice.",
      },
    ],
    plan: {
      thinking: [
        "Three columns: age, size and use. Read down each column and across each row.",
        "Oldest: Tokyo (1927). Largest network: Shanghai (800 km). Most passengers: Shanghai, closely followed by Tokyo.",
        "Hanoi and Ho Chi Minh City are new, tiny and carry very few passengers: a clear separate group.",
        "Interesting relationship: Tokyo carries almost as many people as Shanghai on well under half the length of track.",
      ],
      thesis: "The four older systems are far larger and busier than the two new Vietnamese metros, with Shanghai having the longest network and the most passengers.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["gives information about → 'compares… in terms of their age, length and passenger numbers'"] },
        { role: "Overview", idea: "Established vs new systems.", develop: ["Shanghai biggest and busiest.", "Vietnamese metros new and small."] },
        { role: "Body 1", idea: "The four established systems.", develop: ["Tokyo oldest (1927), 304 km, 3.5bn.", "Shanghai 1993, 800 km, 3.6bn.", "Seoul 330 km, 2.7bn; Singapore 230 km, 1.1bn."] },
        { role: "Body 2", idea: "The two newest systems.", develop: ["Hanoi 2021, 21 km, 25m.", "HCMC 2024, 20 km, 20m."] },
      ],
      language: ["in terms of", "the oldest / the most recent", "network", "billion passengers", "by far the most extensive", "carry"],
    },
    samples: [
      {
        approach: "Established systems, then new systems",
        text: `The table compares the metro systems of six Asian cities in terms of when they opened, the length of their networks and the number of passengers they carry each year.

Overall, the four long-established systems in Tokyo, Seoul, Shanghai and Singapore are much larger and busier than the two very recent metros in Vietnam. Shanghai has by far the most extensive network and also carries the most passengers, although Tokyo, the oldest system, is almost as busy.

Tokyo's metro opened in 1927, nearly half a century before any of the others, and its 304-kilometre network now carries around 3.5 billion passengers a year. Shanghai's system, which opened much later in 1993, is more than twice as long, at 800 kilometres, but serves only slightly more passengers, at 3.6 billion. Seoul's metro, dating from 1974, has a network of 330 kilometres and 2.7 billion passengers, while Singapore's, opened in 1987, is the smallest of these four, at 230 kilometres and 1.1 billion passengers.

The two Vietnamese systems are in a different category. Hanoi's metro opened in 2021 and Ho Chi Minh City's in 2024, and each has only around 20 kilometres of track. As a result, they carry relatively few passengers: 25 million and 20 million a year respectively, less than one per cent of the figure for Tokyo.`,
        notes: {
          ta: "Selects and compares rather than reciting the table. Key relationships are highlighted accurately: Tokyo opened 'nearly half a century before any of the others' (1927 vs 1974), and Shanghai is 'more than twice as long' as Tokyo but only slightly busier. The overview groups the six cities logically.",
          cc: "Two clear groups. 'The two Vietnamese systems are in a different category' signals the shift without a mechanical linker. Possessive substitution ('Seoul's metro…, while Singapore's…', 'Ho Chi Minh City's in 2024') avoids repetition.",
          lr: "'Long-established', 'by far the most extensive network', 'serves', 'dating from', 'in a different category' show precise, natural vocabulary for comparing systems.",
          gra: "Present simple for current figures and past simple for opening dates, used consistently. Non-defining relative clauses, participle phrases ('dating from 1974', 'opened in 1987') and compound adjectives ('304-kilometre network') are all accurate.",
        },
      },
      {
        approach: "Column by column",
        text: `The table provides data about the metro systems of Tokyo, Seoul, Shanghai, Singapore, Hanoi and Ho Chi Minh City, showing the year in which each opened, the length of its route network and its annual passenger numbers.

It is clear that there is a huge gap between the older metros and the two in Vietnam, which opened only in the 2020s and remain very small. Among the larger systems, Shanghai's stands out for both its size and its passenger numbers, despite being younger than those of Tokyo, Seoul and Singapore.

In terms of age, the Tokyo metro is by far the oldest, having opened in 1927. Seoul followed in 1974, Singapore in 1987 and Shanghai in 1993, while the Hanoi and Ho Chi Minh City systems began operating only in 2021 and 2024.

The networks vary even more in length and usage. Shanghai's 800 kilometres of track are well over twice the length of the next largest networks, Seoul (330 km) and Tokyo (304 km), and Singapore's measures 230 km. By contrast, the two Vietnamese systems are each about 20 km long. Passenger numbers follow a similar pattern: Shanghai and Tokyo each carry around 3.5 billion people a year, Seoul 2.7 billion and Singapore 1.1 billion, compared with just 25 million in Hanoi and 20 million in Ho Chi Minh City.`,
        notes: {
          ta: "A column-by-column approach that still compares across rows. The overview captures the two key features (the gap between old and new systems; Shanghai's size despite its age), and every figure is reported accurately.",
          cc: "'In terms of age' and 'The networks vary even more in length and usage' introduce each paragraph's single focus. 'Passenger numbers follow a similar pattern:' links the final data set back to the one just described.",
          lr: "'Stands out for', 'began operating', 'route network', 'annual passenger numbers', 'well over twice the length' are precise and less common.",
          gra: "Perfect participle ('having opened in 1927'), 'despite being younger than those of…', ellipsis in a series ('Seoul followed in 1974, Singapore in 1987…'), and a colon introducing a list. Full control.",
        },
      },
    ],
  },
  {
    id: "t1-table-02",
    task: 1,
    type: "table",
    topic: "work",
    title: "How households spend their budgets",
    prompt: "The table below shows the percentage of household spending on food and drink, housing and leisure in five countries.",
    visuals: [
      {
        kind: "table",
        title: "Share of household spending by category",
        columns: ["Country", "Food & drink (%)", "Housing (%)", "Leisure (%)"],
        rows: [
          ["Vietnam", 35, 18, 6],
          ["India", 32, 16, 5],
          ["Japan", 16, 25, 10],
          ["Germany", 12, 27, 11],
          ["USA", 9, 33, 10],
        ],
      },
    ],
    plan: {
      thinking: [
        "Two groups: Vietnam and India spend most on food; Japan, Germany and the USA spend most on housing.",
        "Leisure is the smallest share everywhere but is twice as high in the three richer countries.",
        "Extreme pair: food in Vietnam 35% vs USA 9% (almost four times).",
      ],
      thesis: "Households in Vietnam and India spent the largest share of their budgets on food, whereas housing was the biggest expense in Japan, Germany and the USA; leisure was the smallest category everywhere.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["percentage of household spending → 'how households divided their spending'"] },
        { role: "Overview", idea: "Two patterns + leisure smallest.", develop: ["Food first in Vietnam/India.", "Housing first in Japan/Germany/USA."] },
        { role: "Body 1", idea: "Food and drink.", develop: ["Vietnam 35%, India 32%.", "Japan 16%, Germany 12%, USA 9%."] },
        { role: "Body 2", idea: "Housing and leisure.", develop: ["USA 33%, Germany 27%, Japan 25% vs 16–18%.", "Leisure 10–11% vs 5–6%."] },
      ],
      language: ["devote a share of the budget to", "the biggest expense", "almost four times as high", "roughly double", "by contrast"],
    },
    samples: [
      {
        approach: "Category by category",
        text: `The table compares the proportions of household spending that went on food and drink, housing and leisure in Vietnam, India, Japan, Germany and the USA.

Overall, there were two distinct spending patterns. Households in Vietnam and India devoted the largest share of their budgets to food and drink, whereas in Japan, Germany and the USA housing was the biggest expense. In all five countries, leisure accounted for the smallest share of the three categories.

Spending on food and drink varied enormously. It made up over a third of household spending in Vietnam (35%) and almost as much in India (32%), but only 16% in Japan and 12% in Germany. American households spent the lowest proportion on food, at just 9%, which was about a quarter of the Vietnamese figure.

The pattern for housing was almost the reverse. The USA had the highest share, at a third of the budget, followed by Germany (27%) and Japan (25%), while Vietnam and India spent considerably less, at 18% and 16% respectively. Leisure spending was relatively low everywhere, but it was roughly twice as high in Japan, Germany and the USA, at 10% to 11%, as in Vietnam and India, at 5% to 6%.`,
        notes: {
          ta: "The overview identifies two patterns and a feature common to all countries. Comparisons such as 'about a quarter of the Vietnamese figure' (9% vs 35%) and 'roughly twice as high' (10–11% vs 5–6%) show analysis rather than listing.",
          cc: "'The pattern for housing was almost the reverse.' connects the two body paragraphs through meaning. Each paragraph moves from highest to lowest values, so the reader always knows where they are.",
          lr: "'Devoted the largest share of their budgets to', 'distinct spending patterns', 'went on', 'varied enormously' are idiomatic and precise.",
          gra: "Consistent past simple, comparative structures with 'as… as' and 'twice as high… as', relative clause 'which was about a quarter of…', and accurate punctuation of figures and ranges.",
        },
      },
      {
        approach: "Country groups",
        text: `The table shows what percentage of their spending households in five countries allocated to three categories: food and drink, housing, and leisure.

It is evident that the countries fall into two groups. In the two lower-income Asian economies, Vietnam and India, food and drink took the largest share of household budgets, while in Japan, Germany and the USA it was housing. Leisure was the smallest category in every country.

In Vietnam and India, food and drink accounted for roughly a third of spending, at 35% and 32%, roughly twice the share spent on housing (18% and 16%). Leisure made up only a small fraction of their budgets, at 6% and 5%.

The three high-income countries showed the opposite priorities. Housing absorbed between a quarter and a third of household spending, ranging from 25% in Japan to 33% in the USA, while the share spent on food was much lower, from 16% in Japan down to just 9% in the USA. These households also devoted a larger proportion of their budgets to leisure than those in Vietnam and India, with figures of 10% in Japan and the USA and 11% in Germany.`,
        notes: {
          ta: "Groups countries to show the key contrast clearly. Describing Vietnam and India as 'lower-income Asian economies' is a reasonable label rather than an outside explanation, and all data are accurate.",
          cc: "'The three high-income countries showed the opposite priorities' links the paragraphs by contrast in meaning. Reference ('These households', 'those in Vietnam and India') is precise.",
          lr: "'Allocated to', 'absorbed', 'opposite priorities', 'a small fraction' are sophisticated and natural.",
          gra: "Accurate cleft-like ellipsis ('while in Japan, Germany and the USA it was housing'), participle phrases ('ranging from… to…'), and comparisons ('a larger proportion… than those in…').",
        },
      },
    ],
  },
  {
    id: "t1-table-03",
    task: 1,
    type: "table",
    topic: "health",
    title: "Health spending and life expectancy",
    prompt: "The table below shows health spending per person and life expectancy at birth in six countries.",
    visuals: [
      {
        kind: "table",
        title: "Health spending and life expectancy (approximate, early 2020s)",
        columns: ["Country", "Health spending per person (US$)", "Life expectancy (years)"],
        rows: [
          ["USA", 12500, 78.5],
          ["Switzerland", 9000, 84.0],
          ["UK", 5100, 81.5],
          ["Japan", 4700, 84.5],
          ["Cuba", 1000, 78.0],
          ["Vietnam", 180, 74.5],
        ],
        note: "Figures are rounded and simplified for practice.",
      },
    ],
    plan: {
      thinking: [
        "Look for the relationship between the two columns, and for where it breaks.",
        "Generally, more spending goes with longer lives, BUT the USA spends most and has one of the lowest life expectancies.",
        "Japan: highest life expectancy with less than 40% of US spending. Cuba: same life expectancy as the USA at 8% of the cost.",
      ],
      thesis: "Higher spending did not always mean longer lives: the USA spent by far the most but had a lower life expectancy than Japan, Switzerland and the UK.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["health spending per person → 'how much was spent on healthcare for each citizen'"] },
        { role: "Overview", idea: "No simple link; the USA is the outlier.", develop: ["Spending varied enormously.", "USA highest spending, not longest life."] },
        { role: "Body 1", idea: "High spenders.", develop: ["USA $12,500 / 78.5.", "Switzerland $9,000 / 84.", "UK $5,100 / 81.5; Japan $4,700 / 84.5 (highest)."] },
        { role: "Body 2", idea: "Low spenders.", develop: ["Cuba $1,000 / 78 (almost the USA).", "Vietnam $180 / 74.5 (lowest on both)."] },
      ],
      language: ["per capita", "life expectancy at birth", "does not necessarily", "outlier", "a fraction of the cost", "comparable to"],
    },
    samples: [
      {
        approach: "High spenders, then low spenders",
        text: `The table compares how much six countries spent on healthcare per person and how long their citizens could expect to live from birth.

Overall, the figures suggest that higher health spending does not necessarily lead to a longer life. Spending per person varied enormously, but life expectancy differed by only ten years, and the country that spent the most, the USA, had one of the lower life expectancies.

The USA spent around $12,500 per person on health, far more than any other country, yet its life expectancy was 78.5 years. Switzerland spent considerably less, at $9,000, but its citizens lived five and a half years longer on average, to 84. The UK and Japan both spent around $5,000 per person, roughly 40% of the American figure, and achieved life expectancies of 81.5 and 84.5 years respectively, the latter being the highest in the table.

At the other end of the scale, Cuba spent only $1,000 per person, less than a tenth of the US figure, but had almost the same life expectancy, at 78 years. Vietnam's spending was by far the lowest, at just $180 per person, and its people had the shortest life expectancy, at 74.5 years, only four years below that of the USA.`,
        notes: {
          ta: "Goes beyond listing to identify the relationship (and its exceptions) between the two columns, which is the real key feature of this table. All comparisons ('roughly 40%', 'less than a tenth', 'only four years below') are accurate, and the cautious 'the figures suggest' avoids over-claiming.",
          cc: "High spenders, then 'At the other end of the scale', a natural transition. 'yet' and 'but' are placed exactly where the data contradict expectations, so the logic of the argument is very clear.",
          lr: "'Does not necessarily lead to', 'could expect to live', 'the latter', 'at the other end of the scale' are sophisticated and precise. Money and age are expressed in varied ways.",
          gra: "Absolute phrase ('the latter being the highest in the table'), comparatives with quantities, contrastive 'yet', and appositive phrases. Every sentence is error-free.",
        },
      },
      {
        approach: "Longest-living countries first",
        text: `The table gives figures for annual health spending per person and average life expectancy at birth in the USA, Switzerland, the UK, Japan, Cuba and Vietnam.

The most striking feature is that the country with the highest spending did not have the longest-living population. The USA spent over twice as much per person as Japan, for example, yet Japanese people could expect to live six years longer. In general, however, the two countries with the lowest spending also had the lowest life expectancies.

Japan and Switzerland had the longest life expectancies, at 84.5 and 84 years respectively. Their spending, however, was very different: Switzerland spent $9,000 per person, almost twice Japan's $4,700. The UK, with a similar level of spending to Japan ($5,100), had a slightly lower life expectancy of 81.5 years.

The remaining three countries all had life expectancies below 80. The USA, at 78.5 years, was in this group despite spending around $12,500 per person, the most by a wide margin. Cuba achieved a comparable figure of 78 years with only $1,000 per person, while Vietnam, which spent just $180, had the lowest life expectancy, at 74.5 years.`,
        notes: {
          ta: "Organises the countries by life expectancy and uses the spending column to show the surprising relationship. The overview's balance ('In general, however,…') shows a careful, accurate reading of the whole table.",
          cc: "'The remaining three countries all had life expectancies below 80' groups the second paragraph logically. 'Their spending, however, was very different:' links to the previous sentence and introduces the evidence.",
          lr: "'Longest-living population', 'by a wide margin', 'a comparable figure', 'achieved' show a wide, natural range.",
          gra: "Mixed structures: 'despite spending', non-defining relative clause, prepositional phrase ('with a similar level of spending to Japan'), and comparisons ('over twice as much per person as'). Full control.",
        },
      },
    ],
  },
  {
    id: "t1-table-04",
    task: 1,
    type: "table",
    topic: "technology",
    title: "Online activities by age group",
    prompt: "The table below shows the percentage of internet users in different age groups who did five online activities in the previous week.",
    visuals: [
      {
        kind: "table",
        title: "Internet users who did each activity in the previous week (%)",
        columns: ["Activity", "16–24", "25–44", "45–64", "65+"],
        rows: [
          ["Sending email", 71, 88, 85, 72],
          ["Social media", 94, 82, 61, 38],
          ["Video streaming", 92, 78, 52, 27],
          ["Online shopping", 58, 74, 63, 41],
          ["Online banking", 44, 76, 70, 49],
        ],
      },
    ],
    plan: {
      thinking: [
        "Two kinds of activity: entertainment/social (social media, streaming) falls steeply with age; practical tasks (email, shopping, banking) peak in the 25–44 group.",
        "Email is the most even across ages (71–88%).",
        "Biggest gap: streaming 92% vs 27%.",
      ],
      thesis: "Social media and video streaming were most popular among the youngest users and fell sharply with age, whereas practical activities such as email, shopping and banking peaked among 25- to 44-year-olds.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["did in the previous week → 'had done in the past seven days'"] },
        { role: "Overview", idea: "Two patterns.", develop: ["Leisure activities decline with age.", "Practical ones peak in middle age; email most even."] },
        { role: "Body 1", idea: "Social media and streaming.", develop: ["Social media 94% → 38%.", "Streaming 92% → 27%."] },
        { role: "Body 2", idea: "Email, shopping, banking.", develop: ["Email 71–88%, the most common for 25–64.", "Shopping 74% peak; banking 76% peak, 44% for 16–24."] },
      ],
      language: ["decline steadily with age", "peak among", "the most widespread activity", "fewer than three in ten", "the widest variation"],
    },
    samples: [
      {
        approach: "Two types of activity",
        text: `The table shows the proportion of internet users in four age groups who had done each of five online activities in the week before they were surveyed.

Overall, two clear patterns emerge. Leisure activities, namely social media and video streaming, were most popular with the youngest users and declined steeply with age, whereas practical tasks such as email, online shopping and online banking were most common among 25- to 44-year-olds.

Almost all 16- to 24-year-olds had used social media (94%) and streamed videos (92%), making these the most widespread activities in that age group. Both figures fell at each successive age group, and among people aged 65 and over only 38% had used social media and just 27% had watched streamed videos, the lowest figure in the table.

The practical activities showed a different pattern, peaking in the 25 to 44 age group. Sending email was the most common activity for both the 25–44 and 45–64 groups, at 88% and 85%, and it also varied least across the ages, never falling below 71%. Online banking and shopping were done by around three quarters of 25- to 44-year-olds, but by fewer than half of the youngest users in the case of banking (44%) and the oldest users in the case of shopping (41%).`,
        notes: {
          ta: "Finds the two patterns hidden in twenty numbers and supports them with carefully chosen figures. 'It also varied least across the ages, never falling below 71%' is a precise, insightful observation about email. All data are accurate.",
          cc: "The body follows the two groups set up in the overview. 'The practical activities showed a different pattern, peaking in the 25 to 44 age group' is a topic sentence that the rest of the paragraph proves.",
          lr: "'Two clear patterns emerge', 'declined steeply with age', 'the most widespread', 'at each successive age group' and 'in the case of' show wide, precise vocabulary.",
          gra: "Past perfect for the survey's reference period ('had done', 'had used'), participle clauses ('making these…', 'peaking in…', 'never falling below…'), and parallel 'in the case of' structures. Error-free.",
        },
      },
      {
        approach: "Age group by age group",
        text: `The table compares how many internet users in four age groups, from 16–24 to 65 and over, had sent emails, used social media, streamed videos, shopped online and banked online in the previous week.

It is clear that the popularity of online activities depended strongly on age. Young adults were the heaviest users of social media and streaming services, while the 25 to 44 group was the most active in practical tasks. Users aged 65 and over had the lowest participation in three of the five activities.

The youngest group, aged 16 to 24, stood out for their use of social media (94%) and video streaming (92%), but they were the least likely to bank online (44%). By contrast, 25- to 44-year-olds were the most likely to send emails (88%), shop online (74%) and bank online (76%), and also used social media and streaming widely, at around 80%.

Participation generally fell in the two older groups. Among 45- to 64-year-olds, email (85%) and banking (70%) remained very common, but only around half streamed videos. Users aged 65 and over were least engaged overall: although 72% had sent an email, fewer than half had banked online (49%) or shopped online (41%), and only 27% had streamed a video.`,
        notes: {
          ta: "An age-group approach that still captures both patterns, and adds an accurate detail: the oldest group was lowest in 'three of the five activities' (for email and banking, the youngest group was lowest). Figures are reported accurately.",
          cc: "Logical movement from youngest to oldest, with 'By contrast' and 'Participation generally fell in the two older groups' marking clear stages. Reference to groups is varied but never ambiguous.",
          lr: "'The heaviest users', 'participation', 'least engaged overall', 'stood out for' are natural and precise.",
          gra: "Past perfect in reported survey data, concessive 'although', coordinated infinitives ('the most likely to send…, shop… and bank…'), and accurate number punctuation. Full control.",
        },
      },
    ],
  },
  {
    id: "t1-table-05",
    task: 1,
    type: "table",
    topic: "environment",
    title: "Forest area in five countries",
    prompt: "The table below shows the area covered by forest in five countries in 1990 and 2010, with projections for 2030.",
    visuals: [
      {
        kind: "table",
        title: "Forest area (million hectares); 2030 = projection",
        columns: ["Country", "1990", "2010", "2030 (projected)"],
        rows: [
          ["Brazil", 589, 519, 480],
          ["USA", 302, 308, 310],
          ["China", 157, 200, 225],
          ["Indonesia", 118, 99, 88],
          ["Vietnam", 9.4, 13.4, 15.0],
        ],
        note: "Figures are rounded and simplified for practice.",
      },
    ],
    plan: {
      thinking: [
        "Two directions: Brazil and Indonesia lose forest; China, Vietnam and (slightly) the USA gain forest.",
        "Size vs change: Brazil has by far the most forest but the biggest loss (−109 million ha by 2030). Vietnam is tiny but grows by 60%.",
        "Projections: 'is expected to', 'is projected to'.",
      ],
      thesis: "Forest cover has fallen and is expected to keep falling in Brazil and Indonesia, while it has grown in China and Vietnam and remained stable in the USA; Brazil still has by far the largest area.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["area covered by forest → 'forest cover', 'forested land'"] },
        { role: "Overview", idea: "Losers vs gainers; Brazil largest.", develop: ["Brazil and Indonesia declining.", "China and Vietnam growing; USA stable."] },
        { role: "Body 1", idea: "Declining.", develop: ["Brazil 589 → 519 → 480.", "Indonesia 118 → 99 → 88 (a quarter lost)."] },
        { role: "Body 2", idea: "Growing/stable.", develop: ["China 157 → 200 → 225 (+43%).", "Vietnam 9.4 → 15 (+60%).", "USA ~300 throughout."] },
      ],
      language: ["forest cover", "deforestation (only as description of loss, no causes)", "is projected to", "a net gain", "remain virtually unchanged"],
    },
    samples: [
      {
        approach: "Losses, then gains",
        text: `The table shows the area of land covered by forest in Brazil, the USA, China, Indonesia and Vietnam in 1990 and 2010, as well as forecasts for 2030.

Overall, the countries followed two contrasting trends. Forest cover has declined in Brazil and Indonesia and is projected to keep shrinking, whereas China and Vietnam have gained forest and are expected to continue doing so. The USA's forest area has remained broadly stable. Despite its losses, Brazil had by far the largest forest area throughout.

Brazil had 589 million hectares of forest in 1990, almost twice as much as the USA, but this fell to 519 million hectares by 2010 and is predicted to drop further to 480 million by 2030, a total loss of more than 100 million hectares. Indonesia's forest area also decreased, from 118 million to 99 million hectares, and is forecast to fall to 88 million, which would mean a loss of around a quarter over the forty years.

In contrast, China's forest grew from 157 million to 200 million hectares between 1990 and 2010 and is expected to reach 225 million hectares in 2030. Vietnam's forest area, although much smaller, is projected to grow by an even greater proportion, around 60%, from 9.4 million to 15 million hectares. The USA, meanwhile, had around 300 million hectares throughout, rising only marginally from 302 million to a projected 310 million.`,
        notes: {
          ta: "Clear overview of contrasting trends plus Brazil's size, and accurate calculations ('more than 100 million hectares': 589 → 480; 'around a quarter': 118 → 88). Only data are described; no causes are invented.",
          cc: "Paragraphs follow the two trends. Within them, each country's three figures are linked in a single, logical sentence ('had… but this fell to… and is predicted to drop further to…'), which keeps the report compact and readable.",
          lr: "'Forest cover', 'keep shrinking', 'gained forest', 'is forecast to', 'rising only marginally' show varied and precise language for change and projection.",
          gra: "Accurate shifts between past, present perfect and future passive forms ('has declined', 'is projected to', 'is expected to reach'), conditional 'would mean', and concessive 'although much smaller'. Error-free.",
        },
      },
      {
        approach: "By period",
        text: `The table compares how much land was forested in five countries in 1990 and 2010, and how much is expected to be forested in 2030.

The most noticeable feature is that Brazil has had, and is projected to keep, the largest forest area, although it has also lost the most forest. Indonesia is the only other country where forest cover has fallen, while China and Vietnam have seen steady growth and the USA little change.

Between 1990 and 2010, Brazil's forests shrank by 70 million hectares, from 589 million to 519 million, and Indonesia's by 19 million, to 99 million. Over the same period, China gained 43 million hectares, reaching 200 million, and Vietnam's much smaller forest area grew from 9.4 million to 13.4 million hectares. The USA saw only a slight increase, from 302 million to 308 million.

The projections for 2030 suggest that these trends will continue, but more slowly. Brazil is expected to lose a further 39 million hectares and Indonesia 11 million, while China is forecast to gain 25 million hectares and Vietnam 1.6 million. By 2030, China's forest area of 225 million hectares would be more than two and a half times Indonesia's, whereas in 1990 it had been only about a third larger.`,
        notes: {
          ta: "A period-by-period approach that adds an insightful key feature: trends 'will continue, but more slowly' (Brazil −70 then −39; China +43 then +25). The final comparison (225 vs 88 ≈ 2.6×; 157 vs 118 ≈ a third larger) is accurate.",
          cc: "'Over the same period' and 'The projections for 2030 suggest that these trends will continue' link each stage clearly. Ellipsis ('and Indonesia's by 19 million', 'and Indonesia 11 million') shows highly skilled cohesion.",
          lr: "'Forested', 'shrank', 'a further 39 million hectares', 'little change' are natural, precise and varied.",
          gra: "Complex combinations of tense: present perfect, future passive, conditional 'would be', past perfect for contrast with 1990 ('it had been only about a third larger'). Fully controlled.",
        },
      },
    ],
  },
  {
    id: "t1-table-06",
    task: 1,
    type: "table",
    topic: "globalisation",
    title: "International students in five countries",
    prompt: "The table below shows the number of international students in five countries in 2010 and 2025.",
    visuals: [
      {
        kind: "table",
        title: "International students (thousands)",
        columns: ["Country", "2010", "2025", "Change"],
        rows: [
          ["USA", 690, 1100, "+59%"],
          ["Canada", 210, 990, "+371%"],
          ["Australia", 270, 800, "+196%"],
          ["UK", 400, 730, "+83%"],
          ["Germany", 200, 380, "+90%"],
        ],
        note: "Figures are rounded and simplified for practice.",
      },
    ],
    plan: {
      thinking: [
        "All five grew. The USA had the most in both years, but it had the smallest percentage growth.",
        "Canada: from fourth to second, almost fivefold (+371%). Australia nearly tripled and passed the UK.",
        "Use the 'Change' column: it is a gift. Don't repeat it mechanically; use it to rank growth.",
      ],
      thesis: "Numbers rose in all five countries; the USA remained the largest destination, but Canada and Australia grew fastest and overtook the UK.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["international students → 'students from abroad', 'overseas students'"] },
        { role: "Overview", idea: "All up; USA first; Canada/Australia fastest.", develop: ["Growth everywhere.", "Ranking changed below the USA."] },
        { role: "Body 1", idea: "The fastest growers.", develop: ["Canada 210k → 990k (almost fivefold).", "Australia 270k → 800k (nearly tripled)."] },
        { role: "Body 2", idea: "The slower growers.", develop: ["USA 690k → 1.1m (+59%).", "UK 400k → 730k, second → fourth.", "Germany 200k → 380k, still last."] },
      ],
      language: ["overseas students", "destination", "almost fivefold", "the slowest growth in percentage terms", "slipped from second to fourth"],
    },
    samples: [
      {
        approach: "Fastest growth, then slower growth",
        text: `The table compares the number of international students in the USA, Canada, Australia, the UK and Germany in 2010 and 2025, along with the percentage change.

Overall, all five countries attracted more overseas students in 2025 than in 2010. The USA remained the most popular destination in absolute terms, but Canada and Australia experienced by far the fastest growth, overtaking the UK.

The most dramatic increase was in Canada, where the number of international students rose almost fivefold, from 210,000 to 990,000, an increase of 371%. As a result, Canada climbed from fourth place to second, only 110,000 students behind the USA. Australia's numbers also grew remarkably, nearly tripling from 270,000 to 800,000, so that it kept third place but moved well ahead of the UK.

The other three countries grew more slowly. The USA had 690,000 international students in 2010 and 1.1 million in 2025, a rise of 59%, the smallest percentage increase in the table. The UK, the second most popular destination in 2010 with 400,000 students, reached 730,000 but fell to fourth place. Germany's numbers almost doubled, from 200,000 to 380,000, yet it remained the least popular of the five destinations.`,
        notes: {
          ta: "The overview separates absolute size (the USA first) from growth (Canada and Australia fastest), which is the key insight of this table. Rank changes are reported accurately: Canada fourth → second, Australia stayed third, the UK second → fourth.",
          cc: "Paragraphs are organised by speed of growth, stated in clear topic sentences. 'As a result' and 'so that' introduce genuine consequences of the figures, and the contrast 'yet it remained the least popular' is placed exactly where it is needed.",
          lr: "'In absolute terms', 'percentage increase', 'climbed from fourth place to second', 'nearly tripling', 'destination' show a precise range for comparing growth and size.",
          gra: "Relative clause with 'where', participle clause ('nearly tripling…'), result clause ('so that it kept third place'), and an appositive noun phrase ('the second most popular destination in 2010'). Error-free.",
        },
      },
      {
        approach: "2010 ranking, then 2025 ranking",
        text: `The table gives the number of students from abroad studying in five countries in 2010 and 2025, together with the percentage change over the period.

It is evident that international student numbers increased in every country, but at very different rates. While the USA hosted the most overseas students in both years, the order of the other four countries changed significantly because of the exceptional growth in Canada and Australia.

In 2010, the USA was the leading destination, with 690,000 international students, followed by the UK with 400,000. Australia, Canada and Germany had much smaller numbers, between 200,000 and 270,000 each, with Germany at the bottom of the table.

By 2025, the gap between the USA and the second-placed country had narrowed considerably. Although American numbers rose by 59% to 1.1 million, Canada's grew by 371% to 990,000, making it the second most popular destination. Australia, with an increase of 196%, reached 800,000 students and stayed in third place, while the UK, despite an 83% rise to 730,000, dropped from second to fourth. Germany grew by 90% to 380,000 but was still the smallest destination by a wide margin.`,
        notes: {
          ta: "Compares the two rankings, which reveals the key features clearly, including a subtle one: 'the gap between the USA and the second-placed country had narrowed considerably' (290,000 in 2010 vs 110,000 in 2025). Percentages from the 'Change' column are used selectively, not copied line by line.",
          cc: "Two time-based paragraphs. 'By 2025, the gap… had narrowed considerably' is a topic sentence that the evidence then explains. Concessive links ('Although', 'despite') show the logical relationship between each country's growth and its ranking.",
          lr: "'Hosted', 'the leading destination', 'at the bottom of the table', 'the second-placed country', 'by a wide margin' are natural and precise.",
          gra: "Past perfect for a change completed by 2025, 'despite + noun phrase', concessive clause, and 'with + noun' phrases. A wide range of structures with complete accuracy.",
        },
      },
    ],
  },
  {
    id: "t1-table-07",
    task: 1,
    type: "table",
    topic: "work",
    title: "Working hours and paid holidays",
    prompt: "The table below shows the average number of hours worked per year and the number of paid days of leave in six countries.",
    visuals: [
      {
        kind: "table",
        title: "Working time in six countries (approximate)",
        columns: ["Country", "Hours worked per year", "Paid days of leave per year"],
        rows: [
          ["Mexico", 2200, 12],
          ["South Korea", 1870, 15],
          ["USA", 1800, 10],
          ["Japan", 1610, 18],
          ["UK", 1530, 28],
          ["Germany", 1340, 30],
        ],
        note: "Figures are rounded and simplified for practice.",
      },
    ],
    plan: {
      thinking: [
        "Relationship: generally, the more hours people work, the fewer paid days off they get.",
        "Extremes: Mexico works most (2,200 h); Germany least (1,340 h) and has the most leave (30 days). The USA has the least leave (10).",
        "Difference Mexico–Germany: 860 hours, about 20 working weeks of 40 hours. Careful calculation only if accurate.",
      ],
      thesis: "Workers in Mexico, South Korea and the USA worked the longest hours and had the fewest paid holidays, while those in the UK and Germany worked far less and had roughly three times as much leave.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["paid days of leave → 'paid holiday entitlement'"] },
        { role: "Overview", idea: "Inverse relationship + extremes.", develop: ["Long hours ↔ little leave.", "Germany fewest hours, most leave."] },
        { role: "Body 1", idea: "Long-hours countries.", develop: ["Mexico 2,200 h / 12 days.", "South Korea 1,870 / 15.", "USA 1,800 / 10 (least leave)."] },
        { role: "Body 2", idea: "Shorter-hours countries.", develop: ["Japan 1,610 / 18 (in between).", "UK 1,530 / 28.", "Germany 1,340 / 30."] },
      ],
      language: ["paid leave / holiday entitlement", "the longest working hours", "an inverse relationship", "roughly three times as much", "in between"],
    },
    samples: [
      {
        approach: "Long hours, then short hours",
        text: `The table compares the average number of hours people worked each year and the number of days of paid leave they received in Mexico, South Korea, the USA, Japan, the UK and Germany.

Overall, there was a broadly inverse relationship between the two measures: in the countries where people worked the longest hours, they generally had the fewest paid holidays. Mexican workers put in the most hours, while German workers worked the least and enjoyed the most paid leave.

Mexico, South Korea and the USA had the longest working years, at between 1,800 and 2,200 hours. Employees in Mexico worked an average of 2,200 hours and received only 12 days of paid leave. South Koreans worked 330 fewer hours, with 15 days of leave, while American workers, at 1,800 hours, had the lowest holiday entitlement of all six countries, just 10 days.

At the other end of the scale, the UK and Germany had much shorter working years and far more generous leave. British workers averaged 1,530 hours and 28 days of leave, and German workers just 1,340 hours, 860 fewer than in Mexico, with 30 days of leave, three times the American figure. Japan was in between, with 1,610 hours and 18 paid days off.`,
        notes: {
          ta: "Identifies the relationship between the columns (and calls it 'broadly' inverse, which is accurate given Japan and the USA), plus the extremes. Calculations ('330 fewer hours', '860 fewer than in Mexico', 'three times the American figure') are correct.",
          cc: "Logical grouping (long hours, short hours, then the middle case). 'At the other end of the scale' introduces the contrast; ellipsis ('and German workers just 1,340 hours') keeps the comparison tight.",
          lr: "'Put in the most hours', 'working years', 'holiday entitlement', 'far more generous leave', 'paid days off' show a wide, natural range for the topic.",
          gra: "Colon introducing an explanation, relative 'where' clause, comparatives with numbers, and appositive phrases. Every sentence is accurate.",
        },
      },
      {
        approach: "Hours first, then leave",
        text: `The table shows how many hours workers in six countries spent at work each year on average and how many days of paid holiday they were given.

The most noticeable feature is the large difference between the countries on both measures. In general, people who worked longer hours had less paid leave, with Mexico and Germany at opposite ends of the scale. The USA, however, stood out for having the least paid leave despite not having the longest hours.

Annual working hours ranged from 1,340 in Germany to 2,200 in Mexico, a difference of 860 hours. South Korea and the USA also had long working years, at 1,870 and 1,800 hours respectively, while Japan and the UK were closer to Germany, at 1,610 and 1,530 hours.

Paid leave varied even more in relative terms. Workers in Germany and the UK received 30 and 28 days a year, roughly two to three times as much as those in Mexico (12 days), South Korea (15 days) and the USA (10 days). Japanese employees had 18 days, which placed them between the two groups. Notably, American workers had two fewer days of leave than Mexicans, even though they worked 400 fewer hours a year.`,
        notes: {
          ta: "Measure-by-measure organisation with a sharp extra key feature: the USA as an exception (least leave but not the longest hours), proven precisely in the final sentence (10 vs 12 days; 1,800 vs 2,200 hours). All figures are accurate.",
          cc: "'Paid leave varied even more in relative terms' links the second body paragraph to the first through comparison. 'Notably' introduces the final key point naturally.",
          lr: "'At opposite ends of the scale', 'stood out for', 'in relative terms', 'placed them between the two groups' are precise and idiomatic.",
          gra: "Gerund after preposition ('for having… despite not having…'), concessive 'even though', relative clause 'which placed them…', and accurate comparatives. Full control.",
        },
      },
    ],
  },
];
