import type { Task1Prompt } from "../types";

export const TASK1_TABLE_D: Task1Prompt[] = [
  {
    id: "t1-table-13",
    task: 1,
    type: "table",
    topic: "environment",
    title: "Production of five crops",
    prompt: "The table below shows the production of five crops in one country in 2000, 2010 and 2020.",
    visuals: [
      {
        kind: "table",
        title: "Crop production (million tonnes)",
        columns: ["Crop", "2000", "2010", "2020"],
        rows: [
          ["Rice", 32.5, 40.0, 42.8],
          ["Maize", 2.0, 4.6, 4.7],
          ["Coffee", 0.8, 1.1, 1.8],
          ["Cassava", 2.0, 8.5, 10.5],
          ["Sugar cane", 15.0, 16.2, 11.8],
        ],
        note: "Figures are simplified for practice.",
      },
    ],
    plan: {
      thinking: [
        "Rice was by far the largest crop in every year. Sugar cane was second but fell in 2020, the only decline.",
        "Fastest growth: cassava (more than fivefold), then maize (more than doubled, then flat), coffee (more than doubled).",
      ],
      thesis: "Rice remained by far the largest crop and grew steadily; most crops increased, especially cassava, but sugar cane fell after 2010.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Rice dominant; growth in four; sugar cane fell.", develop: [] },
        { role: "Body 1", idea: "Rice and sugar cane.", develop: [] },
        { role: "Body 2", idea: "Cassava, maize, coffee.", develop: [] },
      ],
      language: ["production", "by far the largest", "more than fivefold", "level off", "the only crop to decline", "million tonnes"],
    },
    samples: [
      {
        approach: "Large crops, then smaller crops",
        text: `The table shows how much rice, maize, coffee, cassava and sugar cane was produced in one country in 2000, 2010 and 2020.

Overall, rice was by far the largest crop throughout the period, and production increased for four of the five crops. Cassava showed the most dramatic growth, whereas sugar cane was the only crop whose output fell by 2020.

Rice production rose from 32.5 million tonnes in 2000 to 40.0 million tonnes in 2010, after which growth slowed, reaching 42.8 million tonnes in 2020. This was almost four times the amount of the second-largest crop in that year. Sugar cane was the second biggest crop in 2000 and 2010, increasing slightly from 15.0 to 16.2 million tonnes, but production then dropped sharply to 11.8 million tonnes, its lowest level.

Among the smaller crops, cassava grew remarkably, from 2.0 million tonnes in 2000 to 8.5 million in 2010 and 10.5 million in 2020, more than five times its original level. Maize production also more than doubled in the first decade, from 2.0 to 4.6 million tonnes, but it then remained almost unchanged at 4.7 million. Coffee was the smallest crop, but its output rose steadily, from 0.8 to 1.8 million tonnes.`,
        notes: {
          ta: "The overview identifies the dominant crop, the general increase, the fastest growth and the one decline. All figures and calculations are accurate ('almost four times', 'more than five times', 'more than doubled').",
          cc: "Logical grouping by size of crop. Linking ('after which growth slowed', 'but production then dropped sharply', 'Among the smaller crops', 'also') makes the progression clear.",
          lr: "Precise vocabulary: 'by far the largest crop', 'the most dramatic growth', 'output', 'its lowest level', 'grew remarkably', 'remained almost unchanged'.",
          gra: "Accurate range: relative clauses ('whose output fell', 'after which growth slowed'), passive ('was produced'), multiples. Error-free.",
        },
        study: {
          grammar: [
            ["Relative clause with 'whose'", "sugar cane was the only crop whose output fell by 2020", "Highlights the one exception."],
            ["'after which' for the next stage", "to 40.0 million tonnes in 2010, after which growth slowed", "Links two stages of a trend."],
            ["'more than five times its original level'", "more than five times its original level", "Compares the final figure with the first."],
          ],
          vocab: [
            ["output", "the amount produced"],
            ["remarkably", "in a surprising and noticeable way"],
            ["original", "first; at the beginning"],
            ["steadily", "gradually and regularly"],
            ["production", "the amount made or grown"],
          ],
          phrases: ["by far the largest crop", "the most dramatic growth", "its lowest level", "grew remarkably", "more than five times its original level", "remained almost unchanged"],
          sentences: ["Overall, rice was by far the largest crop throughout the period, and production increased for four of the five crops.", "Among the smaller crops, cassava grew remarkably"],
        },
      },
      {
        approach: "By decade",
        text: `The table gives figures for the production of five crops, in million tonnes, in a particular country at ten-year intervals from 2000 to 2020.

It is clear that rice dominated crop production in all three years. The output of most crops grew, particularly in the first decade, but growth slowed after 2010, and sugar cane production actually declined.

Between 2000 and 2010, all five crops increased. Rice rose by 7.5 million tonnes to 40.0 million, the largest increase in absolute terms. However, the fastest growth was in cassava, which more than quadrupled from 2.0 to 8.5 million tonnes, and maize, which more than doubled to 4.6 million. Coffee and sugar cane grew more modestly, to 1.1 and 16.2 million tonnes respectively.

From 2010 to 2020, the pattern was more mixed. Rice production increased by only 2.8 million tonnes, and maize hardly changed. Cassava continued to grow, adding 2.0 million tonnes to reach 10.5 million, and coffee rose to 1.8 million, its biggest increase of the period. In contrast, sugar cane fell by 4.4 million tonnes to 11.8 million, so cassava was now almost as large a crop as sugar cane.`,
        notes: {
          ta: "A valid chronological organisation. The overview is clear, and all calculations are correct (rice +7.5 and +2.8; cassava more than quadrupled; sugar cane −4.4; cassava almost as large as sugar cane in 2020).",
          cc: "Each paragraph covers a decade, with topic sentences that summarise the pattern ('Between 2000 and 2010, all five crops increased', 'From 2010 to 2020, the pattern was more mixed'). Linking is precise.",
          lr: "Varied vocabulary: 'dominated crop production', 'in absolute terms', 'more than quadrupled', 'grew more modestly', 'hardly changed', 'almost as large a crop as'.",
          gra: "Accurate range: relative clauses ('which more than quadrupled…'), 'respectively', participle clause ('adding 2.0 million tonnes'), 'as large a crop as'. Error-free.",
        },
        study: {
          grammar: [
            ["'in absolute terms' vs relative growth", "Rice rose by 7.5 million tonnes to 40.0 million, the largest increase in absolute terms. However, the fastest growth was in cassava", "Absolute = actual amount; relative = percentage. Use both to show analysis."],
            ["'as + adjective + a + noun + as'", "cassava was now almost as large a crop as sugar cane", "Note the word order: as large a crop as."],
            ["'the pattern was more mixed'", "From 2010 to 2020, the pattern was more mixed.", "A topic sentence for a period when trends differ."],
          ],
          vocab: [
            ["dominated", "was the largest part of"],
            ["absolute", "actual (not compared as a percentage)"],
            ["quadrupled", "became four times as large"],
            ["modestly", "by a small amount"],
            ["mixed", "including different kinds of change"],
          ],
          phrases: ["dominated crop production", "in absolute terms", "more than quadrupled", "grew more modestly", "hardly changed", "the pattern was more mixed"],
          sentences: ["From 2010 to 2020, the pattern was more mixed.", "Rice rose by 7.5 million tonnes to 40.0 million, the largest increase in absolute terms."],
        },
      },
    ],
  },
  {
    id: "t1-table-14",
    task: 1,
    type: "table",
    topic: "technology",
    title: "Online learning platform users",
    prompt: "The table below shows the number of users of an online learning platform in five regions and the average time they spent on it in 2020 and 2025.",
    visuals: [
      {
        kind: "table",
        title: "Users of an online learning platform",
        columns: ["Region", "Users 2020 (millions)", "Users 2025 (millions)", "Minutes per user per week 2020", "Minutes per user per week 2025"],
        rows: [
          ["North America", 18.0, 21.5, 95, 70],
          ["Europe", 15.5, 19.0, 85, 72],
          ["Asia", 12.0, 38.0, 110, 125],
          ["Latin America", 4.5, 11.0, 80, 90],
          ["Africa", 1.5, 7.5, 60, 105],
        ],
        note: "Figures are simplified for practice.",
      },
    ],
    plan: {
      thinking: [
        "Two measures: users (millions) and time per user. They did not always move together.",
        "Users rose everywhere; Asia overtook North America to become the largest (12 → 38). Africa grew fivefold.",
        "Time per user fell in North America and Europe but rose in the other three; Asia highest; Africa's rose most (60 → 105).",
      ],
      thesis: "User numbers grew in every region, with Asia becoming the largest market, but time spent per user fell in North America and Europe while rising elsewhere.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase.", develop: [] },
        { role: "Overview", idea: "Users up everywhere; Asia largest; time down in NA/Europe.", develop: [] },
        { role: "Body 1", idea: "Users.", develop: [] },
        { role: "Body 2", idea: "Time per user.", develop: [] },
      ],
      language: ["user base", "overtake", "fivefold", "engagement", "time spent per user", "move in opposite directions"],
    },
    samples: [
      {
        approach: "Users, then time",
        text: `The table compares the number of people using an online learning platform in five world regions and the average weekly time each user spent on it in 2020 and 2025.

Overall, the number of users increased in every region, and Asia replaced North America as the platform's largest market. However, the average time spent per user moved in different directions, falling in North America and Europe but rising in Asia, Latin America and Africa.

In 2020, North America had the most users, at 18.0 million, followed by Europe with 15.5 million and Asia with 12.0 million. By 2025, Asia's user base had more than tripled to 38.0 million, almost twice the figure for North America, which had grown more modestly to 21.5 million. Europe also saw moderate growth, to 19.0 million. The fastest growth, however, was in Africa, where users increased fivefold from 1.5 to 7.5 million, while Latin America's total more than doubled to 11.0 million.

Asian users spent the most time on the platform, and their average weekly time rose from 110 to 125 minutes. Users in Africa showed the largest increase, from 60 to 105 minutes, and Latin American users also spent more time, 90 minutes compared with 80. In contrast, average time fell from 95 to 70 minutes in North America and from 85 to 72 minutes in Europe, so by 2025 these two regions had the lowest figures.`,
        notes: {
          ta: "The overview clearly separates the two measures and identifies the key features. All figures and calculations are accurate ('more than tripled', 'almost twice the figure for North America', 'fivefold', 'more than doubled'), and the final observation about the lowest figures is correct.",
          cc: "A clear structure, users in Body 1 and time in Body 2. Ranking language and contrast ('followed by', 'The fastest growth, however', 'In contrast') make comparisons easy to follow.",
          lr: "Precise vocabulary: 'replaced… as the platform's largest market', 'moved in different directions', 'user base', 'grown more modestly', 'moderate growth', 'increased fivefold'.",
          gra: "Accurate range: past perfect ('had more than tripled', 'had grown'), relative clauses with 'which' and 'where', ellipsis ('and from 85 to 72 minutes in Europe'). Error-free.",
        },
        study: {
          grammar: [
            ["'replace X as Y'", "Asia replaced North America as the platform's largest market", "Describes a change in first place."],
            ["Past perfect for growth by 2025", "By 2025, Asia's user base had more than tripled to 38.0 million", "Use with 'By' + year."],
            ["'move in different directions'", "the average time spent per user moved in different directions", "A neat overview phrase when some figures rise and others fall."],
          ],
          vocab: [
            ["platform", "a website or app where people do something"],
            ["moderate", "not large and not small"],
            ["fivefold", "five times as much"],
            ["modestly", "by a fairly small amount"],
            ["regions", "large areas of the world"],
          ],
          phrases: ["the platform's largest market", "moved in different directions", "user base", "grown more modestly", "moderate growth", "increased fivefold"],
          sentences: ["However, the average time spent per user moved in different directions, falling in North America and Europe but rising in Asia, Latin America and Africa.", "The fastest growth, however, was in Africa, where users increased fivefold from 1.5 to 7.5 million"],
        },
      },
      {
        approach: "Established vs growing regions",
        text: `The table provides data on the number of users of an online learning platform and the average amount of time per week that each user spent on it, in five regions in 2020 and 2025.

It is clear that the platform grew in all regions, but the pattern of growth differed. In the two regions where the platform was already well established, North America and Europe, user numbers rose modestly while time per user fell. In Asia, Latin America and Africa, both measures increased.

North America and Europe were the largest markets in 2020, with 18.0 million and 15.5 million users respectively. Over the next five years, each gained 3.5 million users, reaching 21.5 million and 19.0 million. At the same time, however, users in these regions became less engaged: average weekly time fell by 25 minutes in North America, to 70 minutes, and by 13 minutes in Europe, to 72 minutes.

The other three regions experienced much stronger growth. Asia's users rose by 26 million to 38.0 million, making it by far the largest market, and each user spent an average of 125 minutes a week on the platform, the highest figure in the table. In Latin America, users increased from 4.5 to 11.0 million and weekly time from 80 to 90 minutes. Africa had the smallest number of users, but this figure grew fivefold to 7.5 million, and average time rose by 45 minutes to 105 minutes, the largest increase of any region.`,
        notes: {
          ta: "A valid and insightful grouping (established vs growing regions). The overview summarises the contrasting patterns clearly, and all calculations are correct (+3.5 million in both NA and Europe; −25 and −13 minutes; Asia +26 million; Africa +45 minutes).",
          cc: "Each body paragraph deals with one group of regions, with clear topic sentences. 'At the same time, however' introduces the contrast within the first group effectively.",
          lr: "Varied vocabulary: 'well established', 'rose modestly', 'became less engaged', 'much stronger growth', 'by far the largest market', 'the largest increase of any region'.",
          gra: "Accurate range: relative clause with 'where', 'respectively', colon introducing detail, participle clause ('making it by far the largest market'), ellipsis. Error-free.",
        },
        study: {
          grammar: [
            ["Relative clause with 'where' + 'already'", "In the two regions where the platform was already well established, North America and Europe, user numbers rose modestly", "Groups regions by their situation."],
            ["'each gained' for the same change", "Over the next five years, each gained 3.5 million users", "Shows two regions had the same increase."],
            ["Colon before figures", "users in these regions became less engaged: average weekly time fell by 25 minutes in North America", "The colon introduces evidence."],
          ],
          vocab: [
            ["established", "well known and successful for a long time"],
            ["engaged", "interested and taking part actively"],
            ["markets", "areas or groups of customers"],
            ["respectively", "in the order mentioned"],
            ["measures", "ways of measuring"],
          ],
          phrases: ["well established", "rose modestly", "became less engaged", "much stronger growth", "by far the largest market", "the largest increase of any region"],
          sentences: ["The other three regions experienced much stronger growth.", "It is clear that the platform grew in all regions, but the pattern of growth differed."],
        },
      },
    ],
  },
];
