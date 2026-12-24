/** Grade 10 Entrance English, Unit 1, "Time and study habits". Original material. */
import type { CourseUnit } from "../types";

export const G9_01: CourseUnit = {
  level: "G9",
  no: 1,
  code: "G9-01",
  title: "Time and study habits",
  theme: "Study and time management",
  topic: "education",
  ielts: "Pronunciation · Reading comprehension: main idea · Sentence completion: tenses",
  goals: [
    "read a study-tips article and find the main idea of the whole text and of each paragraph",
    "use the present simple, present continuous and present perfect, and choose the tense from its time words",
    "talk about time management with words such as deadline, prioritise, distraction and put off",
    "hear and say /ɪ/ and /iː/, and know how the letters ea and ee are pronounced",
    "describe your weekly routine for one minute",
    "write an email of advice and a paragraph giving your opinion about studying at the last minute",
  ],

  warmup: {
    intro: "Work with a partner. Look at your week: lessons, homework, clubs and free time.",
    questions: [
      "What time do you usually start your homework, and how long does it take?",
      "What distracts you most when you are studying?",
      "Do you do important tasks first, or do you sometimes leave them until the last minute?",
    ],
  },

  reading: {
    title: "Beat the clock: one student's study system",
    lead: "Chloe Bennett, 15, is a Grade 9 student at Westfield Academy. Our school magazine asked her how she has changed the way she studies.",
    paras: [
      "Six months ago, Chloe Bennett was always busy but rarely finished anything. She stayed up late, forgot deadlines and felt tired in class. \"I wasn't lazy,\" she explains. \"I just had no system.\" Since then, she has changed her habits completely, and her marks have gone up in almost every subject. Here is what she has learnt.",
      "First, Chloe plans her week every Sunday evening. She writes down every lesson, club and deadline in a paper diary, and then she adds study time in the gaps. \"When I can see the whole week, I don't panic,\" she says. \"I know exactly when each task will get done.\"",
      "Second, she prioritises. Not every task is equally important, so she does the most urgent and difficult work first, when her mind is fresh. Easy jobs, such as tidying her notes, wait until later. \"In the past, I always did the fun things first and put off the hard ones,\" she admits. \"Now I do it the other way round.\"",
      "Third, she deals with distractions. Her phone is the biggest one, so she switches it off and leaves it in the kitchen while she is studying. She also works in short blocks of thirty minutes. \"At the moment, I'm reading a novel for English, and I'm reading it in blocks too. It works much better than two hours with my phone next to me.\"",
      "Finally, Chloe has learnt that rest is part of the plan. She goes to bed before eleven on school nights, and she keeps Saturday afternoons free for football and friends. At the end of each week, she looks back at her diary and asks herself what went well. \"I haven't become perfect,\" she laughs. \"But I've stopped wasting time, and that has made a huge difference.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Exam-style reading questions",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          {
            q: "What is the passage mainly about?",
            options: [
              "why students should never use their phones",
              "how a student changed her study habits and managed her time better",
              "how to choose a good novel for English",
              "why Chloe's marks went down last year",
            ],
            answer: 1,
            why: "The whole article describes Chloe's old problem, her new habits and the result. The phone and the novel are only details.",
          },
          {
            q: "What is the main idea of paragraph C?",
            options: [
              "doing the most important work first",
              "tidying your notes every day",
              "having fun before you study",
              "asking teachers for help",
            ],
            answer: 0,
            why: "The paragraph starts with 'she prioritises' and explains that she does urgent and difficult work first.",
          },
          {
            q: "The word 'one' in paragraph D refers to ______.",
            options: ["a phone", "a block of time", "a distraction", "a novel"],
            answer: 2,
            why: "'Her phone is the biggest one' means her phone is the biggest distraction.",
          },
          {
            q: "The word 'urgent' in paragraph C is closest in meaning to ______.",
            options: ["very easy", "not important", "very long", "needing to be done quickly"],
            answer: 3,
            why: "Urgent work must be done soon, so Chloe does it first.",
          },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the article again. Are these statements TRUE or FALSE?",
        items: [
          { q: "Chloe plans her week on Sunday evenings.", answer: "TRUE" },
          { q: "Chloe does easy jobs before difficult ones.", answer: "FALSE" },
          { q: "Chloe studies with her phone next to her.", answer: "FALSE" },
          { q: "Chloe keeps Saturday afternoons free.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete each sentence with ONE word or a number from the article.",
        items: [
          "Chloe writes her lessons, clubs and deadlines in a paper [[diary]].",
          "She does difficult work first, when her mind is [[fresh]].",
          "She works in short blocks of [[thirty|30]] minutes.",
          "She goes to bed before [[eleven|11]] on school nights.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["deadline", "noun", "the time or day by which you must finish something", "The deadline for the science project is Friday."],
      ["prioritise", "verb", "decide which tasks are most important and do them first", "When you have a lot to do, prioritise the tasks for tomorrow."],
      ["distraction", "noun", "something that takes your attention away from what you are doing", "Noise from the street is a big distraction when I read."],
      ["put off", "phrasal verb", "delay doing something, often because you do not want to do it", "Don't put off going to the dentist."],
      ["urgent", "adj", "needing to be done or dealt with quickly", "The message said: 'Urgent: call home.'"],
      ["panic", "verb", "suddenly feel so worried that you cannot think clearly", "Don't panic if you can't answer the first question."],
      ["switch off", "phrasal verb", "make a machine or light stop working", "Switch off the lights when you leave the room."],
      ["waste time", "phrase", "use time badly, on things that are not useful", "We wasted an hour looking for the keys."],
      ["system", "noun", "an organised way of doing something", "Our class has a new system for checking homework."],
      ["look back (at)", "phrasal verb", "think about something that happened in the past", "When I look back at Year 6, I remember my kind teacher."],
      ["concentrate", "verb", "give all your attention to something", "I can't concentrate when the TV is on."],
      ["schedule", "noun", "a plan of what you will do and when", "My schedule is very full this week."],
      ["manage", "verb", "control or organise something successfully", "Good students learn to manage their time and money."],
    ],
    vn: "\"put off\" + V-ing hoặc danh từ: \"put off doing homework\", không nói \"put off to do\". \"deadline\" là hạn chót; nói \"meet a deadline\" (kịp hạn) và \"miss a deadline\" (trễ hạn).",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list. Change the form if you need to.",
        items: [
          "The [[deadline]] for the history essay is Monday, so don't leave it until Sunday night.",
          "I always [[put off]] cleaning my room until the weekend.",
          "Loud music is a big [[distraction]] when I'm trying to study.",
          "You can't do everything at once, so you need to [[prioritise]].",
          "Please [[switch off]] your phones before the lesson starts.",
          "It's hard to [[concentrate]] when you're tired.",
          "This homework is [[urgent]]. The teacher wants it tomorrow morning.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocations",
        instruction: "Choose the word that completes the collocation.",
        items: [
          { q: "I always ______ a short break after thirty minutes of work.", options: ["make", "do", "take", "get"], answer: 2 },
          { q: "If you plan carefully, you will ______ every deadline.", options: ["meet", "win", "arrive", "pass"], answer: 0 },
          { q: "Chatting online for hours is a ______ of time.", options: ["spend", "waste", "pass", "lose"], answer: 1 },
          { q: "She ______ her homework as soon as she gets home.", options: ["makes", "takes", "plays", "does"], answer: 3 },
          { q: "At the start of each week, I ______ myself a goal.", options: ["set", "put", "fix", "place"], answer: 0 },
          { q: "Leaving everything until the last ______ makes students stressed.", options: ["clock", "time", "minute", "date"], answer: 2 },
        ],
      },
    ],
  },

  grammar: {
    title: "Present simple, present continuous and present perfect",
    notice:
      "Find these sentences in the article. Which one describes a habit? Which one describes something happening now? Which one connects the past and now? Chloe plans her week every Sunday evening. / At the moment, I'm reading a novel for English. / Since then, she has changed her habits completely.",
    rules: [
      ["Present simple: I/you/we/they work; he/she/it works", "She goes to bed before eleven on school nights.", "Habits, routines and facts. Time words: always, usually, often, every day, on school nights."],
      ["Present continuous: am/is/are + -ing", "At the moment, I'm reading a novel for English.", "Actions happening now or around now, and temporary situations. Time words: now, at the moment, this week, Look!, Listen!"],
      ["Present perfect: have/has + past participle", "Since then, she has changed her habits completely.", "From the past until now, or a past action with a result now. Time words: since, for, already, yet, ever, never, just, so far."],
      ["State verbs: know, like, want, need, believe, understand, belong", "I know exactly when each task will get done.", "These verbs describe states, not actions, so we do not usually use them in the continuous: I know, not I am knowing."],
      ["since + a point in time; for + a period of time", "She has kept a diary since September. / She has kept a diary for six months.", "since Monday, since 2024, since she was ten; for two weeks, for a long time."],
    ],
    signals: {
      head: ["Present simple", "Present continuous", "Present perfect"],
      rows: [
        ["always, usually, often, sometimes, rarely", "now, right now, at the moment", "since, for, already, yet, just"],
        ["every day, on Mondays, once a week", "this week, these days, Look! Listen!", "ever, never, so far, recently"],
      ],
    },
    vn: "Tiếng Việt không chia động từ, nên học sinh hay quên -s/-es với he/she/it (She plan → She plans) và dùng quá khứ đơn với since/for. Thấy since hoặc for + khoảng thời gian kéo dài đến hiện tại, hãy nghĩ ngay đến hiện tại hoàn thành: have/has + V3.",
    trap: [
      { wrong: "I am study English every evening.", right: "I study English every evening.", why: "For a habit, use the present simple. Do not put am, is or are before the base form of a verb." },
      { wrong: "She has finished the project last night.", right: "She finished the project last night.", why: "With a finished past time (last night, yesterday, ago), use the past simple, not the present perfect." },
      { wrong: "I have learnt English since three years.", right: "I have learnt English for three years.", why: "Use for with a period of time and since with a starting point (since 2023)." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "Olivia ______ to school by bike every day.", options: ["go", "goes", "is going", "has gone"], answer: 1 },
          { q: "Shh! The teacher ______ the exam rules now.", options: ["explains", "has explained", "is explaining", "explained"], answer: 2 },
          { q: "I ______ three chapters of this book so far.", options: ["read", "am reading", "reads", "have read"], answer: 3 },
          { q: "My parents ______ in Millbrook since 2006.", options: ["live", "are living", "have lived", "lived"], answer: 2 },
          { q: "Noah can't come to the phone. He ______ a shower.", options: ["has", "is having", "has had", "had"], answer: 1 },
          { q: "Do you ______ what time the library closes?", options: ["know", "knowing", "knows", "are knowing"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the correct form",
        instruction: "Write the correct form of the verb in brackets: present simple, present continuous or present perfect.",
        items: [
          "Chloe (plan) [[plans]] her week every Sunday evening.",
          "Listen! Someone (knock) [[is knocking|'s knocking]] at the door.",
          "I (not / see) [[haven't seen|have not seen]] Daniel since Monday.",
          "How long (you / know) [[have you known]] your best friend?",
          "Water (boil) [[boils]] at 100 degrees Celsius.",
          "Look! The students (leave) [[are leaving|'re leaving]] the hall.",
          "We (already / finish) [[have already finished|'ve already finished]] the first project.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same. Use the word in brackets.",
        items: [
          { q: "I started learning the piano three years ago. (for)", answer: "I have learnt (learned) the piano for three years. / I have been learning the piano for three years." },
          { q: "The last time I saw Emma was in June. (since)", answer: "I haven't seen Emma since June." },
          { q: "This is the first time I have visited Edinburgh. (never)", answer: "I have never visited Edinburgh before." },
          { q: "Reading before bed is Grace's normal habit. (usually)", answer: "Grace usually reads before bed." },
          { q: "Sam moved to Riverside in 2022 and still lives there. (since)", answer: "Sam has lived in Riverside since 2022." },
        ],
      },
    ],
  },

  listening: {
    title: "Too busy to finish anything",
    context: "You will hear Grace, a Grade 9 student, talking to Mr Collins, her school's study adviser, about her busy week.",
    speakers: {
      Grace: "female, British, Grade 9 student, tired but cheerful",
      "Mr Collins": "male, British, school study adviser, calm and kind",
    },
    script: [
      ["Mr Collins", "Come in, Grace. So, you said you're having trouble with your schedule. Tell me about a normal week."],
      ["Grace", "Well, I have school until four every day. On Mondays and Wednesdays, I have swimming practice until six, and on Thursdays I help at my aunt's café. This month I'm also preparing for a science competition, so I'm working on a project in the evenings."],
      ["Mr Collins", "That's a lot. When do you do your homework?"],
      ["Grace", "Usually after dinner, from about eight. But I often start late, because I check my messages first. Then I'm still working at midnight."],
      ["Mr Collins", "I see. How long have you had this problem?"],
      ["Grace", "Since September, really. I've missed two deadlines already this term."],
      ["Mr Collins", "OK. Let's try three things. First, your phone. Do you need it while you're studying?"],
      ["Grace", "Not really. I just look at it all the time."],
      ["Mr Collins", "Then put it in another room for the first hour. Most students concentrate much better without it. Second, don't waste the free time between lessons. You have a forty-minute lunch break, don't you?"],
      ["Grace", "Yes, but I usually just chat with my friends."],
      ["Mr Collins", "Keep twenty minutes for chatting and use the other twenty for one small task, like learning ten words. Third, on swimming days, do only the urgent homework. Leave the longer tasks for Tuesday and Friday."],
      ["Grace", "That makes sense. I think I've been trying to do everything every night."],
      ["Mr Collins", "Exactly. Managing your time isn't about working more. It's about choosing what to do and when. Come back in two weeks and tell me how it's going."],
      ["Grace", "Thanks, Mr Collins. I'll start tonight."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why is Grace working in the evenings this month?", options: ["She is preparing for a science competition.", "She is helping at her aunt's café.", "She has extra swimming practice."], answer: 0 },
          { q: "What is Grace's problem with her homework?", options: ["She doesn't understand it.", "She starts late and finishes very late.", "She has no homework on Thursdays."], answer: 1 },
          { q: "What does Mr Collins say about managing time?", options: ["It means working more hours.", "It is only important before exams.", "It is about choosing what to do and when."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the notes",
        instruction: "Listen again. Complete the notes. Write ONE WORD OR A NUMBER for each answer.",
        items: [
          "Swimming practice: Mondays and [[Wednesdays]]",
          "Thursdays: helps at her aunt's [[café|cafe]]",
          "Problem: has missed two [[deadlines]] this term",
          "Lunch break: [[forty|40]] minutes",
          "Swimming days: do only the [[urgent]] homework",
        ],
      },
    ],
  },

  pron: {
    title: "/ɪ/ and /iː/; the letters ea and ee",
    explain: [
      "/ɪ/ is short and relaxed: sit, fish, busy, minute. /iː/ is long, with your lips spread as if you are smiling: see, team, piece, key.",
      "The letters ee are nearly always /iː/: week, free, need, sleep, between.",
      "The letters ea are usually /iː/ (team, teacher, mean, reason), but in some common words they are /e/ (head, bread, ready, healthy, breakfast), and in a few /eɪ/ (break, great). The paper often tests these words, so learn the /e/ and /eɪ/ groups by heart.",
    ],
    drill: [
      "sit – seat",
      "fill – feel",
      "live – leave",
      "ship – cheap",
      "Please keep the meeting brief.",
      "Tim is busy with his history quiz.",
      "Steve needs three weeks to finish it.",
      "Read the instructions, then eat your breakfast.",
    ],
    vn: "Học sinh hay đọc \"sit\" và \"seat\", \"live\" và \"leave\" giống nhau. /iː/ phải kéo dài và căng môi như đang cười; /ɪ/ ngắn và thả lỏng. Chữ \"ea\" có nhiều cách đọc (head /e/, great /eɪ/), nên hãy chép riêng nhóm từ ngoại lệ vào sổ từ.",
    practice: [
      {
        kind: "choice",
        title: "A. Exam-style pronunciation",
        instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
        items: [
          { q: "", options: ["m^^ea^^n", "h^^ea^^lthy", "t^^ea^^m", "sp^^ea^^k"], answer: 1, why: "healthy has /e/; mean, team and speak have /iː/." },
          { q: "", options: ["f^^i^^nish", "m^^i^^nute", "l^^i^^brary", "s^^i^^ster"], answer: 2, why: "library has /aɪ/; finish, minute and sister have /ɪ/." },
          { q: "", options: ["gr^^ea^^t", "r^^ea^^son", "b^^ea^^ch", "l^^ea^^ve"], answer: 0, why: "great has /eɪ/; reason, beach and leave have /iː/." },
          { q: "", options: ["r^^ea^^dy", "br^^ea^^d", "d^^ea^^dline", "cl^^ea^^n"], answer: 3, why: "clean has /iː/; ready, bread and deadline have /e/." },
          { q: "", options: ["m^^e^^", "l^^e^^ss", "th^^e^^se", "sh^^e^^"], answer: 1, why: "less has /e/; me, these and she have /iː/." },
        ],
      },
      {
        kind: "choice",
        title: "B. Same sound",
        instruction: "Choose the word that has the same vowel sound as the word in capitals.",
        items: [
          { q: "WEEK", options: ["wick", "weak", "wake"], answer: 1 },
          { q: "SIT", options: ["seat", "set", "ship"], answer: 2 },
          { q: "HEAD", options: ["heat", "said", "hid"], answer: 1 },
          { q: "BREAK", options: ["brick", "speak", "make"], answer: 2 },
          { q: "PIECE", options: ["niece", "pick", "press"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "What time do you usually get up on school days?",
      "What do you do after school on most days?",
      "Are you busier this year than last year? Why?",
      "What do you do when you have a lot of homework?",
    ],
    card: {
      cue: "Talk for one minute about your weekly routine.",
      points: ["what you do on school days", "what you do at weekends", "one thing you have changed recently"],
      explain: "and say whether your routine helps you study well.",
    },
    notes: [
      "school days: up at 6.15, school 7–4.30",
      "Tue + Thu: basketball; homework 7.30–9.30",
      "weekends: Sat family + library; Sun evening plan the week",
      "change: phone in the living room since last month",
      "result: finish earlier, sleep more; still busy before tests",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to describe my weekly routine. On school days, I get up at a quarter past six, and I'm at school from seven until half past four. On Tuesdays and Thursdays, I play basketball after school, and I usually do my homework from half past seven to half past nine.\n\nAt weekends, I spend Saturday morning with my family, and in the afternoon I often study at the library. On Sunday evening, I plan the week ahead.\n\nRecently, I've made one big change: since last month, I've left my phone in the living room when I'm studying. Because of this, I finish earlier and sleep more. I think my routine works quite well, although I'm still very busy before tests.",
    },
    part3: [
      "Why do many teenagers find it hard to manage their time?",
      "Should schools teach students how to plan their time? Why or why not?",
      "Do you think phones help or hurt students' studies?",
    ],
    phrases: [
      "On school days, I usually …",
      "At weekends, I …",
      "Recently, I've …",
      "Since last month, I've …",
      "Because of this, …",
      "I think my routine works quite well, although …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · An email of advice",
        task: 2,
        prompt:
          "Your friend Noah has sent you this message: \"I'm always busy, but I never finish my homework on time. I've missed three deadlines this month! What should I do?\" Write an email to Noah. Say that you understand the problem, give two or three pieces of advice, and say how these ideas have helped you.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Thank your friend and show you understand", develop: ["Thanks for your email.", "I had the same problem last year, so …"] },
          { role: "Advice", idea: "Two or three tips, in order", develop: ["First, … / Second, … / Third, …", "imperatives for advice: write, prioritise, switch off"] },
          { role: "Your experience", idea: "How the tips have helped you", develop: ["present perfect: I've followed these rules since …", "present continuous: I'm also sleeping much better now."] },
          { role: "Close", idea: "Wish your friend luck and sign off", develop: ["Good luck, and let me know how it goes!", "Best,"] },
        ],
        model:
          "Hi Noah,\n\nThanks for your email. I'm sorry you're having a hard time. I had the same problem last year, so I know how stressful it is.\n\nHere's my advice. First, write all your deadlines in a diary and check it every morning. Then you'll always know what's coming. Second, prioritise. Do the most urgent task first, even if it's boring, and don't put it off until the evening. Third, switch off your phone while you're working. It's the biggest distraction of all.\n\nI've followed these three rules since January, and I haven't missed a deadline once. I'm also sleeping much better now.\n\nGood luck, and let me know how it goes!\n\nBest,\nSam",
        trap: "Use the present perfect with since and for (I've followed these rules since January), not the past simple. Give advice with the base form of the verb (Write your deadlines …), not with to (To write your deadlines …).",
      },
      {
        label: "Writing B · An opinion paragraph",
        task: 2,
        prompt:
          "Some students say that they work best under pressure, just before a deadline. Do you agree? Write a paragraph giving your opinion, with reasons and an example from your own life.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Your opinion", develop: ["Some students believe that …, but I disagree."] },
          { role: "Reason", idea: "What happens when you work at the last minute", develop: ["stress, small mistakes"] },
          { role: "Example", idea: "A real story, in the past simple", develop: ["For example, last term I put off …", "In the end, …"] },
          { role: "What you do now and conclusion", idea: "Present perfect and present simple; restate your opinion", develop: ["Since then, I have …", "In my opinion, …"] },
        ],
        model:
          "Some students believe that they work best at the last minute, but I disagree. When I leave a task until the night before the deadline, I always feel stressed, and my work is full of small mistakes. For example, last term I put off my history project for two weeks. In the end, I finished it at one o'clock in the morning, and my mark was the lowest I have ever had. Since then, I have started my projects on the day the teacher gives them to us. I work on them for a short time every day, so I have time to check and improve them. In my opinion, working steadily is less stressful and leads to much better results.",
        trap: "put off is followed by a noun or an -ing form: I put off my project / I put off doing my project, not I put off to do my project.",
      },
    ],
  },

  study: {
    grammar: [
      ["present simple: a routine", "She goes to bed before eleven on school nights", "habits and routines; add -s or -es after he, she, it"],
      ["present continuous: around now", "At the moment, I'm reading a novel for English", "an action in progress now or a temporary situation"],
      ["present perfect with since", "Since then, she has changed her habits completely", "from a point in the past until now"],
      ["present perfect with an unfinished time", "I've missed two deadlines already this term", "this term is not finished, so use the present perfect"],
    ],
    vocab: [
      ["deadline", "the time or day by which you must finish something"],
      ["prioritise", "do the most important tasks first"],
      ["distraction", "something that takes your attention away"],
      ["put off", "delay doing something"],
      ["urgent", "needing to be done quickly"],
      ["concentrate", "give all your attention to something"],
    ],
    phrases: [
      "plans her week",
      "when her mind is fresh",
      "put off the hard ones",
      "switches it off",
      "short blocks of thirty minutes",
      "missed a deadline",
      "at the last minute",
      "the biggest distraction of all",
    ],
    sentences: [
      "Not every task is equally important",
      "Managing your time isn't about working more.",
      "But I've stopped wasting time, and that has made a huge difference.",
    ],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        {
          q: "",
          options: ["s^^ea^^son", "w^^ea^^ther", "l^^ea^^der", "r^^ea^^son"],
          answer: 1,
          why: "In weather, ea is /e/; in season, leader and reason it is /iː/.",
        },
        {
          q: "",
          options: ["l^^i^^sten", "l^^i^^mit", "w^^i^^nter", "f^^i^^nal"],
          answer: 3,
          why: "In final, i is /aɪ/; in listen, limit and winter it is /ɪ/.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "Mia ______ her homework yet, so she can't go out.",
          options: ["hasn't finished", "didn't finish", "doesn't finish", "isn't finishing"],
          answer: 0,
          why: "Yet at the end of a negative sentence goes with the present perfect: hasn't finished … yet.",
        },
        {
          q: "Please be quiet. My brother ______ for his history test in the next room.",
          options: ["studies", "has studied", "is studying", "studied"],
          answer: 2,
          why: "'Please be quiet' shows the action is happening now, so we use the present continuous.",
        },
        {
          q: "Jack usually ______ his phone off when he does his homework.",
          options: ["switch", "is switching", "has switched", "switches"],
          answer: 3,
          why: "Usually shows a habit, so we use the present simple, and he needs -es: switches.",
        },
        {
          q: "We have known each other ______ we started primary school.",
          options: ["for", "since", "ago", "when"],
          answer: 1,
          why: "Since + a starting point (a time or a clause) goes with the present perfect. For needs a period, such as for six years.",
        },
        {
          q: "If you keep ______ your project, you will never finish it on time.",
          options: ["putting off", "putting on", "putting up", "putting away"],
          answer: 0,
          why: "Put off means delay. Keep is followed by the -ing form: keep putting off.",
        },
        {
          q: "The ______ for the art competition is next Friday, so we must send our pictures before then.",
          options: ["timetable", "distraction", "deadline", "routine"],
          answer: 2,
          why: "A deadline is the last day by which you must finish or send something.",
        },
        {
          q: "Grace: \"I'm sorry I'm late. My bus broke down.\" – Ms Harper: \"______\"",
          options: [
            "Yes, I'd love to.",
            "Don't worry. Just sit down quickly.",
            "Congratulations!",
            "No, thanks. I'm full.",
          ],
          answer: 1,
          why: "We answer an apology with words like 'Don't worry' or 'That's OK'. The other answers reply to an invitation, good news and an offer of food.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "Daniel started keeping a study diary two months ago.",
          options: [
            "Daniel kept a study diary for two months.",
            "Daniel stopped keeping a study diary two months ago.",
            "Daniel will keep a study diary in two months.",
            "Daniel has kept a study diary for two months.",
          ],
          answer: 3,
          why: "Started … ago (and still doing it) = present perfect with for + a period: has kept … for two months. 'Kept … for two months' suggests he has stopped.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "The power of small breaks",
        paras: [
          "Many students believe that the best way to finish a lot of work is to study for hours without stopping. However, research on attention suggests the opposite. Most people can only concentrate fully for a limited time, and after that their work becomes slower and less accurate.",
          "Short breaks help the brain to recover. A student who works for forty minutes and then rests for five usually remembers more than a student who works for two hours without a pause. The break does not need to be long, but it should be real. Scrolling through social media is not a rest, because it keeps the eyes and the mind busy.",
          "So what makes a good break? Experts recommend simple activities: walking around the room, drinking a glass of water, stretching or looking out of the window. These activities let the mind relax while the body moves.",
          "Of course, breaks only work if students return to their desks. Setting an alarm for the end of each break is a useful trick. With a little practice, many students find that they finish their homework sooner and feel less tired at the end of the day.",
        ],
      },
      items: [
        {
          q: "What is the passage mainly about?",
          options: [
            "why short breaks help students study better",
            "how to use social media safely",
            "why students should study for hours without stopping",
            "how to set an alarm on a phone",
          ],
          answer: 0,
          why: "Every paragraph is about breaks: why they help, what a good break is and how to use them. The alarm and social media are details.",
        },
        {
          q: "According to paragraph 2, why is scrolling through social media NOT a real rest?",
          options: [
            "It takes too long.",
            "It is not allowed at school.",
            "It keeps the eyes and the mind busy.",
            "It makes students hungry.",
          ],
          answer: 2,
          why: "Paragraph 2 says it 'is not a rest, because it keeps the eyes and the mind busy'.",
        },
        {
          q: "The word 'it' in 'but it should be real' (paragraph 2) refers to ______.",
          options: ["the brain", "the break", "the student", "the pause"],
          answer: 1,
          why: "'The break does not need to be long, but it should be real': it is the break.",
        },
        {
          q: "The word 'accurate' in paragraph 1 is closest in meaning to ______.",
          options: ["fast", "boring", "difficult", "correct"],
          answer: 3,
          why: "Work that is less accurate has more mistakes, so accurate means correct.",
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "A five-minute rest after forty minutes of work can help you remember more.",
            "Experts say every break should last at least thirty minutes.",
            "Students should spend their breaks on their phones.",
            "Breaks make students finish their homework later.",
          ],
          answer: 0,
          why: "Paragraph 2 says a student who works for forty minutes and rests for five usually remembers more. The other answers are not in the passage or say the opposite.",
        },
      ],
    },
  ],

  vnTip: "Câu hỏi ý chính (main idea, best title): đọc câu đầu và câu cuối của đoạn hoặc của bài, rồi loại các đáp án chỉ nói về một chi tiết nhỏ, nói quá rộng hoặc nói ngược với bài. Đáp án đúng phải bao trùm cả đoạn.",
};
