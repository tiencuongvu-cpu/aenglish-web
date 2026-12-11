import type { Task1Prompt } from "../types";

export const TASK1_BAR: Task1Prompt[] = [
  {
    id: "t1-bar-01",
    task: 1,
    type: "bar",
    topic: "work",
    title: "Household spending, 2000 and 2020",
    prompt: "The bar chart below shows average weekly household spending on six categories in one country in 2000 and 2020.",
    visuals: [
      {
        kind: "bar",
        title: "Average weekly household spending",
        unit: "£ per week",
        categories: ["Housing", "Food", "Transport", "Leisure", "Energy", "Clothing"],
        series: [
          { name: "2000", values: [120, 85, 60, 55, 25, 30] },
          { name: "2020", values: [210, 95, 75, 90, 45, 25] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Two years, six categories: compare 2000 with 2020 for each, but group them by size of change, not one by one.",
        "Housing is the biggest item in both years AND has the biggest increase (+£90).",
        "Clothing is the only category that fell. That is a key feature.",
        "Use 'spent £x a week on' and 'expenditure on'.",
      ],
      thesis: "Spending rose in every category except clothing, and housing was by far the largest and fastest-growing expense.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["average weekly household spending → 'how much a typical household spent each week'"] },
        { role: "Overview", idea: "Housing dominant + only clothing fell.", develop: ["Most categories rose.", "Housing largest in both years and grew most."] },
        { role: "Body 1", idea: "The big items: housing and food.", develop: ["Housing £120 → £210 (+75%).", "Food £85 → £95, the smallest rise, but still second."] },
        { role: "Body 2", idea: "The smaller items.", develop: ["Leisure £55 → £90, overtaking transport (£60 → £75).", "Energy £25 → £45 (almost doubled).", "Clothing £30 → £25, the only fall."] },
      ],
      language: ["expenditure on", "account for the largest share", "rose by 75%", "almost doubled", "the only category to fall", "overtook"],
    },
    samples: [
      {
        approach: "Large items, then small items",
        text: `The bar chart compares how much an average household in one country spent each week on six types of goods and services in 2000 and 2020.

Overall, weekly expenditure rose in five of the six categories, with clothing being the only exception. Housing was by far the largest expense in both years and also saw the greatest increase.

In 2000, households spent £120 a week on housing, and this figure rose by three quarters to £210 in 2020, more than double the amount spent on food. Food remained the second-largest category, although spending on it grew only modestly, from £85 to £95.

Among the smaller categories, leisure showed the most notable growth. Weekly spending on leisure activities climbed from £55 to £90, which meant that it overtook transport, where expenditure increased more slowly from £60 to £75. Energy costs, though relatively low, almost doubled from £25 to £45. Clothing, by contrast, was the only category in which spending fell, dropping slightly from £30 to £25 a week, making it the smallest item in 2020.`,
        notes: {
          ta: "Every key feature is selected: housing's size and growth, the single exception (clothing), and the change in ranking (leisure overtaking transport). 'Almost as much as food, transport and leisure combined' (210 vs 260) is a careful, accurate comparison rather than invented precision.",
          cc: "The two body paragraphs are organised by the size of the categories, which the topic phrase 'Among the smaller categories' makes clear. 'which meant that it overtook transport, where…' links three facts in one clear chain.",
          lr: "Natural financial vocabulary: 'expenditure', 'expense', 'spending on', 'energy costs', 'the smallest item'. Change verbs are graded precisely: 'grew only modestly', 'climbed', 'almost doubled', 'dropping slightly'.",
          gra: "Flexible range: relative clauses with prepositions ('in which spending fell'), concession with an inserted adjective phrase ('Energy costs, though relatively low, almost doubled'), and participle clauses of result ('making it the smallest item').",
        },
      },
      {
        approach: "Rises, then the one fall",
        text: `The chart illustrates the average amount of money that households in a particular country spent per week on housing, food, transport, leisure, energy and clothing, comparing the years 2000 and 2020.

It is clear that the cost of living increased in almost every area over the twenty-year period. The most significant feature is the sharp rise in housing costs, which remained the main household expense, while clothing was the only category to see a decrease.

Housing accounted for the largest share of weekly spending in both years. Households paid £120 a week for it in 2000, but by 2020 this had soared to £210, an increase of £90. Leisure and energy also rose substantially: spending on leisure went up by £35 to £90, and energy bills nearly doubled to £45.

The remaining categories changed far less. Weekly spending on food increased by just £10 to £95, and transport costs rose from £60 to £75, so transport moved from third to fourth place behind leisure. Clothing was the exception to the general upward trend, with households spending £25 a week on it in 2020, £5 less than twenty years earlier.`,
        notes: {
          ta: "Organises the data by size of change (big rises, small rises, the one fall), a valid and insightful choice. The writer notices that transport 'moved from third to fourth place behind leisure', a precise key feature, and every figure is correct.",
          cc: "'The remaining categories changed far less' acts as a bridge from the large rises to the small ones. 'Clothing was the exception to the general upward trend' ties back to the overview. Reference ('it', 'this') is clear and economical.",
          lr: "Sophisticated but natural: 'the cost of living', 'soared', 'energy bills', 'the exception to the general upward trend', 'accounted for the largest share'. No mechanical repetition of 'increase'.",
          gra: "Past perfect with 'by 2020' ('this had soared'), noun phrase in apposition ('an increase of £90'), colon followed by two coordinated clauses, and accurate comparative structure ('£5 less than twenty years earlier').",
        },
      },
    ],
  },
  {
    id: "t1-bar-02",
    task: 1,
    type: "bar",
    topic: "media",
    title: "Daily social media use by age group",
    prompt: "The bar chart below shows the percentage of people in different age groups who used social media every day in 2015 and 2025.",
    visuals: [
      {
        kind: "bar",
        title: "People using social media every day, by age group",
        unit: "% of age group",
        categories: ["16–24", "25–34", "35–44", "45–54", "55–64", "65+"],
        series: [
          { name: "2015", values: [82, 70, 51, 34, 18, 6] },
          { name: "2025", values: [91, 86, 78, 66, 52, 35] },
        ],
        yMax: 100,
      },
    ],
    plan: {
      thinking: [
        "Pattern 1: in both years, use falls as age rises.",
        "Pattern 2: the older the group, the bigger the increase, so the gap between young and old narrowed.",
        "Calculate a few gaps: 2015 young–old gap 76 points; 2025 gap 56 points.",
      ],
      thesis: "Daily use rose in every age group and was always highest among the young, but the biggest increases were among older people, so the generation gap narrowed.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["social media every day → 'daily users of social media'"] },
        { role: "Overview", idea: "Age pattern + narrowing gap.", develop: ["Use decreases with age in both years.", "Older groups grew fastest."] },
        { role: "Body 1", idea: "2015: a steep age divide.", develop: ["82% of 16–24s vs 6% of 65+.", "Below half for everyone over 44."] },
        { role: "Body 2", idea: "2025: gains, biggest among older users.", develop: ["16–24: +9 points to 91%.", "55–64: 18% → 52%; 65+: 6% → 35% (almost sixfold).", "Gap now 56 points."] },
      ],
      language: ["age group / generation gap", "daily users", "percentage points", "almost sixfold", "the gap narrowed", "decline with age"],
    },
    samples: [
      {
        approach: "Year by year",
        text: `The bar chart compares the proportion of people in six age groups who used social media on a daily basis in 2015 and 2025.

Overall, daily use of social media became more common in every age group over the decade, and in both years it declined steadily with age. The most significant change, however, was the rapid growth among older people, which considerably narrowed the gap between the generations.

In 2015, there was a sharp age divide. Over four fifths of 16- to 24-year-olds (82%) used social media every day, as did 70% of those aged 25 to 34. Beyond the age of 44, however, daily users were in the minority, and the figure fell to just 18% for people aged 55 to 64 and only 6% for the over-65s.

By 2025, the youngest group had risen by nine percentage points to 91%, but the increases among older groups were much larger. The proportion of 45- to 54-year-olds using social media daily almost doubled to 66%, while the figure for 55- to 64-year-olds nearly tripled to 52%. The most dramatic growth was among people aged 65 and over, whose rate rose almost sixfold to 35%. As a result, the difference between the youngest and oldest groups fell from 76 to 56 percentage points.`,
        notes: {
          ta: "The overview identifies both patterns (decline with age; faster growth among older people) and the consequence (a narrowing gap), which is then proven with a calculation (76 → 56 points). That is precise, analytical selection of key features.",
          cc: "Each body paragraph covers one year, and the second explicitly builds on the first ('By 2025… but the increases among older groups were much larger'). 'As a result' is used once, exactly where a genuine consequence is stated.",
          lr: "'A sharp age divide', 'in the minority', 'the over-65s', 'on a daily basis' and 'almost sixfold' are natural and exact. Age groups are referred to in several accurate ways without confusion.",
          gra: "Complex sentences are fully controlled: 'as did 70% of those aged 25 to 34' (inversion with 'as'), 'whose rate rose almost sixfold', and hyphenated compound adjectives ('16- to 24-year-olds'). Punctuation is exact throughout.",
        },
      },
      {
        approach: "Young groups, then older groups",
        text: `The chart shows the percentage of people from six age groups who used social media daily, comparing figures for 2015 with those for 2025.

It is evident that younger people were the most frequent users of social media in both years. However, all age groups recorded an increase, and this was far more pronounced among middle-aged and older people than among the young.

Among the three younger age groups, daily use was already high in 2015, ranging from 51% of people aged 35 to 44 to 82% of 16- to 24-year-olds. Ten years later, the youngest group showed the smallest rise, to 91%, as there was little room left for growth. The 25 to 34 and 35 to 44 age groups increased more noticeably, to 86% and 78% respectively.

Social media use grew much faster among the three older groups. Only about a third of people aged 45 to 54 were daily users in 2015, compared with two thirds in 2025, while the share of 55- to 64-year-olds rose from under a fifth to just over half. Even among people over 65, the least active group in both years, daily use climbed from a mere 6% to more than a third of the age group.`,
        notes: {
          ta: "Splits the six groups into younger and older halves, which reveals the key contrast clearly. Fractions are used accurately and naturally ('about a third' for 34%, 'just over half' for 52%, 'more than a third' for 35%) alongside exact figures.",
          cc: "Parallel topic sentences ('Among the three younger age groups…' / 'Social media use grew much faster among the three older groups') make the structure transparent. The explanation 'as there was little room left for growth' links logically without speculation beyond the data.",
          lr: "Precise, idiomatic phrasing: 'far more pronounced', 'little room left for growth', 'the least active group', 'a mere 6%'. Varied ways of expressing proportion avoid repeating 'percentage'.",
          gra: "Accurate participle phrase ('ranging from… to…'), comparison structure ('far more pronounced among… than among…'), and appositive phrase set off by commas ('the least active group in both years'). Error-free.",
        },
      },
    ],
  },
  {
    id: "t1-bar-03",
    task: 1,
    type: "bar",
    topic: "environment",
    title: "Carbon emissions per person",
    prompt: "The chart below shows carbon dioxide emissions per person in six countries in 1990 and 2020.",
    visuals: [
      {
        kind: "bar",
        title: "CO₂ emissions per person",
        unit: "tonnes per person per year",
        categories: ["USA", "Australia", "Germany", "UK", "China", "India"],
        series: [
          { name: "1990", values: [19.4, 16.0, 12.6, 10.0, 1.9, 0.6] },
          { name: "2020", values: [14.2, 15.0, 8.0, 4.8, 7.6, 1.8] },
        ],
        horizontal: true,
      },
    ],
    plan: {
      thinking: [
        "Two groups move in opposite directions: four richer countries fell, China and India rose.",
        "Biggest fall: the UK more than halved (10.0 → 4.8). Biggest rise: China quadrupled (1.9 → 7.6) and overtook the UK.",
        "Australia barely changed and became the highest in 2020.",
      ],
      thesis: "Emissions per person fell in the four industrialised countries but rose sharply in China and India, although India's remained by far the lowest.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["per person → 'per capita', 'the average citizen'"] },
        { role: "Overview", idea: "Opposite directions + rankings.", develop: ["Developed countries down, China and India up.", "USA/Australia highest; India lowest."] },
        { role: "Body 1", idea: "The falling group.", develop: ["USA 19.4 → 14.2; Australia 16.0 → 15.0 (now highest).", "Germany 12.6 → 8.0; UK 10.0 → 4.8 (more than halved)."] },
        { role: "Body 2", idea: "The rising group.", develop: ["China 1.9 → 7.6 (fourfold), above the UK.", "India 0.6 → 1.8 (tripled) but still under 2 tonnes."] },
      ],
      language: ["per capita emissions", "more than halved", "quadrupled", "overtook", "remained by far the lowest", "the average citizen"],
    },
    samples: [
      {
        approach: "Falling countries, then rising countries",
        text: `The bar chart compares the average amount of carbon dioxide emitted per person each year in the USA, Australia, Germany, the UK, China and India in 1990 and 2020.

Overall, per capita emissions fell in the four industrialised nations but rose markedly in China and India. Despite these changes, the average citizen of India still produced far less carbon dioxide than people in any of the other countries.

In 1990, the USA had the highest emissions, at 19.4 tonnes per person, followed by Australia (16 tonnes). Thirty years later, the American figure had dropped by over five tonnes to 14.2, whereas Australia's fell by just one tonne, making it the highest emitter in 2020. The reductions in Europe were proportionally larger: German emissions decreased from 12.6 to 8 tonnes, and those in the UK more than halved, from 10 to 4.8 tonnes.

China and India followed the opposite trend. Chinese emissions per person quadrupled from 1.9 tonnes to 7.6 tonnes, overtaking the British figure and almost reaching that of Germany. India's emissions also rose considerably, tripling from 0.6 to 1.8 tonnes, but they remained by far the lowest of the six countries.`,
        notes: {
          ta: "Clear overview of opposite directions plus India's position. Key details are chosen for meaning: Australia becoming the highest emitter, the UK more than halving, China overtaking the UK. All figures and calculations (quadrupled, tripled) are accurate.",
          cc: "Paragraphs follow the two groups from the overview. 'The reductions in Europe were proportionally larger' smoothly moves from North America and Australia to Europe; 'China and India followed the opposite trend' opens the final paragraph with a clear link back.",
          lr: "Topic-precise language ('per capita emissions', 'industrialised nations', 'the highest emitter', 'proportionally larger') and accurate substitution ('those in the UK', 'that of Germany').",
          gra: "Past perfect with a time reference ('Thirty years later, the American figure had dropped'), participle clauses of result ('making it the highest emitter', 'overtaking the British figure'), and fully controlled comparatives.",
        },
      },
      {
        approach: "1990 snapshot, then 2020",
        text: `The chart illustrates how many tonnes of carbon dioxide were produced per person in six countries in 1990 and 2020.

The most noticeable feature is that the gap between the developed and developing countries narrowed considerably. Emissions per head declined in the USA, Australia, Germany and the UK, while they increased several times over in China and India.

In 1990, the four developed countries emitted between 10 and 19.4 tonnes of carbon dioxide per person, with the USA at the top of the range. By contrast, the figures for China and India were extremely low, at 1.9 and 0.6 tonnes respectively, meaning that an average American produced around thirty times as much as an average Indian.

By 2020, the picture had changed significantly. The UK achieved the largest reduction, cutting its emissions by more than half to 4.8 tonnes, and Germany's fell to 8 tonnes. The USA and Australia also recorded lower levels, at 14.2 and 15 tonnes, though Australia's decline was minimal. Meanwhile, Chinese emissions rose to 7.6 tonnes, now higher than those of the UK, and Indian emissions tripled to 1.8 tonnes, still less than an eighth of the American level.`,
        notes: {
          ta: "Uses comparison to show the significance of the data: 'around thirty times as much' (19.4 vs 0.6 ≈ 32) and 'less than an eighth of the American level' (1.8 vs 14.2) are both accurate. The overview's 'gap narrowed' is a genuine key feature supported by the body.",
          cc: "A chronological structure with the pivot 'By 2020, the picture had changed significantly'. Within the last paragraph, 'Meanwhile' signals the switch from falling to rising countries without breaking the flow.",
          lr: "'Emissions per head', 'increased several times over', 'at the top of the range', 'cutting its emissions by more than half' and 'minimal' show flexible, accurate vocabulary.",
          gra: "Accurate past perfect, reduced relative clause ('now higher than those of the UK'), result clause ('meaning that…'), and concessive 'though'. Error-free throughout.",
        },
      },
    ],
  },
  {
    id: "t1-bar-04",
    task: 1,
    type: "bar",
    topic: "education",
    title: "Graduate employment by subject",
    prompt: "The bar chart below shows the percentage of university graduates in five subjects who were in full-time work six months after graduating, in 2010 and 2020.",
    visuals: [
      {
        kind: "bar",
        title: "Graduates in full-time work six months after graduating",
        unit: "% of graduates",
        categories: ["Medicine", "Engineering", "Computer science", "Business", "Arts"],
        series: [
          { name: "2010", values: [96, 84, 78, 72, 51] },
          { name: "2020", values: [97, 90, 92, 75, 58] },
        ],
        yMax: 100,
      },
    ],
    plan: {
      thinking: [
        "All five improved, but by very different amounts.",
        "Medicine: almost unchanged at the top. Computer science: biggest jump (+14), overtaking engineering.",
        "Arts: lowest in both years, though it gained 7 points.",
      ],
      thesis: "Employment rose for graduates in every subject, with medicine highest and arts lowest; computer science improved most and overtook engineering.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["in full-time work six months after graduating → 'had found full-time jobs within six months'"] },
        { role: "Overview", idea: "All up; ranking; one change in order.", develop: ["Medicine top, arts bottom.", "Computer science overtook engineering."] },
        { role: "Body 1", idea: "Top three.", develop: ["Medicine 96% → 97%.", "Engineering 84% → 90%.", "Computer science 78% → 92% (+14)."] },
        { role: "Body 2", idea: "Bottom two.", develop: ["Business 72% → 75%.", "Arts 51% → 58%, still lowest; gap with medicine 39 points."] },
      ],
      language: ["graduate employment rates", "secured full-time jobs", "virtually unchanged", "the largest improvement", "overtook", "remained the lowest"],
    },
    samples: [
      {
        approach: "Highest subjects, then lowest",
        text: `The bar chart compares the proportion of university graduates in five subjects who had found full-time employment six months after finishing their degrees, in 2010 and 2020.

Overall, graduate employment rates improved in all five subjects over the decade. Medicine graduates were the most likely to be in full-time work in both years, while arts graduates were the least likely, and the most striking change was in computer science, which overtook engineering to become the second most employable subject.

Almost all medicine graduates secured full-time jobs, with the rate remaining virtually unchanged at 96% in 2010 and 97% in 2020. Engineering graduates also performed well, and their employment rate rose from 84% to 90%. However, the largest improvement was in computer science, where the figure jumped by 14 percentage points from 78% to 92%, overtaking engineering.

Business and arts graduates had lower employment rates in both years. The figure for business rose only slightly, from 72% to 75%, while arts graduates saw a larger increase, from just over half (51%) to 58%. Nevertheless, arts remained the subject with the weakest employment outcomes by a wide margin, almost 40 percentage points behind medicine.`,
        notes: {
          ta: "Identifies the overall improvement, the stable top and bottom, and the key change (computer science overtaking engineering). 'Almost 40 percentage points behind medicine' (97 − 58 = 39) is an accurate, meaningful comparison.",
          cc: "Clear high/low grouping. 'However, the largest improvement…' contrasts with the small changes just described; 'Nevertheless' signals that despite its rise, arts stayed last, which is exactly the logical relationship.",
          lr: "Natural collocations: 'secured full-time jobs', 'employment outcomes', 'virtually unchanged', 'by a wide margin'. Paraphrase of the task is complete and accurate.",
          gra: "Range with control: 'with the rate remaining virtually unchanged' (with + noun + -ing), 'where the figure jumped by…', 'the subject with the weakest employment outcomes'. Past perfect in the introduction is correct.",
        },
      },
      {
        approach: "Size of change",
        text: `The chart shows what percentage of graduates in medicine, engineering, computer science, business and the arts were working full-time half a year after graduation, comparing the years 2010 and 2020.

It is clear that graduates in every subject were more likely to find full-time work in 2020 than in 2010. However, the size of the improvement varied considerably, and the ranking of the subjects stayed the same apart from computer science, which moved ahead of engineering.

The subjects can be divided into those that improved substantially and those that changed little. Computer science showed by far the greatest increase, from 78% to 92%, followed by arts (from 51% to 58%) and engineering (from 84% to 90%). As a result, computer science graduates had a higher employment rate in 2020 than engineering graduates, whereas ten years earlier they had been six points behind.

By contrast, the figures for medicine and business were relatively stable. Medicine, already almost at the maximum in 2010 with 96%, rose by only one point, remaining the highest of the five subjects. Business graduates' rate increased from 72% to 75%, keeping it in fourth place, ahead of arts, which was the lowest in both years.`,
        notes: {
          ta: "Organises the data by size of change, a different but equally valid way of selecting key features. The detail 'ten years earlier they had been six points behind' (84 vs 78) shows accurate comparison across years.",
          cc: "The first body paragraph begins with a sentence that announces the grouping ('those that improved substantially and those that changed little'), and 'By contrast' opens the second group. 'As a result' introduces a true consequence.",
          lr: "'Half a year after graduation', 'by far the greatest increase', 'relatively stable', 'almost at the maximum' are precise and natural.",
          gra: "Complex structures used flexibly: passive with modal ('can be divided into'), past perfect for an earlier time ('they had been six points behind'), participle phrase in apposition ('already almost at the maximum in 2010'). All accurate.",
        },
      },
    ],
  },
  {
    id: "t1-bar-05",
    task: 1,
    type: "bar",
    topic: "culture",
    title: "Attendance at cultural events",
    prompt: "The chart below shows attendance at five types of cultural and sporting events in one country in 2005, 2015 and 2025.",
    visuals: [
      {
        kind: "bar",
        title: "Attendance at events",
        unit: "millions of visits",
        categories: ["Cinema", "Sports events", "Museums", "Live music", "Theatre"],
        series: [
          { name: "2005", values: [160, 70, 40, 25, 14] },
          { name: "2015", values: [170, 74, 55, 38, 15] },
          { name: "2025", values: [120, 78, 62, 52, 16] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Three years: look for the direction of each category across all three points.",
        "Cinema: the most popular throughout, but the only one that fell (sharply after 2015).",
        "Live music doubled; museums rose by half; theatre and sport changed little.",
      ],
      thesis: "Cinema remained the most popular activity despite a sharp fall after 2015, while attendance at every other type of event grew, especially live music.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["attendance → 'visits to', 'people attended'"] },
        { role: "Overview", idea: "Cinema top but falling; others rising.", develop: ["Cinema largest in all years.", "Live music fastest growth."] },
        { role: "Body 1", idea: "Cinema and sports events.", develop: ["Cinema 160m → 170m → 120m.", "Sport 70m → 78m, steady."] },
        { role: "Body 2", idea: "Museums, live music, theatre.", develop: ["Museums 40m → 62m.", "Live music 25m → 52m (more than doubled).", "Theatre 14–16m, smallest and stable."] },
      ],
      language: ["attendance figures", "the most popular form of entertainment", "more than doubled", "steady growth", "remained the least attended"],
    },
    samples: [
      {
        approach: "The leader, then the growing events",
        text: `The bar chart shows the number of visits made to cinemas, sports events, museums, live music events and theatres in one country in 2005, 2015 and 2025.

Overall, cinema was the most popular form of entertainment in all three years, although it was the only category to experience a decline. Attendance at the other four types of event increased steadily, with live music showing the fastest growth and theatre remaining the least attended.

Cinemas attracted 160 million visits in 2005 and slightly more, 170 million, in 2015. Over the following decade, however, attendance fell sharply by 50 million to 120 million. Sports events, the second most popular category, followed a more stable path, rising gradually from 70 million to 78 million visits.

Museums and live music both grew substantially. The number of museum visits increased by more than half, from 40 million to 62 million, while attendance at live music events more than doubled from 25 million to 52 million, narrowing the gap with museums to just 10 million. Theatre attendance, by contrast, was much lower and almost static, edging up from 14 million to 16 million over the twenty years.`,
        notes: {
          ta: "The overview combines the ranking (cinema top, theatre bottom) with the directions of change, highlighting the one exception. Detail such as 'narrowing the gap with museums to just 10 million' shows the writer comparing, not listing.",
          cc: "Logical progression from the largest category to the smallest, with clear topic sentences. Linkers ('however', 'by contrast') appear only at real turning points; everything else is joined by reference and participle clauses.",
          lr: "Precise collocations: 'the most popular form of entertainment', 'attracted 160 million visits', 'the least attended', 'almost static', 'edging up'. The writer uses 'visits', 'attendance' and 'number of' flexibly and accurately.",
          gra: "Accurate apposition ('Sports events, the second most popular category, followed…'), comparative structures ('slightly more', 'by more than half'), and a result participle clause. No errors.",
        },
      },
      {
        approach: "Three periods compared",
        text: `The chart compares attendance at five kinds of cultural and sporting events in a single country at ten-year intervals between 2005 and 2025.

It is clear that the cinema attracted more visitors than any other type of event throughout the period, but its popularity declined significantly after 2015. In contrast, attendance at all the other events rose, most notably in the case of live music.

In 2005, cinema visits totalled 160 million, more than twice the number of visits to sports events (70 million) and four times the figure for museums (40 million). Live music and theatre were much less popular, attracting 25 million and 14 million visits respectively. By 2015, all five categories had grown, with the largest gains in museums (up 15 million) and live music (up 13 million).

Between 2015 and 2025, the trends diverged. Cinema attendance dropped dramatically to 120 million, its lowest level in the period, whereas the other categories continued to rise. Live music saw the most rapid growth, reaching 52 million visits, more than double its 2005 level, while museums reached 62 million and sports events 78 million. Theatre attendance rose only marginally, to 16 million, remaining the lowest of the five.`,
        notes: {
          ta: "Covers all three years with the key turning point (2015) clearly identified. Comparisons ('more than twice', 'four times the figure for museums', 'up 15 million') are all accurate and well chosen.",
          cc: "A clear chronological structure, pivoting on 'Between 2015 and 2025, the trends diverged'. The ellipsis in 'while museums reached 62 million and sports events 78 million' shows highly skilled, natural cohesion.",
          lr: "'Totalled', 'the trends diverged', 'most notably in the case of', 'rose only marginally' are precise and less common but completely natural.",
          gra: "Range of structures: past perfect ('By 2015, all five categories had grown'), noun phrase in apposition ('its lowest level in the period'), ellipsis, and participle clauses. Full control.",
        },
      },
    ],
  },
  {
    id: "t1-bar-06",
    task: 1,
    type: "bar",
    topic: "energy",
    title: "Water use by sector in five regions",
    prompt: "The chart below shows how water was used for agriculture, industry and domestic purposes in five regions of the world.",
    visuals: [
      {
        kind: "bar",
        title: "Water use by sector",
        unit: "% of total water use",
        categories: ["North America", "Europe", "South America", "Africa", "South Asia"],
        series: [
          { name: "Agriculture", values: [40, 33, 70, 81, 91] },
          { name: "Industry", values: [46, 50, 12, 5, 2] },
          { name: "Domestic", values: [14, 17, 18, 14, 7] },
        ],
        yMax: 100,
      },
    ],
    plan: {
      thinking: [
        "No time: use the past simple or present simple consistently (here: present simple is fine, or past). Choose one.",
        "Two clear groups: in North America and Europe industry uses most; in the other three, agriculture dominates.",
        "Domestic use is small everywhere (7–18%).",
      ],
      thesis: "Agriculture used most water in South America, Africa and South Asia, while industry was the largest user in North America and Europe; domestic use was the smallest share almost everywhere.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["domestic purposes → 'household use'"] },
        { role: "Overview", idea: "Two patterns + domestic small.", develop: ["Industrial regions vs agricultural regions.", "Household share smallest or similar."] },
        { role: "Body 1", idea: "North America and Europe.", develop: ["Industry 46% and 50%.", "Agriculture 40% and 33%.", "Domestic 14% and 17%."] },
        { role: "Body 2", idea: "South America, Africa, South Asia.", develop: ["Agriculture 70%, 81%, 91%.", "Industry 12%, 5%, 2%.", "Domestic 18% (highest of all) in South America; 7% in South Asia."] },
      ],
      language: ["account for", "the lion's share", "the bulk of", "a fraction of", "household (domestic) consumption", "by contrast"],
    },
    samples: [
      {
        approach: "Industrial regions vs agricultural regions",
        text: `The bar chart illustrates the proportion of water used for agriculture, industry and domestic purposes in North America, Europe, South America, Africa and South Asia.

Overall, there was a clear difference between the regions. In North America and Europe, industry was the largest user of water, whereas in the other three regions agriculture accounted for the great majority. Domestic use made up a relatively small share everywhere.

In Europe, half of all water was used by industry, compared with a third for agriculture. North America showed a similar pattern, with industry using 46% of water and agriculture 40%. Households in these two regions consumed 17% and 14% of the total respectively.

The picture was very different in South America, Africa and South Asia, where farming was by far the main use of water. Agriculture accounted for 70% of water use in South America, rising to 81% in Africa and as much as 91% in South Asia. Industry, by contrast, used only a small fraction of water in these regions, ranging from 12% in South America to just 2% in South Asia. Domestic consumption was highest in South America, at 18%, but lowest in South Asia, at 7%.`,
        notes: {
          ta: "Static data handled perfectly: the overview groups the regions into two patterns and adds the domestic feature. The body selects the extremes and comparisons rather than all fifteen values mechanically, though every region is still covered accurately.",
          cc: "'The picture was very different in…' is a natural, almost invisible way to begin the contrasting paragraph. The sequence 'accounted for 70%… rising to 81%… and as much as 91%' links three regions in a single logical progression.",
          lr: "Varied, exact expressions of proportion: 'the great majority', 'half of all water', 'a third', 'a small fraction', 'as much as 91%'. 'Farming', 'agriculture', 'households' and 'domestic consumption' are used flexibly.",
          gra: "Consistent past simple for static data, ellipsis ('and agriculture 40%'), participle clauses ('ranging from…', 'rising to…'), and an accurate non-defining relative clause with 'where'.",
        },
      },
      {
        approach: "Sector by sector",
        text: `The chart compares how much of the water in five world regions was used by agriculture, by industry and in homes.

It is evident that agriculture was the dominant use of water in three of the five regions, namely South America, Africa and South Asia. In North America and Europe, however, industry used the largest share, while household use was the least significant sector in most regions.

Agricultural water use varied enormously, from a third of the total in Europe to over nine tenths in South Asia. It was also extremely high in Africa (81%) and South America (70%), but accounted for well under half in North America (40%).

Industrial use showed the reverse pattern. It took 50% of Europe's water and 46% of North America's, yet only 12% in South America and a tiny share in Africa and South Asia, at 5% and 2% respectively. Domestic use, meanwhile, was relatively consistent, varying between 14% and 18% in four of the regions. The only exception was South Asia, where homes used just 7% of the water, the lowest domestic share shown.`,
        notes: {
          ta: "Takes a sector-by-sector approach and identifies a subtle key feature: domestic use was 'relatively consistent… The only exception was South Asia'. Fractions are accurate ('over nine tenths' for 91%).",
          cc: "'Industrial use showed the reverse pattern' links the second body paragraph to the first through meaning. Substitution ('Europe's water and… North America's') and the closing 'The only exception' create tight cohesion.",
          lr: "'Varied enormously', 'the dominant use', 'the reverse pattern', 'a tiny share', 'relatively consistent' show a wide range used precisely.",
          gra: "Accurate use of 'yet' as a conjunction, ellipsis with possessives, 'where' relative clause, and appositive noun phrases. Every sentence is error-free.",
        },
      },
    ],
  },
  {
    id: "t1-bar-07",
    task: 1,
    type: "bar",
    topic: "cities",
    title: "Commuting times in six cities",
    prompt: "The bar chart below shows the average time people spent commuting each day by car and by public transport in six cities.",
    visuals: [
      {
        kind: "bar",
        title: "Average daily commuting time (return journey)",
        unit: "minutes per day",
        categories: ["Jakarta", "Bangkok", "London", "Hanoi", "Sydney", "Berlin"],
        series: [
          { name: "Car", values: [75, 72, 52, 48, 44, 36] },
          { name: "Public transport", values: [68, 65, 58, 55, 56, 40] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Two comparisons: between cities, and between car and public transport in each city.",
        "In the two longest-commute cities (Jakarta, Bangkok), cars are slower; in the other four, public transport takes longer.",
        "Berlin has the shortest commutes by both modes.",
      ],
      thesis: "Commutes were longest in Jakarta and Bangkok and shortest in Berlin; driving was slower than public transport only in the two most congested cities.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["commuting → 'travelling to and from work'"] },
        { role: "Overview", idea: "Longest/shortest + the car vs public transport split.", develop: ["Jakarta/Bangkok longest; Berlin shortest.", "Car slower only in Jakarta and Bangkok."] },
        { role: "Body 1", idea: "Jakarta and Bangkok.", develop: ["Car 75 and 72 min; public 68 and 65.", "Over an hour either way."] },
        { role: "Body 2", idea: "The other four.", develop: ["Public transport longer: London 58 vs 52, Hanoi 55 vs 48, Sydney 56 vs 44 (biggest gap 12).", "Berlin: 36 vs 40, the shortest."] },
      ],
      language: ["commute", "a return journey", "congested", "the longest commutes", "by a margin of", "in every other city"],
    },
    samples: [
      {
        approach: "Longest-commute cities, then the rest",
        text: `The bar chart compares the average number of minutes that people in six cities spent travelling to and from work each day, by car and by public transport.

Overall, commuters in Jakarta and Bangkok spent the longest time travelling, while those in Berlin had the shortest journeys. Interestingly, driving was slower than using public transport only in Jakarta and Bangkok; in the other four cities, public transport took longer.

In Jakarta, drivers spent an average of 75 minutes a day commuting, the longest time shown, and Bangkok was close behind at 72 minutes. Public transport users in these two cities had slightly shorter journeys, at 68 and 65 minutes respectively, but in both cases commuters spent more than an hour on the road every day.

In London, Hanoi, Sydney and Berlin, the pattern was reversed. The difference was greatest in Sydney, where commuting by public transport took 56 minutes, 12 minutes longer than by car. London and Hanoi showed similar gaps of six and seven minutes, with public transport journeys of 58 and 55 minutes. Berlin had the shortest commutes by both methods, at 36 minutes by car and 40 minutes by public transport.`,
        notes: {
          ta: "The overview contains the two key features: the city ranking and the car vs public transport split. Calculations ('12 minutes longer', 'gaps of six and seven minutes') are correct and highlight the most important comparisons.",
          cc: "'In London, Hanoi, Sydney and Berlin, the pattern was reversed' is a precise, economical bridge. Within paragraphs, the writer moves from greatest difference to smallest, giving a clear internal order.",
          lr: "Natural transport vocabulary ('commuters', 'drivers', 'public transport users', 'on the road', 'close behind'). 'Interestingly' is used once to flag a genuinely notable feature.",
          gra: "Semicolon used correctly to join related clauses, relative clause 'where commuting… took 56 minutes', appositive noun phrases, and accurate parallel structure ('by car and by public transport').",
        },
      },
      {
        approach: "Car first, then public transport",
        text: `The chart shows how long commuters in Jakarta, Bangkok, London, Hanoi, Sydney and Berlin spent travelling to work and back each day, depending on whether they drove or used public transport.

It is clear that the two Southeast Asian capitals, Jakarta and Bangkok, had by far the longest commutes, whereas Berlin had the shortest. In addition, public transport was the slower option in four of the six cities.

Looking first at car journeys, the time spent commuting varied from 36 minutes a day in Berlin to roughly twice that in Jakarta (75 minutes) and Bangkok (72 minutes). Drivers in London, Hanoi and Sydney spent between 44 and 52 minutes a day on their commute.

Commuting times by public transport were less varied, ranging from 40 minutes in Berlin to 68 minutes in Jakarta. In Jakarta and Bangkok, travelling by bus or train saved commuters around seven minutes a day compared with driving. Elsewhere, however, it was slower: the gap was largest in Sydney, at 12 minutes, while in London, Hanoi and Berlin public transport users spent between four and seven minutes longer travelling than drivers.`,
        notes: {
          ta: "Covers all the key features with an insightful extra: car times 'varied' widely while public transport times were 'less varied' (40–68 vs 36–75). Every range and difference is accurate.",
          cc: "'Looking first at car journeys' and the parallel opening of the next paragraph give a clear structure. 'Elsewhere, however, it was slower:' links the exception to the general rule and introduces the evidence with a colon.",
          lr: "Flexible and precise: 'the slower option', 'more than twice that', 'less varied', 'saved commuters around seven minutes'. 'Bus or train' paraphrases public transport naturally.",
          gra: "Wide range: 'depending on whether they drove or used…' (noun clause), participle phrase 'ranging from… to…', comparative 'more than twice that', and a colon introducing a complex sentence. Error-free.",
        },
      },
    ],
  },
  {
    id: "t1-bar-08",
    task: 1,
    type: "bar",
    topic: "government",
    title: "Recorded crime by type",
    prompt: "The chart below shows the number of recorded crimes of five types in one country in 2005 and 2025.",
    visuals: [
      {
        kind: "bar",
        title: "Recorded crimes by type",
        unit: "thousands of crimes",
        categories: ["Online fraud", "Burglary", "Shoplifting", "Car theft", "Violent crime"],
        series: [
          { name: "2005", values: [40, 480, 300, 310, 260] },
          { name: "2025", values: [620, 190, 340, 95, 230] },
        ],
      },
    ],
    plan: {
      thinking: [
        "The big story: traditional property crimes (burglary, car theft) fell sharply, online fraud exploded.",
        "Online fraud: from the least common (40,000) to the most common (620,000), more than fifteenfold.",
        "Shoplifting slightly up, violent crime slightly down.",
      ],
      thesis: "Burglary and car theft fell dramatically while online fraud rose more than fifteenfold to become the most common crime; the other two types changed little.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["recorded crimes → 'crimes reported to the police'"] },
        { role: "Overview", idea: "The shift from physical to online crime.", develop: ["Online fraud least → most common.", "Burglary and car theft fell sharply."] },
        { role: "Body 1", idea: "The big falls.", develop: ["Burglary 480,000 → 190,000.", "Car theft 310,000 → 95,000 (down about 70%)."] },
        { role: "Body 2", idea: "The rise and the small changes.", develop: ["Online fraud 40,000 → 620,000.", "Shoplifting 300,000 → 340,000; violent crime 260,000 → 230,000."] },
      ],
      language: ["recorded crime", "fell by more than half", "a fifteenfold increase", "the most prevalent offence", "remained relatively stable"],
    },
    samples: [
      {
        approach: "Falls, then the rise",
        text: `The bar chart compares the number of crimes of five types that were recorded in one country in 2005 and 2025.

Overall, there was a dramatic shift in the nature of crime over the twenty years. Traditional property crimes such as burglary and car theft fell sharply, whereas online fraud, which had been the least common offence, rose so steeply that it became by far the most common.

In 2005, burglary was the most frequently recorded crime, with 480,000 cases, but this number fell by around 60% to 190,000 in 2025. The decline in car theft was even steeper: recorded cases dropped from 310,000 to just 95,000, making it the least common of the five crimes by the end of the period. Violent crime also decreased, although only slightly, from 260,000 to 230,000.

In contrast, online fraud increased more than fifteenfold, from only 40,000 recorded cases in 2005 to 620,000 in 2025, almost twice the figure for any other type of crime. Shoplifting was the only other category to rise, but its growth was modest, from 300,000 to 340,000, which meant that it became the second most common offence.`,
        notes: {
          ta: "The overview identifies the shift in the nature of crime, the most meaningful pattern, and the body supports it with accurate calculations (about 60% fall; more than fifteenfold; 'almost twice the figure for any other type': 620 vs 340).",
          cc: "Grouping by direction (falls, then rises) is logical and announced in the overview. 'The decline in car theft was even steeper:' builds on the previous sentence; 'Shoplifting was the only other category to rise' links to online fraud through meaning.",
          lr: "Accurate legal and data vocabulary: 'recorded cases', 'offence', 'property crimes', 'the nature of crime'. Precise adverbs ('only slightly', 'so steeply that').",
          gra: "'Rose so steeply that it became…' (so… that), past perfect in a relative clause ('which had been the least common offence'), and result clauses. All accurate.",
        },
      },
      {
        approach: "Most and least common, then changes",
        text: `The chart shows how many cases of online fraud, burglary, shoplifting, car theft and violent crime were recorded in a particular country in 2005 and in 2025.

It is evident that the pattern of crime changed considerably. Online fraud grew from the least to the most common type of crime, while burglary and car theft became far less frequent. Shoplifting and violent crime, by contrast, remained relatively stable.

In 2005, burglary topped the list at 480,000 recorded crimes, followed by car theft (310,000), shoplifting (300,000) and violent crime (260,000). Online fraud was rare at the time, with only 40,000 cases, less than a tenth of the number of burglaries.

Twenty years later, the order had been almost reversed. Online fraud had soared to 620,000 cases, more than three times the number of burglaries, which had fallen to 190,000. Car theft had dropped even more sharply, by almost 70%, to 95,000 cases, the lowest figure on the chart. Meanwhile, shoplifting edged up by 40,000 to 340,000 and violent crime declined by 30,000 to 230,000, so both remained broadly similar to their 2005 levels.`,
        notes: {
          ta: "A snapshot-then-change structure that gives a full ranking for 2005 and shows how it was 'almost reversed'. Comparisons ('less than a tenth', 'more than three times', 'almost 70%') are all mathematically correct.",
          cc: "'Twenty years later, the order had been almost reversed' is a strong topic sentence that tells the reader how to read the paragraph. Relative clauses carry information forward ('burglaries, which had fallen to 190,000').",
          lr: "'Topped the list', 'had soared', 'edged up', 'broadly similar', 'the pattern of crime' are varied, natural and precise.",
          gra: "Consistent past perfect for the situation reached by 2025, passive ('had been almost reversed'), and appositive noun phrases. The range is wide and fully controlled.",
        },
      },
    ],
  },
  {
    id: "t1-bar-09",
    task: 1,
    type: "bar",
    topic: "health",
    title: "Physical activity of children and adults",
    prompt: "The bar chart below shows the percentage of children and adults who met the recommended level of physical activity in five countries.",
    visuals: [
      {
        kind: "bar",
        title: "People meeting recommended physical activity levels",
        unit: "% meeting the recommendation",
        categories: ["Finland", "UK", "Japan", "Brazil", "USA"],
        series: [
          { name: "Children (5–17)", values: [52, 30, 38, 21, 24] },
          { name: "Adults (18–64)", values: [71, 66, 63, 53, 47] },
        ],
        yMax: 100,
      },
    ],
    plan: {
      thinking: [
        "In every country adults are more active than children (by the recommendation used).",
        "Finland is highest for both groups; the USA lowest for adults, Brazil lowest for children.",
        "The child–adult gap is biggest in the UK (36 points) and smallest in Finland (19).",
      ],
      thesis: "In all five countries adults were far more likely than children to meet the recommended activity level, with Finland the most active country for both age groups.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["met the recommended level → 'were active enough according to health guidelines'"] },
        { role: "Overview", idea: "Adults > children everywhere; Finland top.", develop: ["Adults higher in every country.", "Finland highest; only Finnish children above half."] },
        { role: "Body 1", idea: "Children.", develop: ["Finland 52%, Japan 38%, UK 30%, USA 24%, Brazil 21%."] },
        { role: "Body 2", idea: "Adults and the gaps.", develop: ["Finland 71% → USA 47% (only one below half).", "Biggest gap UK (30 vs 66)."] },
      ],
      language: ["meet the recommended level", "health guidelines", "physically active", "fewer than one in four", "the widest gap"],
    },
    samples: [
      {
        approach: "Children, then adults",
        text: `The bar chart compares the proportion of children and adults in Finland, the UK, Japan, Brazil and the USA who did enough physical activity to meet recommended health guidelines.

Overall, adults were considerably more likely than children to meet the recommended level of activity in all five countries. Finland had the highest rates for both age groups, while the lowest figures were found in Brazil for children and in the USA for adults.

Among children aged 5 to 17, Finland was the only country where more than half (52%) were sufficiently active. The proportion was noticeably lower in Japan (38%) and the UK (30%), and in the USA and Brazil fewer than one child in four met the recommendation, at 24% and 21% respectively.

Adults showed much higher levels of activity. Over 70% of Finnish adults met the guidelines, and the figures for the UK and Japan were also close to two thirds, at 66% and 63%. Brazil followed with 53%, while the USA was the only country where fewer than half of adults (47%) were active enough. The gap between children and adults was widest in the UK, at 36 percentage points, and narrowest in Finland, at 19 points.`,
        notes: {
          ta: "A clear overview (adults higher everywhere; Finland top; lowest for each group) and accurate support. The final sentence adds a valuable key feature, where the gap was widest and narrowest, calculated correctly.",
          cc: "Each body paragraph focuses on one age group, moving from highest to lowest. The opening 'Adults showed much higher levels of activity' signals the contrast with the previous paragraph without a linker.",
          lr: "'Sufficiently active', 'met the guidelines', 'fewer than one child in four', 'close to two thirds' are precise and natural, and the writer avoids repeating 'percentage'.",
          gra: "Accurate comparative structures ('considerably more likely than'), relative clauses with 'where', and ellipsis ('and in the USA for adults'). No errors.",
        },
      },
      {
        approach: "Country by country, with gaps",
        text: `The chart shows what percentage of children and of working-age adults in five countries were physically active enough to meet the recommended level.

It is clear that, in every country, a larger proportion of adults than of children met the recommendation. Finland stood out as the most active nation for both groups, whereas the USA and Brazil had the least active populations.

Finland recorded the highest figures, with 52% of children and 71% of adults meeting the guideline. Japan and the UK had similar adult rates of 63% and 66%, but Japanese children were more active than British children, at 38% compared with 30%. As a result, the UK showed the largest difference between the two age groups, at 36 percentage points.

The lowest levels of activity were in the Americas. In Brazil, 53% of adults but only 21% of children met the recommended level, the lowest figure for children on the chart. In the USA, the picture was similar for children (24%), but the adult figure, at 47%, was the lowest of all five countries and the only one below half.`,
        notes: {
          ta: "Groups countries by overall activity level and still captures every key feature, including the widest gap. 'The only one below half' is an accurate and meaningful detail.",
          cc: "Logical movement from the most active country to similar pairs to the least active region. 'As a result' introduces a real consequence of the comparison just made; 'the picture was similar' links the USA to Brazil smoothly.",
          lr: "'Stood out as', 'working-age adults', 'the least active populations', 'in the Americas' are natural and precise.",
          gra: "Parallel comparative structures ('a larger proportion of adults than of children'), contrast within a clause ('53% of adults but only 21% of children'), and correct use of appositive phrases. Fully controlled.",
        },
      },
    ],
  },
  {
    id: "t1-bar-10",
    task: 1,
    type: "bar",
    topic: "society",
    title: "Average age of first-time mothers",
    prompt: "The chart below shows the average age of women at the birth of their first child in six countries in 1980 and 2020.",
    visuals: [
      {
        kind: "bar",
        title: "Average age of mothers at first birth",
        unit: "years",
        categories: ["South Korea", "Italy", "Japan", "UK", "USA", "Vietnam"],
        series: [
          { name: "1980", values: [25.0, 25.0, 26.4, 24.6, 22.7, 22.5] },
          { name: "2020", values: [32.3, 31.4, 30.7, 29.1, 27.1, 23.8] },
        ],
        yMax: 35,
      },
    ],
    plan: {
      thinking: [
        "Every country rose, so the overview is 'women had children later everywhere'.",
        "South Korea: biggest rise (+7.3 years), from mid-table to the highest.",
        "Vietnam: smallest rise (+1.3), lowest in 2020.",
        "Decimals: say 'just over 32', 'about 7 years older'.",
      ],
      thesis: "Women in all six countries had their first child later in 2020 than in 1980, especially in South Korea, while Vietnam changed least.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: ["average age at first birth → 'how old women typically were when they became mothers'"] },
        { role: "Overview", idea: "Universal rise; biggest and smallest.", develop: ["All later.", "South Korea most; Vietnam least."] },
        { role: "Body 1", idea: "1980: similar ages.", develop: ["All between 22.5 and 26.4.", "Japan oldest; Vietnam and USA youngest."] },
        { role: "Body 2", idea: "2020: a wider spread.", develop: ["South Korea 32.3, Italy 31.4, Japan 30.7 (over 30).", "UK 29.1, USA 27.1.", "Vietnam 23.8, +1.3 only."] },
      ],
      language: ["delay motherhood", "first-time mothers", "rose by over seven years", "the smallest increase", "the spread widened"],
    },
    samples: [
      {
        approach: "1980, then 2020",
        text: `The bar chart compares the average age at which women in six countries gave birth to their first child in 1980 and 2020.

Overall, women became first-time mothers later in all six countries over the forty-year period. The rise was greatest in South Korea, which moved from the middle of the group to the top, whereas Vietnam experienced the smallest change and had the youngest first-time mothers in 2020.

In 1980, the average age of first-time mothers was fairly similar across the six countries, ranging from 22.5 in Vietnam to 26.4 in Japan. Women in South Korea and Italy had their first child at 25 on average, slightly older than in the UK (24.6) and noticeably older than in the USA (22.7).

By 2020, the figures had risen considerably and become more widely spread. South Korean women were 32.3 years old on average when their first child was born, over seven years older than in 1980, and Italy and Japan also had averages above 30. The UK and the USA both saw increases of about four and a half years, to 29.1 and 27.1 respectively. In Vietnam, by contrast, the average age rose by just 1.3 years to 23.8, more than eight years younger than in South Korea.`,
        notes: {
          ta: "Identifies the universal rise, the biggest change (with the change in ranking) and the smallest, then notices that the figures 'became more widely spread'. Calculations (over seven years; four to five years; more than eight years younger: 32.3 − 23.8 = 8.5) are accurate.",
          cc: "A chronological structure that matches the data. 'By 2020, the figures had risen considerably and become more widely spread' is an excellent topic sentence for the second body paragraph. 'In Vietnam, by contrast,' introduces the exception.",
          lr: "'First-time mothers', 'gave birth to their first child', 'more widely spread', 'on average' are precise and natural; age is expressed in several accurate ways.",
          gra: "Accurate relative clauses ('the average age at which women…', 'which moved from…'), past perfect, comparison with numbers ('over seven years older than in 1980'). Error-free.",
        },
      },
      {
        approach: "Big changes, then small changes",
        text: `The chart shows how old women in six countries were, on average, when they had their first baby, comparing 1980 with 2020.

The clearest trend is that motherhood was delayed in every country shown. However, the size of the increase varied greatly, from more than seven years in South Korea to just over a year in Vietnam.

The largest changes took place in East Asia and Italy. In South Korea, the average age of first-time mothers rose from 25 to 32.3, the highest figure in 2020. Italian women showed a similar trend, with the average climbing by 6.4 years to 31.4. In Japan, which had the oldest first-time mothers in 1980, at 26.4, the age increased by a smaller margin to 30.7, so the country fell to third place.

The UK and the USA recorded moderate increases. The average age in the UK went up from 24.6 to 29.1, and in the USA from 22.7 to 27.1, a rise of 4.4 years in both cases. Vietnam was the exception: although it had a similar starting point to the USA, at 22.5, its average reached only 23.8 in 2020, the youngest of all six countries.`,
        notes: {
          ta: "Groups countries by size of change, with an accurate observation that the UK and USA both rose by exactly 4.4 years and that Japan fell from first to third place. Every figure is correct.",
          cc: "'The largest changes took place…', 'The UK and the USA recorded moderate increases', 'Vietnam was the exception:' give each part of the report a clear function. Ellipsis ('and in the USA from 22.7 to 27.1') avoids repetition.",
          lr: "'Motherhood was delayed', 'by a smaller margin', 'a similar starting point', 'moderate increases' show a flexible, precise range.",
          gra: "Non-defining relative clause with inserted detail ('In Japan, which had the oldest first-time mothers in 1980, at 26.4, the age…'), concession ('although it had a similar starting point'), and 'with + noun + -ing'. Full control.",
        },
      },
    ],
  },
];
