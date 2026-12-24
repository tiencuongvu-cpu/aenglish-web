/** Grade 10 Entrance English, Unit 3, "Healthy living for teens". Original material for the Hà Nội Grade 10 entrance exam course. */
import type { CourseUnit } from "../types";

export const G9_03: CourseUnit = {
  level: "G9",
  no: 3,
  code: "G9-03",
  title: "Healthy living for teens",
  theme: "Health",
  topic: "health",
  ielts: "Notice completion · Responses: advice and agreeing · Sentence completion: modals",
  goals: [
    "read a health leaflet for teenagers and find the key information",
    "use should, must, have to, mustn't and don't have to for advice, rules and things that are not necessary",
    "use quantifiers (a lot of, a few, a little, too much, enough) to talk about food and habits",
    "understand a conversation with a school nurse and note her advice",
    "say words with silent letters correctly (honest, knee, write, climb, listen)",
    "ask for and give advice, agree politely, and write an advice email and an opinion paragraph",
  ],

  warmup: {
    intro: "Work with a partner. Think about yesterday: what you ate, how long you slept and how much you moved.",
    questions: [
      "How many hours do you usually sleep on a school night?",
      "What is your favourite healthy food, and which unhealthy food is hard for you to give up?",
      "What do you do when you feel worried before a test?",
    ],
  },

  reading: {
    title: "Feel good, study well: a health guide for teens",
    lead: "This leaflet was written by the health team at Riverside High School for students in Years 9 and 10.",
    paras: [
      "Your body and brain are changing fast at your age, so what you do every day really matters. You don't have to follow a strict plan or buy expensive sports clothes to be healthy. A few small habits, done every day, can make a big difference to your energy, your mood and your marks.",
      "Eat well. Your body needs a lot of fruit and vegetables, some protein and enough water. Try to eat a little of everything rather than too much of one thing. You should never skip breakfast: students who eat in the morning concentrate better in class. Fizzy drinks and crisps are fine as a treat, but they contain too much sugar and salt for every day.",
      "Sleep more. Teenagers need eight to ten hours of sleep a night, but many get only six or seven. Screens are a big reason. You should switch off your phone at least an hour before bed, because its light tells your brain that it is still daytime. If you can't fall asleep, don't lie in bed checking messages. Get up, read a few pages of a book, and try again.",
      "Move every day. Doctors say that young people should be active for at least sixty minutes a day. That does not have to mean a gym. Walking to school, dancing in your room or climbing the stairs all count. In PE lessons you must wear trainers, and you mustn't run on the wet floor of the sports hall.",
      "Deal with stress. Exams, homework and friendships can all cause stress. It is normal to feel worried sometimes, but you shouldn't keep your worries to yourself. Be honest about how you feel and listen to your body. Talk to a friend, a parent or the school nurse. The nurse's room is open every lunchtime, and you don't have to make an appointment.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Exam-style reading questions",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          {
            q: "What is the main purpose of the leaflet?",
            options: [
              "to give students simple advice on staying healthy",
              "to sell sports clothes to students",
              "to explain the school's exam timetable",
              "to tell students how to make an appointment with a doctor",
            ],
            answer: 0,
          },
          {
            q: "According to the leaflet, why should students switch off their phones before bed?",
            options: [
              "Phones use too much electricity at night.",
              "Messages from friends cause stress.",
              "The light from the screen tells the brain that it is still daytime.",
              "Parents do not allow phones in the bedroom.",
            ],
            answer: 2,
          },
          {
            q: "The word 'its' in paragraph C refers to ______.",
            options: ["the brain", "the bed", "the book", "the phone"],
            answer: 3,
          },
          {
            q: "The word 'skip' in paragraph B is closest in meaning to ______.",
            options: ["jump over", "not have", "cook quickly", "enjoy"],
            answer: 1,
          },
        ],
      },
      {
        kind: "tfng",
        title: "True or false",
        instruction: "Read the leaflet again. Write TRUE or FALSE.",
        items: [
          { q: "You need expensive sports clothes to be healthy.", answer: "FALSE" },
          { q: "Students who eat breakfast concentrate better in class.", answer: "TRUE" },
          { q: "Many teenagers sleep less than they need.", answer: "TRUE" },
          { q: "Students may run on the wet floor of the sports hall if they wear trainers.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete the sentences with words from the leaflet. Use no more than three words for each gap.",
        items: [
          "Teenagers need [[eight to ten]] hours of sleep a night.",
          "Young people should be active for at least [[sixty minutes|60 minutes]] a day.",
          "If you can't fall asleep, get up and read a few pages of a [[book]].",
          "The nurse's room is open every [[lunchtime]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["habit", "noun", "something you do often, almost without thinking", "Reading for ten minutes before bed is a good habit."],
      ["concentrate", "verb", "give all your attention to something", "I can't concentrate on my homework when the TV is on."],
      ["skip", "verb", "not do or not have something that you usually do", "Don't skip lunch, even on busy days."],
      ["protein", "noun", "a substance in food such as fish, eggs, meat and beans that helps your body grow", "Beans and eggs are cheap sources of protein."],
      ["treat", "noun", "something special that you enjoy but do not have often", "We have ice cream as a treat on Sunday afternoons."],
      ["active", "adj", "moving around and doing things; doing exercise", "My grandma stays active by working in her garden every day."],
      ["stress", "noun", "a feeling of worry because of problems or too much work", "Too much homework can cause stress."],
      ["appointment", "noun", "a time that you arrange to see someone, for example a doctor or a dentist", "I've got an appointment with the dentist at four o'clock."],
      ["headache", "noun", "a pain in your head", "Looking at a screen for hours gives me a headache."],
      ["deadline", "noun", "the time or day by which you must finish something", "The deadline for the science project is next Monday."],
      ["revise", "verb", "study again what you have learned, before a test", "I usually revise for maths tests with a friend."],
      ["reduce", "verb", "make something smaller or less", "Cycling to school helps to reduce traffic."],
      ["take a break", "phrase", "stop working for a short time to rest", "Let's take a break and get some fresh air."],
    ],
    vn: "\"Skip breakfast\" = bỏ bữa sáng (không nói \"pass breakfast\"). \"Stress\" thường là danh từ không đếm được: \"a lot of stress\", không nói \"many stresses\". \"Appointment\" là lịch hẹn với bác sĩ, nha sĩ…, khác \"date\".",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "I always feel sleepy in class when I [[skip]] breakfast.",
          "Fish, eggs and beans are full of [[protein]].",
          "The [[deadline]] for our history project is next Friday.",
          "You don't need an [[appointment]] to see the school nurse.",
          "Please turn the music down. I can't [[concentrate]].",
          "We usually have chocolate cake as a [[treat]] on birthdays.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocations and word forms",
        instruction: "Choose the best answer.",
        items: [
          { q: "You should ______ a break every forty minutes.", options: ["take", "make", "do", "give"], answer: 0 },
          { q: "Try to ______ to bed earlier on school nights.", options: ["sleep", "go", "lie", "rest"], answer: 1 },
          { q: "Many students feel ______ before important exams.", options: ["stress", "stressful", "stressed", "stressing"], answer: 2 },
          { q: "Regular exercise is good for your ______.", options: ["healthy", "health", "healthily", "unhealthy"], answer: 1 },
          { q: "Swimming is a very ______ sport: you use almost every part of your body.", options: ["act", "action", "active", "actively"], answer: 2 },
          { q: "I've ______ a bad headache since this morning.", options: ["had", "made", "done", "taken"], answer: 0 },
        ],
      },
    ],
  },

  grammar: {
    title: "Modal verbs (should, must, have to, mustn't, don't have to) and quantifiers",
    notice:
      "Find these sentences in the leaflet. Which one gives advice? Which one is a school rule? Which one says that something is not necessary? You should switch off your phone at least an hour before bed. / In PE lessons you must wear trainers. / You don't have to make an appointment. Then find four quantifiers (words like a lot of) before food words in paragraph B.",
    rules: [
      ["should / shouldn't + infinitive: advice", "You should switch off your phone at least an hour before bed.", "Say what is a good or a bad idea. Ask for advice with Should I …? or What should I do?"],
      ["must + infinitive: rules and strong obligation", "In PE lessons you must wear trainers.", "Rules, signs and things the speaker feels are really necessary."],
      ["have to / has to + infinitive: obligation from outside", "I have to finish my history project too.", "Something is necessary because of a rule or a situation. Past: had to. Questions: Do you have to …?"],
      ["mustn't and don't have to", "you mustn't run on the wet floor / you don't have to make an appointment", "mustn't = it is not allowed; don't have to = it is not necessary, so you can choose."],
      ["Quantifiers", "a lot of fruit and vegetables, some protein and enough water", "Countable nouns: many, a few, few, How many …? Uncountable nouns: much, a little, little, How much …? Both: a lot of, some, any, enough. too much / too many = more than is good."],
    ],
    signals: {
      head: ["countable nouns (eggs, hours, glasses)", "uncountable nouns (sugar, water, sleep)"],
      rows: [
        ["many, a few, few, How many …?", "much, a little, little, How much …?"],
        ["a lot of, some, any, enough, too many", "a lot of, some, any, enough, too much"],
      ],
    },
    vn: "\"Mustn't\" = cấm, không được làm; \"don't have to\" = không cần, không bắt buộc. Đây là bẫy rất hay gặp ở dạng câu đồng nghĩa. \"A few / a little\" = một ít (đủ dùng), còn \"few / little\" = rất ít (gần như không có).",
    trap: [
      { wrong: "You should to sleep more.", right: "You should sleep more.", why: "After should and must, use the infinitive without to." },
      { wrong: "He don't have to come early.", right: "He doesn't have to come early.", why: "Have to works like a normal verb: he has to, he doesn't have to." },
      { wrong: "There are too much students in the canteen.", right: "There are too many students in the canteen.", why: "Students is a countable noun, so use many or too many, not much." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "You look tired. You ______ go to bed earlier.", options: ["should", "mustn't", "don't have to", "has to"], answer: 0 },
          { q: "Students ______ use phones during exams. It's against the rules.", options: ["don't have to", "mustn't", "should", "have to"], answer: 1 },
          { q: "Tomorrow is Saturday, so I ______ get up early.", options: ["mustn't", "must", "don't have to", "should"], answer: 2 },
          { q: "How ______ water do you drink every day?", options: ["many", "few", "much", "lot"], answer: 2 },
          { q: "There are only ______ apples left. Let's buy some more.", options: ["a few", "a little", "much", "a lot"], answer: 0 },
          { q: "My brother ______ wear glasses when he reads.", options: ["have to", "has to", "must to", "should to"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Advice, rules or not necessary?",
        instruction: "Complete with should, shouldn't, must, mustn't, have to, has to or don't have to.",
        items: [
          "You [[mustn't|must not]] swim in the lake. The sign says \"No swimming\".",
          "It's a free event, so you [[don't have to|do not have to]] pay.",
          "Ella [[has to|must]] take her medicine twice a day. The doctor told her.",
          "I think you [[shouldn't|should not]] eat so many crisps. They're bad for your teeth.",
          "In the science lab, students [[must|have to]] wear safety glasses. It's a school rule.",
          "I think you [[should]] talk to the school nurse about your headaches.",
        ],
      },
      {
        kind: "gaps",
        title: "C. Quantifiers",
        instruction: "Complete with many, much, a few, a little, too much or too many.",
        items: [
          "There is [[too much]] sugar in this drink. Twelve spoonfuls!",
          "How [[many]] hours do you sleep on school nights?",
          "Add [[a little]] salt to the soup, not a lot.",
          "I've got [[a few]] friends who play badminton, so we play together on Sundays.",
        ],
      },
      {
        kind: "open",
        title: "D. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same. Use the word in brackets.",
        items: [
          { q: "It isn't necessary to bring your own racket. (have)", answer: "You don't have to bring your own racket." },
          { q: "Running in the corridor is not allowed. (mustn't)", answer: "You mustn't run in the corridor." },
          { q: "It's a good idea to drink more water. (should)", answer: "You should drink more water." },
          { q: "The school rules say students need to wear trainers in PE. (have)", answer: "Students have to wear trainers in PE." },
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
      ["Mia", "I've had a headache every afternoon this week, and I feel tired all the time."],
      ["Ms Harper", "I'm sorry to hear that. Let's think about your habits. How much sleep are you getting?"],
      ["Mia", "Not much, to be honest. I've got three exams next week, so I'm revising until about one o'clock in the morning."],
      ["Ms Harper", "That's far too late. Your brain needs sleep to remember what you've learned. You should go to bed by half past ten, even before exams."],
      ["Mia", "But I have to finish my history project too. The deadline is on Friday."],
      ["Ms Harper", "Then make a plan. Do a little every day, and take a short break every forty minutes. What about water? How many glasses do you drink?"],
      ["Mia", "Only a few. I usually have an energy drink instead. It helps me stay awake."],
      ["Ms Harper", "Hmm. Energy drinks have a lot of sugar and caffeine. You mustn't have them at night, and honestly, you don't need them at all. Try to drink six to eight glasses of water a day."],
      ["Mia", "OK, that makes sense. And should I stop playing badminton until the exams are over?"],
      ["Ms Harper", "No, you shouldn't stop. Exercise is one of the best ways to reduce stress. Even a twenty-minute walk helps."],
      ["Mia", "I agree. I always feel calmer after a match."],
      ["Ms Harper", "Exactly. If the headaches don't stop in a week, you must see your doctor. And you can come back here any lunchtime. You don't have to book."],
      ["Mia", "Thanks, Ms Harper. I'll try all of that."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why does Mia go to see the nurse?", options: ["She hurt her knee in a badminton match.", "She has headaches and feels tired.", "She wants help with her history project."], answer: 1 },
          { q: "What does Ms Harper say about energy drinks?", options: ["Mia should drink them only before exams.", "They are better than water for studying.", "Mia doesn't need them and mustn't have them at night."], answer: 2 },
          { q: "What does Ms Harper think about badminton?", options: ["Mia should continue, because exercise reduces stress.", "Mia should stop until the exams are over.", "Mia should play only at the weekend."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "Note completion",
        instruction: "Listen again. Complete the notes. Write NO MORE THAN THREE WORDS for each answer.",
        items: [
          "Mia revises until about [[one o'clock]] in the morning.",
          "Deadline for the history project: [[Friday]]",
          "Take a short break every [[forty minutes|40 minutes]].",
          "Drink [[six to eight]] glasses of water a day.",
          "Even a [[twenty-minute|20-minute]] walk helps.",
        ],
      },
    ],
  },

  pron: {
    title: "Silent letters",
    explain: [
      "Some letters are written but not said. Silent letters are common in short, everyday words.",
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
    vn: "Người học hay đọc cả chữ câm: \"k-nee\", \"lis-ten\", \"clim-b\". Khi học từ mới, hãy gạch chân chữ câm và tra phiên âm. Trong đề thi, câu phát âm có thể so sánh chữ câm với chữ được đọc (knee / kettle).",
    practice: [
      {
        kind: "choice",
        title: "A. Exam practice: silent letters",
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
      "What do you do when you feel stressed?",
    ],
    card: {
      cue: "Talk for one minute about a healthy habit you have or would like to have.",
      points: ["what the habit is", "how often you do it and how you started", "what advice you would give a friend who wants to try it"],
      explain: "and explain how this habit helps your body or your mind.",
    },
    notes: [
      "habit: walk to school, about 25 minutes every morning",
      "started: Year 8, doctor said I should be more active",
      "now: more energy in class, sleep better, chat with friends",
      "advice: start small, you don't have to walk far at first",
      "why: fresh air clears my head, less stressed",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to talk about a healthy habit I have, which is walking to school. I walk for about twenty-five minutes every morning, even when it's cold. I started in Year 8, because I didn't do much exercise and my doctor said I should be more active. At first it was hard, but now I really enjoy it. I have more energy in class, and I sleep better at night. I also chat with a few friends on the way, so it's fun. If a friend wants to try it, I'd say: start small. You don't have to walk far at first. Just walk part of the way. For me, the best thing is the fresh air. It clears my head, so I feel less stressed before lessons.",
    },
    part3: [
      "Why do many teenagers not get enough sleep?",
      "Should schools stop selling fizzy drinks and crisps? Why or why not?",
      "Who should teach young people about health: parents, schools or doctors?",
    ],
    phrases: [
      "What should I do about …?",
      "You should … / You shouldn't …",
      "Why don't you …?",
      "It's a good idea to …",
      "I agree. / That's a good idea.",
      "I'm not sure about that, because …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email giving advice",
        task: 2,
        prompt:
          "Your English friend Daniel has written to you: 'I've got exams next month, and I'm so stressed. I can't sleep, and I eat junk food all the time. What should I do?' Write an email to Daniel. Give advice about sleep, food and stress.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Show that you understand", develop: ["Thanks for your email.", "I'm sorry you're feeling so stressed."] },
          { role: "Sleep", idea: "Advice with should and shouldn't", develop: ["You should …", "You shouldn't … before bed."] },
          { role: "Food and exercise", idea: "Quantifiers and don't have to", develop: ["Try to eat less …", "You don't have to …, but …"] },
          { role: "Close", idea: "One last tip, encourage and sign off", develop: ["Finally, …", "I'm sure you'll do well.", "Take care,"] },
        ],
        model:
          "Hi Daniel,\n\nThanks for your email. I'm sorry you're feeling so stressed. Exams are hard for everyone, but here are a few ideas.\n\nFirst, sleep is really important. You should go to bed at the same time every night, and you shouldn't look at your phone for an hour before bed. Your brain needs rest to remember things.\n\nNext, try to eat less junk food. Have some fruit or nuts when you're hungry, and drink a lot of water. You don't have to join a gym, but a short walk every day will help you relax.\n\nFinally, make a timetable and take a break every forty minutes.\n\nI'm sure you'll do well. Good luck!\n\nTake care,\nOlivia",
        trap: "After should and shouldn't, use the infinitive without to: 'You should go to bed', not 'You should to go to bed'. Use don't have to for something that is not necessary, not mustn't.",
      },
      {
        label: "Writing B · Opinion paragraph",
        task: 2,
        prompt:
          "Some people say that schools should not sell fizzy drinks, sweets or crisps. Do you agree? Write a paragraph for your school's health page. Give your opinion, with reasons and examples.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Your opinion", develop: ["In my opinion, schools should …"] },
          { role: "Reason 1", idea: "Health, with an example", develop: ["too much sugar and salt", "For example, one can of cola …"] },
          { role: "Reason 2", idea: "Studying", develop: ["After a sugary drink, …", "Instead, canteens should offer …"] },
          { role: "Conclusion", idea: "Be fair, then repeat your view", develop: ["Of course, students don't have to give up treats completely.", "However, a school must …"] },
        ],
        model:
          "In my opinion, schools should not sell fizzy drinks, sweets or crisps. First, these snacks contain too much sugar and salt, and many students already eat a lot of them at home. For example, one can of cola contains about seven teaspoons of sugar. Second, healthy food helps students study well. After a sugary drink, you feel full of energy for a few minutes, but then you feel tired and cannot concentrate. Instead, school canteens should offer fruit, yoghurt and sandwiches at low prices. Of course, students don't have to give up treats completely. They can enjoy them at the weekend. However, a school must set a good example, so it should help young people make healthy choices every day.",
        trap: "Do not write 'Students mustn't eat sweets' when you mean it is not a good idea: use shouldn't for advice and mustn't only for rules.",
      },
    ],
  },

  study: {
    grammar: [
      ["should: advice", "You should switch off your phone at least an hour before bed", "say what is a good idea"],
      ["must and mustn't: rules", "In PE lessons you must wear trainers, and you mustn't run on the wet floor of the sports hall", "must = it is necessary; mustn't = it is not allowed"],
      ["don't have to: not necessary", "you don't have to make an appointment", "you can choose; it is not a rule"],
      ["quantifiers", "Your body needs a lot of fruit and vegetables, some protein and enough water", "a lot of / some / enough go with countable and uncountable nouns"],
    ],
    vocab: [
      ["skip", "not do or not have something you usually do"],
      ["concentrate", "give all your attention to something"],
      ["treat", "something special that you do not have often"],
      ["active", "moving around and doing exercise"],
      ["deadline", "the day by which you must finish something"],
      ["take a break", "stop working for a short time to rest"],
    ],
    phrases: ["skip breakfast", "eat a little of everything", "as a treat", "switch off your phone", "fall asleep", "be active", "take a short break", "make an appointment"],
    sentences: [
      "A few small habits, done every day, can make a big difference to your energy, your mood and your marks.",
      "Your brain needs sleep to remember what you've learned.",
      "Exercise is one of the best ways to reduce stress.",
    ],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "You ______ wear a helmet when you ride a motorbike. It's the law.",
          options: ["must", "don't have to", "shouldn't", "needn't to"],
          answer: 0,
          why: "A law is a strong obligation, so we use 'must'. 'Needn't' is never followed by 'to'.",
        },
        {
          q: "The museum is free, so visitors ______ buy a ticket.",
          options: ["mustn't", "don't have to", "have to", "should"],
          answer: 1,
          why: "'Don't have to' means it is not necessary. 'Mustn't' would mean buying a ticket is not allowed.",
        },
        {
          q: "My little sister ______ go to bed at nine o'clock on school nights.",
          options: ["have to", "must to", "has to", "should to"],
          answer: 2,
          why: "With he, she or it we use 'has to'. 'Must' and 'should' are never followed by 'to'.",
        },
        {
          q: "Don't put ______ salt on your chips. It's bad for your heart.",
          options: ["too many", "a few", "many", "too much"],
          answer: 3,
          why: "'Salt' is uncountable, so we use 'too much', not 'too many'.",
        },
        {
          q: "I only have ______ minutes for lunch today, so I'll just have a sandwich.",
          options: ["a few", "a little", "much", "little of"],
          answer: 0,
          why: "'Minutes' is a plural countable noun, so we use 'a few'. 'A little' goes with uncountable nouns.",
        },
        {
          q: "Noah: \"I've had a sore throat for three days.\" – Mia: \"______\"",
          options: ["No, thanks. I'm fine.", "Yes, I agree with you.", "Congratulations!", "You should see a doctor."],
          answer: 3,
          why: "Noah describes a health problem, so the best reply gives advice with 'should'.",
        },
        {
          q: "Olivia: \"I think we should walk to school instead of taking the bus.\" – Leo: \"______\"",
          options: ["You're welcome.", "That's a great idea. Let's do it!", "I'm sorry to hear that.", "Never mind."],
          answer: 1,
          why: "Olivia makes a suggestion, so Leo agrees with 'That's a great idea'. The other replies answer thanks, bad news or an apology.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        {
          q: "",
          options: ["^^k^^nowledge", "^^k^^nit", "^^k^^ind", "^^k^^neel"],
          answer: 2,
          why: "The k in 'kind' is pronounced /k/; before n, as in knowledge, knit and kneel, the k is silent.",
        },
        {
          q: "",
          options: ["clim^^b^^ing", "plum^^b^^er", "lam^^b^^", "mem^^b^^er"],
          answer: 3,
          why: "The b in 'member' is pronounced /b/; in climbing, plumber and lamb the b after m is silent.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "Students / not / have to / wear / school uniform / on / sports day.",
          options: [
            "Students don't have to wear school uniform on sports day.",
            "Students haven't to wear school uniform on sports day.",
            "Students don't have wear school uniform on sports day.",
            "Students doesn't have to wearing school uniform on sports day.",
          ],
          answer: 0,
          why: "The negative of 'have to' is 'don't have to' + infinitive: don't have to wear.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "It isn't necessary for you to bring any food to the picnic.",
          options: [
            "You mustn't bring any food to the picnic.",
            "You don't have to bring any food to the picnic.",
            "You should bring some food to the picnic.",
            "You have to bring a little food to the picnic.",
          ],
          answer: 1,
          why: "'Not necessary' = 'don't have to'. 'Mustn't' means it is not allowed, which changes the meaning.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice E: Notice completion",
      instruction: "Read the notice and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Healthy Week at Riverside High School",
        paras: [
          "Healthy Week starts (12) ______ Monday 12 May! Every morning, the canteen will serve a free healthy breakfast from 7.15 to 7.45. On Wednesday afternoon, there will be (13) ______ talk about sleep and stress by Dr Grace Bennett in the main hall.",
          "Would you like to (14) ______ part in the five-kilometre fun run on Friday? Sign up at the sports office before Thursday lunchtime. You don't have to be fast, but you must bring trainers and a water bottle.",
          "Please don't give (15) ______ if the run feels hard. Walk for a while and then keep going. Everyone who finishes will get a certificate!",
        ],
      },
      items: [
        { q: "", options: ["in", "at", "on", "for"], answer: 2, why: "We use 'on' with days and dates: on Monday 12 May." },
        { q: "", options: ["a", "an", "the", "some"], answer: 0, why: "'Talk' is a singular countable noun mentioned for the first time, and it starts with a consonant sound, so we use 'a'." },
        { q: "", options: ["make", "do", "have", "take"], answer: 3, why: "The fixed phrase is 'take part in', meaning join an activity." },
        { q: "", options: ["off", "up", "out", "away"], answer: 1, why: "'Give up' means stop trying to do something." },
      ],
    },
  ],

  vnTip:
    "Với dạng điền vào thông báo (notice), hãy đọc cả câu có chỗ trống và câu ngay sau đó. Nhiều đáp án là cụm cố định: on + thứ/ngày (on Monday), take part in, give up, sign up. Ghi các cụm này vào sổ từ theo từng giới từ để ôn trước kỳ thi.",
};
