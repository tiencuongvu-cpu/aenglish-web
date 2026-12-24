/** A2 Unit 8, "Plans and dreams". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A2_08: CourseUnit = {
  level: "A2",
  no: 8,
  code: "A2-08",
  title: "Plans and dreams",
  theme: "The future",
  topic: "society",
  ielts: "Speaking Part 1 starter: talk about your plans and arrangements",
  goals: [
    "read about young people's plans and dreams and find details",
    "use be going to, the present continuous and will to talk about the future",
    "invite people and make arrangements",
    "understand a phone call about a birthday picnic",
    "say the 'll contraction and won't clearly",
    "write a message to invite a friend and a reply to an invitation",
  ],

  warmup: {
    intro: "Work with a partner. Think about next weekend and next year.",
    questions: [
      "What are you doing this weekend?",
      "What is one thing you are going to learn next year?",
      "What is your big dream for the future?",
    ],
  },

  reading: {
    title: "Big dreams, first steps",
    lead: "We asked three young people in Hà Nội about their plans for this year and their dreams for the future.",
    paras: [
      "Peter is nineteen, and he works in his family's noodle shop in Đống Đa. \"My dream is to open a small bakery,\" he says. \"I'm going to save money for two years. Next month, I'm starting a baking course on Saturday mornings. My teacher is a French chef, so I'm going to learn a lot!\"",
      "Mia is seventeen, and she wants to become a doctor. \"I'm going to study very hard for my final exams this year,\" she says. \"I'm not going to watch so much TV! On Sunday, I'm meeting a medical student from my old school. She's going to tell me about life at medical university.\"",
      "Lucas is from Canada, and he teaches English in Hà Nội. He has a big plan for the summer. \"I'm going to cycle from Hà Nội to Hồ Chí Minh City,\" he says. \"I'm leaving on 1 July, and two friends are coming with me. We're going to stay in small guest houses and eat a lot of street food. I'm going to write a blog about the journey, too.\"",
      "Do they ever worry about their plans? \"Of course,\" says Peter. \"But a dream is just a dream until you start. So I'm going to start now.\" Then he looks at his phone. \"Oh no, it's six o'clock! The shop is always busy at this time. I'll run back and help my mum!\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "What does Peter want to open?", options: ["a noodle shop", "a bakery", "a café"], answer: 1 },
          { q: "Who is Mia meeting on Sunday?", options: ["a doctor from a hospital", "her English teacher", "a medical student from her old school"], answer: 2 },
          { q: "How is Lucas going to travel to Hồ Chí Minh City?", options: ["by bicycle", "by motorbike", "by train"], answer: 0 },
          { q: "Why does Peter leave quickly at the end?", options: ["He is late for his baking course.", "The noodle shop is busy.", "He has to meet Mia."], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the text again. Are the sentences TRUE or FALSE?",
        items: [
          { q: "Peter's baking course is on Saturday mornings.", answer: "TRUE" },
          { q: "Mia wants to watch more TV this year.", answer: "FALSE" },
          { q: "Lucas is from France.", answer: "FALSE" },
          { q: "Lucas is going to travel alone.", answer: "FALSE" },
          { q: "Peter says that a dream is only a dream until you start.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete the sentences. Write NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "Peter is going to save money for [[two years|2 years]].",
          "Peter's baking teacher is a French [[chef]].",
          "Lucas is leaving on [[1 July]].",
          "Lucas and his friends are going to stay in small [[guest houses]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["dream", "noun", "something you really want to do or have in the future", "Her dream is to visit Japan one day."],
      ["save", "verb", "keep money so that you can use it later", "I'm saving money for a new bike."],
      ["course", "noun", "a set of lessons about one subject", "My mum is doing a cooking course at the weekend."],
      ["final exams", "noun", "the important tests at the end of a school year or a course", "Students in Grade 12 are very busy before their final exams."],
      ["guest house", "noun", "a small, cheap hotel, often run by a family", "We stayed in a friendly guest house in Mai Châu."],
      ["invite", "verb", "ask someone to come to a party or an event", "Thanks for inviting me to your birthday party!"],
      ["celebrate", "verb", "do something special and fun on an important day", "How does your family celebrate the Mid-Autumn Festival?"],
      ["free", "adjective", "not busy; with no plans", "Are you free on Friday evening?"],
      ["pick up", "phrasal verb", "go somewhere by car or motorbike to collect someone", "My dad picks me up from school at five."],
      ["look forward to", "phrase", "feel happy and excited about something in the future", "I'm looking forward to the summer holidays."],
    ],
    vn: "\"look forward to\" + V-ing hoặc danh từ: nói \"I'm looking forward to seeing you\", không nói \"to see you\". \"free\" ở đây nghĩa là \"rảnh\", không phải \"miễn phí\".",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Are you [[free]] on Saturday afternoon? Let's go to the cinema.",
          "We're going to [[celebrate]] my grandfather's birthday at a restaurant.",
          "I'm [[saving]] money because I want to buy a laptop.",
          "Don't worry about the bus. I'll [[pick]] you up at seven.",
          "Laura wants to [[invite]] all her classmates to her party.",
          "My brother is doing a photography [[course]] at the weekends.",
        ],
      },
    ],
  },

  grammar: {
    title: "The future: going to, present continuous and will",
    notice: "Find these sentences in the text. Which one is a plan? Which one is an arrangement with a date? Which one is a decision Peter makes at that moment? I'm going to save money for two years. / I'm leaving on 1 July. / I'll run back and help my mum!",
    rules: [
      ["be going to + verb", "I'm going to save money for two years.", "A plan or intention. You decided before you speak."],
      ["be not going to + verb", "I'm not going to watch so much TV!", "A plan NOT to do something."],
      ["Present continuous: am / is / are + -ing", "On Sunday, I'm meeting a medical student from my old school.", "A fixed arrangement, usually with a time or date and other people. It is in your diary."],
      ["will ('ll) + verb", "I'll run back and help my mum!", "A quick decision at the moment of speaking, or an offer: I'll bring some mangoes."],
    ],
    signals: {
      head: ["be going to", "present continuous", "will ('ll)"],
      rows: [
        ["a plan or intention", "an arrangement (a time, a place, other people)", "a decision now or an offer"],
        ["I'm going to learn Korean.", "I'm meeting Laura at seven tonight.", "It's cold. I'll close the window."],
      ],
    },
    vn: "Tiếng Việt dùng \"sẽ\" cho mọi việc trong tương lai, nên người học hay dùng will cho tất cả. Kế hoạch đã quyết định từ trước → be going to; lịch hẹn đã sắp xếp (có giờ, có người) → hiện tại tiếp diễn; quyết định ngay lúc nói → will.",
    trap: [
      { wrong: "I will meet Laura at seven tonight. We booked a table.", right: "I'm meeting Laura at seven tonight. We booked a table.", why: "This is a fixed arrangement, so use the present continuous." },
      { wrong: "I going to study medicine.", right: "I'm going to study medicine.", why: "Don't forget am / is / are before going to." },
      { wrong: "A: The phone's ringing. B: I'm going to answer it.", right: "A: The phone's ringing. B: I'll answer it.", why: "B decides at the moment of speaking, so use will." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "A: I'm thirsty. B: Wait a minute. I ___ you some water.", options: ["'ll get", "'m getting"], answer: 0 },
          { q: "We ___ my uncle at the airport at 6 p.m. tomorrow. It's all arranged.", options: ["'ll meet", "'re meeting"], answer: 1 },
          { q: "My sister ___ study Korean next year. She decided last month.", options: ["is going to", "will"], answer: 0 },
          { q: "A: It's very cold in here. B: OK, I ___ the window.", options: ["'m going to close", "'ll close"], answer: 1 },
          { q: "What ___ you doing on Saturday evening?", options: ["are", "will"], answer: 0 },
          { q: "I ___ going to play games tonight. I have a test tomorrow.", options: ["'m not", "won't"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. be going to",
        instruction: "Complete with the correct form of be going to and the verb in brackets.",
        items: [
          "My parents (buy) [[are going to buy|'re going to buy]] a new car next year.",
          "I (not / eat) [[am not going to eat|'m not going to eat]] fast food this month.",
          "(you / learn) [[Are you going to learn]] to drive this summer?",
          "Nick (visit) [[is going to visit|'s going to visit]] his grandparents in the holidays.",
          "We (paint) [[are going to paint|'re going to paint]] our classroom on Friday.",
        ],
      },
      {
        kind: "open",
        title: "C. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "I meet my friends at the cinema at eight tonight. We have tickets.", answer: "I'm meeting my friends at the cinema at eight tonight. We have tickets." },
          { q: "She will to call you later.", answer: "She will call you later." },
          { q: "Look at those clouds! OK, I take my umbrella.", answer: "Look at those clouds! OK, I'll take my umbrella." },
        ],
      },
    ],
  },

  listening: {
    title: "A birthday picnic",
    context: "You will hear a phone call. Nina invites her friend Tom to a picnic for her sister's birthday.",
    speakers: {
      "Nina": "female, Vietnamese, young adult, cheerful",
      Tom: "male, British, young adult, friendly",
    },
    script: [
      ["Nina", "Hi, Tom! It's Nina. Are you free this Saturday?"],
      ["Tom", "Saturday? Let me check. In the morning, I'm playing football with my brother, but I'm free after that. Why?"],
      ["Nina", "It's my sister's eighteenth birthday, and we're going to celebrate with a picnic by West Lake. I'd like to invite you."],
      ["Tom", "Oh, thanks! I'd love to come. What time does it start?"],
      ["Nina", "At four in the afternoon. We're going to cook some food at home and bring it."],
      ["Tom", "Great. What can I bring?"],
      ["Nina", "Hmm, maybe some fruit?"],
      ["Tom", "OK, I'll bring some mangoes. Where exactly are you meeting?"],
      ["Nina", "Near the big flower garden on the north side of the lake."],
      ["Tom", "I don't know that place. Can you send me a map?"],
      ["Nina", "Sure, I'll send one now. Oh, wait, I'm riding past your street at half past three. I'll pick you up on my motorbike!"],
      ["Tom", "Perfect. So, what's your sister going to do after school? Is she going to university?"],
      ["Nina", "Yes, she's going to study music in Huế. She's leaving in September."],
      ["Tom", "Wow. So the picnic is a goodbye party, too!"],
      ["Nina", "Exactly. Oh, and one more thing. Please don't tell her about the cake. It's a surprise."],
      ["Tom", "Don't worry, I won't say a word. I'm really looking forward to it!"],
      ["Nina", "Me too. See you on Saturday!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why is Nina calling Tom?", options: ["to invite him to a birthday picnic", "to ask him to play football", "to plan a trip to Huế"], answer: 0 },
          { q: "What is Tom going to bring?", options: ["a cake", "some mangoes", "a map"], answer: 1 },
          { q: "What is Nina's sister going to do in September?", options: ["start a job", "visit her grandparents", "study music in Huế"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Note completion",
        instruction: "Listen again. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Tom on Saturday morning: playing [[football]] with his brother",
          "The party is for the sister's [[eighteenth|18th]] birthday",
          "Start time: [[four|4]] p.m.",
          "Meeting place: near the big flower [[garden]], West Lake",
          "Tom is going to bring: [[mangoes]]",
          "Don't tell the sister about the [[cake]]",
        ],
      },
    ],
  },

  pron: {
    title: "The 'll contraction and won't",
    explain: [
      "In speech, will is usually short after a pronoun: I'll /aɪl/, you'll /juːl/, he'll, she'll, we'll /wiːl/, they'll, it'll. The /l/ at the end is short, but you must say it.",
      "If you drop the /l/, I'll go sounds like I go, and the listener hears the present, not the future.",
      "The negative is won't /wəʊnt/. It sounds different from want /wɒnt/: I won't go (no, in the future) / I want to go.",
    ],
    drill: [
      "I'll call you later.",
      "I'll bring some mangoes.",
      "We'll meet you at the lake.",
      "She'll love the cake.",
      "It'll be fun!",
      "Don't worry, I won't say a word.",
      "I won't be late. I want to be early!",
    ],
    vn: "Người Việt hay bỏ âm /l/ cuối, nên \"I'll go\" nghe thành \"I go\" và người nghe hiểu sai thì. Khi nói /l/ cuối, để đầu lưỡi chạm phía sau răng trên. Phân biệt \"won't\" /wəʊnt/ (sẽ không) với \"want\" /wɒnt/ (muốn).",
    practice: [
      {
        kind: "gaps",
        title: "Write the short form",
        instruction: "Write the short form of will or will not. Then say the sentence aloud.",
        items: [
          "I will help you. → [[I'll]] help you.",
          "We will see you on Sunday. → [[We'll]] see you on Sunday.",
          "She will not come. → She [[won't]] come.",
          "It will be a great party. → [[It'll]] be a great party.",
          "They will not be late. → They [[won't]] be late.",
          "You will love this film! → [[You'll]] love this film!",
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "What are you going to do this weekend?",
      "Are you doing anything special this month?",
      "How do you usually celebrate your birthday?",
      "Do you like to plan things, or do you decide at the last minute?",
    ],
    card: {
      cue: "Describe a plan you have for the future.",
      points: ["what the plan is", "when you are going to do it", "what you are going to do first"],
      explain: "and say why this plan is important to you.",
    },
    notes: ["learn to swim: I'm twenty and I can't swim!", "this summer: sports centre near my house", "lessons start 3 July: Monday and Wednesday evenings", "first: buy goggles; August: Cửa Lò beach with my family", "why: a bit scared of water; want to be safe and enjoy the beach"],
    model: {
      band: "around Band 4",
      text:
        "I'm going to talk about my plan for this summer. I'm going to learn to swim. It sounds funny, but I am twenty years old and I can't swim! I'm going to take lessons at a sports centre near my house. I'm starting on 3 July, and the lessons are every Monday and Wednesday evening. First, I'm going to buy some goggles. Then, in August, my family is going to Cửa Lò beach, and I want to swim in the sea with my little brother. This plan is important to me because I am a bit scared of water. I want to be safe, and I want to enjoy the beach.",
    },
    part3: [
      "What plans do young people in Vietnam often have after school?",
      "Is it important to have a dream? Why?",
      "Is it better to plan everything or to decide at the last minute?",
    ],
    phrases: [
      "I'm going to talk about …",
      "I'm going to …",
      "I'm starting on …",
      "First, I'm going to …",
      "Then, in (month), …",
      "This plan is important to me because …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Message: an invitation",
        task: 2,
        prompt:
          "You and your cousin are going to an event in your town next weekend. Write a message to your friend Lily. Invite Lily, say what the event is, when and where it is, and suggest a time and place to meet.",
        target: "50–70 words",
        plan: [
          { role: "Opening", idea: "Ask if Lily is free", develop: ["Are you free on …?"] },
          { role: "The event", idea: "What, when, where", develop: ["We're going to … (present continuous or going to)", "It starts at …"] },
          { role: "Arrangement", idea: "Invite and suggest where to meet", develop: ["Would you like to come with us?", "We're meeting at … / I'll pick you up"] },
          { role: "Close", idea: "Ask for a reply", develop: ["Let me know,"] },
        ],
        model:
          "Hi Lily,\n\nAre you free next Sunday? My cousin and I are going to the flower festival in Thống Nhất Park. It starts at nine in the morning, and there's going to be music and a food market. Would you like to come with us? We're meeting at the main gate at half past eight. Or I'll pick you up on my motorbike!\n\nLet me know,\nSarah",
        trap: "For an arrangement with a time and a place, use the present continuous: \"We're meeting at the main gate at half past eight\", not \"We meet\" or \"We will meet\".",
      },
      {
        label: "Writing 2 · Message: reply to an invitation",
        task: 2,
        prompt:
          "Your friend Ben has invited you to a football match on Saturday afternoon, but you already have an arrangement. Write a reply to Ben. Say thank you, say why you can't go, and suggest another plan.",
        target: "50–70 words",
        plan: [
          { role: "Thanks", idea: "Thank Ben for the invitation", develop: ["Thanks for the invitation!"] },
          { role: "Why not", idea: "Say no politely and give your arrangement", develop: ["I'd love to come, but I'm afraid I can't.", "On Saturday afternoon, I'm … (present continuous)"] },
          { role: "New plan", idea: "Suggest another day", develop: ["Are you free on …?", "I'll bring …"] },
          { role: "Close", idea: "Sign off", develop: ["See you soon,"] },
        ],
        model:
          "Hi Ben,\n\nThanks for the invitation! I'd love to come, but I'm afraid I can't. On Saturday afternoon, I'm visiting my grandparents in Bắc Ninh. My grandmother is cooking a special lunch for my birthday.\n\nAre you free on Sunday morning? We could play badminton in the park. I'll bring the rackets.\n\nSee you soon,\nKevin",
      },
    ],
  },

  study: {
    grammar: [
      ["be going to (a plan)", "I'm going to save money for two years", "a plan you decided before"],
      ["present continuous (an arrangement)", "On Sunday, I'm meeting a medical student from my old school", "a fixed time, place and person"],
      ["will (a quick decision)", "I'll run back and help my mum!", "a decision at the moment of speaking"],
      ["will (an offer)", "I'll bring some mangoes", "offer to do something for someone"],
    ],
    vocab: [
      ["dream", "something you really want in the future"],
      ["save", "keep money to use later"],
      ["course", "a set of lessons"],
      ["invite", "ask someone to come to an event"],
      ["celebrate", "do something special on an important day"],
      ["look forward to", "feel excited about something in the future"],
    ],
    phrases: ["save money", "start a course", "study hard for exams", "become a doctor", "stay in guest houses", "write a blog", "Are you free this Saturday?", "I'd love to come."],
    sentences: [
      "But a dream is just a dream until you start.",
      "I'd love to come.",
      "Don't worry, I won't say a word.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "I'm [[going]] to learn Korean next year.",
        "A: I've got a headache. B: Sit down. [[I'll|I will]] get you some water.",
        "Are you [[free]] on Friday evening?",
        "Thanks for [[inviting]] me to your party!",
        "My parents are [[saving]] money for a trip to Japan.",
        "What [[are]] you doing on Sunday? Do you want to go swimming?",
      ],
    },
  ],

  vnTip: "Mỗi tối viết 3 câu về ngày mai: 1 kế hoạch (I'm going to…), 1 lịch hẹn có giờ (I'm meeting… at…), 1 quyết định nhanh (I'll…). Đọc to cả 3 câu và giữ rõ âm /l/ cuối trong I'll.",
};
