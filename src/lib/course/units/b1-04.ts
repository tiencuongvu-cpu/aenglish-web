/** B1 Unit 4, "Healthy habits". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B1_04: CourseUnit = {
  level: "B1",
  no: 4,
  code: "B1-04",
  title: "Healthy habits",
  theme: "Health",
  topic: "health",
  ielts: "Writing Task 2: an introduction to the opinion essay",
  goals: [
    "read an article about changing your habits and find specific information",
    "give advice and talk about what is necessary with should, ought to, have to and need to",
    "understand a health podcast for students and complete notes",
    "stress the important words in a sentence and keep the small words weak",
    "talk about a healthy habit for one to two minutes",
    "write an email giving advice and a short IELTS opinion essay",
  ],

  warmup: {
    intro: "Work with a partner. Think about your own day: how you sleep, eat and move.",
    questions: [
      "What is one healthy thing you do every day?",
      "What is one unhealthy habit you would like to stop?",
      "Is it easy or difficult to change a habit? Why?",
    ],
  },

  reading: {
    title: "Small steps to a healthier life",
    lead: "Office worker Dylan Turner felt tired all the time. He didn't join an expensive programme or start a strict diet. Instead, he changed one small habit at a time.",
    paras: [
      "Two years ago, Dylan was thirty-two and always tired. He worked at a computer for ten hours a day, ate lunch at his desk and drank four or five cups of iced coffee to stay awake. In the evening, he usually lay on the sofa and looked at his phone until one or two in the morning. \"I wasn't ill,\" he says, \"but I didn't feel well either. I knew I had to do something.\"",
      "At first, he tried to change everything at once. He bought expensive running shoes, joined a gym and stopped eating rice. After ten days, he gave up. \"That's a very common mistake,\" says Dr Hannah Smith, a family doctor in Hà Nội. \"People think they need to change their whole life in a week. They don't. You should start with one small habit and keep it for a month before you add another one.\"",
      "Dylan decided to start with sleep. His doctor told him that adults ought to get seven to nine hours a night, and that screens before bed can make it harder to fall asleep. So he made one simple rule: no phone in the bedroom. He bought an old-fashioned alarm clock and left his phone in the kitchen to charge. \"The first week was strange,\" he admits. \"But soon I was falling asleep before eleven, and I woke up with much more energy.\"",
      "Next, he looked at how much he moved. His job is not going to change: he has to sit at a desk for most of the day. However, Dr Smith explains that you don't have to go to a gym to be active. Now Dylan gets off the bus two stops early and walks the last kilometre to his office. Every hour, he stands up, stretches and fills his water bottle. \"Small movements add up,\" says Dr Smith.",
      "Food came third. Dylan did not stop eating rice, and he still enjoys a bowl of phở with his colleagues. But he has cut down on sugary drinks, and he brings fruit to work instead of buying snacks. \"You don't need to avoid your favourite food,\" says Dr Smith. \"You just need to eat a little less of the unhealthy things and a little more of the healthy ones.\"",
      "Two years later, Dylan feels like a different person. He sleeps well, he hasn't had a cold for over a year, and last month he climbed Fansipan with his friends. His advice to others is simple. \"Don't try to be perfect. Choose one habit, and do it every day. When it feels easy, choose the next one.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "What was Dylan's problem two years ago?", options: ["He was seriously ill.", "He lost his job.", "He felt tired all the time."], answer: 2 },
          { q: "Why did Dylan's first plan fail?", options: ["He tried to change too many things at once.", "The gym was too far from his home.", "His doctor told him to stop."], answer: 0 },
          { q: "What is Dr Smith's main advice?", options: ["Join a gym as soon as possible.", "Change one small habit at a time.", "Stop eating rice and sugar."], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Dylan used to drink several cups of coffee a day.", answer: "TRUE" },
          { q: "Dylan's gym was close to his office.", answer: "NOT GIVEN" },
          { q: "Dylan now keeps his phone in the bedroom at night.", answer: "FALSE" },
          { q: "Dr Smith says that people must go to a gym to be active.", answer: "FALSE" },
          { q: "Dylan now takes fruit to work.", answer: "TRUE" },
        ],
      },
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
        instruction: "Choose the correct heading for paragraphs B, C and E from the list of headings. There are more headings than paragraphs.",
        headings: [
          "Too much, too fast",
          "Why doctors work long hours",
          "A better night",
          "Exercise without a gym",
          "Eating a little better, not perfectly",
          "A new job, a new life",
        ],
        items: [
          { para: "Paragraph B", answer: 0 },
          { para: "Paragraph C", answer: 2 },
          { para: "Paragraph E", answer: 4 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "Two years ago, Dylan worked at a computer for [[ten hours|10 hours]] a day.",
          "Dr Smith says you should keep a new habit for a [[month]] before you add another one.",
          "Dylan bought an old-fashioned [[alarm clock]], so he didn't need his phone in the bedroom.",
          "He now walks the last [[kilometre]] to his office.",
          "He has cut down on [[sugary drinks]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["stay awake", "phrase", "not fall asleep", "I drank green tea to stay awake during the long meeting."],
      ["give up", "phrasal verb", "stop trying to do something", "The exercise was difficult, but she didn't give up."],
      ["common", "adj", "happening often; usual", "Headaches are common among students in exam time."],
      ["fall asleep", "phrase", "start sleeping", "The baby fell asleep in the car."],
      ["energy", "noun", "the strength to be active and do things", "Breakfast gives me energy for the whole morning."],
      ["stretch", "verb", "make your arms, legs or body long to relax your muscles", "Stretch your legs after a long bus journey."],
      ["add up", "phrasal verb", "become a large amount when small amounts come together", "Saving a little every day soon adds up."],
      ["cut down on", "phrasal verb", "eat, drink or do less of something", "My dad is trying to cut down on salt."],
      ["avoid", "verb", "stay away from something; try not to do something", "Try to avoid busy roads when you go cycling."],
      ["snack", "noun", "a small amount of food that you eat between meals", "I usually have a banana as a snack."],
      ["habit", "noun", "something you do often, usually without thinking", "Biting your nails is a bad habit."],
      ["advice", "noun (uncountable)", "an opinion about what someone should do", "My teacher gave me some good advice about my essay."],
    ],
    vn: "\"advice\" là danh từ không đếm được: nói \"some advice\" hoặc \"a piece of advice\", không nói \"an advice\" hay \"advices\". Động từ là \"advise\", đọc /ədˈvaɪz/ (âm cuối /z/).",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "I was so tired that I [[fell asleep]] on the bus.",
          "My doctor told me to [[cut down on]] salt and fried food.",
          "Learning a language is hard, but don't [[give up]]!",
          "Ten minutes of exercise a day doesn't sound like much, but it soon [[adds up]].",
          "Try to [[avoid]] eating late at night.",
          "Can I ask you for some [[advice]] about my exam?",
        ],
      },
    ],
  },

  grammar: {
    title: "Advice and obligation: should, ought to, have to, need to",
    notice:
      "Find these sentences in the text. Which ones give advice? Which ones say something is necessary? Which ones say something is NOT necessary? You should start with one small habit. / Adults ought to get seven to nine hours a night. / He has to sit at a desk for most of the day. / You don't have to go to a gym to be active. / You don't need to avoid your favourite food.",
    rules: [
      ["should / shouldn't + infinitive", "You should start with one small habit.", "Advice: it is a good idea (or a bad idea). The same form for every person: he should, not he shoulds."],
      ["ought to + infinitive", "adults ought to get seven to nine hours a night", "Advice, with the same meaning as should but a little more formal. Keep to after ought."],
      ["have to / has to + infinitive", "he has to sit at a desk for most of the day", "It is necessary, often because of a rule or a situation. Past: had to."],
      ["need to + infinitive", "You just need to eat a little less of the unhealthy things.", "It is necessary to do this to get a result."],
      ["don't have to / don't need to", "you don't have to go to a gym to be active", "It is NOT necessary. You can do it if you want, but you are free to choose."],
    ],
    signals: {
      head: ["Meaning", "Use"],
      rows: [
        ["It's a good idea.", "should, ought to"],
        ["It's a bad idea.", "shouldn't"],
        ["It's necessary.", "have to, need to, must"],
        ["It isn't necessary.", "don't have to, don't need to"],
        ["It isn't allowed.", "mustn't, can't"],
      ],
    },
    vn: "\"Phải\" có thể là have to hoặc must, nhưng \"không phải\" (không cần) là don't have to, KHÔNG phải mustn't (không được phép). \"Nên\" là should: sau should không có \"to\", nhưng sau ought thì phải có \"to\".",
    trap: [
      { wrong: "You should to drink more water.", right: "You should drink more water.", why: "After should, use the infinitive without to. (ought to is different: it keeps to.)" },
      { wrong: "She have to take this medicine twice a day.", right: "She has to take this medicine twice a day.", why: "With he, she and it, use has to." },
      { wrong: "You mustn't come to the gym every day. Three times a week is enough.", right: "You don't have to come to the gym every day. Three times a week is enough.", why: "mustn't means it is not allowed. don't have to means it is not necessary." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "You look tired. You ___ go to bed earlier.", options: ["should", "don't have to"], answer: 0 },
          { q: "At my school, all students ___ wear a uniform.", options: ["ought", "have to"], answer: 1 },
          { q: "It's a holiday tomorrow, so I ___ get up early.", options: ["don't have to", "mustn't"], answer: 0 },
          { q: "You ___ eat so many sweets. They're bad for your teeth.", options: ["don't need", "shouldn't"], answer: 1 },
          { q: "Doctors say we ___ to drink plenty of water in hot weather.", options: ["ought", "should"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the sentences",
        instruction: "Complete each sentence with the correct form of should, ought to, have to or need to. Sometimes more than one answer is possible.",
        items: [
          "My brother is a nurse, so he often [[has to]] work at night.",
          "That cough sounds bad. I think you [[should|ought to]] see a doctor.",
          "Last year, my father [[had to]] stop playing football because of his knee.",
          "We've got plenty of rice, so you don't [[need to|have to]] buy any.",
          "[[Does]] your sister have to work on Saturdays?",
        ],
      },
      {
        kind: "gaps",
        title: "C. mustn't or don't have to?",
        instruction: "Write mustn't or don't have to.",
        items: [
          "You [[mustn't]] use your phone during the exam. It's against the rules.",
          "Breakfast is free, so you [[don't have to]] pay for it.",
          "Visitors [[mustn't]] feed the animals at the zoo.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "You should to sleep at least seven hours.", answer: "You should sleep at least seven hours." },
          { q: "He don't have to wear glasses for reading.", answer: "He doesn't have to wear glasses for reading." },
          { q: "Do I need bring my own towel to the pool?", answer: "Do I need to bring my own towel to the pool?" },
          { q: "You ought eat more vegetables.", answer: "You ought to eat more vegetables." },
        ],
      },
    ],
  },

  listening: {
    title: "Feel Good Friday: staying healthy in exam season",
    context: "You will hear part of a health podcast for students. The presenter, Josh, reads out listeners' questions, and a doctor, Dr Johnson, answers them.",
    speakers: {
      Josh: "male, Australian, podcast presenter, young and cheerful",
      "Dr Johnson": "female, Vietnamese, school doctor, calm and clear",
    },
    script: [
      ["Josh", "Hi everyone, and welcome to Feel Good Friday, the health podcast for students. It's exam season, and lots of you have sent us questions about staying healthy while you study. So today I'm joined by Dr Mia Johnson, a doctor who works with secondary schools in Hà Nội. Welcome, Dr Johnson."],
      ["Dr Johnson", "Thanks, Josh. It's great to be here."],
      ["Josh", "Let's start with our first question. It's from Kevin, who's sixteen. He says, \"I never have time for breakfast. Is that a problem?\""],
      ["Dr Johnson", "Well, yes, it can be. Your brain needs energy to concentrate, and that energy comes from food. You don't have to cook a big meal. A banana and a glass of milk, or some bread with an egg, is fine. But you really should eat something before school."],
      ["Josh", "OK. Next, Lily asks, \"How much water do I need to drink?\""],
      ["Dr Johnson", "Most teenagers ought to drink about six to eight glasses a day, and more when it's hot or after sport. Here's a simple tip: keep a bottle on your desk. If it's in front of you, you'll drink it."],
      ["Josh", "Good idea. Now, a lot of you asked about sleep. Students often stay up late to study. Is that a good plan?"],
      ["Dr Johnson", "Honestly, no. Teenagers need eight to ten hours of sleep. When you sleep, your brain stores what you've learnt that day. So if you give up sleep to study, you actually remember less."],
      ["Josh", "Wow. So sleep is part of studying!"],
      ["Dr Johnson", "Exactly."],
      ["Josh", "Last question, from Leo. \"I have to sit at my desk all day. Do I need to stop playing basketball until my exams finish?\""],
      ["Dr Johnson", "Please don't! Exercise is one of the best ways to reduce stress. You don't need to train for hours. Even thirty minutes a day makes a real difference, and a short walk after dinner helps too."],
      ["Josh", "Brilliant. Dr Johnson, if our listeners remember just one thing, what should it be?"],
      ["Dr Johnson", "Take breaks. Every hour, stand up, move around and rest your eyes for five minutes. Your body isn't a machine."],
      ["Josh", "Great advice. Thanks so much, Dr Johnson, and good luck to everyone with your exams!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Who is the podcast for?", options: ["doctors", "students", "parents"], answer: 1 },
          { q: "What does Dr Johnson say about breakfast?", options: ["You need to cook a big meal.", "It is better to eat after school.", "A small, simple breakfast is fine."], answer: 2 },
          { q: "Why does Dr Johnson say students should not give up sleep?", options: ["The brain stores what you learn while you sleep.", "Teachers check how much students sleep.", "Sleep helps you grow taller."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Listen again. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Dr Johnson works with [[secondary]] schools in Hà Nội.",
          "Breakfast idea: a banana and a glass of [[milk]]",
          "Water tip: keep a [[bottle]] on your desk",
          "Sleep: teenagers need [[8|eight]] to ten hours",
          "Exercise is one of the best ways to reduce [[stress]].",
          "Every hour, take a break for [[5|five]] minutes.",
        ],
      },
    ],
  },

  pron: {
    title: "Sentence stress on content words",
    explain: [
      "In English, we stress the words that carry the meaning (content words): nouns, main verbs, adjectives, adverbs and negatives such as don't and shouldn't. We say them louder, longer and higher.",
      "Small grammar words (function words) such as a, the, to, of, and, you and should are usually weak and quick: You should DRINK more WAter. You should = /jʊ ʃəd/.",
      "Stress makes your message clear. If you stress every word, English sounds flat and is harder to follow.",
    ],
    drill: [
      "You should DRINK more WAter.",
      "I HAVE to get UP at SIX.",
      "You DON'T need to go to a GYM.",
      "TRY to WALK to WORK.",
      "She OUGHT to SLEEP EARlier.",
      "SMALL CHANGES make a BIG DIFFerence.",
    ],
    vn: "Tiếng Việt có thanh điệu và mỗi tiếng đọc rõ như nhau, nên người học hay nói tiếng Anh đều đều từng chữ. Hãy đọc to, dài các từ mang nghĩa (WAter, SLEEP) và lướt nhanh các từ nhỏ như a, to, the, should.",
    practice: [
      {
        kind: "choice",
        title: "Find the stressed word",
        instruction: "Say each sentence aloud. Which of the three words is stressed?",
        items: [
          { q: "You should eat more fruit.", options: ["should", "fruit", "you"], answer: 1 },
          { q: "I have to work on Saturday.", options: ["work", "to", "on"], answer: 0 },
          { q: "Try to drink a lot of water.", options: ["a", "of", "water"], answer: 2 },
          { q: "She doesn't need to come.", options: ["doesn't", "to", "she"], answer: 0 },
          { q: "We ought to leave now.", options: ["to", "we", "leave"], answer: 2 },
          { q: "It's good for your health.", options: ["for", "health", "your"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you think you have a healthy lifestyle?",
      "How much sleep do you usually get?",
      "What do you do to relax after a busy day?",
      "Is there anything you would like to change about your daily habits?",
    ],
    card: {
      cue: "Describe a healthy habit you have.",
      points: ["what the habit is", "when and how you started it", "how easy or difficult it is"],
      explain: "and explain how it helps your health.",
    },
    notes: ["cycling to university, 4 km", "started last year: bus too crowded", "have to leave 15 mins earlier", "hard: rain + summer heat, big water bottle", "fitter, sleep better, save money"],
    model: {
      band: "around Band 6",
      text:
        "I'd like to talk about a healthy habit I started last year, which is cycling to university instead of taking the bus.\n\nMy university is about four kilometres from my house. Before, I went by bus, but it was always crowded and I often had to stand for the whole journey. So one day I borrowed my sister's old bicycle and tried it, and I really enjoyed it.\n\nTo be honest, it isn't always easy. I have to leave home fifteen minutes earlier, and when it rains I need to wear a raincoat, which is not very comfortable. In the summer it's also very hot, so I always carry a big bottle of water.\n\nBut I think it's one of the best decisions I've made. I feel much fitter now, and I sleep better at night because my body is tired in a good way. It also saves me some money. I think everyone should try to move more in their daily life, even if they don't have time for a gym.",
    },
    part3: [
      "Why do many people find it difficult to change their habits?",
      "Should schools teach students about healthy eating?",
      "Do you think people today are healthier than people in the past?",
    ],
    phrases: [
      "I think people should …",
      "You don't have to …, but …",
      "One thing that really helps is …",
      "The main reason is that …",
      "In my opinion, …",
      "It's one of the best decisions I've made.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Email giving advice",
        task: 2,
        prompt:
          "You have received this message from your cousin Nick: \"I'm starting university next month and I'm a bit worried. I want to stay healthy, but I'll be very busy. What should I do?\" Write an email to Nick. In your email, respond to his news, give him two or three pieces of advice, and offer to help.",
        target: "100–150 words",
        plan: [
          { role: "Opening", idea: "Respond to his news", develop: ["Congratulations on …", "Lots of new students feel the same."] },
          { role: "Advice", idea: "Two or three clear pieces of advice", develop: ["First, you should …", "you don't have to …", "you ought to …"] },
          { role: "More advice", idea: "One last point, with a reason", develop: ["Finally, you need to …", "… shouldn't … every day"] },
          { role: "Offer and close", idea: "Offer help; sign off", develop: ["If you like, I can …", "Take care,"] },
        ],
        model:
          "Hi Nick,\n\nCongratulations on your place at university! I know you're worried, but don't be. Lots of new students feel the same.\n\nHere's my advice. First, you should try to sleep at least seven hours a night. You'll have a lot of work, but you remember much more when you're not tired. Second, you don't have to join an expensive gym to keep fit. Most universities have free sports clubs, so you ought to sign up for one in your first week. You'll make new friends there too. Finally, you need to eat properly. Instant noodles are cheap, but you shouldn't eat them every day!\n\nIf you like, I can come to your flat on your first weekend and show you some easy, healthy recipes.\n\nTake care,\nHolly",
        trap: "advice is uncountable: write \"some advice\" or \"two pieces of advice\", not \"two advices\".",
      },
      {
        label: "Writing 2 · IELTS Task 2 (short version): opinion essay",
        task: 2,
        prompt:
          "Some people think that schools should have an exercise lesson for all students every day. To what extent do you agree or disagree? (Practice question.) Write a short opinion essay with an introduction, two body paragraphs and a conclusion.",
        target: "150–190 words at B1 (the real test asks for at least 250 words)",
        plan: [
          { role: "Introduction", idea: "Say the topic in your own words + your clear opinion", develop: ["Some people believe that …", "I completely agree with this idea."] },
          { role: "Body 1", idea: "Reason 1: health", develop: ["Firstly, …", "young people do not move enough"] },
          { role: "Body 2", idea: "Reason 2: better study + an example", develop: ["Secondly, …", "For example, at my old school …"] },
          { role: "Conclusion", idea: "Repeat your opinion in new words", develop: ["In conclusion, I strongly believe that …"] },
        ],
        model:
          "Many students today spend most of the day sitting at a desk. Some people believe that schools should give every student an exercise lesson every day. I completely agree with this idea.\n\nFirstly, daily exercise is good for students' health. Many young people do not move enough, because they travel by motorbike or car and spend their free time on their phones. A short lesson of running, dancing or ball games every day would help them to stay fit and avoid health problems later in life.\n\nSecondly, exercise can help students to study better. After sitting for several hours, it is difficult to concentrate. A lesson outside gives the brain a break, so students often come back to class with more energy. For example, at my old school we had volleyball every afternoon, and most of my classmates said it helped them to focus.\n\nIn conclusion, I strongly believe that schools ought to have a daily exercise lesson, because it is good for both students' bodies and their studies.",
        trap: "Give the same opinion in the introduction and the conclusion. Do not write \"I completely agree\" at the start and \"there are good and bad points\" at the end.",
      },
    ],
  },

  study: {
    grammar: [
      ["should + infinitive (advice)", "You should start with one small habit and keep it for a month before you add another one", "a good idea; no to after should"],
      ["ought to + infinitive (advice)", "adults ought to get seven to nine hours a night", "the same as should, a little more formal"],
      ["has to (necessary)", "he has to sit at a desk for most of the day", "a situation or rule makes it necessary"],
      ["don't need to (not necessary)", "You don't need to avoid your favourite food", "you can choose; it is not necessary"],
    ],
    vocab: [
      ["give up", "stop trying"],
      ["fall asleep", "start sleeping"],
      ["cut down on", "eat, drink or do less of something"],
      ["avoid", "stay away from something"],
      ["advice", "an opinion about what someone should do (uncountable)"],
    ],
    phrases: ["stay awake", "a common mistake", "fall asleep before eleven", "wake up with more energy", "cut down on sugary drinks", "small movements add up", "reduce stress", "take a break"],
    sentences: ["Don't try to be perfect.", "Small movements add up.", "Your body isn't a machine."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "You look really tired. You [[should|ought to]] go home and rest.",
        "In Vietnam, motorbike riders [[have to|must]] wear a helmet.",
        "The museum is free, so you don't [[have|need]] to pay.",
        "I'm trying to cut [[down]] on coffee.",
        "My grandfather [[gave]] up sugar in his tea ten years ago.",
        "Can you give me some [[advice]] about my diet?",
      ],
    },
  ],

  vnTip: "Viết 3 lời khuyên sức khoẻ cho chính bạn bằng should, have to và don't need to, rồi dán lên bàn học. Khi đọc to, nhấn mạnh các từ mang nghĩa (SLEEP, WAter, WALK) và đọc nhẹ các từ nhỏ như to, a, the.",
};
