import type { Task1Prompt } from "../types";

export const TASK1_PIE_B: Task1Prompt[] = [
  {
    id: "t1-pie-07",
    task: 1,
    type: "pie",
    topic: "education",
    title: "How first-year and final-year students spend their week",
    prompt: "The pie charts below show how first-year and final-year university students in one country spent their time during a typical week in 2024.",
    visuals: [
      {
        kind: "pie",
        title: "Students' time in a typical week (excluding sleep), 2024",
        pies: [
          { label: "First-year students", slices: [{ name: "Classes", value: 22 }, { name: "Private study", value: 15 }, { name: "Paid work", value: 10 }, { name: "Social life", value: 28 }, { name: "Sport & clubs", value: 12 }, { name: "Travel & other", value: 13 }] },
          { label: "Final-year students", slices: [{ name: "Classes", value: 16 }, { name: "Private study", value: 32 }, { name: "Paid work", value: 18 }, { name: "Social life", value: 17 }, { name: "Sport & clubs", value: 6 }, { name: "Travel & other", value: 11 }] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Shares of time (%), not hours. Compare the two groups.",
        "Biggest differences: private study doubled+ (15 → 32), social life fell (28 → 17), paid work rose (10 → 18), sport halved (12 → 6).",
        "Largest category: social life for first-years, private study for final-years.",
      ],
      thesis: "First-year students spent the largest share of their time socialising, whereas final-year students devoted the most time to private study and more to paid work.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Social life vs study; work up, leisure down.", develop: [] },
        { role: "Body 1", idea: "Academic activities: classes and study.", develop: [] },
        { role: "Body 2", idea: "Work, social life, sport, other.", develop: [] },
      ],
      language: ["the largest share", "more than doubled", "was halved", "devote time to", "academic work", "leisure activities"],
    },
    samples: [
      {
        approach: "Academic time, then the rest",
        text: `The pie charts compare how first-year and final-year university students in one country divided their time during a typical week in 2024, excluding sleep.

Overall, the two groups used their time very differently. First-year students spent the largest share of their week on their social life, whereas final-year students devoted the greatest proportion of their time to private study. Final-year students also spent more time on paid work and less on leisure activities.

In terms of academic work, first-year students spent 22% of their time in classes and 15% on private study, giving a combined total of 37%. For final-year students, the share spent in classes was lower, at 16%, but private study more than doubled to 32%, making it their main activity. Altogether, academic work took up almost half (48%) of final-year students' time.

The pattern for non-academic activities was largely the reverse. Social life accounted for 28% of first-year students' time but only 17% for those in their final year, and the share spent on sport and clubs was halved, from 12% to 6%. On the other hand, paid work rose from 10% to 18%. Travel and other activities took a similar share in both groups, at 13% and 11% respectively.`,
        notes: {
          ta: "The overview compares the main activities and the overall shift from leisure to study and work. All figures and calculations are accurate (37% and 48% combined; study more than doubled; sport halved).",
          cc: "A clear grouping into academic and non-academic activities. 'In terms of academic work', 'The pattern for non-academic activities was largely the reverse' and 'On the other hand' structure the comparison well.",
          lr: "Precise vocabulary: 'divided their time', 'devoted the greatest proportion', 'a combined total', 'took up almost half', 'largely the reverse', 'was halved'.",
          gra: "Accurate range: participle clauses ('excluding sleep', 'giving a combined total of 37%', 'making it their main activity'), passive ('was halved'), 'respectively'. Error-free.",
        },
        study: {
          grammar: [
            ["Participle clause to give a total", "spent 22% of their time in classes and 15% on private study, giving a combined total of 37%", "'giving…' shows the result of adding the figures."],
            ["'In terms of …' to introduce a group", "In terms of academic work, first-year students spent 22% of their time in classes", "Organises the paragraph by topic."],
            ["Passive 'was halved'", "the share spent on sport and clubs was halved, from 12% to 6%", "A neat way to describe a fall to 50%."],
          ],
          vocab: [
            ["devoted", "gave time or effort to"],
            ["proportion", "share; part of the whole"],
            ["combined", "added together"],
            ["altogether", "in total"],
            ["reverse", "the opposite"],
          ],
          phrases: ["divided their time", "devoted the greatest proportion", "a combined total", "took up almost half", "largely the reverse", "was halved"],
          sentences: ["The pattern for non-academic activities was largely the reverse.", "Overall, the two groups used their time very differently."],
        },
      },
      {
        approach: "Increases, then decreases",
        text: `The two pie charts show the proportion of a typical week, not including sleep, that university students in their first and final years spent on six different activities in one country in 2024.

It is clear that the balance between study and leisure changed considerably. While socialising took up more of first-year students' time than any other activity, private study was the most time-consuming activity for final-year students.

Two activities took up a noticeably larger share of final-year students' time. The proportion spent on private study rose from 15% to 32%, more than double, and the share spent on paid work increased from 10% to 18%. Together, these two activities accounted for half of final-year students' week, compared with only a quarter for first-year students.

In contrast, the other four activities all took up a smaller share. The most significant decline was in social life, which fell by 11 percentage points from 28% to 17%. Sport and clubs fell from 12% to 6%, and time spent in classes decreased from 22% to 16%. Travel and other activities changed least, falling by just two percentage points to 11%.`,
        notes: {
          ta: "A valid organisation by direction of change, with an accurate overview. All figures and calculations are correct (study + work = 25% for first-years and 50% for final-years; social life −11 points; travel −2 points).",
          cc: "Each body paragraph opens with a clear topic sentence ('Two activities took up a noticeably larger share…', 'In contrast, the other four activities all took up a smaller share'). Ideas are sequenced from the largest change to the smallest.",
          lr: "Varied vocabulary: 'the balance between study and leisure', 'socialising', 'the most time-consuming activity', 'noticeably larger', 'the most significant decline', 'changed least'.",
          gra: "Accurate range: relative clause ('that university students… spent'), comparison ('more of… than any other activity'), non-defining relative clause, past simple of varied verbs. Error-free.",
        },
        study: {
          grammar: [
            ["'more … than any other …'", "socialising took up more of first-year students' time than any other activity", "A clear way to say something was the largest."],
            ["'Together, these … accounted for …'", "Together, these two activities accounted for half of final-year students' week, compared with only a quarter for first-year students", "Combines two slices to make a stronger point."],
            ["Non-defining relative clause with a change", "social life, which fell by 11 percentage points from 28% to 17%", "Adds the change after naming the category."],
          ],
          vocab: [
            ["socialising", "spending time with friends"],
            ["time-consuming", "taking a lot of time"],
            ["noticeably", "clearly; in a way you can see"],
            ["significant", "important; large"],
            ["balance", "the relationship between amounts of two things"],
          ],
          phrases: ["the balance between study and leisure", "the most time-consuming activity", "a noticeably larger share", "accounted for half", "the most significant decline", "changed least"],
          sentences: ["It is clear that the balance between study and leisure changed considerably.", "In contrast, the other four activities all took up a smaller share."],
        },
      },
    ],
  },
  {
    id: "t1-pie-08",
    task: 1,
    type: "pie",
    topic: "environment",
    title: "How households used water, 2000 and 2025",
    prompt: "The pie charts below show how water was used in homes in one city in 2000 and 2025.",
    visuals: [
      {
        kind: "pie",
        title: "Household water use by purpose",
        pies: [
          { label: "2000", slices: [{ name: "Toilet flushing", value: 30 }, { name: "Showers & baths", value: 25 }, { name: "Washing machine", value: 16 }, { name: "Taps (kitchen & bathroom)", value: 14 }, { name: "Garden", value: 10 }, { name: "Dishwasher", value: 2 }, { name: "Leaks", value: 3 }] },
          { label: "2025", slices: [{ name: "Toilet flushing", value: 19 }, { name: "Showers & baths", value: 34 }, { name: "Washing machine", value: 12 }, { name: "Taps (kitchen & bathroom)", value: 18 }, { name: "Garden", value: 7 }, { name: "Dishwasher", value: 4 }, { name: "Leaks", value: 6 }] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Shares of household water, not litres. Do not say 'people flushed less water'; say 'the share used for flushing fell'.",
        "Toilet flushing was largest in 2000; showers and baths in 2025. Leaks doubled (3 → 6), dishwasher doubled (2 → 4).",
      ],
      thesis: "Toilet flushing used the largest share of water in 2000, but by 2025 showers and baths had taken first place; the shares for leaks and dishwashers doubled.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Flushing → showers; small shares doubled.", develop: [] },
        { role: "Body 1", idea: "The largest uses.", develop: [] },
        { role: "Body 2", idea: "Smaller uses.", develop: [] },
      ],
      language: ["the share of water used for", "take first place", "doubled", "account for", "a smaller proportion", "combined"],
    },
    samples: [
      {
        approach: "Largest uses, then smaller ones",
        text: `The pie charts illustrate the proportions of household water used for different purposes in one city in 2000 and 2025.

Overall, toilet flushing accounted for the largest share of water use in 2000, but by 2025 showers and baths had taken its place. Over the same period, the shares used for taps, dishwashers and leaks increased, while those for washing machines and gardens fell.

In 2000, almost a third of household water (30%) was used for flushing toilets, and a quarter for showers and baths. By 2025, these positions had been reversed. The share for toilets had fallen to 19%, while showers and baths had risen to just over a third (34%), making them the largest use of water by some distance.

Among the smaller categories, taps rose from 14% to 18%, almost equalling the share for toilet flushing in 2025. The share for washing machines declined from 16% to 12%, and the garden's share fell from 10% to 7%. Dishwashers used only 2% of water in 2000, but this figure doubled to 4%. The proportion of water lost through leaks also doubled, from 3% to 6%.`,
        notes: {
          ta: "The overview identifies the change in the largest use and the main increases and decreases. All figures are accurate, and fractions are used correctly ('almost a third', 'a quarter', 'just over a third').",
          cc: "Logical grouping: the two largest uses first, then the smaller categories. Linking ('By 2025, these positions had been reversed', 'Among the smaller categories', 'also') is clear and natural.",
          lr: "Precise vocabulary: 'taken its place', 'these positions had been reversed', 'by some distance', 'declined', 'lost through leaks'.",
          gra: "Accurate range: past perfect active and passive ('had taken', 'had been reversed', 'had fallen'), participle clauses ('making them…', 'almost equalling the share…'), ellipsis ('and a quarter for showers and baths'). Error-free.",
        },
        study: {
          grammar: [
            ["Past perfect passive", "By 2025, these positions had been reversed.", "A short, powerful sentence for a swap in ranking."],
            ["Ellipsis after 'and'", "almost a third of household water (30%) was used for flushing toilets, and a quarter for showers and baths", "'was used' is not repeated."],
            ["'by some distance'", "making them the largest use of water by some distance", "= clearly; by a large margin."],
          ],
          vocab: [
            ["proportions", "shares; parts of a whole"],
            ["reversed", "changed to the opposite order"],
            ["declined", "went down"],
            ["leaks", "water escaping through holes or cracks"],
            ["categories", "groups"],
          ],
          phrases: ["taken its place", "these positions had been reversed", "by some distance", "the smaller categories", "lost through leaks", "just over a third"],
          sentences: ["By 2025, these positions had been reversed.", "The proportion of water lost through leaks also doubled, from 3% to 6%."],
        },
      },
      {
        approach: "Increases vs decreases",
        text: `The charts compare how the water used in homes in a particular city was divided between seven purposes in 2000 and 2025.

It is clear that the pattern of household water use changed noticeably over the twenty-five years. The most significant change was that showers and baths replaced toilet flushing as the largest use of water. Four uses took up a larger share in 2025, while three accounted for a smaller one.

The uses whose shares increased were showers and baths, taps, dishwashers and leaks. Showers and baths rose by 9 percentage points to 34%, and taps grew from 14% to 18%. Although dishwashers and leaks remained small categories, both doubled their shares, to 4% and 6% respectively, so that in 2025 leaks accounted for almost as much water as gardens.

On the other hand, toilet flushing fell dramatically from 30% to 19%, a drop of 11 percentage points. There were also smaller decreases for washing machines, from 16% to 12%, and for gardens, from 10% to 7%. Combined, these three uses accounted for 56% of household water in 2000 but only 38% in 2025.`,
        notes: {
          ta: "A valid organisation by direction of change. The overview is clear, and all calculations are correct (+9 points for showers; −11 points for toilets; 56% vs 38% combined). The comparison of leaks with gardens is accurate and insightful.",
          cc: "Clear topic sentences ('The uses whose shares increased were…', 'On the other hand, toilet flushing fell dramatically') and concise linking ('Although', 'so that', 'Combined').",
          lr: "Varied vocabulary: 'divided between seven purposes', 'changed noticeably', 'replaced… as the largest use', 'doubled their shares', 'fell dramatically', 'a drop of 11 percentage points'.",
          gra: "Accurate range: relative clause with 'whose', 'so that' result clause, past participle at the start ('Combined, …'), 'almost as much… as'. Error-free.",
        },
        study: {
          grammar: [
            ["Relative clause with 'whose'", "The uses whose shares increased were showers and baths, taps, dishwashers and leaks.", "Starts a paragraph by grouping the categories."],
            ["'replace X as Y'", "showers and baths replaced toilet flushing as the largest use of water", "Describes a change in first place."],
            ["'almost as much … as'", "leaks accounted for almost as much water as gardens", "Compares two similar shares (6% and 7%)."],
          ],
          vocab: [
            ["noticeably", "clearly"],
            ["replaced", "took the place of"],
            ["dramatically", "suddenly and by a large amount"],
            ["purposes", "uses; reasons"],
            ["respectively", "in the order mentioned"],
          ],
          phrases: ["divided between seven purposes", "changed noticeably", "doubled their shares", "fell dramatically", "a drop of 11 percentage points", "almost as much water as"],
          sentences: ["The most significant change was that showers and baths replaced toilet flushing as the largest use of water.", "Combined, these three uses accounted for 56% of household water in 2000 but only 38% in 2025."],
        },
      },
    ],
  },
  {
    id: "t1-pie-09",
    task: 1,
    type: "pie",
    topic: "environment",
    title: "Waste sent to landfill",
    prompt: "The pie charts below show the types of waste sent to landfill in one city in 2005 and 2025.",
    visuals: [
      {
        kind: "pie",
        title: "Composition of waste sent to landfill",
        pies: [
          { label: "2005", slices: [{ name: "Food & garden", value: 38 }, { name: "Paper & card", value: 24 }, { name: "Plastics", value: 12 }, { name: "Glass & metal", value: 11 }, { name: "Textiles", value: 5 }, { name: "Other", value: 10 }] },
          { label: "2025", slices: [{ name: "Food & garden", value: 22 }, { name: "Paper & card", value: 10 }, { name: "Plastics", value: 29 }, { name: "Glass & metal", value: 6 }, { name: "Textiles", value: 13 }, { name: "Other", value: 20 }] },
        ],
      },
    ],
    plan: {
      thinking: [
        "The pies show the composition (shares) of landfill waste, not the amount. A falling share does not prove less waste in tonnes.",
        "Food & garden waste was the largest category in 2005; plastics in 2025. Textiles more than doubled; paper fell to less than half.",
      ],
      thesis: "Food and garden waste made up the largest share of landfill in 2005, but by 2025 plastics had become the largest category, and textiles and other waste also grew in share.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Food → plastics; organic and paper shares fell.", develop: [] },
        { role: "Body 1", idea: "Categories that fell.", develop: [] },
        { role: "Body 2", idea: "Categories that rose.", develop: [] },
      ],
      language: ["composition", "make up", "the largest category", "more than doubled", "less than half", "proportion"],
    },
    samples: [
      {
        approach: "Falls, then rises",
        text: `The pie charts show the composition of the waste that one city sent to landfill in 2005 and 2025, divided into six categories.

Overall, the make-up of landfill waste changed significantly. In 2005, food and garden waste formed the largest category, but by 2025 plastics had taken its place. The shares of organic waste, paper and glass and metal fell, whereas plastics, textiles and other waste made up larger proportions.

In 2005, food and garden waste made up 38% of landfill, but this share had fallen to 22% by 2025. Paper and card showed an even greater relative decline, dropping from almost a quarter of the total (24%) to just 10%. The proportion of glass and metal was also roughly halved, from 11% to 6%.

By contrast, plastics more than doubled their share, from 12% to 29%, becoming the largest single category in 2025. Textiles also grew considerably, from only 5% of landfill waste to 13%. Finally, the share of other types of waste doubled from 10% to 20%, making it the third-largest category at the end of the period.`,
        notes: {
          ta: "The overview identifies the change in the largest category and which shares rose and fell. All figures and comparisons are accurate ('an even greater relative decline', 'roughly halved', 'more than doubled', 'the third-largest category').",
          cc: "Logical grouping of falls and rises, linked by 'By contrast'. Each paragraph moves from the most important category to the least.",
          lr: "Precise vocabulary: 'composition', 'make-up', 'formed the largest category', 'taken its place', 'an even greater relative decline', 'roughly halved', 'the largest single category'.",
          gra: "Accurate range: past perfect ('had taken', 'had fallen'), passive participle ('divided into six categories'), participle clauses ('becoming…', 'making it…'). Error-free.",
        },
        study: {
          grammar: [
            ["Past participle phrase after a noun", "the waste that one city sent to landfill in 2005 and 2025, divided into six categories", "'divided into…' adds detail about how the data is organised."],
            ["'relative decline' vs absolute change", "Paper and card showed an even greater relative decline, dropping from almost a quarter of the total (24%) to just 10%", "Relative = compared with its own starting size."],
            ["Participle clause showing a new rank", "becoming the largest single category in 2025", "Shows the result of the increase."],
          ],
          vocab: [
            ["composition", "the parts that something is made of"],
            ["make-up", "the parts that form something"],
            ["organic", "from living things, such as food and plants"],
            ["landfill", "a place where waste is buried in the ground"],
            ["textiles", "cloth and clothes"],
          ],
          phrases: ["the make-up of landfill waste", "formed the largest category", "taken its place", "an even greater relative decline", "roughly halved", "the largest single category"],
          sentences: ["Overall, the make-up of landfill waste changed significantly.", "By contrast, plastics more than doubled their share, from 12% to 29%, becoming the largest single category in 2025."],
        },
      },
      {
        approach: "Ranking in each year",
        text: `The two pie charts compare the proportions of different types of waste that were sent to landfill sites in a particular city in 2005 and 2025.

It is clear that food, garden and paper waste made up a much smaller share of landfill in 2025 than in 2005, while plastics, textiles and other materials made up a larger share. As a result, plastics replaced food and garden waste as the main type of landfill waste.

In 2005, food and garden waste and paper and card together accounted for 62% of landfill, almost two thirds of the total. Plastics came next with 12%, followed closely by glass and metal (11%) and other waste (10%), while textiles made up the smallest share, at only 5%.

By 2025, the ranking had changed considerably. Plastics now represented 29% of landfill waste, ahead of food and garden waste at 22% and other waste at 20%. Textiles, with 13%, had overtaken paper and card, which had fallen to 10%. Glass and metal had become the smallest category, at 6%. Food, garden and paper waste combined now made up less than a third of the total, at 32%.`,
        notes: {
          ta: "A valid organisation by year that compares rankings. The overview is clear, and all figures and calculations are correct (62% ≈ almost two thirds; 32% < a third; textiles overtaking paper).",
          cc: "Each paragraph describes one year in order of size, with a clear topic sentence for 2025 ('By 2025, the ranking had changed considerably'). 'came next', 'followed closely by' and 'ahead of' express ranking smoothly.",
          lr: "Varied vocabulary: 'landfill sites', 'replaced… as the main type', 'almost two thirds', 'followed closely by', 'represented', 'ahead of', 'overtaken'.",
          gra: "Accurate range: past perfect ('had changed', 'had overtaken', 'had fallen', 'had become'), relative clauses, participle phrase ('followed closely by'). Error-free.",
        },
        study: {
          grammar: [
            ["Language of ranking", "Plastics came next with 12%, followed closely by glass and metal (11%) and other waste (10%)", "'came next' and 'followed closely by' list categories in order."],
            ["'ahead of' for comparison", "Plastics now represented 29% of landfill waste, ahead of food and garden waste at 22%", "Shows which category is larger."],
            ["Past perfect for a new ranking", "Textiles, with 13%, had overtaken paper and card, which had fallen to 10%", "Two past perfect verbs show changes completed by 2025."],
          ],
          vocab: [
            ["represented", "made up; was equal to"],
            ["ranking", "the order from highest to lowest"],
            ["overtaken", "gone past"],
            ["combined", "added together"],
            ["sites", "places"],
          ],
          phrases: ["landfill sites", "almost two thirds", "followed closely by", "the ranking had changed considerably", "ahead of", "less than a third"],
          sentences: ["By 2025, the ranking had changed considerably.", "As a result, plastics replaced food and garden waste as the main type of landfill waste."],
        },
      },
    ],
  },
  {
    id: "t1-pie-10",
    task: 1,
    type: "pie",
    topic: "technology",
    title: "How teenagers and adults use their phones",
    prompt: "The pie charts below show how teenagers and adults in one country divided their smartphone time between different activities in 2024.",
    visuals: [
      {
        kind: "pie",
        title: "Share of smartphone time by activity, 2024",
        pies: [
          { label: "Teenagers (13–17)", slices: [{ name: "Social media", value: 36 }, { name: "Watching videos", value: 27 }, { name: "Gaming", value: 18 }, { name: "Messaging & calls", value: 11 }, { name: "News & information", value: 2 }, { name: "Other", value: 6 }] },
          { label: "Adults (18+)", slices: [{ name: "Social media", value: 24 }, { name: "Watching videos", value: 18 }, { name: "Gaming", value: 8 }, { name: "Messaging & calls", value: 26 }, { name: "News & information", value: 14 }, { name: "Other", value: 10 }] },
        ],
      },
    ],
    plan: {
      thinking: [
        "Shares of each group's phone time. Teenagers: social media first; adults: messaging & calls first.",
        "Entertainment (social media + videos + gaming): teens 81% vs adults 50%. News: 2% vs 14% (seven times).",
      ],
      thesis: "Teenagers spent most of their phone time on entertainment, especially social media, while adults divided their time more evenly, with communication taking the largest share.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Teens: entertainment; adults: more balanced, communication first.", develop: [] },
        { role: "Body 1", idea: "Entertainment activities.", develop: [] },
        { role: "Body 2", idea: "Communication, news and other.", develop: [] },
      ],
      language: ["the lion's share", "a more even spread", "combined", "seven times as large", "entertainment", "communication"],
    },
    samples: [
      {
        approach: "Entertainment, then practical uses",
        text: `The pie charts compare how teenagers aged 13 to 17 and adults in one country divided the time they spent on their smartphones between six activities in 2024.

Overall, teenagers spent the vast majority of their phone time on entertainment, with social media taking the largest share. Adults, on the other hand, divided their time more evenly, and the largest share of their phone use went on messaging and calls.

Social media, videos and gaming together accounted for 81% of teenagers' smartphone time, compared with exactly half of adults' time. Social media alone made up more than a third of teenagers' phone use (36%), whereas the figure for adults was 24%. Teenagers also devoted a larger share of their time to watching videos (27% versus 18%), and the proportion they spent on gaming, at 18%, was more than twice that of adults (8%).

The pattern was reversed for more practical activities. Messaging and calls represented 26% of adults' phone time, the largest single category for this group, but only 11% for teenagers. The difference was even more striking for news and information, which took up 14% of adults' time but a mere 2% of teenagers'. Other activities accounted for 10% and 6% respectively.`,
        notes: {
          ta: "The overview compares the two groups' main patterns clearly. Details are accurate and include useful calculations (entertainment 81% vs 50%; gaming more than twice that of adults).",
          cc: "Logical grouping into entertainment and practical uses, with each paragraph comparing both groups. 'The pattern was reversed for more practical activities' and 'The difference was even more striking' link the ideas well.",
          lr: "Precise vocabulary: 'the vast majority', 'divided their time more evenly', 'went on', 'alone made up', 'the largest single category', 'a mere 2%'.",
          gra: "Accurate range: 'with' + noun + -ing, comparisons ('more than twice that of adults'), non-defining relative clause, ellipsis ('but a mere 2% of teenagers''). Error-free.",
        },
        study: {
          grammar: [
            ["'that of' to avoid repetition", "the proportion they spent on gaming, at 18%, was more than twice that of adults (8%)", "'that of adults' = 'the proportion of adults'."],
            ["'alone' for emphasis", "Social media alone made up more than a third of teenagers' phone use", "'X alone' = just X, without the others."],
            ["'a mere' + number", "news and information, which took up 14% of adults' time but a mere 2% of teenagers'", "'a mere' stresses that a number is very small."],
          ],
          vocab: [
            ["majority", "the larger part"],
            ["evenly", "equally"],
            ["practical", "useful in everyday life"],
            ["striking", "very noticeable"],
            ["mere", "only; just"],
          ],
          phrases: ["the vast majority", "divided their time more evenly", "went on", "the largest single category", "The pattern was reversed", "a mere 2%"],
          sentences: ["The pattern was reversed for more practical activities.", "Social media, videos and gaming together accounted for 81% of teenagers' smartphone time, compared with exactly half of adults' time."],
        },
      },
      {
        approach: "Teenagers, then adults",
        text: `The charts show the proportions of their smartphone time that teenagers and adults in a particular country spent on different activities in 2024.

It is clear that the two age groups used their phones in quite different ways. For teenagers, social media was by far the most time-consuming activity, while adults spent the most time communicating with others through messages and calls.

Teenagers' phone use was dominated by social media, which accounted for 36% of their time. Watching videos came second at 27%, followed by gaming at 18%, so entertainment of these three kinds made up over four fifths of their smartphone use. In contrast, communication took up only 11% of their time, and news and information just 2%, the smallest share in either chart.

Adults' time was spread more evenly across the six activities. Messaging and calls formed the largest share, at 26%, closely followed by social media at 24%. Watching videos accounted for 18% and news and information for 14%, seven times the share for teenagers. Gaming made up only 8% of adults' phone time, less than half the teenage figure, while other uses accounted for 10%.`,
        notes: {
          ta: "A valid organisation by group, with an accurate overview and details. Calculations and comparisons are correct ('over four fifths' = 81%; 'seven times the share for teenagers'; 'less than half the teenage figure').",
          cc: "Clear topic sentences for each paragraph ('Teenagers' phone use was dominated by…', 'Adults' time was spread more evenly…'). Ranking language and comparisons connect the two charts.",
          lr: "Varied vocabulary: 'by far the most time-consuming activity', 'dominated by', 'came second', 'over four fifths', 'spread more evenly', 'closely followed by'.",
          gra: "Accurate range: relative clauses ('which accounted for 36%'), ellipsis ('and news and information just 2%'), passive ('was dominated by', 'was spread'), comparatives and multiples. Error-free.",
        },
        study: {
          grammar: [
            ["Passive 'be dominated by'", "Teenagers' phone use was dominated by social media", "A natural way to describe the largest slice."],
            ["Fractions for combined shares", "entertainment of these three kinds made up over four fifths of their smartphone use", "81% ≈ over four fifths."],
            ["'closely followed by'", "Messaging and calls formed the largest share, at 26%, closely followed by social media at 24%", "Introduces a second figure that is almost the same."],
          ],
          vocab: [
            ["time-consuming", "taking a lot of time"],
            ["dominated", "mostly made up of"],
            ["spread", "divided across"],
            ["communicating", "sharing information with others"],
            ["formed", "made up"],
          ],
          phrases: ["by far the most time-consuming activity", "dominated by social media", "came second", "over four fifths", "spread more evenly", "closely followed by"],
          sentences: ["It is clear that the two age groups used their phones in quite different ways.", "Adults' time was spread more evenly across the six activities."],
        },
      },
    ],
  },
];
