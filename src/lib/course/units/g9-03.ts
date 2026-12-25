/** Grade 10 Entrance English, Unit 3, "Healthy living for teens". Original material for the Hà Nội Grade 10 entrance exam course. */
import type { CourseUnit } from "../types";

export const G9_03: CourseUnit = {
  level: "G9",
  no: 3,
  code: "G9-03",
  title: "Healthy living for teens",
  theme: "Health and well-being",
  topic: "health",
  ielts: "Sentence completion: modals and conditionals · Signs and notices · Pronunciation: silent letters",
  goals: [
    "read a health leaflet for students and answer exam-style questions on it",
    "use should, must, have to, mustn't and don't have to for advice, rules and things that are not necessary",
    "use the first conditional, also with an imperative in the main clause (If you feel tired, take a break)",
    "talk about stress and study pressure with words such as anxiety, deadline, distraction and stressed out",
    "say words with silent letters correctly (honest, hour, knee, write, climb, listen)",
    "ask for and give advice, understand health signs, and write an email of advice and an advice paragraph",
  ],

  warmup: {
    intro: "Work with a partner. Think about yesterday: how long you slept, what you ate, how much you moved and how you felt about your homework.",
    questions: [
      "How many hours do you usually sleep on a school night?",
      "What makes you feel stressed out at school, and what helps you relax?",
      "If a friend feels worried before a test, what do you tell them?",
    ],
  },

  reading: {
    title: "Look after yourself: a health guide for busy teens",
    lead: "This leaflet was written by the health team at Riverside High School for students in Years 9 and 10.",
    paras: [
      "Many students feel stressed out by homework, tests and deadlines, and some feel anxiety every time they open a book. The good news is that you don't have to change your whole life to feel better. A few small habits can help you stay healthy, calm and optimistic.",
      "Sleep comes first. Teenagers need eight to ten hours of sleep a night, but many get only six or seven. You should switch off your phone an hour before bed, because its bright light tells your brain that it is still daytime. If you can't fall asleep, don't lie in bed checking messages. Get up, read a few pages of a book and try again.",
      "Eat well and move every day. You should never skip breakfast: students who eat in the morning concentrate better in class. Drink plenty of water, and keep fizzy drinks for a treat. Exercise does not have to mean a gym. If you walk or cycle to school, you will get thirty minutes of exercise without noticing it. In PE lessons you must wear trainers, and you mustn't run on the wet floor of the sports hall.",
      "Plan your work. When a deadline is close, it is easy to panic. Make a list, prioritise the most urgent task and break big jobs into small steps. Your phone is the biggest distraction, so leave it in another room while you study. If you work in short blocks of thirty minutes, you will accomplish more than in three hours of stopping and starting. If you feel tired, take a short break.",
      "Finally, talk to someone. Worries grow when you keep them to yourself. Be honest about how you feel and listen to your body. If headaches or anxiety don't go away, talk to a parent, a teacher or the school nurse. The nurse's room is open every lunchtime, and you don't have to make an appointment.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Exam-style reading questions",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          {
            q: "What is the leaflet mainly about?",
            options: [
              "why teenagers should join a gym",
              "simple ways for students to stay healthy and deal with stress",
              "how to make an appointment with a doctor",
              "the school's rules for PE lessons",
            ],
            answer: 1,
            why: "Every paragraph gives advice on health or stress: sleep, food and exercise, planning and talking to someone. PE rules are only one detail.",
          },
          {
            q: "The word 'its' in paragraph 2 refers to ______.",
            options: ["the brain", "the bed", "the phone", "the book"],
            answer: 2,
            why: "'Switch off your phone … because its bright light' means the phone's bright light.",
          },
          {
            q: "The word 'optimistic' in paragraph 1 is OPPOSITE in meaning to ______.",
            options: ["hopeful", "cheerful", "confident", "negative"],
            answer: 3,
            why: "An optimistic person expects good things; a negative person expects bad things. Hopeful, cheerful and confident are close in meaning.",
          },
          {
            q: "Which of the following is TRUE according to the passage?",
            options: [
              "Walking or cycling to school can give you thirty minutes of exercise.",
              "Students must make an appointment to see the school nurse.",
              "Most teenagers get eight to ten hours of sleep a night.",
              "Students should study for three hours without stopping.",
            ],
            answer: 0,
            why: "Paragraph 3 says that if you walk or cycle to school, you will get thirty minutes of exercise. The nurse needs no appointment, many teens sleep only six or seven hours, and short blocks are better.",
          },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the leaflet again. Are these statements TRUE or FALSE?",
        items: [
          { q: "You need to change your whole life to feel better.", answer: "FALSE" },
          { q: "Students who eat breakfast concentrate better in class.", answer: "TRUE" },
          { q: "The leaflet says you should study with your phone next to you.", answer: "FALSE" },
          { q: "The nurse's room is open every lunchtime.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete the sentences with words from the leaflet. Use no more than three words for each gap.",
        items: [
          "Teenagers need [[eight to ten]] hours of sleep a night.",
          "Your phone is the biggest [[distraction]], so leave it in another room while you study.",
          "Work in short blocks of [[thirty minutes|30 minutes]].",
          "In PE lessons you must wear [[trainers]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["anxiety", "noun", "a strong feeling of worry about something that may happen", "Some students feel anxiety before they speak in front of the class."],
      ["stressed out", "adj", "very worried and tired because of too much work or pressure", "Leo was stressed out because he had two tests on the same day."],
      ["deadline", "noun", "the time or day by which you must finish something", "The deadline for the science project is next Friday."],
      ["distraction", "noun", "something that takes your attention away from what you are doing", "Noise from the street is a big distraction when I read."],
      ["prioritise", "verb", "decide which tasks are most important and do them first", "When you have a lot of homework, prioritise the tasks for tomorrow."],
      ["accomplish", "verb", "succeed in doing or finishing something", "Our club accomplished a lot at today's meeting."],
      ["optimistic", "adj", "hopeful and sure that good things will happen", "Grace is optimistic about her science results."],
      ["concentrate", "verb", "give all your attention to something", "I can't concentrate on my homework when the TV is on."],
      ["skip", "verb", "not do or not have something that you usually do", "Don't skip lunch, even on busy days."],
      ["habit", "noun", "something you do often, almost without thinking", "Reading for ten minutes before bed is a good habit."],
      ["headache", "noun", "a pain in your head", "Looking at a screen for hours gives me a headache."],
      ["appointment", "noun", "a time that you arrange to see someone, for example a doctor or a dentist", "I've got an appointment with the dentist at four o'clock."],
      ["reduce", "verb", "make something smaller or less", "Cycling to school helps to reduce traffic."],
      ["take a break", "phrase", "stop working for a short time to rest", "Let's take a break and get some fresh air."],
    ],
    vn: "\"Stressed out\" và \"anxious\" là tính từ (I'm stressed out), còn \"stress\" và \"anxiety\" là danh từ (a lot of stress). \"Skip breakfast\" = bỏ bữa sáng, không nói \"pass breakfast\". \"Appointment\" là lịch hẹn với bác sĩ, nha sĩ…, khác \"date\".",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "I felt so [[stressed out]] before the maths test that I couldn't eat.",
          "The [[deadline]] for our history project is next Friday.",
          "Loud music is a big [[distraction]] when I'm reading.",
          "You can't do everything at once, so you need to [[prioritise]].",
          "Grace is [[optimistic]]: she thinks her team will win the final.",
          "I always feel sleepy in class when I [[skip]] breakfast.",
          "If you work for a short time every day, you will [[accomplish]] a lot.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocations and word forms",
        instruction: "Choose the best answer.",
        items: [
          { q: "You should ______ a break every forty minutes.", options: ["take", "make", "do", "give"], answer: 0 },
          { q: "Many students feel ______ before important exams.", options: ["anxiety", "anxious", "anxiously", "anxiousness"], answer: 1 },
          { q: "I've got an ______ with the dentist at four.", options: ["appoint", "appointed", "appointment", "appointing"], answer: 2 },
          { q: "Regular exercise is good for your ______.", options: ["healthy", "healthily", "unhealthy", "health"], answer: 3 },
          { q: "Too much homework can cause a lot of ______.", options: ["stress", "stressed", "stressful", "stressing"], answer: 0 },
          { q: "Look on the bright side and try to stay ______.", options: ["optimism", "optimist", "optimistic", "optimistically"], answer: 2 },
        ],
      },
    ],
  },

  grammar: {
    title: "Modal verbs (should, must, have to, mustn't, don't have to) and the first conditional",
    notice:
      "Find these sentences in the leaflet. Which one gives advice? Which one is a rule? Which one says that something is not necessary? You should switch off your phone an hour before bed. / In PE lessons you must wear trainers. / You don't have to make an appointment. Then find two sentences with if: one with will in the other half, and one that ends with an instruction (an imperative).",
    rules: [
      ["should / shouldn't + infinitive: advice", "You should switch off your phone an hour before bed.", "Say what is a good or a bad idea. Ask for advice with Should I …? or What should I do?"],
      ["must / mustn't + infinitive: rules", "In PE lessons you must wear trainers, and you mustn't run on the wet floor.", "must = it is necessary (rules, signs, strong advice); mustn't = it is not allowed."],
      ["have to / don't have to + infinitive", "I have to finish my history project too. / You don't have to make an appointment.", "have to = necessary because of a rule or a situation (past: had to; he has to); don't have to = not necessary, you can choose."],
      ["First conditional: If + present simple, will / won't / can + infinitive", "If you drink one after dinner, you won't sleep well.", "A real situation that may happen now or in the future, and its likely result. Never use will in the if-clause."],
      ["First conditional with an imperative: If + present simple, imperative", "If you feel tired, take a short break.", "Give advice or an instruction for a possible situation: base verb (take, talk) or Don't + verb. Put a comma after the if-clause; no comma when it comes second: Take a short break if you feel tired."],
    ],
    signals: {
      head: ["it is necessary", "it is a good idea", "it is not necessary", "it is not allowed"],
      rows: [
        ["must, have to", "should", "don't have to", "mustn't"],
        ["You must wear trainers.", "You should drink water.", "You don't have to book.", "You mustn't run here."],
      ],
    },
    vn: "\"Mustn't\" = cấm, không được làm; \"don't have to\" = không cần, không bắt buộc. Đây là bẫy rất hay gặp ở dạng câu đồng nghĩa. Câu điều kiện loại 1: mệnh đề If dùng hiện tại đơn (If you feel…), không dùng will. Nếu vế chính là lời khuyên hay yêu cầu, dùng câu mệnh lệnh: V nguyên mẫu hoặc Don't + V.",
    trap: [
      { wrong: "If you will feel tired, take a break.", right: "If you feel tired, take a break.", why: "In the first conditional, the if-clause uses the present simple, not will." },
      { wrong: "You should to sleep more.", right: "You should sleep more.", why: "After should and must, use the infinitive without to." },
      { wrong: "The concert is free, so you mustn't pay.", right: "The concert is free, so you don't have to pay.", why: "Paying is not necessary, but it is not forbidden: use don't have to, not mustn't." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "You look pale. You ______ see the school nurse.", options: ["should", "mustn't", "don't have to", "has to"], answer: 0 },
          { q: "Students ______ use their phones during tests. It's against the rules.", options: ["don't have to", "mustn't", "should", "have to"], answer: 1 },
          { q: "If you ______ breakfast, you will feel hungry by ten o'clock.", options: ["will skip", "skipped", "skip", "skipping"], answer: 2 },
          { q: "If you can't sleep, ______ in bed checking messages.", options: ["not to lie", "not lie", "no lying", "don't lie"], answer: 3 },
          { q: "Tomorrow is Sunday, so I ______ get up early.", options: ["mustn't", "must", "don't have to", "should"], answer: 2 },
          { q: "If Leo ______ harder, he will pass the test easily.", options: ["studies", "will study", "study", "studied"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Advice, rules or not necessary?",
        instruction: "Complete with should, shouldn't, must, mustn't, has to or don't have to.",
        items: [
          "You [[mustn't|must not]] swim in the lake. The sign says \"No swimming\".",
          "It's a free event, so you [[don't have to|do not have to]] pay.",
          "Ella [[has to|must]] take her medicine twice a day. The doctor told her.",
          "I think you [[shouldn't|should not]] eat so many crisps. They're bad for your teeth.",
          "In the science lab, students [[must|have to]] wear safety glasses. It's a school rule.",
        ],
      },
      {
        kind: "gaps",
        title: "C. The first conditional",
        instruction: "Put the verb in brackets into the correct form.",
        items: [
          "If you [[go]] to bed late, you will feel tired tomorrow. (go)",
          "If you feel stressed, [[talk]] to someone you trust. (talk)",
          "You [[will concentrate|'ll concentrate]] better if you leave your phone in another room. (concentrate)",
          "If it [[rains]] tomorrow, we will play badminton indoors. (rain)",
          "If you have a headache, [[don't look|do not look]] at screens for a while. (not look)",
        ],
      },
      {
        kind: "open",
        title: "D. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same. Use the word in brackets.",
        items: [
          { q: "It isn't necessary to bring your own racket. (have)", answer: "You don't have to bring your own racket." },
          { q: "Running in the corridor is not allowed. (mustn't)", answer: "You mustn't run in the corridor." },
          { q: "Hurry up, or you'll miss the bus. (If)", answer: "If you don't hurry up, you'll miss the bus." },
          { q: "My advice is to drink some water when you feel dizzy. (If)", answer: "If you feel dizzy, drink some water." },
        ],
      },
    ],
  },

  listening: {
    title: "A visit to the school nurse",
    context: "You will hear Mia, a Year 9 student, talking to Ms Harper, the school nurse, at lunchtime.",
    speakers: {
      "Ms Harper": "female, British, school nurse, calm and kind",
      Mia: "female, British, Year 9 student, tired but polite",
    },
    script: [
      ["Ms Harper", "Come in, Mia. Take a seat. What's the matter?"],
      ["Mia", "I've had a headache every afternoon this week, and I feel tired all the time. I'm really stressed out."],
      ["Ms Harper", "I'm sorry to hear that. How much sleep are you getting?"],
      ["Mia", "Not much, to be honest. I've got three tests next week, so I'm revising until about one o'clock in the morning."],
      ["Ms Harper", "That's far too late. Your brain needs sleep to remember what you've learned. You should go to bed by half past ten, even before tests."],
      ["Mia", "But I have to finish my history project too. The deadline is on Friday."],
      ["Ms Harper", "Then make a plan. Do a little every day, and if you feel sleepy, take a short break. What do you drink while you're studying?"],
      ["Mia", "Usually an energy drink. It helps me stay awake."],
      ["Ms Harper", "Energy drinks are full of sugar and caffeine. You mustn't have them at night. If you drink one after dinner, you won't sleep well. Try water instead: six to eight glasses a day."],
      ["Mia", "OK. And should I stop playing badminton until the tests are over?"],
      ["Ms Harper", "No, you shouldn't stop. Exercise is one of the best ways to reduce stress. Even a twenty-minute walk helps."],
      ["Mia", "That's true. I always feel calmer after a match."],
      ["Ms Harper", "Exactly. A little worry before a test is normal. But if the headaches don't stop in a week, you must see your doctor. And you can come back here any lunchtime. You don't have to book."],
      ["Mia", "Thanks, Ms Harper. I feel more optimistic already."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why does Mia go to see the nurse?", options: ["She hurt her knee in a badminton match.", "She has headaches and feels tired.", "She wants help with her history project."], answer: 1 },
          { q: "What does Ms Harper say about energy drinks?", options: ["Mia should drink them only before tests.", "They are better than water for studying.", "Mia mustn't have them at night."], answer: 2 },
          { q: "What does Ms Harper think about badminton?", options: ["Mia should continue, because exercise reduces stress.", "Mia should stop until the tests are over.", "Mia should play only at the weekend."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "Note completion",
        instruction: "Listen again. Complete the notes. Write NO MORE THAN THREE WORDS for each answer.",
        items: [
          "Mia revises until about [[one o'clock]] in the morning.",
          "Deadline for the history project: [[Friday]]",
          "If you feel sleepy, take a short [[break]].",
          "Drink [[six to eight]] glasses of water a day.",
          "Even a [[twenty-minute|20-minute]] walk helps.",
        ],
      },
    ],
  },

  pron: {
    title: "Silent letters",
    explain: [
      "Some letters are written but not said. Silent letters are common in short, everyday words, and the paper tests them in the pronunciation questions.",
      "k before n: knee, know, knife, knock. w before r: write, wrong, wrist. b after m: climb, comb, thumb. t in -sten and -stle: listen, fasten, castle. h at the start of a few words: honest, hour, honour.",
      "Careful: the same letter is not silent in every word. We say the b in number, the k in kettle, the h in healthy and the t in fastest.",
    ],
    drill: [
      "knee, know, knife, knock",
      "write, wrong, wrist, wrap",
      "climb, comb, thumb, lamb",
      "listen, fasten, castle, whistle",
      "honest, hour, honour",
      "To be honest, my knee hurts when I climb the stairs.",
      "Listen to your body and write down how you feel.",
      "I knew the answer, but I wrote the wrong word.",
    ],
    vn: "Người học hay đọc cả chữ câm: \"k-nee\", \"lis-ten\", \"clim-b\". Khi học từ mới, hãy gạch chân chữ câm và tra phiên âm. Trong đề thi, câu phát âm thường đặt một từ có chữ được đọc (kettle, healthy) cạnh ba từ có chữ câm (knee, hour).",
    practice: [
      {
        kind: "choice",
        title: "A. Exam-style pronunciation: silent letters",
        instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
        items: [
          { q: "", options: ["^^k^^nee", "^^k^^nife", "^^k^^ettle", "^^k^^nock"], answer: 2, why: "The k in 'kettle' is pronounced /k/; in knee, knife and knock the k is silent." },
          { q: "", options: ["^^h^^onest", "^^h^^ealthy", "^^h^^our", "^^h^^onour"], answer: 1, why: "The h in 'healthy' is pronounced /h/; in honest, hour and honour the h is silent." },
          { q: "", options: ["^^w^^rite", "^^w^^rong", "^^w^^rist", "^^w^^alk"], answer: 3, why: "The w in 'walk' is pronounced /w/; before r, as in write, wrong and wrist, the w is silent." },
          { q: "", options: ["num^^b^^er", "clim^^b^^", "thum^^b^^", "com^^b^^"], answer: 0, why: "The b in 'number' is pronounced /b/; after m at the end of a word (climb, thumb, comb) the b is silent." },
          { q: "", options: ["lis^^t^^en", "cas^^t^^le", "whis^^t^^le", "fas^^t^^est"], answer: 3, why: "The t in 'fastest' is pronounced /t/; in listen, castle and whistle the t is silent." },
        ],
      },
      {
        kind: "gaps",
        title: "B. Find the silent letter",
        instruction: "Write the silent letter in each word. Then say the word aloud.",
        items: [
          "knee → [[k]]",
          "listen → [[t]]",
          "climb → [[b]]",
          "honest → [[h]]",
          "write → [[w]]",
          "island → [[s]]",
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "How many hours do you usually sleep on a school night?",
      "What do you usually eat for breakfast?",
      "Which sport or activity keeps you active?",
      "What do you do when you feel stressed out?",
    ],
    card: {
      cue: "Talk for one minute about a healthy habit you have or would like to have.",
      points: ["what the habit is", "how often you do it and how you started", "what advice you would give a friend who wants to try it"],
      explain: "and explain how this habit helps your body or your mind.",
    },
    notes: [
      "habit: walk to school, about 25 minutes every morning",
      "started: Year 8, doctor said I should be more active",
      "now: more energy in class, sleep better at night",
      "advice: start small; if tired, take the bus for part of the way",
      "why: fresh air clears my head, less stressed out",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to talk about a healthy habit I have, which is walking to school. I walk for about twenty-five minutes every morning, even when it's cold. I started in Year 8, because I didn't do much exercise and my doctor said I should be more active. At first it was hard, but now I really enjoy it. I have more energy in class, and I sleep better at night. If a friend wants to try it, I'd say: start small. You don't have to walk the whole way at first. If you feel tired, take the bus for part of the journey. For me, the best thing is the fresh air. It clears my head, so I feel less stressed out before lessons.",
    },
    part3: [
      "Why do many teenagers not get enough sleep?",
      "Should schools give students less homework before exams? Why or why not?",
      "Who should teach young people about health: parents, schools or doctors?",
    ],
    phrases: [
      "What should I do about …?",
      "You should … / You shouldn't …",
      "If you feel …, try …",
      "Why don't you …?",
      "That's a good idea. / I agree.",
      "I'm not sure about that, because …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email giving advice",
        task: 2,
        prompt:
          "Your English friend Daniel has written to you: 'I've got exams next month, and I'm so stressed out. I can't sleep, I can't concentrate, and I've stopped playing football. What should I do?' Write an email to Daniel. Give advice about sleep, studying and exercise.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Show that you understand", develop: ["Thanks for your email.", "I'm sorry you're feeling so stressed out."] },
          { role: "Sleep", idea: "Advice with should and shouldn't", develop: ["You should …", "You shouldn't … before bed.", "If you can't fall asleep, …"] },
          { role: "Studying and exercise", idea: "If + imperative, don't have to", develop: ["Write down every deadline …", "If you feel tired, take …", "You don't have to give up …"] },
          { role: "Close", idea: "Encourage and sign off", develop: ["I'm sure you'll do well.", "Take care,"] },
        ],
        model:
          "Hi Daniel,\n\nThanks for your email. I'm sorry you're feeling so stressed out. Exams are hard for everyone, but here are a few ideas that work for me.\n\nFirst, sleep is really important. You should go to bed at the same time every night, and you shouldn't look at your phone before bed. If you can't fall asleep, read a book instead.\n\nNext, make a plan. Write down every deadline and do the most urgent task first. If you feel tired, take a short break and have a glass of water.\n\nFinally, you don't have to give up football. If you play for an hour, you'll feel much calmer afterwards.\n\nI'm sure you'll do well. Good luck!\n\nTake care,\nOlivia",
        trap: "After if, use the present simple: 'If you feel tired', not 'If you will feel tired'. After should and shouldn't, use the infinitive without to: 'You should go to bed', not 'You should to go to bed'.",
      },
      {
        label: "Writing B · Advice paragraph",
        task: 2,
        prompt:
          "Your school's health page wants short articles called 'Healthy and calm in exam season'. Write a paragraph giving students at least three pieces of advice, with reasons.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Exams are stressful, but habits help", develop: ["Exam season can be stressful, but …"] },
          { role: "Advice 1", idea: "Food, with a first conditional", develop: ["You should never skip breakfast.", "If you eat …, you will …"] },
          { role: "Advice 2 and 3", idea: "Planning and the body", develop: ["Break big tasks into small steps …", "If you start to panic, stop …", "Drink plenty of water …"] },
          { role: "Conclusion", idea: "Talk to someone; a final message", develop: ["You mustn't keep your worries to yourself.", "Remember: …"] },
        ],
        model:
          "Exam season can be stressful, but a few simple habits will help you stay healthy and calm. First, you should never skip breakfast. If you eat a good breakfast, you will concentrate better in the morning. Second, plan your revision. Break big tasks into small steps and do a little every day, so you don't have to stay up late before a test. If you start to panic, stop, breathe slowly and take a short walk. Third, look after your body. Drink plenty of water and get eight to ten hours of sleep. Finally, you mustn't keep your worries to yourself. If you feel anxious, talk to a friend, a parent or the school nurse. Remember: a healthy body helps a healthy mind.",
        trap: "Use mustn't only for something that is not allowed or really important not to do; for softer advice, use shouldn't. After if, keep the present simple: 'If you feel anxious, talk to a friend', not 'If you will feel anxious'.",
      },
    ],
  },

  study: {
    grammar: [
      ["should: advice", "You should switch off your phone an hour before bed", "say what is a good idea"],
      ["must / mustn't / don't have to", "you don't have to make an appointment", "must = necessary; mustn't = not allowed; don't have to = not necessary"],
      ["first conditional with will / won't", "If you drink one after dinner, you won't sleep well", "if + present simple, will / won't + infinitive"],
      ["first conditional with an imperative", "If you feel tired, take a short break", "if + present simple, base verb (or Don't + verb)"],
    ],
    vocab: [
      ["anxiety", "a strong feeling of worry"],
      ["stressed out", "very worried and tired because of pressure"],
      ["distraction", "something that takes your attention away"],
      ["prioritise", "decide which tasks are most important and do them first"],
      ["accomplish", "succeed in doing or finishing something"],
      ["optimistic", "hopeful that good things will happen"],
    ],
    phrases: ["skip breakfast", "switch off your phone", "fall asleep", "break big jobs into small steps", "take a short break", "make an appointment", "reduce stress", "feel stressed out"],
    sentences: [
      "Worries grow when you keep them to yourself.",
      "Your brain needs sleep to remember what you've learned.",
      "Exercise is one of the best ways to reduce stress.",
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
          options: ["^^w^^rap", "^^w^^rist", "^^w^^ide", "^^w^^rong"],
          answer: 2,
          why: "The w in 'wide' is pronounced /w/; before r, as in wrap, wrist and wrong, the w is silent.",
        },
        {
          q: "",
          options: ["ru^^b^^ber", "dou^^b^^t", "lam^^b^^", "plum^^b^^er"],
          answer: 0,
          why: "The b in 'rubber' is pronounced /b/; in doubt, lamb and plumber the b is silent.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "You ______ wear a seat belt in the car. It's the law.",
          options: ["don't have to", "must", "shouldn't", "needn't to"],
          answer: 1,
          why: "A law is a strong obligation, so we use 'must'. 'Needn't' is never followed by 'to'.",
        },
        {
          q: "Sports day is free, so parents ______ buy tickets.",
          options: ["mustn't", "have to", "should", "don't have to"],
          answer: 3,
          why: "'Don't have to' means it is not necessary. 'Mustn't' would mean buying a ticket is not allowed.",
        },
        {
          q: "If you ______ enough sleep tonight, you will feel tired in class tomorrow.",
          options: ["don't get", "won't get", "didn't get", "not get"],
          answer: 0,
          why: "In the first conditional the if-clause uses the present simple: 'If you don't get'. We do not use 'will' after 'if', and 'tonight' is not past.",
        },
        {
          q: "If you feel nervous before a test, ______ a few deep breaths.",
          options: ["you took", "taking", "take", "to take"],
          answer: 2,
          why: "The main clause gives advice, so we use an imperative (the base verb): 'take a few deep breaths'.",
        },
        {
          q: "My brother ______ wear glasses when he reads, because his eyes are weak.",
          options: ["have to", "has to", "must to", "should to"],
          answer: 1,
          why: "With he, she or it we use 'has to'. 'Must' and 'should' are never followed by 'to'.",
        },
        {
          q: "Noah: \"I've had a sore throat for three days.\" – Mia: \"______\"",
          options: ["Congratulations!", "Yes, I agree with you.", "No, thanks. I'm fine.", "You should see a doctor."],
          answer: 3,
          why: "Noah describes a health problem, so the best reply gives advice with 'should'.",
        },
        {
          q: "Don't give up. Try to stay ______: if you believe you can do well, you usually will.",
          options: ["optimism", "optimist", "optimistic", "optimistically"],
          answer: 2,
          why: "After 'stay' we need an adjective: 'stay optimistic'. 'Optimism' and 'optimist' are nouns; 'optimistically' is an adverb.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "It isn't necessary for you to bring any food to the picnic.",
          options: [
            "You don't have to bring any food to the picnic.",
            "You mustn't bring any food to the picnic.",
            "You should bring some food to the picnic.",
            "You have to bring a little food to the picnic.",
          ],
          answer: 0,
          why: "'Not necessary' = 'don't have to'. 'Mustn't' means it is not allowed, which changes the meaning.",
        },
        {
          q: "Hurry up, or you'll miss the start of the match.",
          options: [
            "If you hurry up, you'll miss the start of the match.",
            "If you don't hurry up, you'll miss the start of the match.",
            "If you don't hurry up, you won't miss the start of the match.",
            "If you will hurry up, you won't miss the start of the match.",
          ],
          answer: 1,
          why: "'Do this, or …' means 'If you don't do this, …'. The last option is wrong because 'will' cannot follow 'if' here.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "SPORTS HALL: \"TRAINERS MUST BE WORN. NO OUTDOOR SHOES.\"",
          options: [
            "You can wear any shoes in the sports hall.",
            "Trainers are sold in the sports hall.",
            "You don't have to wear shoes in the sports hall.",
            "You must change into trainers before you go into the sports hall.",
          ],
          answer: 3,
          why: "'Must be worn' is a rule: trainers are necessary, and outdoor shoes are not allowed.",
        },
        {
          q: "NOTICE: \"School nurse: open 12.00–1.30 every day. No appointment needed. If you feel unwell during lessons, tell your teacher first.\"",
          options: [
            "Students can visit the nurse at lunchtime without booking.",
            "Students must book before they visit the nurse.",
            "Students should go straight to the nurse without telling their teacher.",
            "The nurse's room is closed at lunchtime.",
          ],
          answer: 0,
          why: "'No appointment needed' means students don't have to book, and the room is open from 12.00 to 1.30, at lunchtime.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice E: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "If / you / feel / dizzy, / sit / down / and / drink / some / water.",
          options: [
            "If you will feel dizzy, sit down and drink some water.",
            "If you feel dizzy, you sat down and drink some water.",
            "If you feel dizzy, sit down and drink some water.",
            "If you feel dizzy, to sit down and drink some water.",
          ],
          answer: 2,
          why: "If + present simple (you feel), then an imperative with the base verbs (sit down and drink). No 'will' after 'if' and no 'to' before an imperative.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice F: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        title: "Calm before the test",
        paras: [
          "Many teenagers find it hard to relax in the days before an important test. ______ For example, a short walk, a chat with a friend or ten minutes of quiet music can calm your mind. If you try one of these ideas tonight, you may sleep better too.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "Tests usually take place in the school hall.",
            "However, there are simple ways to reduce stress.",
            "Therefore, you mustn't study at all before a test.",
            "Most schools have a large sports field.",
          ],
          answer: 1,
          why: "'However' links the problem (it is hard to relax) to the solution, and the next sentence gives examples of these simple ways.",
        },
      ],
    },
  ],

  vnTip:
    "Câu hoàn thành có \"If\": nhìn vế If trước. Vế If dùng hiện tại đơn, không bao giờ dùng will. Vế chính là kết quả thì dùng will/won't/can + V; là lời khuyên hay yêu cầu thì dùng câu mệnh lệnh (V nguyên mẫu, Don't + V). Với biển báo, gạch chân các từ khóa MUST, NO, NOT ALLOWED, NEEDED rồi chọn đáp án cùng nghĩa (must, mustn't, don't have to).",
};
