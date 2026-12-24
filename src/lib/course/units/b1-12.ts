/** B1 Unit 12, "Trends and changes". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B1_12: CourseUnit = {
  level: "B1",
  no: 12,
  code: "B1-12",
  title: "Trends and changes",
  theme: "Society",
  topic: "society",
  ielts: "Writing Task 1: a line graph; the language of change and contrast",
  goals: [
    "read an article about how daily life in a town has changed and understand the main trends",
    "describe changes with verbs and adverbs (rose sharply) and adjectives and nouns (a sharp rise)",
    "compare two trends with while, whereas, although, however and in contrast",
    "understand a teacher's advice about a line graph and complete notes",
    "stress words like increase and decrease correctly as nouns and as verbs",
    "write an email about changes and a short line graph report",
  ],

  warmup: {
    intro: "Work with a partner. Think about how life in your family has changed in the last ten years.",
    questions: [
      "What do you do now that you didn't do ten years ago?",
      "What do people in your town buy or use less now?",
      "Which change do you think is the biggest? Is it a good change?",
    ],
  },

  reading: {
    title: "Ten years in numbers",
    lead: "Every year, the small coastal town of Lotus Bay asks its families about their daily lives. This year, it has put ten years of answers together.",
    paras: [
      "Every year, the town council of Lotus Bay, a fast-growing town on the central coast, asks 2,000 families about their daily lives. This year, for the first time, it has published ten years of results together. The numbers tell a clear story: life in the town has changed more quickly than most people expected.",
      "The biggest change is in how people pay. In 2015, almost 90% of shopping in the town was paid for in cash. This figure fell steadily for five years and then dropped sharply after 2020, when many people started paying by phone. By 2025, only 25% of payments were made in cash, while phone payments rose from almost zero to 60%. Even street sellers now have a QR code next to their prices.",
      "Food habits have also changed. The number of families who ordered food online at least once a week increased dramatically, from 5% in 2015 to 55% in 2025. However, home cooking has not disappeared. The percentage of families who cook dinner at home most evenings fell only slightly, from 85% to 78%. \"We order food when we're busy,\" says Mrs Robinson, a mother of two, \"but dinner together at home is still the most important part of our day.\"",
      "Transport shows a mixed picture. Car ownership rose gradually, from 6% of families to 18%, whereas the number of bicycles fell by half. Bus use went up and down: it grew after the town opened new routes in 2017, fell during 2020 and 2021, and then recovered. Although motorbikes are still the most popular way to travel, sales of new motorbikes have levelled off since 2019.",
      "Free time has changed too. People spend much more time on screens: the average time spent online outside work or school went up from 1.5 hours a day to 4 hours. In contrast, visits to the town library fell sharply until 2021. Then something surprising happened. After the library opened a café and a games room for teenagers, the number of visitors started to rise again, and in 2025 it reached its highest level in ten years.",
      "What will the next ten years bring? The town council expects online shopping to keep growing, but it is less sure about other trends. \"Numbers can show us what is changing,\" says one of the council's researchers, \"but not always why. For that, you need to talk to people.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "What did the town council publish this year?", options: ["a plan for new bus routes", "ten years of survey results together", "a report about the library café"], answer: 1 },
          { q: "What happened to cash payments after 2020?", options: ["They rose slightly.", "They stayed the same.", "They dropped sharply."], answer: 2 },
          { q: "What is the researcher's main point in the last paragraph?", options: ["Numbers do not always explain why things change.", "There will be no cash in the town in ten years.", "Online shopping will stop growing."], answer: 0 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "By 2025, 60% of payments in the town were made by phone.", answer: "TRUE" },
          { q: "Most families in the town no longer cook dinner at home.", answer: "FALSE" },
          { q: "The number of bicycles in the town fell by 50%.", answer: "TRUE" },
          { q: "Bus use increased every year between 2015 and 2025.", answer: "FALSE" },
          { q: "The town plans to build a second library.", answer: "NOT GIVEN" },
          { q: "Teenagers in the town spend more time online than adults.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
        instruction: "Choose the correct heading for paragraphs B, D and E from the list of headings. There are more headings than paragraphs.",
        headings: [
          "A big change in how people pay",
          "Why cars are so expensive",
          "Ups and downs on the road",
          "A new hospital for the town",
          "Screens, books and a surprise",
          "Families who never cook",
        ],
        items: [
          { para: "Paragraph B", answer: 0 },
          { para: "Paragraph D", answer: 2 },
          { para: "Paragraph E", answer: 4 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "Even street sellers now have a [[QR code]] next to their prices.",
          "In 2025, [[55%]] of families ordered food online at least once a week.",
          "Car ownership rose from 6% of families to [[18%]].",
          "Bus use grew after the town opened [[new routes]] in 2017.",
          "Library visits rose again after the library opened a café and a [[games room]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["figure", "noun", "a number, especially in official information", "The figures show that more tourists came this year."],
      ["steadily", "adv", "slowly and regularly over a period of time", "The price of rice has risen steadily since 2020."],
      ["sharply", "adv", "suddenly and by a large amount", "Sales fell sharply after the new shop opened."],
      ["dramatically", "adv", "by a very large amount", "The number of students increased dramatically, from 50 to 400."],
      ["slightly", "adv", "a little", "The temperature rose slightly in the afternoon."],
      ["gradually", "adv", "slowly, over a long time", "The town gradually became busier."],
      ["recover", "verb", "go back up to a normal level after a fall", "Tourist numbers recovered quickly after the storm."],
      ["level off", "phrasal verb", "stop going up or down and stay about the same", "House prices rose for years and then levelled off."],
      ["reach", "verb", "get to a level or a number", "The number of visitors reached 10,000 in July."],
      ["ownership", "noun", "having something that belongs to you", "Phone ownership among teenagers is very high."],
      ["peak", "noun", "the highest point", "Visitor numbers reach a peak every August."],
      ["fluctuate", "verb", "go up and down many times", "The price of vegetables fluctuates with the weather."],
    ],
    vn: "\"figure\" trong biểu đồ nghĩa là \"con số\", không phải \"hình\". Nhớ: rise và fall là động từ bất quy tắc: rise – rose – risen, fall – fell – fallen. Người học hay viết \"rised\" hoặc \"falled\".",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "The price of rice rose [[slightly]], from 20,000 to 21,000 dong a kilo.",
          "After a fall in 2020, the number of tourists [[recovered]] in 2022.",
          "Sales went up quickly for two years and then [[levelled off]] at about 500 a month.",
          "The number of visitors [[reached]] 10,000 for the first time in July.",
          "The [[figures]] for last year show that more people are cycling to work.",
          "Prices rose [[sharply|dramatically]] from 10,000 to 50,000 dong in one month.",
        ],
      },
    ],
  },

  grammar: {
    title: "Describing change; contrast linkers",
    notice: "Find these phrases in the text. Which describe a big change? Which describe a small change? Which words show a contrast? fell steadily / dropped sharply / increased dramatically / fell only slightly / whereas / Although / In contrast",
    rules: [
      ["verb + adverb", "This figure fell steadily for five years", "rise / fall / increase / decrease / drop + an adverb. Big change: sharply, dramatically. Small change: slightly. Slow and regular: steadily, gradually."],
      ["a / an + adjective + noun", "There was a sharp rise in car ownership.", "The noun form needs an adjective, not an adverb: a sharp rise, a slight fall, a steady increase."],
      ["from … to … / by …", "increased dramatically, from 5% in 2015 to 55% in 2025", "from = the starting number, to = the final number, by = the size of the change (fell by half, rose by 10%)."],
      ["while / whereas + clause", "Car ownership rose gradually, from 6% of families to 18%, whereas the number of bicycles fell by half.", "Compare two different trends in ONE sentence. Use a comma before whereas or while."],
      ["However, / In contrast, / Although", "Although motorbikes are still the most popular way to travel, sales of new motorbikes have levelled off since 2019.", "However, and In contrast, start a NEW sentence and need a comma. Although joins two ideas in one sentence."],
    ],
    signals: {
      head: ["Verb", "Noun", "Adverb → adjective"],
      rows: [
        ["rise / increase / go up", "a rise / an increase", "sharply → sharp"],
        ["fall / decrease / drop / go down", "a fall / a decrease / a drop", "slightly → slight"],
        ["stay the same / level off", "(no noun)", "steadily → steady"],
        ["reach a peak", "a peak", "gradually → gradual"],
      ],
    },
    vn: "Người học hay viết \"increased sharp\" (thiếu -ly) hoặc \"a sharply increase\". Nhớ: động từ đi với trạng từ (increased sharply), danh từ đi với tính từ (a sharp increase).",
    trap: [
      { wrong: "The number of cars increased sharp.", right: "The number of cars increased sharply.", why: "A verb needs an adverb (-ly)." },
      { wrong: "There was a dramatically rise in online shopping.", right: "There was a dramatic rise in online shopping.", why: "A noun needs an adjective, not an adverb." },
      { wrong: "Although bus use fell, but car use rose.", right: "Although bus use fell, car use rose.", why: "Do not use although and but in the same sentence." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct word",
        instruction: "Choose the best answer.",
        items: [
          { q: "Sales rose ___ from 100 to 900 in one year.", options: ["slightly", "dramatically"], answer: 1 },
          { q: "There was a ___ fall in prices, from 50,000 to 49,000 dong.", options: ["slight", "slightly"], answer: 0 },
          { q: "The number of visitors ___ in 2020.", options: ["fell", "falled"], answer: 0 },
          { q: "___ cash payments fell, phone payments rose.", options: ["However", "While"], answer: 1 },
          { q: "Bus use rose in 2018. ___, it fell in 2020.", options: ["Whereas", "However"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Adverb or adjective?",
        instruction: "Write the word in brackets in the correct form: adverb (-ly) or adjective.",
        items: [
          "Prices increased (steady) [[steadily]] for ten years.",
          "There was a (sharply) [[sharp]] drop in visitors in 2021.",
          "The population grew (gradual) [[gradually]] over the ten years.",
          "We saw a (dramatically) [[dramatic]] increase in online sales.",
          "The figure fell (slight) [[slightly]] to 78%.",
        ],
      },
      {
        kind: "gaps",
        title: "C. Contrast linkers",
        instruction: "Complete each sentence with while, although, however or in contrast. Use each one once.",
        items: [
          "Online sales grew quickly, [[while|whereas]] sales in shops stayed the same.",
          "[[Although|Though]] prices went up, people bought more.",
          "Visits to the cinema fell in 2020. [[However]], they recovered in 2022.",
          "Young people mostly pay by phone. [[In contrast]], many older people still prefer cash.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "The number of tourists rised sharply in 2023.", answer: "The number of tourists rose sharply in 2023." },
          { q: "There was a slightly decrease in sales in March.", answer: "There was a slight decrease in sales in March." },
          { q: "Whereas car use went up. Bicycle use went down.", answer: "Car use went up, whereas bicycle use went down." },
        ],
      },
    ],
  },

  listening: {
    title: "Writing class: talking about a line graph",
    context: "You will hear an IELTS writing teacher, Ms Clarke, talking to her student Henry about a line graph. The graph shows the number of visitors to three places in Northbridge, a city, from 2016 to 2024 (practice data).",
    speakers: {
      "Ms Clarke": "female, British, IELTS writing teacher, encouraging",
      "Henry": "male, Vietnamese accent, seventeen-year-old student, a little unsure",
    },
    script: [
      ["Ms Clarke", "OK, Henry, let's look at your graph together. Can you tell me what it shows?"],
      ["Henry", "Sure. It shows how many people visited three places in Northbridge, the science museum, the zoo and the water park, between 2016 and 2024. The numbers are in thousands."],
      ["Ms Clarke", "Good. And what's the most important trend? Look at the big picture first."],
      ["Henry", "Erm, I think it's the water park. It grew the most. In 2016, it had only forty thousand visitors, but by 2024 it had a hundred and sixty thousand."],
      ["Ms Clarke", "So by 2024, the number was four times higher. Excellent. Did it rise every year?"],
      ["Henry", "Not exactly. It rose steadily and reached a peak in 2019. Then it fell sharply in 2020, to about twenty thousand. After that, it recovered very quickly."],
      ["Ms Clarke", "Right. That's an important detail. What about the zoo? Did it fluctuate?"],
      ["Henry", "No, not really. The zoo was the most popular place in 2016, with a hundred and twenty thousand visitors. But it went down gradually, and in 2024 it had ninety thousand."],
      ["Ms Clarke", "OK. So we can say that, while the water park became much more popular, the zoo lost visitors. And the science museum?"],
      ["Henry", "That one's a bit boring. It stayed at around sixty thousand for most of the period. Then, in 2023, it opened a new space gallery, and the number went up slightly, to seventy thousand."],
      ["Ms Clarke", "It's not boring, it's stable! You can say it levelled off or remained stable. Now, one piece of advice. In your first draft, you described every single year."],
      ["Henry", "Yes, I wanted to include all the numbers."],
      ["Ms Clarke", "I understand, but a good report chooses the main features. Give the start, the end and any big changes, like the fall in 2020. And don't forget the overview."],
      ["Henry", "The overview? That's the paragraph with the general trends, right?"],
      ["Ms Clarke", "Exactly. Two or three sentences, with no numbers. For example: overall, the water park became the most popular place, whereas the zoo became less popular."],
      ["Henry", "OK. And where should I put it?"],
      ["Ms Clarke", "Straight after the introduction, so the examiner can find it easily."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Which place had the biggest increase in visitors?", options: ["the zoo", "the water park", "the science museum"], answer: 1 },
          { q: "What does Ms Clarke say about Henry's first draft?", options: ["It described every year.", "It had no numbers.", "It was too short."], answer: 0 },
          { q: "Where should the overview go?", options: ["at the end of the report", "in the conclusion", "straight after the introduction"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Listen again. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "The numbers on the graph are in [[thousands]]",
          "Water park visitors in 2016: [[40,000|forty thousand|40000]]",
          "Water park: fell sharply in [[2020]]",
          "Zoo visitors in 2024: [[90,000|ninety thousand|90000]]",
          "Science museum: opened a new [[space]] gallery in 2023",
          "Overview: two or three sentences, with no [[numbers]]",
        ],
      },
    ],
  },

  pron: {
    title: "Stress shift: an increase / to increase",
    explain: [
      "Some words have the same spelling as a noun and as a verb, but the stress moves. Noun: stress on the FIRST syllable: an INcrease, a DEcrease, a REcord, an EXport. Verb: stress on the SECOND syllable: to inCREASE, to deCREASE, to reCORD, to exPORT.",
      "Other examples: PROgress / to proGRESS, a PREsent / to preSENT. Short words like rise, fall and drop do not change: a rise / to rise.",
    ],
    drill: [
      "There was an INcrease in sales. Sales inCREASED.",
      "We saw a DEcrease in visitors. Visitors deCREASED.",
      "It was a REcord year. They reCORDED the show.",
      "Rice is a big EXport. Vietnam exPORTS rice.",
      "I'm making PROgress. I'm proGRESSing slowly.",
      "That's a great PREsent. Let me preSENT the results.",
    ],
    vn: "Tiếng Việt không có trọng âm từ, nên người học hay đọc các âm tiết đều nhau. Mẹo dễ nhớ: danh từ nhấn đầu (an INcrease), động từ nhấn sau (to inCREASE). Khi viết, hai từ giống nhau, nhưng khi nói, người nghe sẽ nhận ra sự khác biệt.",
    practice: [
      {
        kind: "choice",
        title: "Where is the stress?",
        instruction: "Read each sentence aloud. Is the word a noun or a verb? Choose the correct stress (CAPITAL LETTERS = the stressed syllable).",
        items: [
          { q: "There was a big increase in prices.", options: ["INcrease", "inCREASE"], answer: 0 },
          { q: "The number of cars will increase next year.", options: ["INcrease", "inCREASE"], answer: 1 },
          { q: "Prices decreased slightly in May.", options: ["DEcreased", "deCREASED"], answer: 1 },
          { q: "Coffee is an important export.", options: ["EXport", "exPORT"], answer: 0 },
          { q: "Can you record the meeting?", options: ["REcord", "reCORD"], answer: 1 },
          { q: "She has made great progress this year.", options: ["PROgress", "proGRESS"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "How has your town changed in the last few years?",
      "Do you use cash as often as you did five years ago?",
      "Do you think you spend too much time on your phone?",
      "What new habit have you started recently?",
    ],
    card: {
      cue: "Describe a change in the way people in your town or city do something.",
      points: ["what the change is", "when it started", "how people feel about it"],
      explain: "and explain whether you think it is a good change.",
    },
    notes: ["buying food: market → delivery apps", "about 5 years ago, rose sharply in 2020", "my mum: vegetables on phone, market at weekend", "young people love apps; older people prefer market", "mostly good, but small sellers may lose jobs"],
    model: {
      band: "around Band 6",
      text:
        "I'm going to talk about how people in my neighbourhood in Thanh Xuân buy food. When I was a child, almost everyone went to the local market every morning. My grandmother went there every day, even when it was raining.\n\nThe change started about five years ago, when food delivery apps became popular. The number of people using them rose sharply in 2020, because people didn't want to go out. Since then, it hasn't really gone down. For example, my mum now orders vegetables and meat on her phone, and she only goes to the market at the weekend.\n\nPeople have different opinions about this. Young people and busy parents love the apps because they save time. In contrast, older people like my grandmother still prefer the market, because they can choose the food themselves and chat with the sellers.\n\nOverall, I think it's mostly a good change, although I feel a bit sad about it. If fewer people go to the market, some small sellers might lose their jobs.",
    },
    part3: [
      "Why do you think some people find it hard to accept change?",
      "What changes in daily life do you think we will see in the next twenty years?",
      "Is it important for older people to learn new technology? Why or why not?",
    ],
    phrases: [
      "The change started about … ago, when …",
      "The number of … rose sharply / fell slightly",
      "Since then, …",
      "In contrast, …",
      "Although …, …",
      "Overall, I think …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Email",
        task: 2,
        prompt:
          "You are the leader of your school's English club. Your teacher, Mr Saunders, has asked you to write an email about how the number of members has changed this school year. Club members: September 20, December 35, March 28, May 30. In your email, describe the changes, give reasons, and suggest one idea for next year.",
        target: "100–140 words",
        plan: [
          { role: "Opening", idea: "Say why you are writing", develop: ["I'm writing to tell you how…"] },
          { role: "Changes", idea: "Describe the numbers", develop: ["rose sharply to…, fell to…", "Since then, it has gone up slightly"] },
          { role: "Reasons", idea: "Why the numbers changed", develop: ["mainly because…", "Although…, …"] },
          { role: "Suggestion and close", idea: "One idea for next year; sign off", develop: ["I would like to suggest…", "Best wishes,"] },
        ],
        model:
          "Dear Mr Saunders,\n\nI'm writing to tell you how our English club has changed this school year.\n\nIn September, we had only 20 members. The number rose sharply to 35 in December, mainly because we started a film night every Friday. However, it fell to 28 in March, when many students were busy with exams. Since then, it has gone up slightly, and we now have 30 members.\n\nAlthough we have fewer members than in December, the students who come are very active. For example, they have been writing a short club newspaper every month.\n\nFor next year, I would like to suggest a speaking competition with another school. I think it would attract new members.\n\nBest wishes,\nGemma",
        trap: "\"fell to 28\" gives the final number; \"fell by 7\" gives the size of the change. Do not mix up to and by.",
      },
      {
        label: "Writing 2 · IELTS Task 1 (short version): line graph",
        task: 1,
        prompt:
          "The line graph below shows the number of paper books, e-books and audiobooks borrowed from Northfield City Library between 2014 and 2024 (practice data; the points on the graph are given in the table). Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
        table: {
          caption: "Items borrowed from Northfield City Library (thousands per year)",
          head: ["Year", "Paper books", "E-books", "Audiobooks"],
          rows: [
            ["2014", "200", "20", "5"],
            ["2016", "190", "40", "8"],
            ["2018", "170", "70", "10"],
            ["2020", "120", "130", "15"],
            ["2022", "130", "150", "30"],
            ["2024", "125", "155", "50"],
          ],
        },
        target: "120–150 words at B1 (the real test asks for at least 150 words)",
        plan: [
          { role: "Intro", idea: "Say what the graph shows, in your own words", develop: ["shows → how many … were borrowed from … between 2014 and 2024"] },
          { role: "Overview", idea: "The main trends, no numbers", develop: ["paper books: less popular", "e-books and audiobooks: much more popular; e-books top by the end"] },
          { role: "Body 1", idea: "Paper books", develop: ["200 → 170 (steadily) → 120 in 2020 (sharply)", "130 in 2022, 125 in 2024"] },
          { role: "Body 2", idea: "E-books and audiobooks", develop: ["e-books 20 → 155; overtook paper books in 2020", "audiobooks: always the lowest, 5 → 50, sharpest rise after 2020"] },
        ],
        model:
          "The line graph shows how many paper books, e-books and audiobooks were borrowed from Northfield City Library between 2014 and 2024.\n\nOverall, paper books became less popular, whereas e-books and audiobooks became much more popular. By the end of the period, e-books were the most borrowed type of item.\n\nIn 2014, 200,000 paper books were borrowed. This number fell steadily to 170,000 in 2018 and then dropped sharply to 120,000 in 2020. After that, it rose slightly to 130,000 in 2022 and ended at 125,000 in 2024.\n\nIn contrast, e-book borrowing rose dramatically, from only 20,000 to 155,000, and it overtook paper books in 2020. Audiobooks were the least popular item throughout the period, although they grew from 5,000 to 50,000, with the sharpest rise after 2020.",
        trap: "The years are finished, so use the past simple: fell, rose, overtook (NOT has fallen). Check every number against the table, and do not describe every point: choose the start, the end and the biggest changes.",
      },
    ],
  },

  study: {
    grammar: [
      ["verb + adverb", "This figure fell steadily for five years", "rise / fall / increase + sharply, steadily, slightly, gradually"],
      ["from … to …", "increased dramatically, from 5% in 2015 to 55% in 2025", "from = the start, to = the end"],
      ["whereas + clause", "Car ownership rose gradually, from 6% of families to 18%, whereas the number of bicycles fell by half", "compare two trends in one sentence"],
      ["In contrast, + new sentence", "In contrast, e-book borrowing rose dramatically", "start a new sentence that shows the opposite trend"],
    ],
    vocab: [
      ["figure", "a number in official information"],
      ["steadily", "slowly and regularly"],
      ["sharply", "suddenly and by a large amount"],
      ["slightly", "a little"],
      ["level off", "stop going up or down"],
      ["recover", "go back up after a fall"],
    ],
    phrases: ["fell steadily", "dropped sharply", "rose gradually", "increased dramatically", "fell by half", "went up and down", "reached its highest level", "by the end of the period"],
    sentences: ["The numbers tell a clear story: life in the town has changed more quickly than most people expected.", "However, home cooking has not disappeared.", "Overall, paper books became less popular, whereas e-books and audiobooks became much more popular."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "The number of visitors rose [[sharply|dramatically]] from 2,000 to 9,000.",
        "There was a [[slight]] fall in prices, from 30,000 to 29,500 dong.",
        "Car use went up, [[whereas|while]] bicycle use went down.",
        "Sales went up and down for a year and then [[levelled]] off.",
        "[[Although|Though]] the town is small, it has three cinemas.",
        "Prices [[rose|increased|went up]] from 10,000 to 12,000 dong last year.",
      ],
    },
  ],

  vnTip: "Khi mô tả biểu đồ, hãy ghép: động từ + trạng từ (rose sharply) hoặc a/an + tính từ + danh từ (a sharp rise). Mỗi ngày tìm một biểu đồ đơn giản (giá xăng, nhiệt độ) và nói 3 câu về nó, nhớ nhấn đúng trọng âm: an INcrease, to inCREASE.",
};
