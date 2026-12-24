/** B1 Unit 7, "Our planet". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B1_07: CourseUnit = {
  level: "B1",
  no: 7,
  code: "B1-07",
  title: "Our planet",
  theme: "Environment",
  topic: "environment",
  ielts: "B1 Preliminary Reading Part 3 and Listening Parts 3–4; Speaking: interview and a photograph; Writing: a Part 1 email and a Part 2 article",
  goals: [
    "read a report on recycling and follow the stages of a process",
    "use the passive in the present simple and the past simple",
    "understand a guided tour of a recycling centre",
    "put the stress in the right place in long words like environmental",
    "describe a photograph and discuss ways to make less rubbish (B1 Preliminary Speaking Parts 2–3)",
    "write a B1 Preliminary email with suggestions and an article about helping the environment",
  ],

  warmup: {
    intro: "Work with a partner. Think about everything you threw away yesterday.",
    questions: [
      "What did you throw away yesterday? Make a list together.",
      "Which things on your list could be recycled?",
      "Who collects the rubbish in your street, and where do you think it goes?",
    ],
  },

  reading: {
    title: "A second life for a plastic bottle",
    lead: "Millions of plastic bottles are used in Britain every day. We followed some of them to find out where they go next.",
    paras: [
      "A plastic water bottle is used for a few minutes, but it can stay in the environment for hundreds of years. In Britain, as in many countries, only a small part of all plastic waste is recycled. The rest is buried in landfill sites, burned, or carried by rivers to the sea. So what happens to the bottles that are saved? We visited Green Loop, a small recycling company near London, to find out.",
      "The process starts on the street. Empty bottles are collected from homes, schools and recycling bins by small collection companies, who sell them by the kilo. At Green Loop, the bottles are weighed when they arrive. Last year, more than 3,000 tonnes of plastic were brought to the company, mostly from London and Coventry.",
      "Next, the bottles are sorted. Workers separate them by colour, because clear plastic can be made into more products and is sold at a higher price. Caps and labels are removed, as they are made of a different kind of plastic. \"Sorting is the most important stage,\" says Mr Luke Turner, the manager. \"If one wrong item gets into a machine, a whole batch can be ruined.\"",
      "After sorting, the bottles are washed in hot water to remove dirt, glue and old drinks. Then they are cut by a machine into small pieces called flakes. The flakes are dried and packed into large bags. Finally, they are melted and pressed into thin threads. These threads are used to make clothes, bags and even carpets. Around twenty-five bottles are needed for one warm jacket.",
      "The company was started in 2016 by Mr Turner and two friends. At first, everything was done by hand in a small yard behind his house. In 2021, the first large machine was bought with help from a bank loan, and since then the company has grown quickly. Today, sixty people are employed there, and many of them were collectors before.",
      "Recycling is not a perfect answer, Mr Turner admits. Plastic cannot be recycled forever, and the process uses a lot of water and electricity. His advice is simple: \"The best bottle is the one that is never made. So bring your own bottle when you can. But if you do buy one, please don't throw it in the river. Put it in a recycling bag, and it will be given a second life.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "B1 Preliminary Reading Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "What is the main purpose of the report?", options: ["to explain how plastic bottles are recycled at one company", "to compare recycling in Britain and other countries", "to ask readers to work for a recycling company", "to describe the history of plastic"], answer: 0 },
          { q: "Why are the bottles separated by colour?", options: ["Coloured plastic is easier to wash.", "Clear plastic can be sold for more money.", "Machines cannot cut coloured plastic.", "Coloured bottles come from different cities."], answer: 1 },
          { q: "Why does Mr Turner say sorting is so important?", options: ["It is the most expensive stage.", "One wrong item can spoil a whole batch.", "It is the only stage done by machines.", "It takes longer than the other stages."], answer: 1 },
          { q: "What does the writer say about the company's history?", options: ["It started with large machines in 2016.", "It has always employed sixty people.", "It began in a small yard and grew after 2021.", "It was started by a bank."], answer: 2 },
          { q: "What does Mr Turner think is the best way to reduce plastic waste?", options: ["recycling every bottle", "buying more machines", "not buying plastic bottles in the first place", "burning plastic to make electricity"], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "Reading skills: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Most plastic waste in Britain is recycled.", answer: "FALSE" },
          { q: "The bottles are weighed when they arrive at Green Loop.", answer: "TRUE" },
          { q: "Green Loop sells its plastic thread to companies in other countries.", answer: "NOT GIVEN" },
          { q: "Green Loop used large machines from the start.", answer: "FALSE" },
          { q: "Some of Green Loop's workers used to collect bottles on the street.", answer: "TRUE" },
        ],
      },
      {
        kind: "headings",
        title: "Reading skills: Matching headings",
        instruction: "Choose the correct heading for paragraphs B, C and E from the list of headings. There are more headings than paragraphs.",
        headings: [
          "The most important step",
          "From a small yard to a growing business",
          "Why plastic is dangerous for sea animals",
          "Where the bottles come from",
          "Selling clothes online",
          "A process with no problems",
        ],
        items: [
          { para: "Paragraph B", answer: 3 },
          { para: "Paragraph C", answer: 0 },
          { para: "Paragraph E", answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "Collection companies sell the bottles by the [[kilo]].",
          "Last year, more than [[3,000 tonnes|3000 tonnes]] of plastic were brought to Green Loop.",
          "The small pieces of cut plastic are called [[flakes]].",
          "Around [[twenty-five|25]] bottles are needed to make one warm jacket.",
          "The first large machine was bought with help from a [[bank loan]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["environment", "noun", "the air, water and land around us", "Cars and factories can damage the environment."],
      ["waste", "noun (uncountable)", "things that people throw away because they do not need them", "Our family produces a lot of food waste."],
      ["landfill", "noun", "a large place where rubbish is buried under the ground", "Most of the city's rubbish goes to a landfill outside town."],
      ["process", "noun", "a series of steps that you follow to make or do something", "Making paper by hand is a slow process."],
      ["collect", "verb", "take things from different places and bring them together", "Volunteers collected rubbish from the beach on Saturday."],
      ["weigh", "verb", "find out how heavy something is", "The shop weighs the fruit before you pay."],
      ["sort", "verb", "put things into groups of the same type", "Please sort your rubbish into paper, plastic and food waste."],
      ["separate", "verb", "keep or put things apart", "Separate the white clothes from the dark ones before you wash them."],
      ["remove", "verb", "take something away", "Remove the plastic cover before you use the phone."],
      ["melt", "verb", "become liquid when it gets hot", "The ice cream melted in the sun."],
      ["material", "noun", "what something is made of, for example wood, glass or cotton", "This bag is made of a strong material that you can wash."],
      ["reduce", "verb", "make something smaller or less", "We can reduce waste by using both sides of the paper."],
    ],
    vn: "\"waste\" (rác thải) thường là danh từ không đếm được: nói \"a lot of waste\", không nói \"many wastes\". Đừng nhầm \"sort\" /sɔːt/ (phân loại) với \"short\" /ʃɔːt/ (ngắn).",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "Paper, glass and metal should be [[separated|sorted]] before they go in the recycling bin.",
          "The chocolate [[melted]] in my bag because it was so hot.",
          "Can you [[weigh]] this parcel for me? I need to know how much it costs to send.",
          "Cotton is a soft [[material]] that is good for hot weather.",
          "We can [[reduce]] plastic waste by taking our own bags to the market.",
          "The children [[collected]] rubbish from the beach on Saturday morning.",
        ],
      },
    ],
  },

  grammar: {
    title: "The passive: present simple and past simple",
    notice: "Find these sentences in the text. Who does the action? Is that important? At Green Loop, the bottles are weighed when they arrive. / Caps and labels are removed. / The company was started in 2016 by Mr Turner and two friends. / In 2021, the first large machine was bought with help from a bank loan.",
    rules: [
      ["Present simple passive: am / is / are + past participle", "Caps and labels are removed.", "Use it for processes, rules and facts, when the action is more important than the person who does it."],
      ["Past simple passive: was / were + past participle", "In 2021, the first large machine was bought with help from a bank loan.", "A finished action in the past. We often do not know, or do not care, who did it."],
      ["by + the person who does it", "The company was started in 2016 by Mr Turner and two friends.", "Add by … only when the person is new or important information."],
      ["Active → passive", "Workers separate them by colour. → They are separated by colour.", "The object of the active sentence becomes the subject of the passive sentence."],
      ["Negatives and questions", "It isn't recycled. / Were they sold?", "Put not after am / is / are / was / were. For a question, put the be verb first."],
    ],
    signals: {
      head: ["Sequence words for a process", "Example"],
      rows: [
        ["First, / To begin with,", "First, the bottles are collected."],
        ["Next, / Then, / After that,", "Next, the bottles are sorted."],
        ["After + -ing", "After sorting, the bottles are washed."],
        ["Finally, / In the final stage,", "Finally, they are melted."],
      ],
    },
    vn: "Tiếng Việt có \"được\" và \"bị\" nhưng hay lược bỏ, nên người học hay viết \"The bottles collected every day\" (thiếu are) hoặc \"The bottles are collect\" (thiếu -ed). Câu bị động luôn cần đủ hai phần: be + V3 / V-ed.",
    trap: [
      { wrong: "Plastic bottles are collect from the street.", right: "Plastic bottles are collected from the street.", why: "The passive needs the past participle, not the base form of the verb." },
      { wrong: "The factory built in 2010.", right: "The factory was built in 2010.", why: "Without was, the sentence means the factory built something. The past passive needs was / were." },
      { wrong: "This problem is happened in many cities.", right: "This problem happens in many cities.", why: "happen has no object, so it cannot be passive. The same is true for arrive, die and appear." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "Glass bottles ___ into small pieces before they are melted.", options: ["are broken", "is broken", "broke"], answer: 0 },
          { q: "This bridge ___ in 1902.", options: ["is built", "was built", "built"], answer: 1 },
          { q: "In our street, the rubbish ___ every Tuesday morning.", options: ["collected", "was collected", "is collected"], answer: 2 },
          { q: "The old trees ___ last year to make space for a car park.", options: ["are cut down", "were cut down", "cut down"], answer: 1 },
          { q: "These cups ___ of bamboo, so you can use them again and again.", options: ["are made", "make", "were make"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. How green tea is made",
        instruction: "Complete the process. Use the present simple passive of the verb in brackets.",
        items: [
          "First, the young tea leaves (pick) [[are picked]] by hand early in the morning.",
          "Then the leaves (carry) [[are carried]] to the factory in baskets.",
          "Next, they (heat) [[are heated]] in a large pan so that they stay green.",
          "After that, the leaves (roll) [[are rolled]] and dried.",
          "Finally, the tea (pack) [[is packed]] into small bags and sold.",
        ],
      },
      {
        kind: "gaps",
        title: "C. What happened?",
        instruction: "Use the past simple passive of the verb in brackets.",
        items: [
          "The new library (open) [[was opened]] last month by a famous writer.",
          "These photos (take) [[were taken]] by my grandfather in the 1980s.",
          "Three hundred trees (plant) [[were planted]] along the river last spring.",
          "The football match (stop) [[was stopped]] because of the heavy rain.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "Paper is make from wood.", answer: "Paper is made from wood." },
          { q: "The new school opened by the mayor in 2019.", answer: "The new school was opened by the mayor in 2019." },
          { q: "A lot of plastic bags was thrown into the river.", answer: "A lot of plastic bags were thrown into the river." },
        ],
      },
    ],
  },

  listening: {
    title: "A visit to a recycling centre",
    context: "You will hear a guide at a recycling centre in Liverpool. She is showing two secondary school students, Max and Zoe, around the centre on a school visit.",
    speakers: {
      Guide: "female, centre guide in her thirties, clear and friendly",
      Max: "male, teenage school student, curious",
      Zoe: "female, teenage school student, lively",
    },
    script: [
      ["Guide", "Good morning, everyone, and welcome to Sea Breeze Recycling Centre. My name's Jane, and I'm your guide today. Can you all hear me at the back?"],
      ["Max", "Yes, we can!"],
      ["Guide", "Great. So, this centre was opened in 2018, and today we recycle two materials: paper and metal cans. Around forty tonnes of waste are brought here every day."],
      ["Zoe", "Forty tonnes? Wow. Where does it all come from?"],
      ["Guide", "Mostly from offices, schools and markets in the city. Right, follow me, please. This is the paper area. The paper is sorted first: newspapers here, cardboard boxes over there."],
      ["Max", "And what happens to it next?"],
      ["Guide", "Well, it's mixed with water and some chemicals in that big tank, and it turns into a kind of soup. We call it pulp. Then the ink is removed, and the pulp is pressed and dried in long sheets."],
      ["Zoe", "What's it made into?"],
      ["Guide", "Mainly egg boxes and toilet paper, actually. Nothing very exciting! OK, let's move on to the cans. Mind the step, please."],
      ["Max", "How are the cans separated? They all look the same to me."],
      ["Guide", "Good question. Steel cans are picked up by a big magnet. Aluminium cans aren't magnetic, so they stay on the belt. After that, they're crushed into blocks, like these ones here."],
      ["Zoe", "They look so heavy!"],
      ["Guide", "They are. Each block weighs about three hundred kilos. The blocks are sold to a factory in the south, where they're melted and made into new cans. And here's a nice fact: a recycled can is often back on a shop shelf in less than three months."],
      ["Max", "Do you recycle plastic here too?"],
      ["Guide", "Not here, no. Plastic is taken to a different centre. But before you go, I want you to remember one thing. Recycling helps, but it's better to reduce waste in the first place. So use both sides of your paper at school, OK?"],
      ["Zoe", "We will!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "B1 Preliminary Listening Part 4: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "What does the centre recycle?", options: ["paper and plastic", "paper and metal cans", "plastic and glass"], answer: 1 },
          { q: "Where does most of the waste come from?", options: ["homes in the countryside", "offices, schools and markets", "factories in the south"], answer: 1 },
          { q: "What is made from the recycled paper?", options: ["newspapers and books", "egg boxes and toilet paper", "cardboard boxes"], answer: 1 },
          { q: "How are steel cans separated from aluminium cans?", options: ["by hand", "with a magnet", "with water"], answer: 1 },
          { q: "What happens to the blocks of cans?", options: ["They are sold to a factory in the south.", "They are used to build roads.", "They are sent to another country."], answer: 0 },
          { q: "What does the guide say is better than recycling?", options: ["burning waste", "buying recycled paper", "producing less waste"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B1 Preliminary Listening Part 3: Gap fill",
        instruction: "For each question, write the correct answer in the gap. Write one or two words or a number or a date or a time.",
        items: [
          "Centre opened in: [[2018]]",
          "Waste brought each day: around [[40|forty]] tonnes",
          "Paper + water + chemicals = [[pulp]]",
          "Steel cans are picked up by a [[magnet]]",
          "Weight of each block of cans: about [[300|three hundred]] kilos",
          "Advice for students: use both [[sides]] of your paper",
        ],
      },
    ],
  },

  pron: {
    title: "Word stress in long words",
    explain: [
      "In a long word, one syllable is stronger than the others: it is longer, louder and a little higher. The other syllables are short and often weak, with the sound /ə/.",
      "Some endings move the stress. With -tion, -ic, -ity and -al, the stress usually goes on the syllable just before the ending: enVIronment → environMENtal, eLECtric → elecTRIcity.",
      "In this book, capital letters show the stressed syllable.",
    ],
    drill: [
      "enVIronment → environMENtal",
      "reCYcle → reCYcling",
      "poLLUtion, proDUCtion, colLECtion",
      "eLECtric → elecTRIcity",
      "maTErial, PROcess, PLAStic",
      "We need better environMENtal laws.",
      "Paper and plastic are colLECted and reCYcled.",
    ],
    vn: "Người Việt hay đọc mọi âm tiết đều và mạnh như nhau, ví dụ \"en-vi-ron-men-tal\". Hãy đọc to và dài âm tiết có trọng âm, còn các âm tiết khác đọc nhẹ và nhanh.",
    practice: [
      {
        kind: "choice",
        title: "Where is the stress?",
        instruction: "Say each word aloud. Choose the correct stress pattern.",
        items: [
          { q: "environment", options: ["EN-vi-ron-ment", "en-VI-ron-ment", "en-vi-ron-MENT"], answer: 1 },
          { q: "environmental", options: ["en-vi-ron-MEN-tal", "en-VI-ron-men-tal", "EN-vi-ron-men-tal"], answer: 0 },
          { q: "pollution", options: ["POL-lu-tion", "pol-LU-tion", "pol-lu-TION"], answer: 1 },
          { q: "material", options: ["MA-te-ri-al", "ma-te-RI-al", "ma-TE-ri-al"], answer: 2 },
          { q: "electricity", options: ["e-LEC-tri-ci-ty", "e-lec-TRI-ci-ty", "E-lec-tri-ci-ty"], answer: 1 },
          { q: "recycling", options: ["re-CY-cling", "RE-cy-cling", "re-cy-CLING"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    exam: "B1 Preliminary",
    part1: [
      "What's your name? Where do you live?",
      "Do you recycle anything at home?",
      "Is there a lot of rubbish in the streets where you live?",
      "What do you usually do with clothes you don't wear any more?",
      "Do you think people in your town care about the environment? Why?",
    ],
    pictures: [
      "A group of volunteers in bright yellow jackets are picking up rubbish on a beach. They are wearing gloves and putting plastic bottles into big bags.",
      "A teenage boy is putting paper and cans into different coloured recycling bins outside a block of flats. There is a notice on the wall that explains which bin is for what.",
    ],
    longTurn: {
      task: "Now, I'd like each of you to talk on your own about something. I'm going to give each of you a photograph and I'd like you to talk about it.",
      question: "Tell us what you can see in your photograph.",
      partner: "",
    },
    collab: {
      task: "A school wants students to make less rubbish. Here are some ideas they could try.",
      question: "Talk together about how well each idea would work.",
      prompts: [
        "recycling bins in every classroom",
        "a ban on plastic bottles",
        "a second-hand uniform shop",
        "a prize for the cleanest class",
        "a talk about the environment",
      ],
      decide: "Which idea would work best?",
    },
    model: {
      band: "B1 Preliminary: a strong answer (Grade A)",
      text: "In my photograph, I can see some volunteers on a beach. There are about six people, and they're all wearing bright yellow jackets and gloves, so I think they're part of an organised group.\n\nThey're picking up rubbish and putting it into big bags. Most of the rubbish seems to be plastic bottles. In the background, I can see the sea, and the weather looks quite cloudy and cold.\n\nThe people look busy but cheerful. I think it's a really good thing to do, because plastic is very dangerous for animals in the sea.",
    },
    part4: [
      "Why do some people not recycle their rubbish?",
      "Should shops charge money for plastic bags? Why or why not?",
      "Who should do more to protect the environment: governments, companies or ordinary people?",
      "What will happen if people don't reduce their rubbish?",
    ],
    phrases: [
      "There are about …",
      "so I think they're …",
      "They're … -ing",
      "Most of the … seems to be …",
      "In the background, I can see …",
      "I think it's a really good thing, because …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · B1 Preliminary Part 1 (email)",
        task: 2,
        prompt: "Read this email from your English-speaking friend Mr Owen and the notes you have made.\n\nFrom: Mr Owen, residents' group\n\nDear residents,\n\nOur building produces too much rubbish. (1)\n\nWhat problems have you noticed? (2)\n\nDo you have any ideas to reduce it? (3)\n\nCould anyone help us with this? (4)\n\nBest wishes,\nMr Owen",
        notes: ["Agree", "Describe", "Suggest two ideas", "Offer to …"],
        instruction: "Write your email to Mr Owen using all the notes.",
        target: "Write about 100 words.",
        plan: [
          {
            role: "Opening",
            idea: "Agree with Mr Owen (note 1)",
            develop: ["Dear Mr Owen, I agree that …"],
          },
          {
            role: "Note 2",
            idea: "The problem, with the passive",
            develop: ["At the moment, all our waste is put …", "The bins are emptied only …"],
          },
          {
            role: "Note 3",
            idea: "Two ideas",
            develop: ["First, we could …", "Second, a notice could be …"],
          },
          {
            role: "Note 4 and close",
            idea: "Offer to help; formal ending",
            develop: ["I would be happy to …", "Best regards,"],
          },
        ],
        model: "Dear Mr Owen,\n\nI agree that our building produces too much rubbish.\n\nAt the moment, all our waste is put into the same large bins, so nothing is recycled. The bins are also emptied only twice a week, and the area smells bad in hot weather.\n\nI have two ideas. First, we could put three different bins on each floor: one for paper, one for plastic and cans, and one for food waste. Second, a notice could be put up next to the lift to explain what goes in each bin.\n\nI would be happy to help. I could design the notice.\n\nBest regards,\nHannah Smith\nFlat 8",
        trap: "This email is to a neighbour you don't know well, so keep it polite: Dear Mr Owen, I would be happy to, Best regards.",
      },
      {
        label: "Writing 2 · B1 Preliminary Part 2 (article)",
        task: 2,
        prompt: "You see this announcement in an English-language magazine for teenagers.\n\nArticles wanted!\n\nWhat do you and your family do to help the environment? Is there anything more you would like to do?\n\nWrite an article answering these questions. The best articles will be published next month.\n\nWrite your article.",
        target: "Write about 100 words.",
        plan: [
          {
            role: "Title",
            idea: "A short title",
            develop: ["Small changes at home"],
          },
          {
            role: "What you do",
            idea: "Two things you and your family do",
            develop: ["In our house, we …", "My mum …"],
          },
          {
            role: "More to do",
            idea: "Something you would like to do, and why",
            develop: ["I'd also like to …, because …"],
          },
          {
            role: "End",
            idea: "Talk to the reader",
            develop: ["What about you?"],
          },
        ],
        model: "Small changes at home\n\nIn our house, we try to make small changes that help the environment. All our paper, cans and bottles are recycled, and my dad has made a compost bin in the garden for food waste. We also take our own bags when we go shopping.\n\nHowever, there is more we could do. We still drive everywhere, even to the shops at the end of our street! I'd like my family to walk or cycle more often, because it would save money and it's healthier too.\n\nWhat about you? If everyone makes a few small changes, it really can make a difference.",
      },
    ],
  },

  study: {
    grammar: [
      ["present simple passive", "At Green Loop, the bottles are weighed when they arrive.", "a regular process: is / are + past participle"],
      ["past simple passive", "In 2021, the first large machine was bought with help from a bank loan", "a finished past action: was / were + past participle"],
      ["passive + by", "The company was started in 2016 by Mr Turner and two friends.", "by tells us who did it, when that is important"],
      ["present simple passive", "all our waste is put into the same large bins", "describing what happens now, when who does it is not important"],
    ],
    vocab: [
      ["landfill", "a place where rubbish is buried"],
      ["sort", "put things into groups"],
      ["remove", "take something away"],
      ["melt", "become liquid when hot"],
      ["reduce", "make something smaller or less"],
      ["material", "what something is made of"],
    ],
    phrases: [
      "plastic waste",
      "landfill sites",
      "made of a different kind of plastic",
      "cut into small pieces",
      "done by hand",
      "reduce waste in the first place",
      "stays in the environment for hundreds of years",
      "make a big difference",
    ],
    sentences: [
      "Caps and labels are removed, as they are made of a different kind of plastic.",
      "The best bottle is the one that is never made.",
      "Recycling helps, but it's better to reduce waste in the first place.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "In our street, the rubbish [[is]] collected every Monday and Thursday.",
        "The old bridge [[was]] built in 1920.",
        "Old newspapers can be [[recycled]] and made into egg boxes.",
        "Plastic, paper and glass should be [[sorted|separated]] into different bins.",
        "These T-shirts [[were|are]] made from recycled bottles.",
        "Ice [[melts]] quickly when you leave it in the sun.",
      ],
    },
  ],

  vnTip: "Khi tả một quy trình, hãy viết mỗi bước theo mẫu: từ nối + chủ ngữ + is / are + V3 (First, the bottles are collected.). Học thuộc V3 của những động từ hay gặp: made, cut, sold, taken, built, thrown, put, brought.",
};
