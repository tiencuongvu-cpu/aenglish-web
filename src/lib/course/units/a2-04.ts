/** A2 Unit 4, "City or country?". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A2_04: CourseUnit = {
  level: "A2",
  no: 4,
  code: "A2-04",
  title: "City or country?",
  theme: "Places to live",
  topic: "places",
  ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story",
  goals: [
    "read an article about two cousins and compare their lives",
    "use comparative adjectives with than",
    "talk about life in the city and in the countryside",
    "understand a conversation about two flats",
    "say than with the weak sound /ə/",
    "talk with a partner about places to live (A2 Key Speaking), and write a message and a picture story",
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
        title: "A2 Key Reading Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "How often does Kevin stay with Zoe?", options: ["every weekend", "every summer", "every Christmas"], answer: 1 },
          { q: "What does Zoe NOT like about the city?", options: ["the noise and the dirty air", "the cinemas", "her school"], answer: 0 },
          { q: "Why does Kevin get up earlier than Zoe?", options: ["He helps his grandmother with the chickens.", "His school is a long way from his home.", "He likes running in the morning."], answer: 1 },
          { q: "How does Zoe feel after her visits to the village?", options: ["bored", "tired", "calmer"], answer: 2 },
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
        title: "A2 Key Listening Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Where is the first flat?", options: ["in the city centre", "near a big park", "near the university"], answer: 0 },
          { q: "Which flat is cheaper?", options: ["the Westminster flat", "the Greenwich flat", "They are the same."], answer: 1 },
          { q: "What problem does Dad see with the Greenwich flat?", options: ["It is on a noisy street.", "It has only one bedroom.", "The bus journey is long."], answer: 2 },
          { q: "What can Holly pay for with the extra money?", options: ["a new bike", "English classes", "running shoes"], answer: 1 },
          { q: "What do they decide to do?", options: ["visit both flats again", "rent the Greenwich flat", "look for a third flat"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "A2 Key Listening Part 2: Gap fill",
        instruction: "You will hear the recording again. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        items: [
          "Westminster flat: rent £[[1,600|1600|one thousand six hundred]] a month",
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
    exam: "A2 Key",
    part1: [
      "What's your name? Where do you live?",
      "Do you live in a city, a town or a village?",
      "What do you like about the place where you live?",
      "Is there anything you don't like about it? Why?",
      "Tell me about your favourite place in your town.",
    ],
    pictures: ["A: a big city", "B: a small village", "C: a beach town", "D: a house on a farm", "E: a flat in a tall building"],
    collab: {
      task: "Here are some different places to live.",
      question: "Would you like to live in these places? Say why or why not.",
      prompts: ["a big city", "a small village", "a beach town", "a farm", "a flat in a tall building"],
      decide: "Which of these places is the best for a family? Why?",
    },
    model: {
      band: "A2 Key: a strong answer (Grade A)",
      text: "A: Would you like to live in a big city?\nB: Yes, I would. It's more exciting than a village. There are cinemas and shops. What about you?\nA: Not really. Cities are noisier and dirtier. I'd like to live in a small village, because it's quieter.\nB: Hmm, but villages are boring. A beach town is better. You can swim every day!\nA: That's true. A farm is nice too, but the work is harder.\nB: And a flat in a tall building? I think it's smaller than a house.\nA: Yes, and there's no garden.",
    },
    part4: [
      "Why do many young people move from the countryside to the city?",
      "Is life in the city more expensive than life in the countryside? Why?",
    ],
    phrases: [
      "Would you like to live in …?",
      "Yes, I would. It's more … than …",
      "Not really. … are noisier.",
      "Hmm, but …",
      "… is better, because …",
      "That's true.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · A2 Key Part 6 (message)",
        task: 2,
        prompt: "Your English friend Chris wants to visit your town. Write a message to Chris.\n\nIn your message:\n• say where your town is\n• say one thing that is better than in a big city\n• say what you can do there together",
        notes: ["where", "better", "do together"],
        target: "Write 25 words or more.",
        plan: [
          {
            role: "Point 1",
            idea: "Where",
            develop: ["I live in …, a small city near …"],
          },
          {
            role: "Point 2",
            idea: "A comparative",
            develop: ["It's quieter and cleaner than …"],
          },
          {
            role: "Point 3",
            idea: "An activity",
            develop: ["We can …"],
          },
        ],
        model: "Hi Chris,\n\nI live in Coventry, a small city near Birmingham. It's quieter and cleaner than London, and the food is cheaper. When you come, we can go cycling in the park and eat at my favourite café.\n\nAmy",
        trap: "Comparatives: quieter than, cleaner than, more exciting than (not more quieter).",
      },
      {
        label: "Writing 2 · A2 Key Part 7 (picture story)",
        task: 2,
        prompt: "Look at the three pictures. Write the story shown in the pictures.\n\nPicture 1: A girl from the city arrives at her grandparents' farm. She looks unhappy and is looking at her phone.\n\nPicture 2: The next morning, she is helping her grandmother feed the chickens. She is smiling.\n\nPicture 3: At the end of the week, she is waving goodbye from the car and looks sad to leave.",
        target: "Write 35 words or more.",
        plan: [
          {
            role: "Picture 1",
            idea: "Who, where, feelings",
            develop: ["Kate went to stay at … She was …, because …"],
          },
          {
            role: "Picture 2",
            idea: "What she did",
            develop: ["The next morning, she …"],
          },
          {
            role: "Picture 3",
            idea: "How it ended",
            develop: ["At the end of the week, …"],
          },
        ],
        model: "Kate went to stay at her grandparents' farm. She was unhappy, because the village was quieter and more boring than London, and her phone didn't work. The next morning, she helped her grandmother feed the chickens, and she loved it. At the end of the week, she didn't want to go home!",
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
