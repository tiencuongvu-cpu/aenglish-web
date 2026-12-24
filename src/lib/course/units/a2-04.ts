/** A2 Unit 4, "City or country?". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A2_04: CourseUnit = {
  level: "A2",
  no: 4,
  code: "A2-04",
  title: "City or country?",
  theme: "Places to live",
  topic: "places",
  ielts: "Writing starter: compare two things in a short table",
  goals: [
    "read an article about two cousins and compare their lives",
    "use comparative adjectives with than",
    "talk about life in the city and in the countryside",
    "understand a conversation about two flats",
    "say than with the weak sound /ə/",
    "compare two places from a short table, and write a description of your hometown",
  ],

  warmup: {
    intro: "Work with a partner. Think about a big city and a village that you know.",
    questions: [
      "Which place is quieter?",
      "Where is life more expensive?",
      "Would you like to live in the city or in the countryside? Why?",
    ],
  },

  reading: {
    title: "City cousin, country cousin",
    lead: "Zoe lives in London. Her cousin Kevin lives in a village near Keswick. Which place is better? We asked them both.",
    paras: [
      "Zoe and Kevin are both sixteen, but their lives are very different. Zoe lives in a flat on the ninth floor of a building in London. Kevin lives with his parents and grandparents in a wooden house in a village near Keswick, about 450 kilometres away. Every summer, Kevin comes to stay with Zoe for two weeks.",
      "\"The city is more exciting than the countryside,\" says Zoe. \"There are cinemas, shopping centres and lots of cafés, and my school is only ten minutes from my home. But it's noisier, and the air is dirtier. In the rush hour, the streets are more crowded than a market!\"",
      "Kevin thinks the countryside is better. \"Life in my village is quieter and slower,\" he says. \"The air is fresher, and the food is cheaper. We grow our own vegetables, and my grandmother keeps chickens.\" But some things are harder. His school is eight kilometres away, so he gets up earlier than Zoe and rides his bicycle up and down the hills. \"And the internet is slower than in London,\" he laughs.",
      "So which place is better? Zoe loves the green hills near Keswick, and she always feels calmer after her visits. Kevin enjoys the city, but after two weeks, he is always happy to go home. \"London is bigger and busier,\" he says, \"but my village is friendlier. Everyone knows everyone.\"",
      "In the end, the cousins agree on one thing. \"Home is home,\" says Zoe. \"It doesn't matter if it's big or small.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "Where does Zoe live?", options: ["in a house near Keswick", "in a flat in London", "in a wooden house in London"], answer: 1 },
          { q: "How does Kevin go to school?", options: ["by bicycle", "by bus", "on foot"], answer: 0 },
          { q: "What does Kevin say about his village?", options: ["It is busier than London.", "It has faster internet.", "It is friendlier than London."], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the text again. Write TRUE if the sentence agrees with the text, or FALSE if it does not.",
        items: [
          { q: "Kevin stays with Zoe every summer.", answer: "TRUE" },
          { q: "Zoe's school is far from her home.", answer: "FALSE" },
          { q: "Zoe thinks the air in the city is dirtier than in the countryside.", answer: "TRUE" },
          { q: "Kevin gets up later than Zoe.", answer: "FALSE" },
          { q: "After two weeks in London, Kevin wants to stay there.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Write ONE WORD AND/OR A NUMBER from the text in each gap.",
        items: [
          "Zoe's flat is on the [[ninth]] floor.",
          "Kevin lives in a [[wooden]] house.",
          "Kevin's grandmother keeps [[chickens]].",
          "Kevin's school is [[eight|8]] kilometres from his home.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["countryside", "noun", "land outside towns and cities, with fields, farms and villages", "We often go for long walks in the countryside."],
      ["village", "noun", "a very small town in the countryside", "My grandparents live in a village near the river."],
      ["crowded", "adj", "full of people", "The beach is very crowded in July."],
      ["rush hour", "noun", "the time when a lot of people travel to or from work", "Don't drive into the city in the rush hour."],
      ["noisy", "adj", "making a lot of noise; not quiet", "Our classroom is next to a noisy road."],
      ["fresh", "adj (air)", "clean and cool", "Open the window and let in some fresh air."],
      ["hill", "noun", "a high area of land, lower than a mountain", "Our house is at the top of a hill."],
      ["wooden", "adj", "made of wood", "There is a wooden table in our kitchen."],
      ["rent", "noun", "the money you pay every month to live in a flat or house", "The rent for this flat is too high for me."],
      ["traffic jam", "noun", "a long line of cars and buses that cannot move", "We sat in a traffic jam for an hour."],
    ],
    vn: "\"countryside\" là vùng nông thôn nói chung; \"village\" là một làng cụ thể. \"rent\" là tiền thuê nhà (danh từ) hoặc \"thuê\" (động từ): \"I rent a flat\". Người Việt hay nói \"the traffic is very crowded\", nhưng nên nói \"the streets are very crowded\" hoặc \"the traffic is very heavy\".",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above.",
        items: [
          "The bus was so [[crowded]] that I couldn't sit down.",
          "My [[rent]] is £800 a month.",
          "There was a big [[traffic jam]] on the bridge, so I was late.",
          "My uncle built a small [[wooden]] house in his garden.",
          "Let's go to the [[countryside]] this weekend. I need some fresh air.",
          "We walked up the [[hill]] and looked at the lake below.",
        ],
      },
    ],
  },

  grammar: {
    title: "Comparative adjectives",
    notice: "Find these words in the text: noisier, quieter, slower, more exciting, bigger, better. Which word often comes after them when we compare two things? Which adjectives use more?",
    rules: [
      ["Short adjectives: + -er + than", "the internet is slower than in London", "One syllable: slow → slower, cheap → cheaper, fresh → fresher. Ending in e: nice → nicer."],
      ["Spelling: double the consonant, or y → -ier", "London is bigger and busier", "big → bigger, hot → hotter; busy → busier, noisy → noisier, friendly → friendlier."],
      ["Long adjectives: more + adjective + than", "The city is more exciting than the countryside", "Most adjectives with two or more syllables: more crowded, more expensive."],
      ["Irregular adjectives", "Kevin thinks the countryside is better.", "good → better, bad → worse, far → further."],
    ],
    signals: {
      head: ["adjective", "comparative", "adjective", "comparative"],
      rows: [
        ["cheap", "cheaper", "crowded", "more crowded"],
        ["nice", "nicer", "expensive", "more expensive"],
        ["big", "bigger", "good", "better"],
        ["busy", "busier", "bad", "worse"],
        ["quiet", "quieter", "far", "further"],
      ],
    },
    vn: "Tiếng Việt chỉ thêm \"hơn\" sau mọi tính từ, nên người học hay nói \"more cheaper\" hoặc \"expensiver\". Nhớ: tính từ ngắn thêm -er, tính từ dài dùng more, không dùng cả hai. Luôn có \"than\" trước vật được so sánh: \"bigger than Huế\".",
    trap: [
      { wrong: "The city is more noisier than my village.", right: "The city is noisier than my village.", why: "Use -er or more, not both." },
      { wrong: "Brighton is more big than York.", right: "Brighton is bigger than York.", why: "big is a short adjective, so it takes -er (and the g doubles)." },
      { wrong: "My village is quieter that the city.", right: "My village is quieter than the city.", why: "After a comparative, use than, not that." },
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Write the comparative",
        instruction: "Write the comparative form of each adjective.",
        items: [
          "cheap → [[cheaper]]",
          "hot → [[hotter]]",
          "easy → [[easier]]",
          "beautiful → [[more beautiful]]",
          "good → [[better]]",
          "bad → [[worse]]",
        ],
      },
      {
        kind: "choice",
        title: "B. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "The countryside is ___ than the city.", options: ["more quiet", "quieter", "quietter"], answer: 1 },
          { q: "A flat in the city centre is ___ than a flat in Greenwich.", options: ["more expensive", "expensiver"], answer: 0 },
          { q: "My new school is ___ from my home than my old school.", options: ["farer", "more far", "further"], answer: 2 },
          { q: "The traffic today is ___ than yesterday.", options: ["worse", "badder"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "C. Compare",
        instruction: "Complete each sentence with the comparative form of the adjective in brackets and than.",
        items: [
          "London is (big) [[bigger than]] York.",
          "The air in Keswick is (clean) [[cleaner than]] the air in the city.",
          "Buses are (slow) [[slower than]] the metro.",
          "For me, maths is (difficult) [[more difficult than]] English.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "Life in the city is more busier than in the country.", answer: "Life in the city is busier than in the country." },
          { q: "Glasgow is hoter than London in winter.", answer: "Glasgow is hotter than London in winter." },
          { q: "This street is more crowded that the next street.", answer: "This street is more crowded than the next street." },
        ],
      },
    ],
  },

  listening: {
    title: "Which flat?",
    context: "You will hear Holly, a university student, talking to her dad about two flats that she can rent in London.",
    speakers: {
      Dad: "male, father in his fifties, calm and practical",
      "Holly": "female, university student, thoughtful",
    },
    script: [
      ["Dad", "So, Holly, which flat do you like more?"],
      ["Holly", "I don't know, Dad. They're both nice. The first one is in Westminster, right in the city centre."],
      ["Dad", "How much is the rent?"],
      ["Holly", "One thousand six hundred pounds a month. The second flat is in Greenwich, and it's cheaper: only twelve hundred."],
      ["Dad", "That's a big difference. Is the Greenwich flat smaller?"],
      ["Holly", "No, it's bigger. It has two bedrooms and a balcony. The one in Westminster has only one bedroom, and it's on a noisy street."],
      ["Dad", "Hmm. And how far is each one from your university?"],
      ["Holly", "The Westminster flat is very close. I can walk there in ten minutes. From Greenwich, I need to take the bus, and it takes about forty-five minutes."],
      ["Dad", "Forty-five minutes! In the rush hour, it's probably longer than that. There are terrible traffic jams on the bridge."],
      ["Holly", "I know. But Greenwich is greener and quieter. There's a big park near the flat, so I can go running in the mornings."],
      ["Dad", "That's true. The air is cleaner there, too."],
      ["Holly", "And with the extra money, I can pay for my English classes."],
      ["Dad", "Good point. But some of your classes start at seven in the morning. Can you get up earlier than six?"],
      ["Holly", "Earlier than six? Hmm. Maybe not."],
      ["Dad", "Why don't we visit both flats again this weekend? Then you can decide."],
      ["Holly", "Good idea. Thanks, Dad."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Which flat is cheaper?", options: ["the Westminster flat", "the Greenwich flat", "They are the same."], answer: 1 },
          { q: "What problem does Dad see with the Greenwich flat?", options: ["It is on a noisy street.", "It has only one bedroom.", "The bus journey is long."], answer: 2 },
          { q: "What do they decide to do?", options: ["visit both flats again", "rent the Greenwich flat", "look for a third flat"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "Note completion",
        instruction: "Listen again. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Westminster flat: rent £[[1,600|1600|one thousand six hundred]] a month",
          "Greenwich flat: rent £[[1,200|1200|twelve hundred]] a month",
          "Greenwich flat: two bedrooms and a [[balcony]]",
          "Walk from the Westminster flat to the university: [[10|ten]] minutes",
          "Bus from Greenwich to the university: about [[45|forty-five]] minutes",
          "Near the Greenwich flat: a big [[park]]",
        ],
      },
    ],
  },

  pron: {
    title: "The weak sound /ə/ in than",
    explain: [
      "In a comparative sentence, than is almost always weak: /ðən/. The stress is on the adjective, not on than: It's BIG-ger than York.",
      "The -er ending is weak too: /ə/. bigger /ˈbɪɡə/, cheaper /ˈtʃiːpə/. In British English, we do not say the r at the end.",
      "Say the comparative and than together, as one group: cheaper than /ˈtʃiːpə ðən/.",
    ],
    drill: [
      "bigger than, cheaper than, quieter than",
      "It's bigger than York.",
      "The air is fresher than in the city.",
      "My flat is cheaper than yours.",
      "The bus is slower than the metro.",
      "The countryside is quieter than the city.",
      "Life here is more exciting than in my village.",
    ],
    vn: "Người Việt hay đọc \"than\" rõ và mạnh /ðæn/, và đọc đuôi \"-er\" thành \"ơ\" có âm r. Hãy đọc \"than\" thật nhẹ, nối vào tính từ phía trước, và nhấn vào tính từ: \"CHEAper than\". Nhớ đặt đầu lưỡi giữa hai hàm răng cho âm /ð/.",
    practice: [
      {
        kind: "choice",
        title: "Weak sounds and stress",
        instruction: "Say each example aloud. Choose the best answer.",
        items: [
          { q: "\"It's bigger than York.\" How do we usually say than?", options: ["/ðæn/ (strong)", "/ðən/ (weak)"], answer: 1 },
          { q: "\"cheaper\": which part has the weak sound /ə/?", options: ["chea-", "-per"], answer: 1 },
          { q: "\"The bus is slower than the metro.\" Which word has the main stress?", options: ["slower", "than"], answer: 0 },
          { q: "\"quieter\": which part is stressed?", options: ["QUI-", "-e-", "-ter"], answer: 0 },
          { q: "Which word ends with the weak sound /ə/?", options: ["fresh", "free", "fresher"], answer: 2 },
          { q: "\"It's more exciting than the countryside.\" Which word has the main stress?", options: ["more", "exciting", "than"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you live in a city, a town or a village?",
      "What do you like about the place where you live?",
      "Is there anything you don't like about it? Why?",
      "Would you like to live in the countryside one day? Why or why not?",
    ],
    card: {
      cue: "Describe a place in the countryside that you visited.",
      points: ["where it is", "when you went there", "what you did there"],
      explain: "and explain how it is different from the city.",
    },
    notes: ["uncle's farm, Bakewell, about three hours from London", "last Christmas, with my parents, three days", "fed the cows, picked vegetables, walked up a hill", "quieter, greener, fresher air, cheaper food", "but: slower internet, not many shops"],
    model: {
      band: "around Band 4",
      text:
        "I want to talk about my uncle's farm in Bakewell. It is about three hours from London by car.\n\nI went there last Christmas with my parents, and we stayed for three days. Every morning, I helped my uncle to feed the cows, and we picked vegetables for lunch. One afternoon, we walked up a small hill. The view was beautiful.\n\nBakewell is very different from the city. It is quieter and greener, and the air is fresher. The food is cheaper, too. But the internet is slower, and there aren't many shops.\n\nI think the city is more exciting, but the countryside is better for a holiday.",
    },
    part3: [
      "Why do many young people move from the countryside to the city?",
      "Is life in the city more expensive than life in the countryside?",
      "What can families do in the countryside at the weekend?",
    ],
    phrases: [
      "It is about … kilometres from …",
      "It is quieter and greener than …",
      "The air is fresher, and …",
      "… is very different from …",
      "… is more exciting, but …",
      "I prefer … because …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS starter: compare two places in a table",
        task: 1,
        prompt:
          "The table below compares two invented places: Northbridge, a city, and Willow Valley, a village (practice data). Write a short paragraph that compares the two places. Start with one sentence about the main difference.",
        table: {
          caption: "Northbridge and Willow Valley (practice data)",
          head: ["", "Northbridge (city)", "Willow Valley (village)"],
          rows: [
            ["Number of people", "2,000,000", "3,000"],
            ["Rent for a two-bedroom home (a month)", "$600", "$200"],
            ["Cinemas", "12", "0"],
            ["Distance to the nearest hospital", "1 km", "30 km"],
            ["Days with clean air (a year)", "110", "320"],
          ],
        },
        target: "60–90 words",
        plan: [
          { role: "Intro", idea: "Say what the table compares, in your own words", develop: ["The table compares …, a city, and …, a village."] },
          { role: "Overview", idea: "The main difference in one sentence", develop: ["Overall, … is bigger and …, but … is cheaper and …"] },
          { role: "The city", idea: "Two or three numbers", develop: ["two million people, twelve cinemas, hospital 1 km away"] },
          { role: "The village", idea: "Two or three numbers, with comparatives", develop: ["much cheaper: $200, not $600", "cleaner air: 320 days, not 110"] },
        ],
        model:
          "The table compares Northbridge, a city, and Willow Valley, a village.\n\nOverall, Northbridge is bigger and more convenient, but Willow Valley is cheaper and cleaner.\n\nNorthbridge has two million people, but Willow Valley has only 3,000. Northbridge has twelve cinemas, and the nearest hospital is only 1 km away. Willow Valley has no cinemas, and its hospital is 30 km away.\n\nHowever, a home in Willow Valley is much cheaper: $200 a month, not $600. The air is cleaner, too, with 320 clean-air days a year, not 110.",
        trap: "Check every number against the table before you finish. Write \"cheaper than\", not \"more cheap than\".",
      },
      {
        label: "Writing 2 · Description",
        task: 2,
        prompt:
          "Your e-pal asks about your hometown. Write a short description of it. Compare it with another place you know (a big city or a village). Give two things that are better and one thing that is worse.",
        target: "60–90 words",
        plan: [
          { role: "Introduce", idea: "Where you live", develop: ["I live in …, a … near …"] },
          { role: "Better", idea: "Two good things, with comparatives", develop: ["It is smaller and quieter than …", "Food is cheaper here."] },
          { role: "Worse", idea: "One thing that is not so good", develop: ["But there aren't many …", "… is more exciting at the weekend."] },
          { role: "Close", idea: "How you feel", develop: ["I love my hometown, but …"] },
        ],
        model:
          "I live in Coventry, a small city near London.\n\nCoventry is smaller and quieter than London, and the traffic is better. My school is only five minutes from my house, so I can walk there. Food is cheaper here, too, and the streets are cleaner.\n\nBut there aren't many places for young people. London has a lot of cinemas and bookshops, so it is more exciting at the weekend.\n\nI love my hometown, but I want to study in London one day.",
      },
    ],
  },

  study: {
    grammar: [
      ["short adjective + -er + than", "the internet is slower than in London", "one-syllable adjectives"],
      ["y → -ier", "my village is friendlier", "busy → busier, noisy → noisier"],
      ["more + long adjective + than", "The city is more exciting than the countryside", "adjectives with two or more syllables"],
      ["irregular comparative", "Kevin thinks the countryside is better.", "good → better, bad → worse"],
    ],
    vocab: [
      ["countryside", "land outside towns and cities"],
      ["crowded", "full of people"],
      ["rush hour", "the busy time when people travel to or from work"],
      ["fresh", "clean and cool (air)"],
      ["rent", "money you pay every month to live in a flat or house"],
      ["traffic jam", "a long line of vehicles that cannot move"],
    ],
    phrases: ["on the ninth floor", "in the rush hour", "grow our own vegetables", "up and down the hills", "the city centre", "the air is fresher", "a big difference", "Everyone knows everyone"],
    sentences: ["Zoe and Kevin are both sixteen, but their lives are very different.", "The air is fresher, and the food is cheaper.", "Everyone knows everyone."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "The bus is always full in the [[rush]] hour.",
        "My village is (quiet) [[quieter]] than the city.",
        "There are too many people here. It's very [[crowded]].",
        "A flat in the city centre is (expensive) [[more expensive]] than a flat in Greenwich.",
        "Is the air in the countryside fresher [[than]] in the city?",
        "My grandparents live in a small [[village]] near the mountains.",
      ],
    },
  ],

  vnTip: "Mỗi ngày so sánh 2 thứ quanh bạn bằng 3 câu: một câu với tính từ ngắn (-er), một câu với tính từ dài (more), một câu với better hoặc worse. Ví dụ: \"My phone is older than my sister's phone.\" Đọc \"than\" thật nhẹ và nhấn vào tính từ.",
};
