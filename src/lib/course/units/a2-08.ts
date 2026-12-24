/** A2 Unit 8, "Plans and dreams". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A2_08: CourseUnit = {
  level: "A2",
  no: 8,
  code: "A2-08",
  title: "Plans and dreams",
  theme: "The future",
  topic: "society",
  ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story",
  goals: [
    "read about young people's plans and dreams and find details",
    "use be going to, the present continuous and will to talk about the future",
    "invite people and make arrangements",
    "understand a phone call about a birthday picnic",
    "say the 'll contraction and won't clearly",
    "talk with a partner about ways to celebrate (A2 Key Speaking), and write an invitation message and a picture story",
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
    lead: "We asked three young people in London about their plans for this year and their dreams for the future.",
    paras: [
      "Peter is nineteen, and he works in his family's noodle shop in Islington. \"My dream is to open a small bakery,\" he says. \"I'm going to save money for two years. Next month, I'm starting a baking course on Saturday mornings. My teacher is a French chef, so I'm going to learn a lot!\"",
      "Mia is seventeen, and she wants to become a doctor. \"I'm going to study very hard for my final exams this year,\" she says. \"I'm not going to watch so much TV! On Sunday, I'm meeting a medical student from my old school. She's going to tell me about life at medical university.\"",
      "Lucas is from Canada, and he teaches English in London. He has a big plan for the summer. \"I'm going to cycle from London to Glasgow,\" he says. \"I'm leaving on 1 July, and two friends are coming with me. We're going to stay in small guest houses and eat a lot of street food. I'm going to write a blog about the journey, too.\"",
      "Do they ever worry about their plans? \"Of course,\" says Peter. \"But a dream is just a dream until you start. So I'm going to start now.\" Then he looks at his phone. \"Oh no, it's six o'clock! The shop is always busy at this time. I'll run back and help my mum!\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "A2 Key Reading Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "What does Peter want to open?", options: ["a noodle shop", "a bakery", "a café"], answer: 1 },
          { q: "What is Peter doing next month?", options: ["starting a baking course", "moving to France", "opening a shop"], answer: 0 },
          { q: "Who is Mia meeting on Sunday?", options: ["a doctor from a hospital", "her English teacher", "a medical student from her old school"], answer: 2 },
          { q: "How is Lucas going to travel to Glasgow?", options: ["by bicycle", "by motorbike", "by train"], answer: 0 },
          { q: "Why does Peter leave quickly at the end?", options: ["He is late for his baking course.", "The shop is busy, and he wants to help.", "His mum is calling him."], answer: 1 },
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
      ["guest house", "noun", "a small, cheap hotel, often run by a family", "We stayed in a friendly guest house in Grasmere."],
      ["invite", "verb", "ask someone to come to a party or an event", "Thanks for inviting me to your birthday party!"],
      ["celebrate", "verb", "do something special and fun on an important day", "How does your family celebrate Christmas?"],
      ["free", "adjective", "not busy; with no plans", "Are you free on Friday evening?"],
      ["pick up", "phrasal verb", "go somewhere by car to collect someone", "My dad picks me up from school at five."],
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
      "Nina": "female, young adult, cheerful",
      Tom: "male, British, young adult, friendly",
    },
    script: [
      ["Nina", "Hi, Tom! It's Nina. Are you free this Saturday?"],
      ["Tom", "Saturday? Let me check. In the morning, I'm playing football with my brother, but I'm free after that. Why?"],
      ["Nina", "It's my sister's eighteenth birthday, and we're going to celebrate with a picnic by the Serpentine. I'd like to invite you."],
      ["Tom", "Oh, thanks! I'd love to come. What time does it start?"],
      ["Nina", "At four in the afternoon. We're going to cook some food at home and bring it."],
      ["Tom", "Great. What can I bring?"],
      ["Nina", "Hmm, maybe some fruit?"],
      ["Tom", "OK, I'll bring some mangoes. Where exactly are you meeting?"],
      ["Nina", "Near the big flower garden on the north side of the lake."],
      ["Tom", "I don't know that place. Can you send me a map?"],
      ["Nina", "Sure, I'll send one now. Oh, wait, I'm driving past your street at half past three. I'll pick you up in my car!"],
      ["Tom", "Perfect. So, what's your sister going to do after school? Is she going to university?"],
      ["Nina", "Yes, she's going to study music in York. She's leaving in September."],
      ["Tom", "Wow. So the picnic is a goodbye party, too!"],
      ["Nina", "Exactly. Oh, and one more thing. Please don't tell her about the cake. It's a surprise."],
      ["Tom", "Don't worry, I won't say a word. I'm really looking forward to it!"],
      ["Nina", "Me too. See you on Saturday!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "A2 Key Listening Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Why is Nina calling Tom?", options: ["to invite him to a birthday picnic", "to ask him to play football", "to plan a trip to York"], answer: 0 },
          { q: "What is Tom doing on Saturday morning?", options: ["working", "playing football", "shopping"], answer: 1 },
          { q: "What is Tom going to bring?", options: ["a cake", "some mangoes", "a map"], answer: 1 },
          { q: "How is Tom going to get to the picnic?", options: ["Nina is going to pick him up.", "He is going to walk.", "He is going to take a bus."], answer: 0 },
          { q: "What is Nina's sister going to do in September?", options: ["start a job", "visit her grandparents", "study music in York"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "A2 Key Listening Part 2: Gap fill",
        instruction: "You will hear the recording again. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        items: [
          "The party is for the sister's [[eighteenth|18th]] birthday",
          "Start time: [[four|4]] p.m.",
          "Meeting place: near the big flower [[garden]], Hyde Park",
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
    exam: "A2 Key",
    part1: [
      "What's your name? Where do you live?",
      "What are you going to do this weekend?",
      "How do you usually celebrate your birthday?",
      "Are you doing anything special this month?",
      "Tell me about your plans for next summer.",
    ],
    pictures: [
      "A: a picnic in the park",
      "B: a party at home",
      "C: a meal in a restaurant",
      "D: a trip to the cinema",
      "E: a day at the beach",
    ],
    collab: {
      task: "Here are some ways to celebrate a birthday.",
      question: "Do you like these ways to celebrate a birthday? Say why or why not.",
      prompts: ["a picnic", "a party at home", "a restaurant meal", "the cinema", "the beach"],
      decide: "Which is the best way to celebrate a birthday? Why?",
    },
    model: {
      band: "A2 Key: a strong answer (Grade A)",
      text: "A: Do you like having a picnic for your birthday?\nB: Yes, I do, but only in summer! My birthday is in January. What about you?\nA: My birthday's in June, so I'm going to have a picnic this year. I don't like parties at home, because they're noisy.\nB: Really? I love them. A restaurant meal is nice, but it's expensive.\nA: That's true. The cinema is boring for a birthday, I think. You can't talk!\nB: I agree. A day at the beach is the best, because everyone can swim and play.",
    },
    part4: [
      "What plans do young people often have after school?",
      "Is it better to plan everything or to decide at the last minute? Why?",
    ],
    phrases: ["Do you like …?", "I'm going to …", "My birthday's in …", "Really? I love …", "… is the best, because …", "I agree."],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · A2 Key Part 6 (message)",
        task: 2,
        prompt: "You are going to a festival next weekend. Write a message to your friend Lily.\n\nIn your message:\n• invite Lily to the festival\n• say what you are going to do there\n• say where and when to meet",
        notes: ["invite", "what", "where and when"],
        target: "Write 25 words or more.",
        plan: [
          {
            role: "Point 1",
            idea: "An invitation",
            develop: ["Would you like to come …?"],
          },
          {
            role: "Point 2",
            idea: "going to for plans",
            develop: ["We're going to …"],
          },
          {
            role: "Point 3",
            idea: "Present continuous for arrangements",
            develop: ["We're meeting at …"],
          },
        ],
        model: "Hi Lily,\n\nWould you like to come to the flower festival in Hyde Park on Sunday? We're going to listen to music and eat at the food market. We're meeting at the main gate at half past eight.\n\nSarah",
        trap: "Use going to for plans and the present continuous for arrangements with a time and place: We're meeting at 8.30.",
      },
      {
        label: "Writing 2 · A2 Key Part 7 (picture story)",
        task: 2,
        prompt: "Look at the three pictures. Write the story shown in the pictures.\n\nPicture 1: A boy is making a birthday cake in the kitchen. There is flour everywhere.\n\nPicture 2: His sister comes home early and opens the door. The boy looks surprised.\n\nPicture 3: The whole family is eating the cake at the table and laughing.",
        target: "Write 35 words or more.",
        plan: [
          {
            role: "Picture 1",
            idea: "Who, what, why",
            develop: ["Dan was making a cake for …"],
          },
          {
            role: "Picture 2",
            idea: "What happened",
            develop: ["Suddenly, …"],
          },
          {
            role: "Picture 3",
            idea: "How it ended",
            develop: ["In the end, …"],
          },
        ],
        model: "Dan was making a surprise cake for his sister's birthday. There was flour everywhere in the kitchen! Suddenly, his sister came home early and opened the door. Dan was very surprised, and his sister laughed. In the end, the whole family ate the cake together, and it was delicious.",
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
