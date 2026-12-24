/** A2 Unit 6, "At work". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A2_06: CourseUnit = {
  level: "A2",
  no: 6,
  code: "A2-06",
  title: "At work",
  theme: "Jobs",
  topic: "work",
  ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story",
  goals: [
    "read a job advert and find important details",
    "use have to, don't have to, must and mustn't to talk about rules",
    "understand a phone call about a part-time job and complete a form",
    "say have to and has to naturally",
    "talk with a partner about different jobs (A2 Key Speaking)",
    "write a message asking about a job and a picture story",
  ],

  warmup: {
    intro: "Work with a partner. Think about the jobs people in your family do.",
    questions: [
      "What jobs do people in your family do?",
      "Which job do you think is the hardest? Why?",
      "Would you like to work in a hotel, a hospital or an office?",
    ],
  },

  reading: {
    title: "Summer jobs at the Green Park Hotel",
    lead: "A family hotel in Bath is looking for young people to work in July and August. Read the advert.",
    paras: [
      "The Green Park Hotel is a busy family hotel near the old town of Bath. Every summer, we need extra staff, and we love working with students. You don't have to have any experience, because all new staff get three days of training. But you must be at least eighteen years old.",
      "Receptionist (two jobs). Our receptionists welcome guests, answer the phone and help visitors plan their trips. You must speak good English, and a second foreign language, like Korean or French, is a big plus. You have to work some evenings and weekends, but you get two days off every week.",
      "Kitchen assistant (three jobs). Kitchen assistants help our chefs prepare breakfast and lunch. Work starts at half past five in the morning, so you have to get up early! You don't have to speak English for this job, but you must be careful and clean. For safety, you mustn't wear rings or watches in the kitchen.",
      "Bike tour helper (one job). Every morning, our guide takes guests on a bike tour of the countryside and villages. The helper rides at the back of the group and checks that nobody gets lost. You have to be fit, and you mustn't use your phone while you are riding.",
      "Pay and how to apply. All jobs pay £11 an hour, and staff get a free lunch every day. You don't have to send a CV. Just fill in the form on our website before 31 May, and we'll call you for a short interview.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "A2 Key Reading Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Who can apply for these jobs?", options: ["anyone over sixteen", "people who are eighteen or older", "only students with experience"], answer: 1 },
          { q: "What is a big plus for the receptionist job?", options: ["a second foreign language", "experience in a hotel", "a driving licence"], answer: 0 },
          { q: "When does work in the kitchen start?", options: ["at 5.30 in the morning", "at 6.30 in the morning", "after breakfast"], answer: 0 },
          { q: "What does the bike tour helper do?", options: ["leads the group at the front", "repairs the guests' bikes", "rides at the back and checks that nobody gets lost"], answer: 2 },
          { q: "How do you apply?", options: ["send a CV by email", "fill in a form on the website", "visit the hotel"], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the advert again. Are the sentences TRUE or FALSE?",
        items: [
          { q: "All new staff get some training.", answer: "TRUE" },
          { q: "Receptionists only work during the day.", answer: "FALSE" },
          { q: "Kitchen assistants must speak English.", answer: "FALSE" },
          { q: "The bike tour helper can use a phone while riding.", answer: "FALSE" },
          { q: "Staff don't have to pay for lunch.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete the sentences. Write NO MORE THAN TWO WORDS AND/OR A NUMBER from the advert for each answer.",
        items: [
          "All new staff get [[three days|3 days]] of training.",
          "Receptionists get [[two days|2 days]] off every week.",
          "Kitchen assistants help the chefs prepare breakfast and [[lunch]].",
          "In the kitchen, you mustn't wear rings or [[watches]].",
          "You have to fill in the form before [[31 May]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["staff", "noun", "all the people who work for a company, a school or a hotel", "The school has forty staff, and most of them are teachers."],
      ["experience", "noun (uncountable)", "the knowledge and skill you get from doing a job before", "Do you have any experience of working with children?"],
      ["training", "noun (uncountable)", "lessons that teach you how to do a job", "New bus drivers get two weeks of training."],
      ["receptionist", "noun", "a person who welcomes visitors and answers the phone in a hotel or office", "The receptionist gave us the key to our room."],
      ["guest", "noun", "a person who stays in a hotel", "The hotel has a swimming pool for its guests."],
      ["day off", "noun", "a day when you don't go to work", "My mum's day off is Tuesday, so we go shopping then."],
      ["chef", "noun", "a cook in a restaurant or a hotel", "The chef in this restaurant makes amazing pizza."],
      ["fit", "adjective", "healthy and strong because you do exercise", "My grandfather walks every day, so he is still very fit."],
      ["apply", "verb", "write or ask to get a job or a place at a school", "My sister applied for a job at a bank."],
      ["interview", "noun", "a meeting where someone asks you questions to see if you are right for a job", "I'm nervous about my job interview tomorrow."],
    ],
    vn: "\"staff\" thường không thêm -s: \"ten staff\" hoặc \"ten members of staff\". \"experience\" (kinh nghiệm làm việc) không đếm được: nói \"I don't have much experience\", không nói \"I have two experiences\".",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "I'm free on Sunday. It's my [[day off]].",
          "She wants to [[apply]] for a job as a tour guide.",
          "All new [[staff]] have to wear a name badge.",
          "The hotel [[receptionist]] helped us call a taxi.",
          "You need to be [[fit]] to work as a bike tour guide.",
          "The company gives every new worker a week of [[training]].",
        ],
      },
    ],
  },

  grammar: {
    title: "have to, don't have to, must, mustn't",
    notice: "Find these phrases in the advert. Which ones say something is necessary? Which one says it is NOT necessary? Which one says it is NOT allowed? you have to get up early / You don't have to send a CV. / you must be careful and clean / you mustn't wear rings or watches in the kitchen",
    rules: [
      ["have to / has to + verb", "You have to work some evenings and weekends.", "It is necessary. Often it is a rule of the job or a rule from other people."],
      ["must + verb", "You must speak good English.", "It is necessary. Common in written rules and adverts, and when the speaker thinks something is very important. No to after must."],
      ["don't have to / doesn't have to + verb", "You don't have to send a CV.", "It is NOT necessary. You can choose to do it or not."],
      ["mustn't + verb", "You mustn't use your phone while you are riding.", "It is NOT allowed. Don't do it!"],
      ["Questions and the past", "Do you have to wear a uniform? / I had to get up early yesterday.", "Make questions with do / does. For the past, use had to (must has no past form)."],
    ],
    signals: {
      head: ["It's necessary", "It isn't necessary", "It isn't allowed"],
      rows: [
        ["You have to wear a uniform.", "You don't have to bring lunch.", "You mustn't be late."],
        ["She has to start at 5.30.", "She doesn't have to work on Sundays.", "You mustn't run by the pool."],
      ],
    },
    vn: "\"don't have to\" = không cần (không bắt buộc), còn \"mustn't\" = không được phép. Người Việt hay dịch \"không phải\" thành \"mustn't\", nhưng nghĩa khác hẳn. Sau must không có \"to\": \"must go\", không nói \"must to go\".",
    trap: [
      { wrong: "You must to wear a uniform.", right: "You must wear a uniform.", why: "Never put to after must." },
      { wrong: "She have to work on Saturdays.", right: "She has to work on Saturdays.", why: "With he, she and it, use has to." },
      { wrong: "You mustn't bring lunch. We give you a free lunch.", right: "You don't have to bring lunch. We give you a free lunch.", why: "Bringing lunch is not wrong; it is just not necessary. Use don't have to." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "It's a free concert. You ___ buy a ticket.", options: ["mustn't", "don't have to"], answer: 1 },
          { q: "This is a hospital. You ___ make a lot of noise.", options: ["mustn't", "don't have to"], answer: 0 },
          { q: "My dad is a taxi driver, so he ___ drive at night sometimes.", options: ["has to", "have to"], answer: 0 },
          { q: "___ you have to wear a uniform at your school?", options: ["Are", "Do"], answer: 1 },
          { q: "Students ___ use their phones during the test.", options: ["don't have to", "mustn't"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. have to or don't have to?",
        instruction: "Complete with have to, has to, don't have to or doesn't have to.",
        items: [
          "Nurses often [[have to]] work at night.",
          "It's Sunday tomorrow, so I [[don't have to]] get up early.",
          "A receptionist [[has to]] answer the phone and welcome guests.",
          "My mum works from home, so she [[doesn't have to]] travel to an office.",
          "You [[don't have to]] pay for lunch. It's free for all staff.",
        ],
      },
      {
        kind: "gaps",
        title: "C. had to or didn't have to?",
        instruction: "Write had to or didn't have to.",
        items: [
          "Yesterday the bus didn't come, so I [[had to]] walk to work.",
          "It was a holiday, so we [[didn't have to]] go to school.",
          "The chef was ill, so the kitchen assistants [[had to]] cook lunch.",
          "The test was easy. I [[didn't have to]] study very much.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "You must to wear a helmet on a motorbike.", answer: "You must wear a helmet on a motorbike." },
          { q: "He have to start work at seven.", answer: "He has to start work at seven." },
          { q: "Does she has to work on Saturdays?", answer: "Does she have to work on Saturdays?" },
        ],
      },
    ],
  },

  listening: {
    title: "Asking about a job",
    context: "You will hear a phone call. Laura, a university student, calls the Bamboo Café about a part-time job.",
    speakers: {
      "Mr Vaughan": "male, café manager in his forties, polite and busy",
      Laura: "female, university student, friendly",
    },
    script: [
      ["Mr Vaughan", "Good morning, Bamboo Café. Danny speaking."],
      ["Laura", "Hello. I'm calling about the part-time job in your café. Is it still available?"],
      ["Mr Vaughan", "Yes, it is. Can I take your name, please?"],
      ["Laura", "It's Laura Johnson."],
      ["Mr Vaughan", "Thanks, Laura. Are you a student?"],
      ["Laura", "Yes. I study tourism at university. I'm in my second year."],
      ["Mr Vaughan", "Great. Do you have any experience?"],
      ["Laura", "A little. I worked in my aunt's clothes shop last summer. Do I have to work every day?"],
      ["Mr Vaughan", "No, you don't have to. The job is four evenings a week, from six to ten."],
      ["Laura", "OK. And do I have to wear a uniform?"],
      ["Mr Vaughan", "Yes, you do. We give you a black T-shirt with our name on it. But you have to wear your own black trousers."],
      ["Laura", "That's fine. What about the pay?"],
      ["Mr Vaughan", "It's twelve pounds an hour, and you can have free drinks."],
      ["Laura", "Lovely! Is there anything else I need to know?"],
      ["Mr Vaughan", "Well, you mustn't be late. The evening is our busiest time. Oh, and you must smile at the customers!"],
      ["Laura", "That's easy. When can I come for an interview?"],
      ["Mr Vaughan", "How about Thursday at three o'clock?"],
      ["Laura", "Thursday at three. Perfect. Thank you very much!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "A2 Key Listening Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Why is Laura phoning the café?", options: ["to book a table", "to ask about a job", "to order some drinks"], answer: 1 },
          { q: "Where did Laura work last summer?", options: ["in a café", "in a hotel", "in a clothes shop"], answer: 2 },
          { q: "How many evenings a week is the job?", options: ["three", "five", "four"], answer: 2 },
          { q: "What does the café give its staff?", options: ["black trousers", "a black T-shirt", "free meals"], answer: 1 },
          { q: "What does Mr Vaughan say Laura mustn't do?", options: ["be late", "drink coffee at work", "use her phone"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "A2 Key Listening Part 2: Gap fill",
        instruction: "You will hear the recording again. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        items: [
          "Subject at university: [[tourism]]",
          "Working hours: 6 p.m. to [[ten|10]] p.m.",
          "Clothes: a black T-shirt from the café and her own black [[trousers]]",
          "Pay: £[[12|twelve]] an hour",
          "Interview: [[Thursday]] at 3 o'clock",
        ],
      },
    ],
  },

  pron: {
    title: "have to /ˈhæftə/ and has to /ˈhæstə/",
    explain: [
      "When have to means it is necessary, we say it like one word: /ˈhæftə/. The v changes to an f sound, and to is weak: /tə/, not /tuː/.",
      "In the same way, has to is /ˈhæstə/ and had to is /ˈhætə/. But when have is a main verb (I have two brothers), we say /hæv/ with a clear v.",
    ],
    drill: [
      "I have to go now.",
      "You have to work at weekends.",
      "She has to start at half past five.",
      "He has to wear a uniform.",
      "We had to wait for an hour.",
      "Do you have to get up early?",
      "You don't have to send a CV.",
    ],
    vn: "Người Việt hay đọc tách \"have\" /hæv/ và \"to\" /tuː/. Hãy nối thành một: /ˈhæftə/ (gần như \"hép-tờ\"), \"has to\" là /ˈhæstə/. Nhưng \"I have a car\" vẫn đọc /hæv/ rõ âm /v/.",
    practice: [
      {
        kind: "choice",
        title: "/hæv/ or /hæf/? /hæz/ or /hæs/?",
        instruction: "Read each sentence aloud. How do you say have or has?",
        items: [
          { q: "I have to leave at six.", options: ["/hæv/ (main verb)", "/hæf/ (have to)"], answer: 1 },
          { q: "We have a new chef.", options: ["/hæv/ (main verb)", "/hæf/ (have to)"], answer: 0 },
          { q: "Do you have to wear a uniform?", options: ["/hæv/ (main verb)", "/hæf/ (have to)"], answer: 1 },
          { q: "They have two days off.", options: ["/hæv/ (main verb)", "/hæf/ (have to)"], answer: 0 },
          { q: "She has to answer the phone.", options: ["/hæz/ (main verb)", "/hæs/ (has to)"], answer: 1 },
          { q: "He has a small café.", options: ["/hæz/ (main verb)", "/hæs/ (has to)"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    exam: "A2 Key",
    part1: [
      "What's your name? Where do you live?",
      "Do you work, or are you a student?",
      "What do you have to do every day at school or at work?",
      "What job did you want to do when you were a child?",
      "Tell me about a job that someone in your family does.",
    ],
    pictures: ["A: a doctor", "B: a chef", "C: a teacher", "D: a pilot", "E: a shop assistant"],
    collab: {
      task: "Here are some different jobs.",
      question: "Would you like to do these jobs? Say why or why not.",
      prompts: ["doctor", "chef", "teacher", "pilot", "shop assistant"],
      decide: "Which of these jobs is the most difficult? Why?",
    },
    model: {
      band: "A2 Key: a strong answer (Grade A)",
      text: "A: Would you like to be a doctor?\nB: No, I wouldn't. Doctors have to work at night, and they have to study for a long time. What about you?\nA: Yes, I would, because you help people. A chef is a good job too.\nB: Yes, I love cooking! But chefs have to start very early.\nA: That's true. I don't want to be a teacher. You have to be very patient.\nB: I'd like to be a pilot, because you can travel.\nA: Me too! Shop assistants don't have to study a lot, but it's boring.",
    },
    part4: [
      "Is it a good idea for students to have a part-time job? Why?",
      "Which is more important in a job: good pay or interesting work? Why?",
    ],
    phrases: [
      "Would you like to be …?",
      "No, I wouldn't. They have to …",
      "Yes, I would, because …",
      "They don't have to …",
      "You have to be very …",
      "Me too!",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · A2 Key Part 6 (message)",
        task: 2,
        prompt: "You want a summer job at the Green Park Hotel. Write a message to the manager, Mrs Clark.\n\nIn your message:\n• say which job you want\n• say why you are good for the job\n• ask one question about the job",
        notes: ["which job", "why", "question"],
        target: "Write 25 words or more.",
        plan: [
          {
            role: "Point 1",
            idea: "Which job",
            develop: ["I would like to apply for the … job."],
          },
          {
            role: "Point 2",
            idea: "About you",
            develop: ["I study …, and I speak …"],
          },
          {
            role: "Point 3",
            idea: "A question with have to",
            develop: ["Do I have to …?"],
          },
        ],
        model: "Dear Mrs Clark,\n\nI would like to apply for the receptionist job. I study tourism at university, and I speak English and a little French. Do I have to work every weekend?\n\nBest regards,\nAnnie Taylor",
        trap: "Questions with have to: Do I have to wear a uniform? (not Do I must …?)",
      },
      {
        label: "Writing 2 · A2 Key Part 7 (picture story)",
        task: 2,
        prompt: "Look at the three pictures. Write the story shown in the pictures.\n\nPicture 1: A young man is starting his first day as a waiter in a busy café. He is nervous.\n\nPicture 2: He is carrying a lot of plates, and he drops one. A customer looks surprised.\n\nPicture 3: At the end of the day, the manager is shaking his hand and smiling.",
        target: "Write 35 words or more.",
        plan: [
          {
            role: "Picture 1",
            idea: "Who, where, feelings",
            develop: ["It was Tom's first day …"],
          },
          {
            role: "Picture 2",
            idea: "What went wrong",
            develop: ["He was carrying … when …"],
          },
          {
            role: "Picture 3",
            idea: "How it ended",
            develop: ["At the end of the day, the manager said …"],
          },
        ],
        model: "It was Tom's first day as a waiter at a busy café, and he was very nervous. At lunchtime, he was carrying four plates when he dropped one! A customer looked surprised, but Tom said sorry and smiled. At the end of the day, the manager said, \"Well done. See you tomorrow!\"",
      },
    ],
  },

  study: {
    grammar: [
      ["have to (necessary)", "You have to work some evenings and weekends", "a rule of the job"],
      ["don't have to (not necessary)", "You don't have to send a CV", "you can choose; it is not necessary"],
      ["must (necessary)", "you must be careful and clean", "a strong rule, common in written adverts"],
      ["mustn't (not allowed)", "you mustn't wear rings or watches in the kitchen", "it is against the rules"],
    ],
    vocab: [
      ["staff", "the people who work for a company"],
      ["experience", "knowledge from doing a job before"],
      ["training", "lessons that teach you how to do a job"],
      ["day off", "a day when you don't go to work"],
      ["apply", "ask in writing for a job"],
      ["interview", "a meeting with questions about a job"],
    ],
    phrases: ["at least eighteen years old", "welcome guests", "answer the phone", "two days off every week", "get up early", "a free lunch", "fill in the form", "a short interview"],
    sentences: [
      "You don't have to have any experience, because all new staff get three days of training.",
      "You have to be fit, and you mustn't use your phone while you are riding.",
      "Is there anything else I need to know?",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one, two or three words in each gap.",
      items: [
        "It's a holiday tomorrow, so we [[don't have to|do not have to]] go to work.",
        "You [[mustn't|must not]] take photos in the museum. It's not allowed.",
        "My dad [[has]] to drive to work every day.",
        "She wants to [[apply]] for a job as a receptionist.",
        "I have a job [[interview]] on Monday morning.",
        "The hotel gives all new [[staff]] three days of training.",
      ],
    },
  ],

  vnTip: "Viết 3 quy định ở trường hoặc nơi làm việc của bạn: 1 câu với have to, 1 câu với don't have to, 1 câu với mustn't. Đọc to cả 3 câu và nối \"have to\" thành /ˈhæftə/.",
};
