/** A1 Unit 11, "Last weekend". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A1_11: CourseUnit = {
  level: "A1",
  no: 11,
  code: "A1-11",
  title: "Last weekend",
  theme: "The past",
  topic: "society",
  ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message",
  goals: [
    "read a diary page and find what someone did and when",
    "use was / were and regular past simple verbs (-ed)",
    "use past time phrases: yesterday, last weekend, two days ago",
    "understand two friends talking about their weekend",
    "say the three -ed endings /t/, /d/ and /ɪd/",
    "write a short diary page about your weekend",
  ],

  warmup: {
    intro: "Work with a partner. Think about last Saturday and Sunday.",
    questions: [
      "Were you at home or out last Saturday?",
      "Who were you with on Sunday?",
      "Was it a good weekend? Why?",
    ],
  },

  reading: {
    title: "Oscar's diary",
    lead: "Oscar is fourteen and lives in Liverpool. Every Sunday evening, he writes in his diary in English.",
    paras: [
      "Sunday, 9 p.m. What a busy weekend! On Saturday morning, I was tired, so I stayed in bed until ten o'clock. Then I helped my mum in the kitchen. We cooked fish and rice for lunch.",
      "In the afternoon, it rained, so my sister and I were at home. We watched a film about animals, and then we played chess. I wasn't very good!",
      "On Sunday, the weather was sunny. In the morning, my friend Adam and I cycled to the park and played football. After that, we were really hungry, so we walked to a sandwich shop.",
      "In the evening, my grandparents visited us. We talked and laughed for a long time. Now I'm in bed. I'm tired, but it was a great weekend!",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "A2 Key style: Reading Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Why was Oscar in bed until ten o'clock on Saturday?", options: ["He was ill.", "He was tired.", "It was cold."], answer: 1 },
          { q: "On Saturday afternoon, Oscar and his sister ___.", options: ["watched a film", "cycled to the park", "cooked lunch"], answer: 0 },
          { q: "On Sunday, the weather was ___.", options: ["rainy", "cold", "sunny"], answer: 2 },
          { q: "Who visited Oscar's family on Sunday evening?", options: ["his grandparents", "his friend Adam", "his teacher"], answer: 0 },
          { q: "What did Oscar and Adam do on Sunday morning?", options: ["They played football in the park.", "They watched a film.", "They visited their grandparents."], answer: 0 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the diary again. Write TRUE or FALSE.",
        items: [
          { q: "Oscar stayed in bed until ten o'clock on Saturday.", answer: "TRUE" },
          { q: "Oscar and his mum cooked chicken for lunch.", answer: "FALSE" },
          { q: "Oscar was very good at chess.", answer: "FALSE" },
          { q: "Oscar and Adam played football in the park.", answer: "TRUE" },
          { q: "Oscar was tired on Sunday evening.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete the sentences. Write ONE WORD from the text.",
        items: [
          "On Saturday morning, Oscar helped his mum in the [[kitchen]].",
          "On Saturday afternoon, it [[rained]].",
          "Oscar and Adam [[cycled]] to the park.",
          "After football, they were really [[hungry]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["stay in bed", "phrase", "not get up", "On Sundays, I stay in bed until nine."],
      ["cook", "verb", "make food hot and ready to eat", "My dad cooks noodles on Fridays."],
      ["watch a film", "phrase", "look at a film on TV, a phone or at the cinema", "Let's watch a film tonight."],
      ["chess", "noun", "a game for two people on a board with black and white squares", "My grandpa teaches me chess."],
      ["cycle", "verb", "ride a bicycle", "I cycle to school every day."],
      ["hungry", "adj", "wanting food", "I'm hungry. What's for dinner?"],
      ["visit", "verb", "go to see a person or a place", "We visit our aunt in York every summer."],
      ["laugh", "verb", "make a happy sound when something is funny", "My little sister always laughs at my jokes."],
      ["yesterday", "adv", "the day before today", "It was cold yesterday."],
      ["ago", "adv", "before now", "I started this school two years ago."],
    ],
    vn: "\"last weekend\" là \"cuối tuần trước\": không thêm \"the\" và không thêm \"in\": nói \"last weekend\", không nói \"in the last weekend\". \"ago\" luôn đứng SAU khoảng thời gian: \"two days ago\" (2 ngày trước), không nói \"ago two days\".",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Use the past simple (-ed) for the verbs.",
        items: [
          "I was very tired, so I [[stayed]] in bed all morning.",
          "My dad [[cooked]] noodles for dinner yesterday.",
          "We [[watched]] a film at the cinema last weekend.",
          "It was sunny, so I [[cycled]] to school.",
          "The film was very funny, and everyone [[laughed]].",
          "Last summer, we [[visited]] our grandparents in Leicester.",
        ],
      },
    ],
  },

  grammar: {
    title: "The past simple: was / were and regular verbs",
    notice: "Find these sentences in Oscar's diary. Which words tell us the time is past? \"On Saturday morning, I was tired.\" / \"My sister and I were at home.\" / \"We watched a film about animals.\" / \"My grandparents visited us.\"",
    rules: [
      ["I / he / she / it + was", "I was tired", "The past of am and is."],
      ["you / we / they + were", "we were really hungry", "The past of are."],
      ["Negative: wasn't / weren't", "I wasn't very good!", "was not = wasn't, were not = weren't."],
      ["Question: Was / Were + subject …?", "Was it sunny?", "Short answers: Yes, it was. / No, it wasn't."],
      ["Regular verbs: verb + -ed", "We watched a film about animals", "The same form for I, you, he, she, it, we and they. Spelling: stay → stayed, cycle → cycled, study → studied."],
    ],
    signals: {
      head: ["Past time phrases", "Examples"],
      rows: [
        ["yesterday", "Yesterday I cooked dinner."],
        ["last + weekend / night / Saturday / year", "Last weekend we visited York."],
        ["two days ago, a week ago", "I played football three days ago."],
        ["on Saturday, in 2024", "On Sunday, the weather was sunny."],
      ],
    },
    vn: "Tiếng Việt chỉ cần thêm \"đã\" hoặc từ chỉ thời gian (hôm qua, tuần trước), động từ không đổi. Tiếng Anh phải đổi động từ: watch → watched. Đừng quên đuôi -ed, và đừng đặt \"was\" trước động từ: nói \"I watched\", không nói \"I was watched\".",
    trap: [
      { wrong: "Yesterday I watch a film.", right: "Yesterday I watched a film.", why: "Yesterday is in the past, so add -ed to the verb." },
      { wrong: "We was at home.", right: "We were at home.", why: "Use were with we, you and they." },
      { wrong: "I was cooked dinner last night.", right: "I cooked dinner last night.", why: "Don't put was before a past verb. cooked is enough." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. was or were?",
        instruction: "Choose the correct answer.",
        items: [
          { q: "My parents ___ in Harrogate last week.", options: ["was", "were"], answer: 1 },
          { q: "It ___ very hot yesterday.", options: ["was", "were"], answer: 0 },
          { q: "___ you at school on Monday?", options: ["Were", "Was"], answer: 0 },
          { q: "The shops ___ busy last Saturday.", options: ["was", "were"], answer: 1 },
          { q: "I ___ at home last night.", options: ["were", "was"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the past simple",
        instruction: "Write the past simple of the verb in brackets.",
        items: [
          "Last night, I (watch) [[watched]] a football match on TV.",
          "We (play) [[played]] badminton in the park on Sunday.",
          "My sister (study) [[studied]] English for two hours yesterday.",
          "They (dance) [[danced]] at the school party.",
          "I (stay) [[stayed]] at my friend's house last weekend.",
        ],
      },
      {
        kind: "gaps",
        title: "C. wasn't or weren't?",
        instruction: "Write wasn't or weren't.",
        items: [
          "The film [[wasn't|was not]] very good.",
          "We [[weren't|were not]] at home on Saturday.",
          "My friends [[weren't|were not]] hungry.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "Last weekend I visit my aunt.", answer: "Last weekend I visited my aunt." },
          { q: "They was very tired.", answer: "They were very tired." },
          { q: "I was played football yesterday.", answer: "I played football yesterday." },
        ],
      },
    ],
  },

  listening: {
    title: "How was your weekend?",
    context: "You will hear two classmates, Mia and Tom, talking on Monday morning at school in London.",
    speakers: {
      Tom: "student, teenage boy, British accent, friendly",
      Mia: "student, teenage girl, cheerful",
    },
    script: [
      ["Tom", "Hi, Mia! How was your weekend?"],
      ["Mia", "Hi, Tom! It was great, thanks. On Saturday, I visited my aunt in Coventry. She moved there two years ago."],
      ["Tom", "Oh, nice. Was it far?"],
      ["Mia", "No, it wasn't. It was about one hour by bus. My aunt cooked a big lunch, and we talked all afternoon. How about you?"],
      ["Tom", "Well, on Saturday I stayed at home. I was ill."],
      ["Mia", "Oh no! Are you OK now?"],
      ["Tom", "Yes, I'm fine now. On Sunday, I played basketball with my cousins. We played for three hours!"],
      ["Mia", "Wow! Were you tired?"],
      ["Tom", "Yes, very! And yesterday evening, I watched a cooking show, and I tried to make lasagne."],
      ["Mia", "Really? Was it good?"],
      ["Tom", "No, it wasn't! It was terrible. My mum laughed a lot."],
      ["Mia", "Ha! My grandma's lasagne is the best. Come to my house next Sunday, and she can help you."],
      ["Tom", "Thanks, Mia! I'd love that."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "A2 Key style: Listening Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Where does Mia's aunt live?", options: ["in London", "in Coventry", "in Liverpool"], answer: 1 },
          { q: "Why was Tom at home on Saturday?", options: ["He was ill.", "It rained.", "He was busy."], answer: 0 },
          { q: "Tom's lasagne was ___.", options: ["very good", "OK", "terrible"], answer: 2 },
          { q: "How was Mia's weekend?", options: ["great", "boring", "terrible"], answer: 0 },
          { q: "What does Mia say at the end?", options: ["Tom can come to her house next Sunday.", "Tom can cook lunch for her aunt.", "Tom can play basketball with her."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "A2 Key style: Listening Part 2 (gap fill)",
        instruction: "You will hear the recording again. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        items: [
          "Mia's aunt moved to Coventry [[two|2]] years ago.",
          "Mia's aunt lives about one hour away by [[bus]].",
          "On Sunday, Tom played [[basketball]] with his cousins.",
          "They played for [[three|3]] hours.",
          "Yesterday evening, Tom watched a [[cooking]] show.",
        ],
      },
    ],
  },

  pron: {
    title: "-ed endings: /t/, /d/ and /ɪd/",
    explain: [
      "The -ed ending has three sounds. /t/ after the sounds p, k, s, sh, ch and f: walked, cooked, laughed, watched.",
      "/d/ after other sounds: stayed, played, cycled, rained.",
      "/ɪd/ after t and d: visited, wanted, needed. Only /ɪd/ adds a syllable.",
    ],
    drill: [
      "walked, cooked, watched",
      "stayed, played, rained",
      "visited, wanted, needed",
      "I stayed in bed and watched a film.",
      "We cycled to the park and played football.",
      "My grandparents visited us.",
      "We talked and laughed for a long time.",
    ],
    vn: "Người Việt hay bỏ âm cuối, nên \"watched\" nghe giống \"watch\" và người nghe không biết bạn đang nói về quá khứ. Nhưng đừng đọc \"-ed\" thành \"ết\" cho mọi từ: \"cooked\" chỉ có một âm tiết /kʊkt/.",
    practice: [
      {
        kind: "choice",
        title: "Which sound is the -ed ending?",
        instruction: "Say each word aloud. Choose the sound of the ending.",
        items: [
          { q: "laughed", options: ["/t/", "/d/", "/ɪd/"], answer: 0 },
          { q: "played", options: ["/t/", "/d/", "/ɪd/"], answer: 1 },
          { q: "visited", options: ["/t/", "/d/", "/ɪd/"], answer: 2 },
          { q: "watched", options: ["/t/", "/d/", "/ɪd/"], answer: 0 },
          { q: "cycled", options: ["/t/", "/d/", "/ɪd/"], answer: 1 },
          { q: "started", options: ["/t/", "/d/", "/ɪd/"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    exam: "A2 Key",
    practice: "Practice in the format of the Cambridge A2 Key Speaking test, at A1 level",
    part1: [
      "What's your name?",
      "What do you usually do at the weekend?",
      "Where were you last Saturday?",
      "What was the weather like last weekend?",
    ],
    pictures: ["A: staying in bed", "B: playing football", "C: watching a film", "D: visiting grandparents", "E: cooking with family"],
    collab: {
      task: "Here are some things to do at the weekend.",
      question: "Do you like doing these things at the weekend? Say why or why not.",
      prompts: ["staying in bed", "playing sport", "watching films", "visiting family", "cooking"],
      decide: "Which is the best thing to do on a Sunday?",
    },
    model: {
      band: "A1: a strong answer",
      text: "A: Do you like staying in bed at the weekend?\nB: Yes, I do! Last Saturday, I stayed in bed until ten. What about you?\nA: I played football with my friends. I like sport.\nB: I watched a film with my sister. It was great.\nA: Visiting family is nice too. My grandparents visited us last Sunday.\nB: I like cooking, but I'm not very good!\nA: I think playing sport is the best thing on a Sunday.\nB: For me, it's a film!",
    },
    part4: ["What do young people in your country do at the weekend?", "Who do you like to spend your weekend with?"],
    phrases: [
      "Do you like … at the weekend?",
      "Last Saturday, I …",
      "It was great.",
      "… visited us last Sunday.",
      "I like …, but I'm not very good!",
      "For me, it's …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing · A diary page",
        task: 2,
        prompt:
          "Write a short diary page about your last weekend. Say where you were and who you were with. Use was / were and three or more regular verbs (visited, played, watched…). Say how the weekend was.",
        target: "30–50 words",
        plan: [
          { role: "Day and time", idea: "Start like a diary", develop: ["Sunday, 8 p.m."] },
          { role: "Saturday", idea: "One or two activities", develop: ["On Saturday, I was …", "I …-ed …"] },
          { role: "Sunday", idea: "One or two activities", develop: ["On Sunday, we …-ed …", "After that, …"] },
          { role: "Feeling", idea: "Say how the weekend was", develop: ["It was a great / quiet / busy weekend."] },
        ],
        model:
          "Sunday, 8 p.m.\n\nOn Saturday, I was at home. I tidied my room and studied English for an hour. In the evening, I watched a football match with my dad. On Sunday, we visited my uncle in Greenwich and played badminton. It was a quiet but happy weekend.",
        trap: "Verbs that end in a consonant + y change y to i: study → studied, tidy → tidied. But play → played, because there is a vowel before the y.",
      },
    ],
  },

  study: {
    grammar: [
      ["was + adjective", "On Saturday morning, I was tired", "the past of am / is"],
      ["were", "we were really hungry", "the past of are, with we / you / they"],
      ["wasn't", "I wasn't very good!", "the negative of was"],
      ["regular verb + -ed", "We watched a film about animals", "a finished action in the past"],
    ],
    vocab: [
      ["stay in bed", "not get up"],
      ["cycle", "ride a bicycle"],
      ["hungry", "wanting food"],
      ["visit", "go to see a person or a place"],
      ["laugh", "make a happy sound when something is funny"],
      ["ago", "before now"],
    ],
    phrases: ["stay in bed", "help my mum in the kitchen", "watch a film", "play chess", "play football", "for a long time", "all afternoon", "How was your weekend?"],
    sentences: ["What a busy weekend!", "I'm tired, but it was a great weekend!", "How was your weekend?"],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Write one word in each gap.",
      items: [
        "Last weekend, we (visit) [[visited]] our grandparents.",
        "I [[was]] very hungry after football.",
        "My friends [[were]] at the cinema on Saturday.",
        "I watched that film two days [[ago]].",
        "It (rain) [[rained]] all day, so we stayed at home.",
        "I was tired, so I stayed in [[bed]] until nine.",
      ],
    },
  ],

  vnTip: "Tối Chủ nhật, viết 3–5 câu nhật ký bằng tiếng Anh về cuối tuần của bạn. Gạch chân mọi động từ quá khứ rồi đọc to: kiểm tra đuôi -ed là /t/, /d/ hay /ɪd/.",
};
