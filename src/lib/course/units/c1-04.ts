/** C1 Unit 4, "The global economy". Original material, written to the CEFR. All research, surveys and data described are invented. */
import type { CourseUnit } from "../types";

export const C1_04: CourseUnit = {
  level: "C1",
  no: 4,
  code: "C1-04",
  title: "The global economy",
  theme: "Economics",
  topic: "work",
  ielts: "Reading: summary completion",
  goals: [
    "read a long article about global value chains and complete a summary of it",
    "hedge and boost claims precisely (tend to, may well, arguably, undoubtedly)",
    "follow a seminar in which a tutor helps students report research findings carefully",
    "use a fall-rise tone to sound tentative and a fall to sound certain",
    "talk about a product made abroad and discuss why people choose foreign brands",
    "write a Task 1 report on changing export data and a Task 2 essay with carefully hedged arguments",
  ],

  warmup: {
    intro: "Work in pairs. Look at the objects around you: your phone, your bag, your clothes.",
    questions: [
      "Where were three of these things made? How do you know?",
      "Do you think the label \"Made in …\" tells the whole story of a product? Why or why not?",
      "Which jobs in your city exist because of trade with other countries?",
    ],
  },

  reading: {
    title: "Who gains from a global product?",
    lead: "Modern products are made in pieces, all over the world. The writer asks who really benefits, and what it would take for countries like Vietnam to gain more.",
    paras: [
      "Pick up almost any manufactured object in a Hà Nội shop and try to say where it was made, and you will probably find the question harder than it sounds. A smartphone may be designed in one country, contain chips from a second and a screen from a third, and be assembled in a factory in Bắc Ninh before it is shipped to customers on four continents. The label says \"Made in Vietnam\", and in one sense that is accurate. In another sense, it is arguably misleading, because the product has been made, in pieces, almost everywhere. The same is increasingly true of cars, medicines and even furniture, which may cross several borders before they are finished.",
      "Economists describe this arrangement as a global value chain: a sequence of stages, from research and design through manufacturing to marketing and sales, each of which may take place in a different country. There is little doubt that such chains have transformed the world economy over the past four decades. Falling transport costs, cheaper communication and the gradual reduction of trade barriers have made it possible for companies to locate each stage wherever it can be done most efficiently. A single component may therefore travel thousands of kilometres before it reaches the factory where it is finally fitted.",
      "For countries such as Vietnam, joining these chains has undoubtedly brought substantial benefits. Factories assembling electronics, clothing and footwear have created millions of jobs, many of them for young people moving from rural provinces, and export earnings have helped to fund roads, ports and schools. Wages in manufacturing tend to be higher than those available in farming, and the skills workers acquire on a production line, from quality control to teamwork, are likely to be useful well beyond the factory. Foreign firms have also brought new management methods, which local suppliers have often adopted.",
      "However, the distribution of value along the chain is far from equal. The stages that generate the largest profits appear to be those at either end: research, design and branding at the beginning, and marketing, distribution and after-sales service at the end. Assembly, in the middle, tends to earn the smallest share. One rough calculation suggests that the country where a mid-range phone is assembled may retain only a small fraction of the price the customer finally pays. If this is even approximately correct, a country could export enormous quantities of goods while capturing relatively little of their value.",
      "Coffee offers a similar lesson. Vietnam is one of the world's largest coffee producers, yet much of its crop has traditionally been sold as unroasted beans, which are then roasted, blended, packaged and branded elsewhere. It is in these later stages, rather than on the farm, that most of the final price is created. In recent years, a growing number of Vietnamese companies have begun to roast and brand their own coffee for export, and although their share of the global market remains modest, the trend suggests that moving up the chain is possible.",
      "Moving up the value chain, or upgrading, is arguably the central challenge for middle-income economies. It typically requires investment in education, particularly in engineering and design, as well as in research facilities and reliable infrastructure. It also requires patience. Countries that have upgraded successfully in the past seem to have done so gradually, by first mastering production and then using that knowledge to develop products of their own. There is, it should be said, no guarantee that the process will succeed; some economies have remained in assembly for decades.",
      "Global chains also carry risks, which became clearly visible during recent disruptions to international shipping. When a single factory or port closes, the effects can spread along the chain within days, leaving shelves empty on the other side of the world. In response, some companies have started to shorten their chains or to spread production across several countries, a strategy often summed up as not putting all your eggs in one basket. For Vietnam, this shift may well bring new investment, although it is too early to judge how lasting the effect will be.",
      "None of this suggests that countries would be better off outside global value chains; the evidence points firmly in the other direction. What it does suggest is that participation alone is not enough. For the next generation of workers in Bắc Ninh or Đắk Lắk, the important question is not whether their country is part of the global economy, but which part of it they will occupy.",
    ],
    words: 0,
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "A global value chain is a [[sequence]] of stages, each of which may take place in a different country.",
          "Cheaper transport and communication and the reduction of [[trade barriers]] allowed companies to place each stage where it is most efficient.",
          "Factory workers may gain skills such as quality control and [[teamwork]].",
          "The most profitable stages, however, seem to be found at either [[end]] of the chain, while assembly earns the least.",
          "Much of Vietnam's coffee has been sold as [[unroasted beans]], so most of the final price is created elsewhere.",
          "Moving to more profitable stages, known as [[upgrading]], depends on investment in education, research and infrastructure.",
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Factory jobs in Vietnam generally pay more than work on farms.", answer: "TRUE" },
          { q: "Assembly is usually the most profitable stage in a global value chain.", answer: "FALSE" },
          { q: "Vietnamese coffee brands now control a large share of the world market.", answer: "FALSE" },
          { q: "Vietnam has set a target for the number of engineers it trains each year.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "Why does the writer call the label \"Made in Vietnam\" arguably misleading?", options: ["The phone was designed in Vietnam.", "The parts of the product come from many countries.", "The label is not required by law."], answer: 1 },
          { q: "What does the writer say about countries that have upgraded successfully?", options: ["They appear to have mastered production before developing their own products.", "They moved straight into design and branding.", "They avoided assembly work altogether."], answer: 0 },
          { q: "What is the writer's main conclusion?", options: ["Countries should leave global value chains.", "Joining a global chain guarantees economic success.", "The position a country holds in the chain matters most."], answer: 2 },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["assemble", "verb", "put the parts of something together", "The bikes are assembled in a small workshop in Đà Nẵng."],
      ["sequence", "noun", "a series of things that follow each other in a particular order", "Follow the sequence of steps carefully."],
      ["locate", "verb", "put a business or building in a particular place", "Many firms choose to locate near the port."],
      ["substantial", "adj", "large in amount or importance", "The new contract brought a substantial increase in income."],
      ["acquire", "verb", "gain a skill or knowledge, or obtain something", "She acquired excellent negotiating skills in her first job."],
      ["distribution", "noun", "the way something is shared out or spread among people or places", "The distribution of wealth in the region is very uneven."],
      ["generate", "verb", "produce or create something, such as income or jobs", "Tourism generates most of the island's income."],
      ["retain", "verb", "keep something; continue to have it", "Small farmers retain very little of the final price of rice."],
      ["margin", "noun", "the difference between the cost of making something and the price it sells for", "Supermarkets often work on very thin margins."],
      ["investment", "noun", "money put into a business or project to make a profit or achieve a result", "The province needs more investment in vocational training."],
      ["facility", "noun", "a building or piece of equipment provided for a particular purpose", "The university has opened a new testing facility."],
      ["disruption", "noun", "a problem that stops something from continuing normally", "The storm caused major disruption to flights."],
      ["participation", "noun", "the act of taking part in something", "Participation in the training scheme is voluntary."],
      ["sector", "noun", "one part of an economy, such as farming or tourism", "The service sector now employs more people than manufacturing."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "The new port is expected to [[generate]] thousands of jobs in the area.",
          "The company has decided to [[locate]] its new factory close to the airport.",
          "Because the [[margins|margin]] on cheap T-shirts are so thin, factories must sell millions of them.",
          "Heavy rain caused serious [[disruption]] to deliveries last week.",
          "Workers who [[acquire]] new skills are more likely to be promoted.",
          "Tourism is now the fastest-growing [[sector]] of the local economy.",
        ],
      },
    ],
  },

  grammar: {
    title: "Hedging and boosting",
    notice: "Find these phrases in the text. Which ones make a claim weaker or more careful (hedging)? Which ones make it stronger (boosting)? tend to be higher / appear to be / arguably misleading / There is little doubt that / has undoubtedly brought / may well bring / are likely to be useful",
    rules: [
      ["tend to / appear to / seem to + verb", "Wages in manufacturing tend to be higher than those available in farming", "Hedge: usually or apparently true, but not in every case."],
      ["may / might / could; may well", "this shift may well bring new investment", "may and might = possible; may well = quite likely. Never use two modals together."],
      ["be likely to; arguably", "are likely to be useful well beyond the factory", "likely / unlikely + to infinitive. arguably = it can reasonably be argued that."],
      ["reporting verbs that let the evidence speak", "the data suggests that electronics firms may be upgrading more quickly", "suggest, indicate and point to are more careful than prove or show."],
      ["boosters", "joining these chains has undoubtedly brought substantial benefits", "undoubtedly, clearly, there is little doubt that: the writer is sure. Use them only when the evidence is strong."],
    ],
    signals: {
      head: ["Hedges (more careful)", "Boosters (more certain)"],
      rows: [
        ["tend to, appear to, seem to", "clearly, certainly"],
        ["may, might, could, may well", "undoubtedly, without doubt"],
        ["likely, arguably, to some extent", "there is little doubt that"],
        ["the data suggests / indicates", "the evidence points firmly to"],
      ],
    },
    trap: [
      { wrong: "Globalisation is always good for poor countries.", right: "Globalisation tends to benefit developing countries, although not in every case.", why: "Absolute words (always, never, all) are easy to attack. In academic writing, hedge general claims." },
      { wrong: "It is undoubtedly that trade has grown.", right: "Trade has undoubtedly grown. / There is little doubt that trade has grown.", why: "undoubtedly is an adverb, so it goes with the verb. You cannot say \"It is undoubtedly that …\"." },
      { wrong: "Prices are likely rise next year. / Prices may will rise.", right: "Prices are likely to rise next year. / Prices may rise.", why: "likely is followed by to + verb. Never put two modal verbs together." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Hedge or boost?",
        instruction: "Choose the best word or phrase for the context in brackets.",
        items: [
          { q: "Exports ___ to rise again next year, but the forecast is uncertain. (cautious prediction)", options: ["will certainly", "are likely", "undoubtedly"], answer: 1 },
          { q: "___, the factory created more jobs than any other project in the province. (proven fact)", options: ["Clearly", "Arguably", "Perhaps"], answer: 0 },
          { q: "Small firms ___ find it harder to borrow money than large ones. (generally true)", options: ["always", "tend to", "must"], answer: 1 },
          { q: "This is ___ the most important trade agreement of the decade, though some economists would disagree. (a reasonable opinion)", options: ["undoubtedly", "certainly", "arguably"], answer: 2 },
          { q: "Our small survey ___ that young workers prefer flexible hours. (limited evidence)", options: ["suggests", "proves", "shows without doubt"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the hedged sentences",
        instruction: "Write one word in each gap.",
        items: [
          "Rising costs may [[well]] push some factories to move abroad.",
          "Larger firms [[tend]] to invest more in research than smaller ones.",
          "The new policy is [[likely|unlikely]] to have an effect within a year.",
          "Wages [[appear|seem]] to have risen faster in the cities than in rural areas.",
          "There is little [[doubt]] that the internet has changed the way we shop.",
        ],
      },
      {
        kind: "open",
        title: "C. Make the claim more academic",
        instruction: "Rewrite each sentence so that it is hedged appropriately. Use the word in brackets.",
        items: [
          { q: "Foreign investment creates good jobs. (tends)", answer: "Foreign investment tends to create good jobs." },
          { q: "Our interviews prove that design skills are scarce. (suggest)", answer: "Our interviews suggest that design skills may be scarce." },
          { q: "The trade agreement will increase coffee exports. (likely)", answer: "The trade agreement is likely to increase coffee exports." },
          { q: "This is the biggest economic change of the century. (arguably)", answer: "This is arguably the biggest economic change of the century." },
        ],
      },
    ],
  },

  listening: {
    title: "Seminar: reporting what you found",
    context: "You will hear an economics tutor discussing a small research project with two students, Hà and Tom. They interviewed managers at factories in an industrial park.",
    speakers: {
      Tutor: "male, British with a Nigerian accent, economics tutor, warm but demanding",
      "Hà": "female, Vietnamese, undergraduate student, thoughtful",
      Tom: "male, Australian, undergraduate student, enthusiastic",
    },
    script: [
      ["Tutor", "OK, so you've both read the article on value chains, and you've done your own mini-survey. Hà, Tom, tell me what you found."],
      ["Hà", "Right. We interviewed managers at thirty-two firms in an industrial park outside Hải Phòng. About half of them make clothing, and the rest are mostly electronics suppliers."],
      ["Tutor", "And how did you choose them?"],
      ["Tom", "Well, honestly, they were the ones that agreed to talk to us. We contacted about ninety companies altogether."],
      ["Tutor", "That's fine, but you'll need to say so clearly in your report. It's what we call a convenience sample, and it probably means that the firms who replied are more confident than average. So, what were the main findings?"],
      ["Tom", "The big one is that our data proves electronics firms are moving up the value chain faster than clothing firms."],
      ["Tutor", "Proves is a very strong word for thirty-two interviews. What exactly did you find?"],
      ["Hà", "About two thirds of the electronics firms said they'd started doing some design work in the past five years, compared with fewer than one in five of the clothing firms."],
      ["Tutor", "That's an interesting difference. But I'd phrase it more carefully. Something like: the data suggests that electronics firms may be upgrading more quickly. You can't rule out other explanations."],
      ["Tom", "Such as?"],
      ["Tutor", "Well, the electronics firms there tend to be larger, don't they? And larger firms can generally afford a design team. So the difference might be about size rather than sector."],
      ["Hà", "Oh, that's true. We did record the number of employees, so we could check that."],
      ["Tutor", "Excellent. Do that before you write anything else. What else came up?"],
      ["Hà", "The other thing that came up again and again was skills. Almost every manager said it's hard to find engineers with design experience. Several of them have started training programmes with local universities."],
      ["Tutor", "That fits quite well with the article, doesn't it? Upgrading depends on education. Did anyone say what was stopping them from doing more?"],
      ["Tom", "The most common answer was cost. Design software and testing equipment are expensive, and the margins on assembly are pretty thin. One manager put it nicely, actually. He said, \"We're asked to be innovative on a sewing budget.\" A few of the smaller firms also mentioned the cost of borrowing, which they said made it difficult to plan more than a year ahead."],
      ["Tutor", "That's a good quote. Use it. Now, your summary. How long is it at the moment?"],
      ["Hà", "About four hundred words."],
      ["Tutor", "It needs to be half that: two hundred words maximum. A summary isn't a shortened version of everything. It's the main argument and the key evidence, in your own words."],
      ["Tom", "So no quotes in the summary?"],
      ["Tutor", "Keep the quotes for the discussion section. And one last thing: please don't use the word undoubtedly anywhere in this report. With a sample like yours, very little is undoubted."],
      ["Hà", "Fair enough."],
      ["Tutor", "Send me the revised version by Thursday, and we'll look at it together in next week's seminar."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "How were the firms in the survey chosen?", options: ["at random from an official list", "because they agreed to be interviewed", "because they were the largest in the park"], answer: 1 },
          { q: "Why does the tutor object to the word proves?", options: ["The sample is too small for such a strong claim.", "The managers gave inaccurate answers.", "The article disagrees with the finding."], answer: 0 },
          { q: "What other explanation for the difference does the tutor suggest?", options: ["the age of the firms", "the location of the firms", "the size of the firms"], answer: 2 },
          { q: "What does the tutor say a summary should contain?", options: ["a shorter version of every section", "the main argument and the key evidence", "the best quotes from the interviews"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        items: [
          "Firms interviewed: [[thirty-two|32]]",
          "Companies contacted: about [[ninety|90]]",
          "Main skills problem: finding [[engineers]] with design experience",
          "Most common obstacle to doing more design work: [[cost]]",
          "Summary length: no more than [[two hundred|200]] words",
          "Revised version due: [[Thursday]]",
        ],
      },
    ],
  },

  pron: {
    title: "Intonation for tentative claims",
    explain: [
      "A falling tone (↘) sounds complete and certain: There's little doubt that trade has ↘GROWN.",
      "A fall-rise tone (↘↗) sounds tentative: it suggests \"but…\" or \"I'm not completely sure\". We often use it on hedges and on the key word of a careful claim: It ↘↗MIGHT be about size. In ↘↗THEORY, yes.",
      "In a seminar, a fall-rise lets you disagree politely, because it leaves room for the other person's view.",
    ],
    drill: [
      "It ↘↗MIGHT be about size rather than sector.",
      "In ↘↗THEORY, that's true.",
      "↘↗PROBably, but we'd need more data.",
      "That's ↘↗ARGuably the main reason.",
      "There's little doubt that exports have ↘RISen.",
      "The difference is ↘CLEAR.",
      "Your data ↘↗SUGgests it, but it doesn't ↘PROVE it.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Fall or fall-rise?",
        instruction: "Read each sentence aloud. Choose the tone that best fits the speaker's meaning.",
        items: [
          { q: "The factory definitely closed in March. (The speaker is sure.)", options: ["a fall", "a fall-rise"], answer: 0 },
          { q: "Well, it could be the cost. (The speaker is not sure.)", options: ["a fall", "a fall-rise"], answer: 1 },
          { q: "In theory, prices should fall. (But in practice they may not.)", options: ["a fall", "a fall-rise"], answer: 1 },
          { q: "Exports have clearly doubled. (The figures are very clear.)", options: ["a fall", "a fall-rise"], answer: 0 },
          { q: "That's partly true. (The speaker politely disagrees with the rest.)", options: ["a fall", "a fall-rise"], answer: 1 },
          { q: "Send me the report by Thursday. (A firm instruction.)", options: ["a fall", "a fall-rise"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you prefer to buy local products or foreign ones? Why?",
      "Do you ever check where the things you buy were made?",
      "What products is your country famous for?",
      "Have you ever bought anything from a shop in another country, online or in person?",
    ],
    card: {
      cue: "Describe a product you use every day that was made abroad.",
      points: ["what the product is", "where it was made and how you got it", "what you use it for"],
      explain: "and explain why you chose it rather than a similar local product.",
    },
    notes: [
      "laptop, 3 years old, present from parents",
      "label: assembled in China; parts probably from Korea, Japan",
      "use: study, IELTS practice, editing videos",
      "chose: battery life, reliability; fewer local options",
      "realised: one product, many countries",
    ],
    model: {
      band: "around Band 8",
      text:
        "The product I'd like to talk about is my laptop, which I've had for about three years now. My parents gave it to me when I started university, and to be honest, I'm not sure how I'd manage without it.\n\nAs for where it was made, that turned out to be a surprisingly complicated question. The brand is foreign, and the label on the bottom says it was assembled in China. But when I looked into it for an economics assignment, I discovered that the screen was probably made in Korea and some of the chips in Japan, so in a sense it's been made almost everywhere. I found that quite eye-opening, actually.\n\nI use it for pretty much everything: writing assignments, doing IELTS practice tests, and editing short videos for my university's English club, which tends to take up most of my weekends.\n\nThe reason I chose it over a local alternative is mainly practical. I needed something with a long battery life, because I often work in cafés where it's hard to find a socket, and this model had a good reputation for reliability. Vietnamese companies have started making laptops, which is great, but when I was buying, there didn't seem to be many local models with the specifications I needed. I suspect that may well change in the next few years, though.\n\nWhat I find interesting, looking back, is that my laptop is a sort of small example of the global economy. A single object I use every day depends on factories and engineers in several different countries, and most of the time, I don't give that a moment's thought.",
    },
    part3: [
      "Why do many people prefer foreign brands to local ones?",
      "What are the advantages and disadvantages for a country of making products for foreign companies?",
      "Do you think the world economy will become more or less connected in the future?",
    ],
    phrases: [
      "As for where it was made, …",
      "That turned out to be a surprisingly complicated question.",
      "In a sense, …",
      "The reason I chose it over … is mainly …",
      "I suspect that may well change …",
      "What I find interesting, looking back, is that …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (change over time)",
        task: 1,
        prompt:
          "The table below shows the value of four groups of exports from a coastal province between 2010 and 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Value of exports by product group, 2010–2025 (US$ million)",
          head: ["Product group", "2010", "2015", "2020", "2025"],
          rows: [
            ["Electronics", "420", "1,150", "2,380", "3,600"],
            ["Textiles and clothing", "980", "1,260", "1,410", "1,450"],
            ["Seafood", "610", "690", "640", "720"],
            ["Coffee and tea", "150", "180", "260", "390"],
          ],
        },
        target: "170–200 words",
        plan: [
          { role: "Intro", idea: "Paraphrase the prompt", develop: ["four groups of exports, one province, 2010–2025"] },
          { role: "Overview", idea: "All rose; electronics grew fastest and became the leading export", develop: ["replaced textiles and clothing at the top"] },
          { role: "Body 1", idea: "The two biggest groups", develop: ["2010: textiles 980 vs electronics 420", "electronics 1,150 → 3,600, more than eight times", "textiles levelled off: 1,410 → 1,450"] },
          { role: "Body 2", idea: "The two smaller groups", develop: ["seafood fluctuated: 610, 690, 640, 720", "coffee and tea rose steadily: 150 → 390 (+160%)"] },
        ],
        model:
          "The table shows the value of four categories of exports from a coastal province between 2010 and 2025.\n\nOverall, all four product groups were worth more at the end of the period than at the beginning, but electronics grew far faster than the others and replaced textiles and clothing as the province's leading export.\n\nIn 2010, textiles and clothing were the most valuable category, at US$980 million, more than double the figure for electronics (US$420 million). Over the following fifteen years, however, electronics exports rose dramatically, almost tripling to US$1,150 million by 2015 and reaching US$3,600 million in 2025, more than eight times their initial value. Textiles and clothing also grew, but at a much slower rate, and the figure levelled off after 2020, moving only from US$1,410 million to US$1,450 million.\n\nThe two smaller categories showed contrasting patterns. Seafood exports fluctuated, rising from US$610 million to US$690 million in 2015, dipping to US$640 million in 2020 and then recovering to US$720 million. Coffee and tea, the smallest group throughout, increased steadily from US$150 million to US$390 million, a rise of 160%.",
        trap: "Check your calculations. If you write \"almost tripled\" or \"a rise of 160%\", work it out from the table first. A wrong calculation counts as an inaccurate figure.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (opinion, with hedging)",
        task: 2,
        prompt:
          "Some people believe that globalisation has brought developing countries more benefits than problems. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "270–320 words",
        plan: [
          { role: "Intro", idea: "Agree on balance; benefits arguably unequal", develop: ["On balance, I agree … although …"] },
          { role: "Body 1", idea: "Benefits (boost where the evidence is strong)", develop: ["jobs that tend to pay more than farm work", "export earnings → infrastructure", "learning from foreign partners may well matter more"] },
          { role: "Body 2", idea: "Problems (hedge carefully)", develop: ["low-value stages; profit appears to be made elsewhere", "vulnerable to falls in demand", "it could be argued … weak environmental standards"] },
          { role: "Body 3 + conclusion", idea: "Improve participation, do not withdraw", develop: ["education and research are likely to help", "beneficial overall, provided that …"] },
        ],
        model:
          "It is often claimed that developing countries have gained more than they have lost from globalisation. On balance, I agree with this view, although the benefits have arguably been shared less evenly than its strongest supporters suggest.\n\nThere is little doubt that integration into the world economy has raised living standards in many developing countries. Foreign investment in manufacturing has created millions of jobs, and these tend to pay more than the agricultural work they replace. Vietnam is a clear example: factories producing electronics and clothing have drawn workers from rural areas, and export earnings have helped to finance roads, ports and schools. Access to global markets has also given local firms the chance to learn from foreign partners, which may well prove even more valuable in the long term than the jobs themselves.\n\nNevertheless, the gains have not been distributed equally. Developing countries often carry out the lowest-value stages of production, such as assembly, while design, branding and marketing, where most of the profit appears to be made, remain elsewhere. In addition, workers in export industries can be vulnerable to sudden changes in demand, and when orders fall, factories may close with little warning. It could also be argued that intense competition for foreign investment sometimes leads to weak environmental standards.\n\nThese drawbacks are serious, but they seem to me to be reasons to improve the way countries take part in the global economy rather than to withdraw from it. Investment in education and research, for instance, is likely to help local firms move into more profitable activities.\n\nIn conclusion, I believe that globalisation has, overall, benefited developing countries, provided that they use the opportunities it offers to move beyond low-value work.",
        trap: "Do not hedge every sentence, or your essay will sound as if you have no opinion. Boost the points with strong evidence, hedge the uncertain ones, and keep your overall position clear.",
      },
    ],
  },

  study: {
    grammar: [
      ["tend to + verb", "Wages in manufacturing tend to be higher than those available in farming", "a general claim that is not true in every case"],
      ["may well", "this shift may well bring new investment", "a cautious prediction: quite likely"],
      ["suggest + may", "the data suggests that electronics firms may be upgrading more quickly", "lets the evidence make the claim, not the writer"],
      ["undoubtedly", "joining these chains has undoubtedly brought substantial benefits", "a booster, used only when the evidence is strong"],
    ],
    vocab: [
      ["assembled", "put together from parts"],
      ["sequence", "a series of steps in order"],
      ["distribution", "how something is shared out"],
      ["retain", "keep"],
      ["margins", "the difference between cost and selling price"],
      ["disruptions", "problems that stop things working normally"],
    ],
    phrases: [
      "in one sense",
      "a global value chain",
      "trade barriers",
      "export earnings",
      "far from equal",
      "move up the value chain",
      "the evidence points firmly in the other direction",
      "participation alone is not enough",
    ],
    sentences: [
      "However, the distribution of value along the chain is far from equal.",
      "What it does suggest is that participation alone is not enough.",
      "Proves is a very strong word for thirty-two interviews.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "Factory wages [[tend]] to be higher than wages on farms.",
        "The new port may [[well]] attract foreign investment.",
        "Our survey [[suggests|indicates]] that small firms find it hard to hire engineers.",
        "The phones are [[assembled]] in Bắc Ninh from parts made in several countries.",
        "There is little [[doubt]] that trade has transformed the region.",
        "Thin profit [[margins]] make it difficult for factories to invest in design.",
      ],
    },
  ],

  vnTip: "Bài viết của người Việt hay có câu tuyệt đối như \"Globalisation is always good\" hoặc \"Everyone agrees that…\". Giám khảo IELTS đánh giá cao cách nói thận trọng: tend to, may, is likely to, arguably. Khi sửa bài, hãy khoanh tròn mọi từ always, never, all, everyone và tự hỏi: mình có chắc 100% không? Nếu không, đổi sang một cách nói thận trọng hơn.",
};
