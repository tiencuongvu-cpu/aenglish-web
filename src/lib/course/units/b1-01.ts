/** B1 Unit 1, "Learning for life". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B1_01: CourseUnit = {
  level: "B1",
  no: 1,
  code: "B1-01",
  title: "Learning for life",
  theme: "Education",
  topic: "education",
  ielts: "Speaking Part 1: extending your answers with a reason, an example or a detail",
  goals: [
    "read an article about adults who go back to learning and find specific information",
    "use the present simple and the present continuous correctly, and know which verbs do not take -ing",
    "understand a conversation between a teacher and a student about study habits",
    "put the stress in the right place in -tion words (education, information)",
    "give longer answers in IELTS Speaking Part 1 with a reason and an example",
    "write an informal email about your studies and a short opinion paragraph",
  ],

  warmup: {
    intro: "Work with a partner. Think about everything you have learnt, at school and outside school.",
    questions: [
      "What is something useful you learnt outside a classroom?",
      "Who is the best teacher you have ever had? Why?",
      "Should people keep studying after they finish school? Why or why not?",
    ],
  },

  reading: {
    title: "Never too old to learn",
    lead: "At sixty-five, Mr Jenkins is studying English for the first time, and he is not the only one. We visited a learning centre in Hà Nội to find out why more adults are going back to the classroom.",
    paras: [
      "It is seven o'clock on a Tuesday evening, and the classrooms at the Bright Path Learning Centre in Cầu Giấy are full. In one room, a group of teenagers is preparing for a maths exam. In the room next door, twelve adults are practising English conversation. The oldest student in the class is Mr Jenkins, who is sixty-five. \"I retired last year,\" he explains. \"Now I want to understand the world a little better.\"",
      "Mr Jenkins is not unusual. The centre opened in 2012 with classes for schoolchildren only, but today almost half of its students are adults. Some of them want to get a qualification for a better job. Others simply enjoy learning something new. \"Our oldest student is eighty-one,\" says the director, Ms Kennedy. \"She is taking a computer course because she wants to video-call her grandchildren in Canada.\"",
      "Adults often learn in a different way from children. They usually know exactly why they are studying, so they pay attention in class and ask a lot of questions. However, they also have busy lives. Many of them work all day, and some look after young children or elderly parents. \"My students rarely have time to do homework,\" says Mr Mason, who teaches English at the centre. \"So we do most of the practice in class, and I keep every lesson short and practical.\"",
      "Mr Jenkins has his own way of studying. Every morning, he takes his dog for a walk and listens to English podcasts on his phone. He writes new words in a small notebook and tries to learn five of them by heart every day. \"At my age, I forget things quickly,\" he laughs, \"so I repeat everything many times.\" His teacher says he is making good progress. \"Six months ago, he could only say 'hello' and 'thank you'. This month, he's reading a simple story book for young learners.\"",
      "Experts believe that learning is good for us at every age. Studying a language or learning to play an instrument keeps the brain active, and classes are a good way to meet new people. \"Many of our older students live alone,\" says Ms Kennedy. \"They come here to learn, but they also come for the friendship. Some of them now meet for coffee after class every week.\"",
      "So what does Mr Jenkins want to do with his English? \"My daughter lives in Melbourne, and I'm visiting her next spring,\" he says. \"This time, I want to order my own coffee and chat with her neighbours without her help.\" He smiles. \"People say you can't teach an old dog new tricks, but I don't believe that. I think you are never too old to learn.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "Who studies at the Bright Path Learning Centre today?", options: ["only schoolchildren", "only retired people", "both children and adults"], answer: 2 },
          { q: "Why does Mr Mason do most of the practice in class?", options: ["His students rarely have time for homework.", "The centre does not allow homework.", "His students prefer to study alone."], answer: 0 },
          { q: "Why is Mr Jenkins learning English?", options: ["to get a better job", "to talk to people himself when he visits his daughter", "to teach English to his grandchildren"], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Mr Jenkins stopped working last year.", answer: "TRUE" },
          { q: "When it first opened, the centre had classes for adults.", answer: "FALSE" },
          { q: "The oldest student at the centre is taking an English course.", answer: "FALSE" },
          { q: "Mr Mason has taught at the centre for many years.", answer: "NOT GIVEN" },
          { q: "Some older students meet each other outside class.", answer: "TRUE" },
        ],
      },
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
        instruction: "Choose the correct heading for paragraphs B, C and E from the list of headings. There are more headings than paragraphs.",
        headings: [
          "Learning a little every day",
          "Not only for children",
          "A new building for the centre",
          "More than a place to study",
          "Busy lives, short lessons",
          "Why teachers leave their jobs",
        ],
        items: [
          { para: "Paragraph B", answer: 1 },
          { para: "Paragraph C", answer: 4 },
          { para: "Paragraph E", answer: 3 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "The centre first opened in [[2012]].",
          "Today, almost [[half]] of the students at the centre are adults.",
          "The oldest student at the centre wants to video-call her grandchildren in [[Canada]].",
          "Every day, Mr Jenkins tries to learn five new words [[by heart]].",
          "Ms Kennedy says that many older students also come to the centre for the [[friendship]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["get a qualification", "phrase", "get a certificate or degree at the end of a course", "My cousin wants to get a qualification in accounting."],
      ["pay attention", "phrase", "listen or watch carefully", "Please pay attention, because this part will be in the test."],
      ["do homework", "phrase", "do the work a teacher gives you to do at home", "I usually do my homework straight after dinner."],
      ["learn by heart", "phrase", "learn something so well that you can say it without looking", "We had to learn the poem by heart for Monday."],
      ["make progress", "phrase", "get better at something", "Lily is making fast progress in maths this term."],
      ["retire", "verb", "stop working, usually because you are older", "My grandfather retired when he was sixty."],
      ["practical", "adj", "useful in real life", "The course teaches practical skills, like how to write a CV."],
      ["unusual", "adj", "not common; different from most", "It's unusual to see snow in Hà Nội."],
      ["repeat", "verb", "say or do something again", "Could you repeat the question, please?"],
      ["prepare for", "phrasal verb", "get ready for something", "Max is preparing for his university entrance exam."],
      ["sign up for", "phrasal verb", "put your name on a list to join a class, club or activity", "I've signed up for a cooking class on Saturdays."],
      ["take a break", "phrase", "stop working for a short time to rest", "Let's take a short break and get some fresh air."],
    ],
    vn: "Nói \"do homework\" và \"make progress\", không nói \"make homework\" hay \"do progress\". \"Homework\" là danh từ không đếm được: không nói \"homeworks\".",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "You need to [[pay attention]] when the teacher explains the rules.",
          "My mother [[retired]] last year, and now she goes to a dance class.",
          "I always forget phone numbers, so I try to learn the important ones [[by heart]].",
          "We've been in the library for three hours. Let's [[take a break]].",
          "Have you [[signed up for]] the English club yet?",
          "With her new teacher, Mia is [[making]] good progress in physics.",
        ],
      },
    ],
  },

  grammar: {
    title: "Present simple, present continuous and stative verbs",
    notice:
      "Find these sentences in the text. Which ones describe a habit or something that is generally true? Which ones describe something happening now or around now? Adults often learn in a different way from children. / In the room next door, twelve adults are practising English conversation. / He writes new words in a small notebook. / This month, he's reading a simple story book for young learners. / I want to understand the world a little better.",
    rules: [
      ["Present simple: habits and routines", "Every morning, he takes his dog for a walk.", "Things we do regularly. Often with always, usually, often, rarely, every day. With he / she / it, add -s or -es."],
      ["Present simple: facts and general truths", "Adults often learn in a different way from children.", "Things that are true in general or for a long time."],
      ["Present continuous: now", "twelve adults are practising English conversation", "An action in progress at the moment of speaking. Form: am / is / are + -ing."],
      ["Present continuous: around now", "She is taking a computer course.", "A situation for a limited time, not exactly at this second: this month, this term, these days."],
      ["Stative verbs: usually no -ing", "I want to understand the world a little better.", "Verbs for thoughts, feelings and owning (know, want, need, understand, believe, like, remember, belong) stay in the simple form, even about now."],
    ],
    signals: {
      head: ["Present simple", "Present continuous"],
      rows: [
        ["always, usually, often, rarely, never", "now, right now, at the moment"],
        ["every day, every Tuesday, on Mondays", "this week, this month, this term"],
        ["once a week, twice a year", "these days, at present"],
      ],
    },
    vn: "Tiếng Việt không đổi động từ theo thì, nên người học hay quên \"-s\" (He take…) hoặc quên \"am / is / are\" (I learning…). Ngoài ra, không nói \"I am knowing\" hay \"She is wanting\": know, want, need, understand là động từ chỉ trạng thái, không dùng dạng -ing.",
    trap: [
      { wrong: "I am knowing the answer.", right: "I know the answer.", why: "know is a stative verb, so we do not use it in the continuous form." },
      { wrong: "She study English every evening.", right: "She studies English every evening.", why: "With he, she and it, a present simple verb needs -s or -es." },
      { wrong: "Look! The students play football in the yard.", right: "Look! The students are playing football in the yard.", why: "Look! shows that the action is happening now, so use the present continuous." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "My brother ___ to the library every Saturday.", options: ["goes", "is going"], answer: 0 },
          { q: "Please be quiet. The students ___ a test.", options: ["do", "are doing"], answer: 1 },
          { q: "I ___ what this word means.", options: ["am not understanding", "don't understand"], answer: 1 },
          { q: "This term, our class ___ a project about local history.", options: ["is doing", "does"], answer: 0 },
          { q: "Water ___ at 100 degrees Celsius.", options: ["is boiling", "boils"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the verb in the correct form",
        instruction: "Use the present simple or the present continuous of the verb in brackets.",
        items: [
          "Ms Thornton usually (teach) [[teaches]] the morning class, but this week she (teach) [[is teaching|'s teaching]] in the evening.",
          "I (not / believe) [[don't believe|do not believe]] that some people are too old to learn.",
          "Hurry up! The bus (wait) [[is waiting|'s waiting]] for us.",
          "How often (you / revise) [[do you revise]] for your exams?",
          "This dictionary (belong) [[belongs]] to my teacher.",
          "Listen! Somebody (play) [[is playing|'s playing]] the piano upstairs.",
        ],
      },
      {
        kind: "open",
        title: "C. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "He is needing a new dictionary.", answer: "He needs a new dictionary." },
          { q: "We are having English on Mondays and Thursdays.", answer: "We have English on Mondays and Thursdays." },
          { q: "At the moment, my sister is study for a master's degree.", answer: "At the moment, my sister is studying for a master's degree." },
          { q: "Does your teacher gives a lot of homework?", answer: "Does your teacher give a lot of homework?" },
        ],
      },
    ],
  },

  listening: {
    title: "Study smarter, not longer",
    context: "You will hear a conversation at a secondary school. An English teacher, Mr Hughes, talks to a student, Fiona, about her study habits before an important exam.",
    speakers: {
      "Mr Hughes": "male, British, English teacher, calm and friendly",
      "Fiona": "female, Vietnamese, secondary school student aged 17, a little nervous",
    },
    script: [
      ["Mr Hughes", "Hi, Fiona. Come in and sit down. So, how's everything going this term?"],
      ["Fiona", "Um, quite well, I think. But I'm a bit worried about the exam in June. I'm studying really hard, but I don't feel ready."],
      ["Mr Hughes", "OK. Tell me about a normal day. When do you usually study?"],
      ["Fiona", "Well, I get home from school at about five, and then I study from eight until midnight, most nights."],
      ["Mr Hughes", "Until midnight? That's very late. Do you take any breaks?"],
      ["Fiona", "Not really. I just keep going. And I often study with music on."],
      ["Mr Hughes", "Right. I think that's part of the problem. Your brain needs a rest. Try this: study for forty minutes, then take a ten-minute break. And go to bed before eleven."],
      ["Fiona", "Forty minutes, then ten minutes off. OK, I can try that."],
      ["Mr Hughes", "And how do you learn new vocabulary?"],
      ["Fiona", "I copy the words into a notebook. Sometimes I write each word ten times."],
      ["Mr Hughes", "Hmm. Copying isn't enough. You need to use the words. Make cards with the word on one side and an example sentence on the other, and test yourself on the bus."],
      ["Fiona", "That sounds better, actually. I'm on the bus for half an hour every morning anyway."],
      ["Mr Hughes", "Perfect. What about speaking? You're very quiet in class at the moment."],
      ["Fiona", "I know. I'm afraid of making mistakes."],
      ["Mr Hughes", "Everybody makes mistakes. That's how we learn. Actually, the school is starting a conversation club next month. It meets every Thursday after school, in room twelve. Why don't you sign up for it?"],
      ["Fiona", "Every Thursday… yes, I'm free then. How do I sign up?"],
      ["Mr Hughes", "Just add your name to the list in the library. And one more thing: are you doing any practice tests?"],
      ["Fiona", "Not yet."],
      ["Mr Hughes", "Start next week. Do one a week, and bring it to me. We'll check it together. Don't worry, Fiona. You're making good progress. You just need to study smarter, not longer."],
      ["Fiona", "Thanks, Mr Hughes. That really helps."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why is Fiona worried?", options: ["She doesn't feel ready for her exam.", "Her teacher is unhappy with her.", "She can't find anyone to study with."], answer: 0 },
          { q: "What does Mr Hughes think about Fiona's evening study?", options: ["She studies too little.", "She should study in the library.", "She studies too late without breaks."], answer: 2 },
          { q: "Why is Fiona quiet in class?", options: ["She doesn't like the other students.", "She is afraid of making mistakes.", "She doesn't understand the lessons."], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Listen again. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Exam: in [[June]]",
          "New study plan: study for [[40|forty]] minutes, then take a short break",
          "Vocabulary: write words and example sentences on [[cards]]",
          "Conversation club: every Thursday after school, in room [[12|twelve]]",
          "To sign up: add your name to the list in the [[library]]",
          "Practice tests: do one a [[week]] and give it to Mr Hughes",
        ],
      },
    ],
  },

  pron: {
    title: "Word stress in -tion words",
    explain: [
      "In words that end in -tion or -sion, the stress is almost always on the syllable just before the ending: eduCAtion, inforMAtion, atTENtion, reVIsion.",
      "The ending itself is weak. Say /ʃən/, one quick syllable, not two clear sounds 'ti-on'.",
      "When a verb becomes a -tion noun, the stress often moves: eDUcate → eduCAtion, prePARE → prepaRAtion, QUAlify → qualifiCAtion.",
    ],
    drill: [
      "educate → eduCAtion",
      "inform → inforMAtion",
      "prepare → prepaRAtion",
      "qualify → qualifiCAtion",
      "Please pay atTENtion to the instRUCtions.",
      "Good prepaRAtion helps in every examiNAtion.",
      "She has a qualifiCAtion in eduCAtion.",
    ],
    vn: "Người Việt hay đọc \"-tion\" thành hai tiếng \"ti-ôn\" và nhấn đều mọi âm tiết. Hãy đọc \"-tion\" thật nhẹ là /ʃən/ (gần giống \"sần\"), và nhấn mạnh, kéo dài âm tiết ngay trước nó.",
    practice: [
      {
        kind: "choice",
        title: "Where is the stress?",
        instruction: "Say each word aloud. Choose the syllable with the main stress (in capital letters).",
        items: [
          { q: "information", options: ["IN-for-ma-tion", "in-for-MA-tion", "in-FOR-ma-tion"], answer: 1 },
          { q: "attention", options: ["at-TEN-tion", "AT-ten-tion", "at-ten-TION"], answer: 0 },
          { q: "qualification", options: ["qua-li-FI-ca-tion", "QUA-li-fi-ca-tion", "qua-li-fi-CA-tion"], answer: 2 },
          { q: "question", options: ["QUES-tion", "ques-TION"], answer: 0 },
          { q: "competition", options: ["com-PE-ti-tion", "com-pe-TI-tion", "COM-pe-ti-tion"], answer: 1 },
          { q: "conversation", options: ["con-VER-sa-tion", "CON-ver-sa-tion", "con-ver-SA-tion"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you work, or are you a student?",
      "What subject do you enjoy most? Why?",
      "How do you usually prepare for an exam?",
      "Would you like to learn something new in the future?",
    ],
    card: {
      cue: "Describe something you are learning at the moment.",
      points: ["what it is", "how you are learning it", "how it is going"],
      explain: "and explain why you decided to learn it.",
    },
    notes: ["the guitar, since this spring", "online videos + Saturday lessons with my cousin", "practise 20 mins every evening", "hard: fingers hurt, slow chord changes", "why: play at family parties; relax after study"],
    model: {
      band: "around Band 6",
      text:
        "I'd like to talk about something I'm learning at the moment, which is the guitar. I started in the spring, so I'm still a beginner.\n\nI'm learning in two ways. First, I watch free videos online, because they're easy to follow and I can stop and repeat them. Second, my cousin is quite a good player, so every Saturday he comes to my house and gives me a lesson. He doesn't ask for money, but I usually buy him a bubble tea!\n\nI practise for about twenty minutes every evening, after I finish my homework. To be honest, it's harder than I expected. At first, my fingers hurt a lot, and I still change chords very slowly. But I'm making progress, and right now I'm learning my first complete song.\n\nI decided to learn because I want to play at family parties, especially at Tết. Also, playing music helps me relax after a long day of studying, so I think it's a really useful skill.",
    },
    part3: [
      "Why do some adults decide to go back to studying?",
      "Is it better to learn a skill from a teacher or from the internet?",
      "What skills do young people need to learn for the future?",
    ],
    phrases: [
      "I'd say …, mainly because …",
      "For example, …",
      "It depends. If …, then …",
      "At the moment, I'm …",
      "I usually …, but these days I'm …",
      "To be honest, …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Email",
        task: 2,
        prompt:
          "Your English-speaking friend Sam has asked about your studies this year. Write an email to Sam. In your email, tell Sam what you are studying this year, describe a normal day, and say what you find difficult and what you are doing about it.",
        target: "100–150 words",
        plan: [
          { role: "Opening", idea: "Thank Sam for the email", develop: ["It's great to hear from you."] },
          { role: "This year", idea: "What you are studying now", develop: ["Present continuous for now: I'm studying, I'm taking extra classes"] },
          { role: "A normal day", idea: "Your routine", develop: ["Present simple for habits: I get up at …, I usually revise …"] },
          { role: "Difficulty and close", idea: "One problem and what you are doing about it; a question; sign off", develop: ["These days, I'm …", "What about you?", "Best wishes,"] },
        ],
        model:
          "Hi Sam,\n\nThanks for your email! It's great to hear from you.\n\nThis is my last year of secondary school, so I'm studying really hard for my university entrance exams. I'm also taking extra classes in maths and English.\n\nOn a normal day, I get up at six and have classes from seven until half past four. After dinner, I usually revise for two or three hours. At the moment, I'm also going to an English club on Saturday mornings.\n\nThe hardest subject for me is physics. I understand the ideas in class, but I often make mistakes in tests. These days, I'm working with a study group, and we're doing a practice test every week. It really helps!\n\nWhat about you? Are you enjoying your new course?\n\nBest wishes,\nHarry",
        trap: "Do not use the continuous for habits: write \"I usually revise for two hours\", not \"I am usually revising\". And do not use it with stative verbs: \"I understand the ideas\", not \"I am understanding\".",
      },
      {
        label: "Writing 2 · IELTS Task 2 starter: one paragraph",
        task: 2,
        prompt:
          "Some people think that adults should keep learning new skills all through their lives. Do you agree? Write ONE paragraph (not a full essay) that gives your opinion, one main reason and an example.",
        target: "80–110 words (a full IELTS essay is at least 250 words; you will build one in Unit 4)",
        plan: [
          { role: "Opinion", idea: "Say clearly what you think in the first sentence", develop: ["I strongly agree that …"] },
          { role: "Reason", idea: "One main reason", develop: ["The main reason is that …"] },
          { role: "Example", idea: "A real person or situation you know", develop: ["For example, my aunt …"] },
          { role: "Close", idea: "One sentence that repeats your view in new words", develop: ["In my view, …"] },
        ],
        model:
          "I strongly agree that adults should keep learning throughout their lives. The main reason is that the world is changing quickly, so the skills people learn at school are not enough for a whole career. For example, my aunt works in a bank in Hải Phòng. Ten years ago, most of her work was on paper, but now almost everything is online. She is taking an evening course in computer skills, and she says it is helping her to do her job faster. In my view, people who stop learning soon fall behind.",
        trap: "Give your opinion in the first sentence. Do not start with a general sentence like \"Nowadays, education is very important\" and wait until the end to say what you think.",
      },
    ],
  },

  study: {
    grammar: [
      ["present simple: a routine", "Every morning, he takes his dog for a walk and listens to English podcasts on his phone", "a habit; he / she / it + -s"],
      ["present continuous: now", "twelve adults are practising English conversation", "an action in progress at this moment"],
      ["present continuous: around now", "This month, he's reading a simple story book for young learners", "a temporary situation, not exactly at this second"],
      ["stative verb: simple form", "I want to understand the world a little better", "want, know, need, believe: no -ing, even about now"],
    ],
    vocab: [
      ["get a qualification", "get a certificate or degree"],
      ["pay attention", "listen or watch carefully"],
      ["learn by heart", "learn so well you can say it without looking"],
      ["make progress", "get better at something"],
      ["practical", "useful in real life"],
    ],
    phrases: ["get a qualification", "pay attention in class", "learn five words by heart", "make good progress", "keep the brain active", "take a ten-minute break", "make mistakes", "sign up for a club"],
    sentences: ["Everybody makes mistakes.", "You just need to study smarter, not longer.", "I think you are never too old to learn."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "Shh! The baby [[is|'s]] sleeping.",
        "I don't [[understand|know]] what this word means. Can you explain it?",
        "Please pay [[attention]]. This part is important.",
        "She wants to get a [[qualification]] in nursing.",
        "We had to learn the whole poem by [[heart]].",
        "[[Does]] your teacher give a lot of homework?",
      ],
    },
  ],

  vnTip: "Mỗi tối, viết 3 câu thật về bản thân: 1 câu về thói quen (every day…), 1 câu về việc bạn đang làm dạo này (this month I'm…), 1 câu với know / want / need. Khi trả lời IELTS Speaking Part 1, nhớ công thức: câu trả lời + lý do + ví dụ.",
};
