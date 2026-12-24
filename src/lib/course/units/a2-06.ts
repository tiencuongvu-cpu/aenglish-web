/** A2 Unit 6, "At work". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A2_06: CourseUnit = {
  level: "A2",
  no: 6,
  code: "A2-06",
  title: "At work",
  theme: "Jobs",
  topic: "work",
  ielts: "Listening starter: form completion (a phone call about a job)",
  goals: [
    "read a job advert and find important details",
    "use have to, don't have to, must and mustn't to talk about rules",
    "understand a phone call about a part-time job and complete a form",
    "say have to and has to naturally",
    "talk about a job you would like to do",
    "write an email to ask about a job and a short description of a job",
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
    title: "Summer jobs at the Green Lotus Hotel",
    lead: "A family hotel in Hội An is looking for young people to work in July and August. Read the advert.",
    paras: [
      "The Green Lotus Hotel is a busy family hotel near the old town of Hội An. Every summer, we need extra staff, and we love working with students. You don't have to have any experience, because all new staff get three days of training. But you must be at least eighteen years old.",
      "Receptionist (two jobs). Our receptionists welcome guests, answer the phone and help visitors plan their trips. You must speak good English, and a second foreign language, like Korean or French, is a big plus. You have to work some evenings and weekends, but you get two days off every week.",
      "Kitchen assistant (three jobs). Kitchen assistants help our chefs prepare breakfast and lunch. Work starts at half past five in the morning, so you have to get up early! You don't have to speak English for this job, but you must be careful and clean. For safety, you mustn't wear rings or watches in the kitchen.",
      "Bike tour helper (one job). Every morning, our guide takes guests on a bike tour of the rice fields and villages. The helper rides at the back of the group and checks that nobody gets lost. You have to be fit, and you mustn't use your phone while you are riding.",
      "Pay and how to apply. All jobs pay 25,000 đồng an hour, and staff get a free lunch every day. You don't have to send a CV. Just fill in the form on our website before 31 May, and we'll call you for a short interview.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "Who can apply for these jobs?", options: ["anyone over sixteen", "people who are eighteen or older", "only students with experience"], answer: 1 },
          { q: "When does work in the kitchen start?", options: ["at 5.30 in the morning", "at 6.30 in the morning", "after breakfast"], answer: 0 },
          { q: "What does the bike tour helper do?", options: ["leads the group at the front", "repairs the guests' bikes", "rides at the back and checks that nobody gets lost"], answer: 2 },
          { q: "How do you apply?", options: ["send a CV by email", "fill in a form on the website", "visit the hotel for an interview"], answer: 1 },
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
      ["chef", "noun", "a cook in a restaurant or a hotel", "The chef in this restaurant makes amazing phở."],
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
      "Mr Vaughan": "male, Vietnamese, café manager in his forties, polite and busy",
      Laura: "female, Vietnamese, university student, friendly",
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
      ["Mr Vaughan", "It's thirty thousand đồng an hour, and you can have free drinks."],
      ["Laura", "Lovely! Is there anything else I need to know?"],
      ["Mr Vaughan", "Well, you mustn't be late. The evening is our busiest time. Oh, and you must smile at the customers!"],
      ["Laura", "That's easy. When can I come for an interview?"],
      ["Mr Vaughan", "How about Thursday at three o'clock?"],
      ["Laura", "Thursday at three. Perfect. Thank you very much!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why is Laura phoning the café?", options: ["to book a table", "to ask about a job", "to order some drinks"], answer: 1 },
          { q: "How many evenings a week is the job?", options: ["three", "five", "four"], answer: 2 },
          { q: "What does Mr Vaughan say Laura mustn't do?", options: ["be late", "drink coffee at work", "use her phone"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "Form completion",
        instruction: "Listen again. Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Subject at university: [[tourism]]",
          "Year of study: [[second|2nd]] year",
          "Working hours: 6 p.m. to [[ten|10]] p.m.",
          "Clothes: a black T-shirt from the café and her own black [[trousers]]",
          "Pay: [[30,000|thirty thousand]] đồng an hour",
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
    part1: [
      "Do you work, or are you a student?",
      "What do you have to do every day at school or at work?",
      "Would you like to have a part-time job? Why or why not?",
      "What job did you want to do when you were a child?",
    ],
    card: {
      cue: "Describe a job you would like to do in the future.",
      points: ["what the job is", "where people do this job", "what they have to do"],
      explain: "and say why you would like to do it.",
    },
    notes: ["tour guide: Hội An and Đà Nẵng", "work outside: old towns, beaches, mountains", "have to: good English, walk a lot; must be friendly, never late", "don't have to: sit in an office all day", "why: love history, meet people from many countries"],
    model: {
      band: "around Band 4",
      text:
        "I'd like to talk about the job of a tour guide. In the future, I want to be a tour guide in Hội An and Đà Nẵng. Tour guides work outside, in old towns, on beaches and in the mountains. They have to speak English very well, and they have to walk a lot every day. They must be friendly with tourists, and they mustn't be late. But they don't have to sit in an office all day, and I like that. Why do I want this job? Because I love history, and I want to meet people from many countries. I think it is a very interesting job.",
    },
    part3: [
      "What jobs are popular with young people in Vietnam?",
      "Is it a good idea for students to have a part-time job? Why?",
      "Which is more important in a job: good pay or interesting work?",
    ],
    phrases: [
      "I'd like to talk about …",
      "In the future, I want to be …",
      "They have to …",
      "They don't have to …",
      "They mustn't …",
      "I think it is a very … job.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Email asking about a job",
        task: 2,
        prompt:
          "Read the Green Lotus Hotel advert again. You want to apply for the receptionist job. Write an email to the hotel. Say who you are and why you want the job, and ask two questions about the job.",
        target: "60–80 words",
        plan: [
          { role: "Opening", idea: "Say which job you want", develop: ["Dear Sir or Madam,", "I would like to apply for …"] },
          { role: "About you", idea: "Age, studies, languages", develop: ["I am … years old.", "I study … / I speak …"] },
          { role: "Questions", idea: "Two questions about the job", develop: ["Do I have to …?", "Does the job …?"] },
          { role: "Close", idea: "A polite ending", develop: ["I look forward to hearing from you.", "Best regards,"] },
        ],
        model:
          "Dear Sir or Madam,\n\nI saw your advert for summer jobs, and I would like to apply for the receptionist job. I am nineteen years old, and I study tourism at a university in Đà Nẵng. I speak English and a little Korean.\n\nI have two questions. Do I have to wear a uniform? And do I have to work every weekend, or only some weekends?\n\nI look forward to hearing from you.\n\nBest regards,\nAnnie Taylor",
        trap: "Make questions with do: \"Do I have to wear a uniform?\" Never write \"Do I must…?\" or \"Have I to…?\"",
      },
      {
        label: "Writing 2 · Description of a job",
        task: 2,
        prompt:
          "Write a short description of the job of someone in your family or someone you know. Say what the job is, where they work, what they have to do and what they don't have to do.",
        target: "60–80 words",
        plan: [
          { role: "Who and what", idea: "The person and the job", develop: ["My aunt is a …"] },
          { role: "Where", idea: "The workplace", develop: ["She works at / in …"] },
          { role: "Rules", idea: "What is necessary and what is not", develop: ["She has to … / She must …", "She doesn't have to …"] },
          { role: "Close", idea: "Your opinion", develop: ["It is a hard job, but …"] },
        ],
        model:
          "My aunt Kate is a nurse at a big hospital in Hà Nội. She works with children. She has to start work at seven o'clock, and sometimes she has to work at night. She must be very careful with medicine, and she mustn't forget anything. She doesn't have to buy work clothes, because the hospital gives her a uniform. It is a hard job, but she loves it because she helps people every day.",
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
