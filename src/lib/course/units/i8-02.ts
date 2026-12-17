/** Academic IELTS Band 8+, Unit 2, "The data behind the headlines". Original material. All studies, places, people and data are invented. */
import type { CourseUnit } from "../types";

export const I8_02: CourseUnit = {
  level: "I8",
  no: 2,
  code: "I8-02",
  title: "The data behind the headlines",
  theme: "Food systems",
  topic: "food",
  ielts: "Reading Passage 3 YNNG · Listening Part 4 · Task 1 mixed data · Speaking Part 2",
  goals: [
    "identify a writer's views in a demanding Passage 3 text and separate them from the views the writer reports",
    "follow a statistics lecture and record figures, fractions and corrections accurately",
    "use the grammar of a Band 9 report: precise approximation, multiples, noun patterns of change and respectively",
    "select the key features of two sets of data and write a Task 1 report with a clear overview",
    "say numbers, fractions and decimals fluently and with the right stress",
    "give a Part 2 long turn about a surprising fact with a precise, well-organised story",
  ],

  warmup: {
    intro: "Discuss these questions in pairs. Where you use a number, say exactly what it measures.",
    questions: [
      "Can you remember a statistic about food or farming that you read or heard recently? Did you believe it?",
      "Roughly how much of the food bought in your home do you think is thrown away? How could you find out?",
      "Why might two reports on the same problem give very different figures?",
    ],
  },

  reading: {
    title: "What the numbers leave out",
    lead: "Statistics about food shape public debate and public spending. They are also far less simple than the headlines suggest.",
    paras: [
      "Few kinds of number travel as quickly as statistics about food. The claim that two-fifths of all the fruit and vegetables grown in the world never reach a plate has been repeated by ministers, campaigners and supermarket executives so often that it has acquired the status of a fact. So has the warning that farmers must produce half as much food again by the middle of the century. Neither figure is simply wrong. Each, however, rests on assumptions that are rarely mentioned when it is quoted, and the assumptions matter, because public money and public attention tend to follow whichever number is loudest.",
      "Consider the origin of the waste figure. The version most often quoted came from a study commissioned by an intergovernmental body, whose authors had reliable data for only nine countries and filled the gaps by extrapolating from regions they considered similar. They were candid about the weakness of the method, describing their estimate as indicative and urging that it be refined. As the number travelled, the caveats fell away. It would be unfair to blame the original researchers for this: they did what was possible with the evidence available, and said so. The responsibility lies largely with those who have since repeated a rough approximation as though it were a measurement.",
      "A deeper problem is that waste has no agreed definition. Should the peel of a banana count, or the bones in a chicken? Is grain fed to animals wasted, or merely used? When a farmer leaves a field of cabbages unharvested because the market price has collapsed below the cost of picking them, the food has certainly not been eaten, yet the farmer has made a rational decision. Studies that adopt different answers to these questions produce estimates for the same country that differ by a factor of three. The choice of unit compounds the confusion. Most estimates are expressed by weight, which is the easiest quantity to record but the least informative: a tonne of discarded lettuce, which is mostly water, counts for exactly as much as a tonne of discarded rice, although the rice contains roughly twenty times as many calories.",
      "Where food is lost also varies enormously, and the variation has direct consequences for policy. In wealthier countries, the largest share of waste tends to occur at the end of the supply chain, in shops, restaurants and homes. In many lower-income countries, by contrast, most losses occur much earlier: in fields, in storage and on the way to market. A survey of 640 rice farmers in a river delta province, carried out over three harvests, found that just under a fifth of the crop was lost between harvest and sale, most of it to damp and pests in storage rather than to spoilage in transport. A campaign urging households to finish their meals, however worthy in a city of supermarkets, would make almost no difference there. A single global percentage conceals precisely the distinctions that a policymaker most needs to see.",
      "The forecast that food production must rise by half again raises a different kind of difficulty. It is not a measurement at all but a projection, and like all projections it assumes that certain trends will continue: that populations will grow as expected, that incomes will rise, and that rising incomes will be spent, as they have been in the past, on more meat and dairy, which require far more crops to produce than they supply in calories. Remove any of these assumptions and the figure shrinks. This does not make the projection useless. It does mean that it is better understood as a description of where current choices lead than as a target that farmers are obliged to meet.",
      "Even familiar measures of farm performance can mislead. A national average yield of, say, five tonnes of rice per hectare may describe very few actual farms, because it combines large, well-irrigated holdings producing far more with smallholdings on poor soil producing far less. Agricultural economists therefore pay increasing attention to the yield gap: the difference between what farmers actually harvest and what they could harvest on the same land with better seed, water and advice. In some regions this gap is wider than the increase in output that any new technology is likely to deliver within a decade, which suggests that the quickest gains may come not from the laboratory but from the adviser who visits the farm.",
      "Nor does total supply tell us who eats. Global food production per person has risen for most of the past sixty years, yet the number of people without enough to eat has fallen and risen again over the same period. Hunger, in most cases, is a problem of access rather than of absolute scarcity: of incomes, prices, roads and, at times, conflict. A statistic about how much food exists in the world is therefore a poor guide to how many people can afford it, and policies designed to raise output may do little for households that cannot buy what is already grown.",
      "What would better numbers look like? At a minimum, they would be gathered at each stage of the chain separately, use definitions that are stated rather than assumed, and be published with a range rather than a single point. One national pilot scheme suggests what is possible. Large food retailers were required to publish annual waste figures checked by independent auditors, and over four years the reported total fell by 18 per cent. Supporters hailed the result. Some caution is warranted, however: the first audits had also prompted retailers to reclassify some unsold food as redistributed to charities, so that part of the fall may reflect changes in reporting rather than in practice. Even so, a figure whose limitations are known is far more useful than one whose limitations have been forgotten.",
      "None of this is an argument for ignoring food statistics. Without them, it would be impossible to know whether hunger is falling, where harvests are being lost or whether a policy is working. The lesson is rather that a statistic about food is an argument in compressed form, and it deserves the scrutiny we would give to any argument. Before repeating one, it is worth asking three questions: what exactly was measured, where it was measured, and how certain the people who measured it were. The answers are rarely in the headline, but they are almost always more interesting than the number itself.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN. In Passage 3, separate the writer's own view from views the writer only reports (supporters hailed, has been repeated by ministers). Watch for strong words in the statement (worthless, most effective, always): the writer may agree with a softer version but not with that one.",
        items: [
          { q: "People who repeat a statistic carelessly are more to blame for its misuse than the researchers who first produced it.", answer: "YES" },
          { q: "Measuring food waste by weight gives a reliable picture of how much nutrition is lost.", answer: "NO" },
          { q: "A campaign encouraging households to finish their meals would substantially reduce losses in the river delta province.", answer: "NO" },
          { q: "The projection of a large rise in food production should be dismissed as worthless.", answer: "NO" },
          { q: "Retailers in other countries are likely to adopt audited waste reporting in the near future.", answer: "NOT GIVEN" },
          { q: "Part of the reported fall in retail waste in the pilot scheme may not reflect a real change in what retailers did.", answer: "YES" },
          { q: "The authors of the original waste estimate have since produced a more precise figure.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, a, b or c.",
        items: [
          {
            q: "The writer mentions the unharvested cabbages in paragraph C in order to show that",
            options: ["farmers are responsible for most food waste", "deciding what counts as waste can involve judgement", "low market prices are the main cause of food waste"],
            answer: 1,
          },
          {
            q: "According to paragraph D, the survey of rice farmers found that most losses happened",
            options: ["while the rice was being stored", "while the rice was being taken to market", "before the rice had been harvested"],
            answer: 0,
          },
          {
            q: "What does the writer suggest about the yield gap in paragraph F?",
            options: [
              "New technology is the only realistic way to close it.",
              "It is too small to make much difference to total output.",
              "In some regions, better support for farmers could raise output faster than new technology.",
            ],
            answer: 2,
          },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary. Choose ONE WORD ONLY from the passage for each answer.",
        items: [
          "The authors of the original waste estimate described it as [[indicative]] and asked for it to be refined.",
          "A national average yield combines large, well-irrigated holdings with [[smallholdings]] on poor soil.",
          "In most cases, hunger is a problem of [[access]] rather than of absolute scarcity.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["extrapolate", "verb", "estimate something unknown by extending what you know from other cases", "With data from only two provinces, it is risky to extrapolate to the whole country."],
      ["caveat", "noun", "a warning that something is true only under certain conditions", "The report's main finding came with an important caveat: the sample was very small."],
      ["candid", "adj", "honest and direct, even about weaknesses", "The minister was unusually candid about the failure of the scheme."],
      ["compound", "verb", "make a problem worse by adding to it", "Poor roads compound the difficulty of getting fresh produce to market."],
      ["spoilage", "noun", "the process of food going bad so that it cannot be eaten", "Refrigerated lorries have cut spoilage on the route to the city."],
      ["supply chain", "noun", "all the stages a product passes through from producer to buyer", "A shortage of drivers caused delays all along the supply chain."],
      ["smallholding", "noun", "a small farm, usually worked by one family", "Most rice in the region is grown on smallholdings of less than one hectare."],
      ["yield", "noun", "the amount of a crop produced on an area of land", "New seed varieties raised yields by almost a tenth."],
      ["projection", "noun", "an estimate of a future amount, based on present trends", "On current projections, demand for fish will exceed supply within a decade."],
      ["scarcity", "noun", "a situation in which there is not enough of something", "Water scarcity is already limiting harvests in the dry season."],
      ["reclassify", "verb", "put something into a different category", "Once the rules changed, many imports were reclassified as processed food."],
      ["scrutiny", "noun", "careful and critical examination", "The figures did not survive close scrutiny."],
      ["per capita", "adj / adv", "for each person", "Per capita consumption of dairy products has doubled in a generation."],
      ["skewed", "adj", "not evenly spread, so that an average is pulled one way", "Land ownership is heavily skewed: a few estates own most of the valley."],
      ["offset", "verb", "balance one effect with an opposite effect", "Higher prices for exports were offset by the rising cost of fertiliser."],
      ["staple", "noun / adj", "a basic food that people eat regularly and in large amounts", "Cassava is a staple in many parts of the tropics."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word from the list. Change the form if you need to.",
        items: [
          "The study's authors were [[candid]] about how little data they had.",
          "Every forecast should come with a [[caveat]] about the assumptions behind it.",
          "Better storage would cut [[spoilage]] far more cheaply than new seeds would raise output.",
          "Gains in rice output were [[offset]] by a fall in the maize harvest.",
          "Income in the region is so [[skewed]] that the average describes almost nobody.",
          "Rising fuel costs [[compound]] the problems facing small farmers.",
          "Total production rose, but [[per capita]] production fell because the population grew faster.",
          "Before quoting a figure, subject it to the same [[scrutiny]] as any other claim.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the word that is precise and correct in each sentence.",
        items: [
          { q: "Rice remains the ___ food of most households in the delta.", options: ["staple", "stable", "standard"], answer: 0 },
          { q: "The researchers ___ from nine countries to the whole world.", options: ["extracted", "extrapolated", "expanded"], answer: 1 },
          { q: "Two estimates for the same country differed ___ a factor of three.", options: ["in", "with", "by"], answer: 2 },
          { q: "Unsold food was ___ as 'donated', so the waste figure fell.", options: ["reclassified", "reclassification", "reclassifying"], answer: 0 },
          { q: "The shortage was a problem of access rather than absolute ___.", options: ["scarce", "scarcity", "scarcely"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "The grammar of a Band 9 report",
    notice:
      "Find these in the passage and the Task 1 model: just under a fifth of the crop was lost / the rice contains roughly twenty times as many calories / a reduction of 19 kilograms / whereas the other two recorded increases / (52 and 48 per cent respectively). A Band 7 report is accurate; a Band 9 report is also precise about how approximate a figure is, varies verb and noun patterns, and links figures to each other instead of listing them. Which example does each of these three things?",
    rules: [
      ["approximation: just under / well over / roughly / almost exactly + figure or fraction", "just under a fifth of the crop was lost between harvest and sale", "say how close the figure is; do not round 19 per cent up to 'a fifth' without just under"],
      ["multiples: X times as many / much … as; twice as …", "the rice contains roughly twenty times as many calories", "many for countable nouns, much for uncountable; avoid 'two times more than', which examiners read as imprecise"],
      ["noun pattern of change: a rise / fall / reduction of + amount", "a reduction of 19 kilograms", "varies the verb pattern (fell by 19 kilograms) and lets you add the size of a change as a comment"],
      ["whereas / while / by contrast for two groups", "whereas the other two recorded increases", "contrasts two groups in one sentence, which is how you show a key feature rather than list figures"],
      ["respectively: two figures in the same order as their subjects", "(52 and 48 per cent respectively)", "gives two figures without repeating the verb; the order must match exactly"],
    ],
    signals: {
      head: ["Verb pattern", "Noun pattern"],
      rows: [
        ["fell by 19 kilograms", "a fall of 19 kilograms"],
        ["rose to 63 kilograms", "a rise to 63 kilograms"],
        ["stood at 40 per cent", "a figure of 40 per cent"],
        ["fell by eight percentage points", "a fall of one-fifth in the share"],
      ],
    },
    trap: [
      { wrong: "Waste in Country D increased 9 kilograms.", right: "Waste in Country D increased by 9 kilograms.", why: "Use by for the size of a change and to for the final figure. Without a preposition the sentence is ungrammatical, and the reader cannot tell which you mean." },
      { wrong: "Country C wasted two times more food than Country D in 2015.", right: "In 2015, Country C wasted more than twice as much food per person as Country D.", why: "Two times more is ambiguous (twice as much, or three times as much?). Band 9 reports use as much / as many … as, with an approximation word where needed." },
      { wrong: "The share of spending on food fell from 40% to 32%, a fall of 8%.", right: "The share of spending on food fell from 40% to 32%, a fall of eight percentage points.", why: "When both figures are already percentages, the difference is measured in percentage points. A fall of 8 per cent would mean a fall from 40 to about 37." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. The exact word",
        instruction: "Choose the correct option for a Band 9 report.",
        items: [
          { q: "Between 2015 and 2025, waste in Country A fell ___ 74 kilograms per person.", options: ["by", "to", "at"], answer: 1 },
          { q: "There was a fall ___ 19 kilograms in Country C.", options: ["by", "of", "in"], answer: 1 },
          { q: "Fruit and vegetables accounted ___ 48 per cent of waste in Country A.", options: ["for", "to", "of"], answer: 0 },
          { q: "In 2015, Country C wasted more than ___ food per person as Country D.", options: ["twice as much", "two times more", "double more"], answer: 0 },
          { q: "The share fell from 40 to 32 per cent, a drop of eight ___.", options: ["per cent", "percentage points", "percentages"], answer: 1 },
          { q: "Countries C and A recorded falls of 19 and 18 kilograms ___.", options: ["relatively", "respectfully", "respectively"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Vary the pattern",
        instruction: "Complete the second sentence so that it means the same as the first. Use one to four words.",
        items: [
          "Waste in Country D rose by 9 kilograms. → There was [[a rise of]] 9 kilograms in waste in Country D.",
          "Country C's figure fell by 19 kilograms. → Country C saw [[a fall of]] 19 kilograms.",
          "The share of fruit and vegetables was 52 per cent. → The share of fruit and vegetables stood [[at]] 52 per cent.",
          "Waste fell in A and C. It rose in B and D. → Waste fell in A and C, [[whereas|while]] it rose in B and D.",
          "Country A's rice output was three times Country B's. → Country A produced three times [[as much rice as]] Country B.",
          "The rise was slightly below 20 per cent. → The rise was [[just under]] 20 per cent.",
        ],
      },
      {
        kind: "open",
        title: "C. Edit the candidate's report",
        instruction: "Each sentence comes from a Band 7.5 Task 1 answer and has one error. Write the corrected sentence.",
        items: [
          { q: "The waste of Country B increased 3 kilograms between 2015 and 2025.", answer: "Household waste in Country B increased by 3 kilograms between 2015 and 2025." },
          { q: "Country D's waste was the lowest, it was only 54 kilograms in 2015.", answer: "Country D's waste was the lowest, at only 54 kilograms in 2015." },
          { q: "Fruit and vegetables was accounted for 52% in Country C.", answer: "Fruit and vegetables accounted for 52% of household waste in Country C." },
          { q: "The share fell from 40% to 32%, which is a decrease of 8%.", answer: "The share fell from 40% to 32%, which is a decrease of eight percentage points." },
          { q: "In 2025, the number of kilograms wasted in Country D were 63.", answer: "In 2025, the figure for Country D was 63 kilograms per person." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 4: Reading food statistics",
    context: "You will hear a lecture from a course on food systems. The lecturer explains four common mistakes in reading statistics. Before you listen, read the notes and decide whether each gap needs a number or a word. Lecturers correct themselves: write the final figure.",
    speakers: {
      Lecturer: "male, Australian, lecturer in agricultural economics, relaxed and clear",
    },
    script: [
      ["Lecturer", "Right, let's make a start. In the last two sessions we looked at how food moves from farm to table. Today's a little different. I want to look at the numbers that are used to describe food systems, and in particular at four mistakes that turn up again and again when those numbers reach the headlines. None of them requires advanced mathematics to spot. They do, however, require you to slow down."],
      ["Lecturer", "The first is confusing totals with per capita figures. Take a country I'll call Country M. Over a ten-year period, its rice harvest rose by twelve per cent, and the agriculture ministry, quite understandably, celebrated. But over the same decade the population grew by fifteen per cent. So rice production per person, per capita, actually fell slightly. Whenever you see a total, the first question to ask is: how many people does it have to feed, and has that number changed?"],
      ["Lecturer", "The second mistake concerns averages. Suppose a survey of two thousand farms reports that the average farm income is four thousand eight hundred dollars a year. That sounds like a reasonable living. But incomes in farming are heavily skewed: a small number of very large farms earn a great deal, and they drag the average, the mean, upwards. In the survey I have in mind, the median income, that's the income of the farm exactly in the middle, was just two thousand nine hundred dollars. Sorry, two thousand seven hundred; I was reading from the wrong line. So half of the farms earned less than that, and most farms earned well below the so-called average. For anything to do with income or farm size, look for the median."],
      ["Lecturer", "Third: percentages and percentage points. In one region, the share of household spending that went on food fell from forty per cent to thirty-two per cent over fifteen years. Now, a journalist might write that spending on food fell by eight per cent. That's wrong. It fell by eight percentage points, which is a fall of one-fifth, or twenty per cent, in the share. The difference sounds pedantic, but in a policy document it can change the conclusion entirely."],
      ["Lecturer", "The fourth mistake is the choice of starting point. If you want a trend to look impressive, you begin in a bad year. Wheat output in one exporting country is often described as having risen by almost a third since 2012. What that sentence doesn't tell you is that 2012 was a drought year, when the harvest was unusually poor. Measured from the year before, the rise is closer to a tenth, which is respectable but hardly dramatic. So whenever a growth figure is quoted, check the base year, and ideally look at a three- or five-year average rather than a single year."],
      ["Lecturer", "In practice, these problems are often combined. A report might say that production of staple crops has grown faster than the population, which may well be true in total, while failing to mention that gains in one crop have been offset by losses in another, or that most of the growth has gone into animal feed rather than onto people's plates. That isn't necessarily dishonest. It's compression: a complicated situation squeezed into a single sentence, and the squeezing always leaves something out."],
      ["Lecturer", "So, for your assignment, I'd like you to take one food statistic from a recent news story and write no more than five hundred words explaining what it measures and what it leaves out. The deadline's the twentieth, not the thirteenth as it says on the handout. I've moved it back a week because of the field trip, so nobody has an excuse for being late. Any questions before we finish?"],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Listening Part 4: Note completion",
        instruction: "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Mistake 1: Country M's rice harvest rose by [[twelve|12]] per cent, but its population grew faster",
          "Mistake 2: farm incomes are heavily [[skewed]], so the mean is pulled upwards",
          "Mistake 3: a fall from 40% to 32% is a fall of eight percentage [[points]]",
          "this is a fall of one-[[fifth]] in the share",
          "Mistake 4: the base year, 2012, was a [[drought]] year",
          "better to use a three- or five-year [[average]]",
          "assignment: no more than [[five hundred|500]] words",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 4: Multiple choice",
        instruction: "Choose the correct letter, a, b or c.",
        items: [
          { q: "What was the median farm income in the survey?", options: ["$4,800", "$2,900", "$2,700"], answer: 2 },
          { q: "How does the lecturer describe reports that combine several of these problems?", options: ["as compression rather than dishonesty", "as deliberately misleading", "as careless arithmetic"], answer: 0 },
          { q: "When is the assignment due?", options: ["on the 13th", "on the 20th", "on the day of the field trip"], answer: 1 },
        ],
      },
    ],
  },

  pron: {
    title: "Numbers and fractions in fluent speech",
    explain: [
      "Stress tells the listener which number you mean. Thirty, forty and fifty are always stressed on the first syllable (THIRty). Thirteen to nineteen are stressed at the end when said alone (thirTEEN), so make the long /iː/ and the final /n/ clear; before a stressed word the stress often moves forward (FIFteen MINutes), which is exactly why the final /n/ matters.",
      "Say fractions, decimals and percentages as smooth chunks: two-thirds, three-quarters, one and a half, nought point five (or zero point five), forty-eight per cent. In per cent the first syllable is weak (/pə ˈsent/) and the number usually carries the main stress; hundred and thousand take no -s after a number: two thousand seven hundred.",
      "English uses a point, not a comma, for decimals: 2.5 is two point five. Vietnamese speakers often drop the final cluster in fifths, sixths and months; say every sound: /fɪfθs/.",
    ],
    drill: [
      "Just under a FIFTH of the crop | was lost in storage.",
      "It rose from thirTEEN | to THIRty per cent.",
      "Roughly two-THIRDS of the waste | was fruit and vegetables.",
      "Two thousand SEVen hundred dollars, | not two thousand NINE hundred.",
      "A fall of eight percentage POINTS | is a fall of a FIFTH.",
      "Nought point FIVE | of a tonne per hectare.",
      "Forty-EIGHT | and fifty-TWO per cent | respectively.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Say it as a fluent speaker would",
        instruction: "Choose the natural spoken form of each figure, then say it aloud.",
        items: [
          { q: "2.5 tonnes", options: ["two point five tonnes", "two comma five tonnes", "two dot five tonnes"], answer: 0 },
          { q: "⅔ of the harvest", options: ["two-three of the harvest", "two-thirdths of the harvest", "two-thirds of the harvest"], answer: 2 },
          { q: "1,500,000 people", options: ["one point five millions people", "fifteen hundred thousands people", "one and a half million people"], answer: 2 },
          { q: "30% (where is the stress?)", options: ["THIRty per cent", "thirTY per cent", "thirty PER cent"], answer: 0 },
          { q: "2,700 dollars", options: ["two thousands seven hundreds dollars", "two thousand seven hundred dollars", "two thousand and seven hundreds dollars"], answer: 1 },
          { q: "¾ of farms", options: ["three-fourth of farms", "three-quarters of farms", "three-quarter farms"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you usually cook at home, or do you eat out more often?",
      "Has your diet changed much in the last few years?",
      "Do you pay attention to where your food comes from?",
      "Do you enjoy news stories that contain a lot of numbers?",
    ],
    card: {
      cue: "Describe a piece of information, such as a statistic or a fact, that surprised you.",
      points: ["what the information was", "where you came across it", "why it surprised you"],
      explain:
        "and explain whether it has changed anything you do. In your minute, decide on the one number at the centre of your story and say it precisely (just under a fifth, not 'about 20%, I think'). Then plan a simple line: what you expected, what you found, what you do now. A clear contrast between expectation and reality makes the long turn feel organised without any memorised linking phrases.",
    },
    notes: [
      "student project, university canteen, cooked rice thrown away",
      "about 40 kg a day; just under a fifth of what was cooked",
      "expected waste on plates; most was rice cooked too early",
      "canteen now cooks in smaller batches; waste roughly halved",
      "I buy less, check the fridge; numbers need a story",
    ],
    model: {
      band: "Band 9",
      text:
        "The figure I'd like to talk about came from a project some classmates of mine did in my second year at university. They spent a fortnight weighing the cooked rice that our canteen threw away at the end of each day, and it came to around forty kilograms a day, which turned out to be just under a fifth of everything the kitchen cooked.\n\nI came across it because they presented it at a student forum, and I remember it partly because of the way they did it. Instead of just putting the number on a slide, they brought in a sack of rice weighing roughly the same amount and left it in front of the stage for the whole session. It was quite hard to ignore.\n\nWhat surprised me wasn't so much the amount as where it came from. I'd assumed, like most people, that the waste was what students left on their plates, so I was expecting the conclusion to be that we should all eat more carefully. In fact, plate waste was a fairly small part of it. Most of the rice was being cooked in huge batches early in the morning, so by the afternoon a lot of it had gone dry and couldn't be served. In other words, it wasn't really a question of individual habits at all; it was a question of planning.\n\nAnd it did lead to a change, at least in the canteen. The kitchen switched to cooking in smaller batches throughout the day, and when the students repeated the measurements the following term, the waste had roughly halved. Personally, it's made me far more conscious of how much I buy, and I check what's already in the fridge before I go shopping. But I think the bigger lesson for me was that a number on its own rarely changes anything. It needs a story that tells you what to do about it.",
    },
    part3: [
      "Why do you think statistics in the news are so often misunderstood?",
      "Whose responsibility is it to reduce food waste: governments, businesses or individuals?",
      "How has the way people in your country buy food changed over the last generation?",
      "Do you think the world will be able to feed everyone in fifty years' time? Why or why not?",
    ],
    phrases: [
      "The figure I'd like to talk about came from …",
      "It came to around …, which turned out to be …",
      "What surprised me wasn't so much … as …",
      "I'd assumed, like most people, that …",
      "In other words, it wasn't really a question of … at all; it was a question of …",
      "It's made me far more conscious of …",
      "To put that in perspective, …",
      "A number on its own rarely …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 1 · Mixed data (bar chart and table)",
        task: 1,
        prompt:
          "The bar chart below shows the amount of food thrown away per person by households in four countries in 2015 and 2025. The table shows what share of that waste was fruit and vegetables, bread and cereals, and other foods in 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Household food waste per person (bar chart: kg per year) and its composition in 2025 (table: % of total)",
          head: ["Country", "Waste 2015 (kg)", "Waste 2025 (kg)", "Fruit and vegetables 2025 (%)", "Bread and cereals 2025 (%)", "Other 2025 (%)"],
          rows: [
            ["Country A", "92", "74", "48", "22", "30"],
            ["Country B", "68", "71", "39", "31", "30"],
            ["Country C", "115", "96", "52", "21", "27"],
            ["Country D", "54", "63", "35", "40", "25"],
          ],
        },
        target: "180–200 words (at least 150 in the test)",
        plan: [
          { role: "Introduction", idea: "Paraphrase both sources in one sentence", develop: ["chart = kg per person, 2015 and 2025", "table = what the 2025 waste consisted of"] },
          { role: "Overview", idea: "Link the two sources: the key features only", develop: ["A and C fell sharply, B and D rose; C stayed highest, D lowest", "fruit and vegetables the largest category in three countries"] },
          { role: "Body 1", idea: "The bar chart: group the countries by direction of change", develop: ["C 115 → 96 (a fall of 19), A 92 → 74", "B 68 → 71, D 54 → 63, still the lowest"] },
          { role: "Body 2", idea: "The table: the main category and the exception", develop: ["fruit and vegetables: C 52%, A 48%, B 39%", "D the exception: bread and cereals 40%, fruit and vegetables 35%", "leave out 'other': not a key feature"] },
        ],
        model:
          "The bar chart compares the amount of food thrown away per person by households in four countries in 2015 and 2025, while the table breaks down the 2025 figures by type of food.\n\nOverall, the two countries with the highest levels of waste in 2015 reduced them considerably, whereas the other two recorded increases, although Country C remained the most wasteful and Country D the least. In three of the four countries, fruit and vegetables made up the largest share of what was discarded.\n\nCountry C's figure fell from 115 to 96 kilograms per person, a reduction of 19 kilograms. Country A achieved an almost identical fall, from 92 to 74 kilograms. By contrast, waste rose slightly in Country B, from 68 to 71 kilograms, and more markedly in Country D, from 54 to 63 kilograms, which nevertheless remained the lowest figure.\n\nFruit and vegetables accounted for around half of household waste in Countries C and A (52 and 48 per cent respectively) and for 39 per cent in Country B. Country D was the exception: bread and cereals formed its largest category, at 40 per cent, compared with 35 per cent for fruit and vegetables.",
        trap: "With two sources, a Band 7 answer describes the chart, then the table, as two separate reports. A Band 9 answer selects: one overview that covers both sources, groups the countries by pattern, and leaves out figures that add nothing (here the 'other' column). Every figure you do give must match the data exactly, and per cent figures from the table must not be confused with kilograms from the chart.",
      },
      {
        label: "Writing Task 2 · Discuss both views and give your opinion",
        task: 2,
        prompt:
          "Some people believe that the best way to ensure that everyone has enough food in the future is to increase production through new technology. Others think that reducing waste and improving the way food is distributed is more important. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "290–330 words (at least 250 in the test)",
        plan: [
          { role: "Introduction + Body 1", idea: "Position, then the case for production", develop: ["position: waste and access first, technology in a supporting role", "rising demand, less reliable harvests; better seed and irrigation spare forests"] },
          { role: "Body 2", idea: "The case for waste and distribution, and why it is stronger", develop: ["hunger is rarely a global shortage", "more output does little for families whose income has not risen; storage and roads help the most vulnerable now"] },
          { role: "Conclusion", idea: "Restate with the qualification", develop: ["technology's value depends on the system it serves", "modest technologies that help food survive the journey"] },
        ],
        model:
          "As the world's population continues to grow, there is broad agreement that food systems will have to change, but far less agreement about how. Some argue that the priority should be to produce more through technological innovation, while others contend that the food already grown would be sufficient if less of it were lost and more of it reached those who need it. In my view, the second position is the more persuasive, although technology has an indispensable part to play in achieving it.\n\nThe case for increasing production rests on scale and uncertainty. Demand for food will rise as populations grow and incomes increase, and climate change is likely to make harvests less reliable in many regions. Drought-resistant seed, more efficient irrigation and better fertilisers could raise yields on existing farmland, which would also reduce the pressure to clear forests for agriculture. From this perspective, relying on reductions in waste alone would be a dangerous gamble.\n\nYet hunger today is rarely caused by a global shortage. Enough food is produced to feed everyone; the difficulty is that a substantial proportion spoils in storage or is discarded by retailers and households, and that many of the poorest people cannot afford what remains. Raising output does little for a family whose income has not risen, and it achieves little if a fifth of a harvest still rots before it reaches market. Better storage, roads and markets, by contrast, would make more food available almost immediately, and would benefit precisely the farmers and consumers who are currently most vulnerable.\n\nOn balance, I believe that reducing losses and improving access should take priority, not because innovation is unimportant, but because its value depends on the system it serves. The most useful technologies, in fact, may well be the modest ones that help food survive the journey from field to table.",
        trap: "Discuss both views and give your opinion: give each view a fair, developed paragraph in its strongest form, and state your own position in the introduction, not only in the conclusion.",
      },
    ],
  },

  study: {
    grammar: [
      ["approximation + fraction", "just under a fifth of the crop was lost between harvest and sale", "precise about how approximate the figure is"],
      ["multiples", "roughly twenty times as many calories", "X times as many / much … as, not 'X times more than'"],
      ["noun pattern of change", "a reduction of 19 kilograms", "adds the size of a change as a comment"],
      ["respectively", "(52 and 48 per cent respectively)", "two figures in the same order as their subjects"],
    ],
    vocab: [
      ["caveats", "warnings that something is only true under certain conditions"],
      ["candid", "honest about weaknesses"],
      ["spoilage", "food going bad"],
      ["smallholdings", "small family farms"],
      ["scarcity", "not having enough of something"],
      ["scrutiny", "careful, critical examination"],
      ["skewed", "unevenly spread, pulling an average one way"],
      ["offset", "balanced by an opposite effect"],
    ],
    phrases: [
      "acquired the status of a fact",
      "filled the gaps by extrapolating",
      "the caveats fell away",
      "differ by a factor of three",
      "compounds the confusion",
      "a problem of access rather than of absolute scarcity",
      "an argument in compressed form",
      "published with a range rather than a single point",
    ],
    sentences: [
      "A single global percentage conceals precisely the distinctions that a policymaker most needs to see.",
      "Even so, a figure whose limitations are known is far more useful than one whose limitations have been forgotten.",
      "Raising output does little for a family whose income has not risen",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "The harvest rose [[by]] 12 per cent, but the population rose faster.",
        "There was a fall [[of]] 19 kilograms per person.",
        "Fruit and vegetables accounted [[for]] almost half of all household waste.",
        "In 2015, Country C wasted more than twice [[as much]] food per person as Country D.",
        "The share fell by eight percentage [[points]].",
        "The authors added several [[caveats]] about the accuracy of their estimate.",
        "Incomes are heavily [[skewed]], so the median is a better guide than the mean.",
        "Rice, wheat and maize are the world's most important [[staple]] crops.",
        "Gains in one region were [[offset]] by losses in another.",
      ],
    },
  ],

  vnTip:
    "Người Việt quen viết số thập phân bằng dấu phẩy (2,5) và đọc là \"hai phẩy năm\"; trong tiếng Anh phải viết 2.5 và đọc \"two point five\", còn dấu phẩy chỉ dùng để tách hàng nghìn (2,700). Khi cả hai số đã là phần trăm (40% → 32%), mức giảm là \"eight percentage points\", không phải \"8%\". Trong Task 1, overview không cần số liệu nhưng phải nêu được xu hướng chính của cả hai nguồn dữ liệu; đừng liệt kê mọi con số, hãy chọn những số chứng minh cho overview và kiểm tra lại từng số với bảng trước khi nộp.",
};
