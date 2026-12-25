/** Grade 10 Entrance English, Unit 11, "Electronic devices". Original material for the Hà Nội Grade 10 entrance exam course. */
import type { CourseUnit } from "../types";

export const G9_11: CourseUnit = {
  level: "G9",
  no: 11,
  code: "G9-11",
  title: "Electronic devices",
  theme: "Electronic devices and technology",
  topic: "science",
  ielts: "Sentence completion: suggest and conditionals · Responses: suggestions · Signs and notices",
  goals: [
    "read a review of new devices and answer exam-style questions about it",
    "make suggestions and give advice with suggest, recommend, advise and Why don't we …?",
    "imagine situations with the second conditional, and use unless correctly",
    "follow a conversation in a shop and note the key facts about a device",
    "stress words ending in -ee, -eer, -ese, -ique and -oo on the last syllable",
    "reply to suggestions, understand signs about devices and write an email recommending a device",
  ],

  warmup: {
    intro: "Work with a partner. Make a list of all the electronic devices in your home, from the biggest to the smallest.",
    questions: [
      "Which device could you not live without? Why?",
      "If you could buy one new gadget tomorrow, what would it be?",
      "Who do you ask for advice before you buy something electronic?",
    ],
  },

  reading: {
    title: "Back-to-school gadgets: which one is worth your money?",
    lead: "Leo Marsh, who writes about technology for the Riverside High School magazine, tested three popular devices for students.",
    paras: [
      "Every September, shops are full of shiny gadgets that promise to make school life easier. This year I spent three weeks testing three of them: a smartwatch, an e-reader and a pair of wireless earbuds. I wanted to find out which ones are really useful and which ones are just expensive toys.",
      "The Pulse 2 smartwatch is light, waterproof and cheaper than most adult models. Its bright touchscreen is easy to read outdoors, and the battery life is excellent: five days on one charge. It also has a 'school mode', which turns off games during lessons. However, parents can see your location at all times, so I suggest talking about privacy as a family before you set it up.",
      "My favourite was the Pagelight e-reader. It is thin, portable and holds over a thousand books, so your school bag will be much lighter. The screen looks like paper, which is kinder to your eyes than a phone. If I could keep only one device, I would choose this one. I would recommend it to anyone who reads for pleasure.",
      "The Soundbuds earbuds were the biggest disappointment. The sound is clear, but they fall out easily when you run, and one of mine disappeared on the bus in the first week. Unless you are very careful with small things, you will probably lose one. If they came with a strap, I would give them a higher score.",
      "So, what should you buy? Parents often ask me for advice, and I always advise them not to buy the newest model just because it is new. Why don't you borrow a friend's device for a day before you decide? My teachers also recommend that students should switch off all devices an hour before bed. That is good advice, whatever you buy.",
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
              "a test of three devices and advice on choosing one",
              "how smartwatches and e-readers are made",
              "why students should not use devices at school",
              "the cheapest places to buy gadgets",
            ],
            answer: 0,
            why: "The writer tests three devices, gives the good and bad points of each, and ends with advice on what to buy.",
          },
          {
            q: "The word 'one' in paragraph 4 refers to ______.",
            options: ["a bus ticket", "an earbud", "a strap", "an e-reader"],
            answer: 1,
            why: "'Unless you are very careful with small things, you will probably lose one': the earbuds fall out, so you may lose one earbud.",
          },
          {
            q: "The word 'portable' in paragraph 3 is CLOSEST in meaning to ______.",
            options: ["very expensive", "easy to break", "easy to carry", "full of books"],
            answer: 2,
            why: "The e-reader is thin and makes your school bag lighter, so 'portable' means small and light enough to carry easily.",
          },
          {
            q: "Which of the following is TRUE according to the passage?",
            options: [
              "The smartwatch needs charging every day.",
              "The writer liked the earbuds best.",
              "Parents cannot see where a child wearing the Pulse 2 is.",
              "The writer lost one of the earbuds in the first week.",
            ],
            answer: 3,
            why: "'One of mine disappeared on the bus in the first week.' The watch lasts five days, the e-reader was the writer's favourite, and parents can see your location.",
          },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the review again. Write TRUE if the statement agrees with the text or FALSE if it does not.",
        items: [
          { q: "The writer tested the devices for three weeks.", answer: "TRUE" },
          { q: "The e-reader's screen is harder on your eyes than a phone screen.", answer: "FALSE" },
          { q: "The writer would give the earbuds a higher score if they had a strap.", answer: "TRUE" },
          { q: "The writer advises parents to buy the newest model.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete each sentence with words from the review (no more than two words).",
        items: [
          "The smartwatch's battery lasts for [[five days|5 days]] on one charge.",
          "The e-reader holds over a [[thousand books]].",
          "The earbuds fall out easily when you [[run]].",
          "Teachers recommend switching off all devices an [[hour]] before bed.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["device", "noun", "a machine or tool made for a special job, such as a phone or a tablet", "Please put all your devices in your bag before the test starts."],
      ["gadget", "noun", "a small, clever machine or tool", "My uncle loves gadgets: he has a robot that cleans the floor."],
      ["portable", "adjective", "light and small enough to carry easily", "We took a portable speaker to the beach."],
      ["wireless", "adjective", "working without cables or wires", "The café has free wireless internet for its customers."],
      ["touchscreen", "noun", "a screen that you control by touching it with your finger", "Young children learn to use a touchscreen very quickly."],
      ["e-reader", "noun", "a small, thin device for reading digital books", "My aunt reads three novels a month on her e-reader."],
      ["smartwatch", "noun", "a watch that works like a small computer and connects to your phone", "His smartwatch buzzes every time he gets a message."],
      ["battery life", "noun", "how long a battery works before it needs charging again", "Games with lots of video shorten your phone's battery life."],
      ["charge", "verb / noun", "put electricity into a battery; the electricity a battery holds", "I charge my phone every night, so it is full in the morning."],
      ["waterproof", "adjective", "not letting water in", "My new jacket is waterproof, so I stayed dry in the storm."],
      ["privacy", "noun", "the right to keep your personal life and information to yourself", "Some apps don't respect their users' privacy."],
      ["storage", "noun", "the space on a device for keeping files, photos and apps", "My phone is full: I need more storage for my music."],
      ["warranty", "noun", "a written promise to repair or replace a product if it breaks within a certain time", "The laptop has a one-year warranty, so the repair was free."],
      ["disappointment", "noun", "something that is not as good as you hoped", "The final match was a disappointment: nobody scored."],
    ],
    vn: "\"Battery life\" là thời gian pin dùng được sau một lần sạc (pin trâu = long battery life). \"Charge\" ở đây là sạc pin, không phải tính phí. \"Warranty\" là bảo hành; \"storage\" là bộ nhớ lưu trữ. Phân biệt \"disappointed\" (cảm thấy thất vọng, nói về người) và \"disappointing\" (gây thất vọng, nói về vật).",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above.",
        items: [
          "My old phone stops working after two hours: its [[battery life]] is terrible.",
          "You can take this [[portable]] speaker anywhere: it fits in your pocket.",
          "These [[wireless]] headphones connect to your phone by Bluetooth, so there are no cables.",
          "The shop repaired my laptop for free because it was still under [[warranty]].",
          "My grandma reads all her novels on an [[e-reader]] because she can make the letters bigger.",
          "I can't download any more apps: there's no [[storage]] left.",
          "You can swim with this watch because it is [[waterproof]].",
        ],
      },
      {
        kind: "choice",
        title: "B. Word forms",
        instruction: "Choose the correct form of the word to complete each sentence.",
        items: [
          { q: "The new phone was a big ______. The camera was worse than the old one.", options: ["disappoint", "disappointed", "disappointing", "disappointment"], answer: 3 },
          { q: "I was ______ with the earbuds: one fell out on the first day.", options: ["disappointing", "disappointed", "disappointment", "disappoint"], answer: 1 },
          { q: "This laptop is very ______: it only weighs one kilogram.", options: ["portable", "portably", "portability", "port"], answer: 0 },
          { q: "Don't forget to bring your ______. My phone uses a different cable.", options: ["charge", "charging", "charger", "charges"], answer: 2 },
          { q: "The app protects your ______ by hiding your location from strangers.", options: ["private", "privately", "privacy", "privatise"], answer: 2 },
          { q: "Smartwatches are becoming more and more ______ with teenagers.", options: ["popular", "popularity", "popularly", "popularise"], answer: 0 },
        ],
      },
    ],
  },

  grammar: {
    title: "Suggestions and advice (suggest, recommend, advise, Why don't we …?); the second conditional and unless",
    notice:
      "Find these sentences in the review. Which verb is followed by an -ing form? Which one is followed by that + should? Which sentence imagines a situation that is not true now? I SUGGEST talking about privacy as a family … / My teachers also RECOMMEND that students should switch off all devices … / IF I COULD keep only one device, I WOULD choose this one.",
    rules: [
      [
        "suggest / recommend + -ing, or + (that) + someone + (should) + verb",
        "My teachers also recommend that students should switch off all devices an hour before bed.",
        "Use an -ing form (I suggest talking …) or a that-clause with should or the bare infinitive. Never 'suggest someone to do'.",
      ],
      [
        "advise + someone + (not) to + verb",
        "I always advise them not to buy the newest model just because it is new.",
        "Advise is the only one of the three that takes someone + to-infinitive. Put not before to.",
      ],
      [
        "Why don't we / you + verb? Let's + verb. How about + -ing?",
        "Why don't you borrow a friend's device for a day before you decide?",
        "Friendly suggestions in speech. No 'to' after Why don't we / you or Let's.",
      ],
      [
        "Second conditional: If + past simple, would / could + verb",
        "If I could keep only one device, I would choose this one.",
        "An imagined situation now or in the future. The past form does not mean past time. Use were for every person: If I were you …",
      ],
      [
        "unless = if … not",
        "Unless you are very careful with small things, you will probably lose one.",
        "Unless you are careful = If you are not careful. Never add not after unless.",
      ],
    ],
    signals: {
      head: ["Verb", "+ -ing", "+ (that) someone (should) do", "+ someone to do"],
      rows: [
        ["suggest", "I suggest charging it tonight.", "I suggest (that) you (should) charge it.", "never"],
        ["recommend", "I recommend buying a case.", "I recommend (that) you (should) buy a case.", "avoid it in the exam"],
        ["advise", "I'd advise waiting for the sale.", "I advise (that) you (should) wait.", "I advise you to wait."],
      ],
    },
    vn: "Sau suggest và recommend dùng V-ing hoặc (that) + S + (should) + V nguyên mẫu; không viết \"suggest someone to do\". Chỉ advise dùng được \"advise someone to do\". Câu điều kiện loại 2: If + quá khứ đơn, would/could + V nguyên mẫu, dùng \"were\" cho mọi ngôi. \"Unless\" đã mang nghĩa phủ định (= if … not), không thêm \"not\".",
    trap: [
      {
        wrong: "The assistant suggested me to buy a case.",
        right: "The assistant suggested that I (should) buy a case. / The assistant suggested buying a case.",
        why: "Suggest is never followed by someone + to-infinitive. Use -ing or a that-clause.",
      },
      { wrong: "If I would have more money, I would buy a smartwatch.", right: "If I had more money, I would buy a smartwatch.", why: "Do not use would in the if-clause. Use the past simple after if." },
      { wrong: "Unless you don't charge it, it won't work tomorrow.", right: "Unless you charge it, it won't work tomorrow.", why: "Unless already means 'if not', so do not add don't." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the word or phrase that best completes each sentence.",
        items: [
          { q: "The shop assistant suggested ______ the cheaper tablet.", options: ["buy", "to buy", "buying", "bought"], answer: 2 },
          { q: "The doctor advised my dad ______ less time on his phone at night.", options: ["to spend", "spend", "spending", "spent"], answer: 0 },
          { q: "If I ______ a laptop, I wouldn't have to use the library computers.", options: ["have", "had", "will have", "would have"], answer: 1 },
          { q: "Why don't we ______ Grandma how to make video calls?", options: ["to show", "showing", "show", "showed"], answer: 2 },
          { q: "You won't be able to call me ______ you charge your phone.", options: ["if", "unless", "when", "so"], answer: 1 },
          { q: "I recommend that every student ______ a strong password.", options: ["should choose", "choosing", "to choose", "chose"], answer: 0 },
          { q: "What would you do if your phone ______ into the sea?", options: ["falls", "fell", "will fall", "has fallen"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the correct form",
        instruction: "Complete each sentence with the correct form of the verb in brackets.",
        items: [
          "My sister suggested (download) [[downloading]] a dictionary app.",
          "If my tablet (be) [[were|was]] waterproof, I would use it at the pool.",
          "The assistant recommended that we (buy) [[should buy|buy]] a case as well.",
          "Unless you (update) [[update]] the app, it won't work properly.",
          "Our teacher advised us (not / bring) [[not to bring]] smartwatches to the exam.",
          "If I (can) [[could]] choose any device, I would choose an e-reader.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same. Begin with the words in brackets.",
        items: [
          { q: "\"Let's buy Grandma an e-reader,\" said Noah. (Noah suggested …)", answer: "Noah suggested buying Grandma an e-reader. (or: Noah suggested that they (should) buy Grandma an e-reader.)" },
          { q: "\"You should keep your password secret,\" my brother told me. (My brother advised …)", answer: "My brother advised me to keep my password secret." },
          { q: "I don't have a smartwatch, so I can't check my heart rate. (If …)", answer: "If I had a smartwatch, I could check my heart rate." },
          { q: "If you don't charge it tonight, the battery will be empty tomorrow. (Unless …)", answer: "Unless you charge it tonight, the battery will be empty tomorrow." },
          { q: "How about borrowing a friend's tablet first? (Why don't …)", answer: "Why don't you borrow a friend's tablet first?" },
        ],
      },
    ],
  },

  listening: {
    title: "A present for Grandma",
    context: "You will hear Emma and her younger brother Noah in an electronics shop. They ask the assistant, Mr Collins, to help them choose a birthday present for their grandmother.",
    speakers: {
      Emma: "female, British, 15-year-old student, sensible and polite",
      Noah: "male, British, 13-year-old boy, Emma's lively younger brother",
      "Mr Collins": "male, British, shop assistant in his forties, friendly and helpful",
    },
    script: [
      ["Mr Collins", "Good morning. Can I help you?"],
      ["Emma", "Yes, please. It's our grandmother's seventieth birthday next week, and we want to buy her a device. She loves reading, but she also wants to see photos of the family."],
      ["Noah", "I think we should get her a smartwatch. They're really cool."],
      ["Emma", "Noah, she'd never use it! Why don't we look at tablets instead?"],
      ["Mr Collins", "Good idea. For someone who wants to read and look at photos, I'd recommend this one, the Tabby 10. It has a large touchscreen and a very clear camera, so she could make video calls too."],
      ["Emma", "How long does the battery last?"],
      ["Mr Collins", "About twelve hours. And the charger is wireless, so she just puts the tablet on this little stand at night. No cables."],
      ["Noah", "What about storage? Grandma takes hundreds of photos of her garden."],
      ["Mr Collins", "It holds about twenty thousand photos. It also comes with a two-year warranty, so if anything goes wrong, we'll repair it for free."],
      ["Emma", "How much is it?"],
      ["Mr Collins", "It's one hundred and ninety pounds."],
      ["Noah", "Oh. We've only got a hundred and fifty."],
      ["Mr Collins", "In that case, I'd suggest looking at last year's model. It's sixty pounds cheaper, and it's almost the same. Unless she needs the newest camera, she won't notice the difference."],
      ["Emma", "Perfect. If we bought that one, we could get her a nice case as well."],
      ["Mr Collins", "Exactly. And I'd advise you to set it up for her before you give it to her. Add the family's numbers and make the text bigger."],
      ["Noah", "I can do that! I'm good with gadgets."],
      ["Emma", "Great. We'll take last year's model, please, and the blue case."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why do Emma and Noah want to buy a device?", options: ["It's their grandmother's birthday.", "Their grandmother's tablet is broken.", "Their grandmother asked for a smartwatch."], answer: 0 },
          { q: "What does Mr Collins recommend first?", options: ["a smartwatch", "the Tabby 10 tablet", "an e-reader"], answer: 1 },
          { q: "Why does Mr Collins suggest last year's model?", options: ["It has a better camera.", "It has a longer warranty.", "It is cheaper and almost the same."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the notes",
        instruction: "Listen again. Complete Emma's notes with words from the conversation.",
        items: [
          "Tabby 10: the battery lasts about [[twelve hours|12 hours]].",
          "The charger is [[wireless]]: no cables.",
          "It holds about [[twenty thousand|20,000]] photos.",
          "It comes with a [[two-year]] warranty.",
          "Before we give it to Grandma: add the family's numbers and make the [[text]] bigger.",
        ],
      },
    ],
  },

  pron: {
    title: "Stressed endings: -ee, -eer, -ese, -ique and -oo",
    explain: [
      "Most endings do not take the stress, but these five usually do: -ee (traiNEE, refeREE), -eer (engiNEER, volunTEER, caREER), -ese (JapaNESE, ChiNESE), -ique (uNIQUE, techNIQUE) and -oo (bamBOO, kangaROO, shamPOO).",
      "So in a word with one of these endings, put the main stress on the last syllable, however long the word is.",
      "Two common exceptions: coffee (COFfee) and committee (comMITtee).",
    ],
    drill: [
      "traiNEE, refeREE, guaranTEE",
      "engiNEER, volunTEER, caREER",
      "JapaNESE, ChiNESE, PortuGUESE",
      "uNIQUE, techNIQUE, anTIQUE",
      "bamBOO, kangaROO, shamPOO",
      "The engineer recommends a unique technique.",
      "The volunteer gave us a two-year guarantee.",
    ],
    vn: "Trong bài thi trọng âm, từ có đuôi -ee, -eer, -ese, -ique, -oo gần như luôn nhấn vào chính đuôi đó (âm tiết cuối). Khi thấy một từ như vậy trong 4 lựa chọn, hãy so trọng âm của 3 từ còn lại với nó trước. Ngoại lệ hay gặp: coffee, committee.",
    practice: [
      {
        kind: "choice",
        title: "A. Exam practice: word stress",
        instruction: "Choose the word that has its main stress on a different syllable from the other three.",
        items: [
          { q: "", options: ["volunteer", "engineer", "referee", "manager"], answer: 3 },
          { q: "", options: ["bamboo", "tablet", "antique", "cartoon"], answer: 1 },
          { q: "", options: ["headphones", "career", "technique", "Chinese"], answer: 0 },
          { q: "", options: ["Japanese", "kangaroo", "battery", "guarantee"], answer: 2 },
          { q: "", options: ["trainee", "shampoo", "unique", "laptop"], answer: 3 },
        ],
      },
      {
        kind: "choice",
        title: "B. Find the stressed syllable",
        instruction: "Choose the way the word is stressed.",
        items: [
          { q: "engineer", options: ["EN-gi-neer", "en-GI-neer", "en-gi-NEER"], answer: 2 },
          { q: "technique", options: ["TECH-nique", "tech-NIQUE"], answer: 1 },
          { q: "trainee", options: ["TRAIN-ee", "train-EE"], answer: 1 },
          { q: "Japanese", options: ["JA-pa-nese", "ja-PA-nese", "ja-pa-NESE"], answer: 2 },
          { q: "coffee", options: ["COF-fee", "cof-FEE"], answer: 0 },
          { q: "career", options: ["CA-reer", "ca-REER"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "What electronic devices do you use every day?",
      "Which device would you like to have but don't have yet?",
      "Do you prefer reading on paper or on a screen? Why?",
      "Who in your family is best with technology?",
    ],
    card: {
      cue: "Talk for one minute about a device you would recommend to a friend.",
      points: ["what the device is and what it does", "why you would recommend it", "one piece of advice for using it"],
      explain: "and say what you would buy if you had more money.",
    },
    notes: [
      "device: wireless speaker, small and portable, a present from my uncle",
      "does: plays music from my phone, battery life about ten hours",
      "recommend: cheap, waterproof, great sound, even at the beach",
      "advice: keep the volume low in the park; charge it after every trip",
      "more money: a smartwatch to count my steps at football",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to talk about my wireless speaker, which my uncle gave me last year. It's small and portable, so I can take it everywhere in my school bag. It plays music from my phone, and the battery life is about ten hours. I would recommend it to any friend who loves music, because it's cheap, waterproof and the sound is great, even at the beach. However, I'd advise you to keep the volume low in the park, so other people aren't annoyed. I also suggest charging it after every trip. If I had more money, I would buy a smartwatch as well, because I'd like to count my steps when I play football.",
    },
    part3: [
      "Do you think teenagers spend too much money on gadgets? Why or why not?",
      "If every student had a school tablet, would they learn better?",
      "What advice would you give to an older person who is buying their first smartphone?",
    ],
    phrases: [
      "I'd recommend it to anyone who …",
      "I'd suggest -ing …",
      "I'd advise you (not) to …",
      "Why don't you … ?",
      "If I had more money, I would …",
      "Unless you …, you won't …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email: recommending a device",
        task: 2,
        prompt:
          "Your friend Jack wants to buy his first e-reader or tablet and has asked for your advice. Write an email to Jack. In your email, recommend one device, explain why it suits him, and give one or two tips for buying or using it.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Thank him and say why you are writing", develop: ["Thanks for your email.", "You asked me which device to buy, so …"] },
          { role: "Recommendation", idea: "Name the device and give two reasons", develop: ["I'd recommend the …, because …", "If I were you, I wouldn't …"] },
          { role: "Tips", idea: "Where to buy it; how to look after it", develop: ["I suggest buying it …, where …", "I'd also advise you to …, unless …"] },
          { role: "Close", idea: "A friendly suggestion", develop: ["Why don't you come round and try mine?", "Best wishes,"] },
        ],
        model:
          "Hi Jack,\n\nThanks for your email. You asked me which device to buy, so here is my advice.\n\nI'd recommend the Pagelight e-reader. You read a lot, and it holds over a thousand books, so you won't have to carry heavy novels to school. It is light and portable, and the battery lasts for weeks. If I were you, I wouldn't buy a tablet, because you would probably play games on it instead of reading!\n\nI suggest buying it online, where it is about twenty pounds cheaper. I'd also advise you to get a case, unless you are very careful with your things.\n\nWhy don't you come round on Saturday and try mine first?\n\nBest wishes,\nMia",
        trap: "Write 'I'd recommend buying …' or 'I'd recommend that you (should) buy …', not 'I recommend you to buy …'. After 'If I were you', use would + verb: 'I wouldn't buy'.",
      },
      {
        label: "Writing B · Paragraph: advice on using devices wisely",
        task: 2,
        prompt:
          "Write a paragraph giving advice to students who spend too much time on their devices. Use suggest, advise or recommend, and at least one second conditional sentence.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Name the problem", develop: ["Many students spend … hours a day on …, and I believe …"] },
          { role: "Advice 1", idea: "While studying", develop: ["First, I suggest -ing …, because …"] },
          { role: "Advice 2", idea: "At night and at the weekend", develop: ["Doctors advise young people to …", "Why don't you try …?"] },
          { role: "Result and ending", idea: "Second conditional; a strong last line", develop: ["If students …, they would …", "… unless we …"] },
        ],
        model:
          "Many students spend five or six hours a day on their phones, and I believe they could use that time better. First, I suggest turning off notifications while you study, because every message breaks your concentration. Second, doctors advise young people to put their phones away an hour before bed, so I recommend charging your phone outside your bedroom. Why don't you try a phone-free afternoon at the weekend? You could go cycling, read a book or meet friends in the park instead. If students followed these simple steps, they would sleep better and have more time for their hobbies. Devices are useful tools, but unless we control them, they will control us.",
        trap: "In the second conditional, use the past simple after if and would in the other clause: If students followed …, they would sleep … Do not write 'If students follow …, they would …'.",
      },
    ],
  },

  study: {
    grammar: [
      ["suggest + -ing", "I suggest talking about privacy as a family before you set it up", "never 'suggest to do' or 'suggest someone to do'"],
      ["recommend (that) + someone + should + verb", "My teachers also recommend that students should switch off all devices an hour before bed", "should can be left out: recommend that students switch off"],
      ["advise + someone + to-infinitive", "I'd advise you to set it up for her before you give it to her", "advise someone (not) to do"],
      ["second conditional", "If I could keep only one device, I would choose this one", "if + past simple, would / could + verb"],
    ],
    vocab: [
      ["portable", "light and small enough to carry easily"],
      ["wireless", "working without cables"],
      ["battery life", "how long a battery works on one charge"],
      ["e-reader", "a thin device for reading digital books"],
      ["storage", "space on a device for files and photos"],
      ["warranty", "a promise to repair a product for free"],
    ],
    phrases: [
      "five days on one charge",
      "the battery life is excellent",
      "talk about privacy as a family",
      "read for pleasure",
      "a two-year warranty",
      "last year's model",
      "make video calls",
      "switch off all devices",
    ],
    sentences: [
      "Unless you are very careful with small things, you will probably lose one.",
      "Why don't you borrow a friend's device for a day before you decide?",
      "Devices are useful tools, but unless we control them, they will control us.",
    ],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Word stress",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        {
          q: "",
          options: ["portable", "Portuguese", "guarantee", "volunteer"],
          answer: 0,
          why: "'Portable' is stressed on the first syllable (PORtable); the others take the stress on the ending: PortuGUESE, guaranTEE, volunTEER.",
        },
        {
          q: "",
          options: ["trainee", "device", "unique", "gadget"],
          answer: 3,
          why: "'Gadget' is stressed on the first syllable (GADget); the others are stressed on the second: traiNEE, deVICE, uNIQUE.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "The shop assistant suggested ______ the laptop with the longer battery life.",
          options: ["buy", "to buy", "buying", "bought"],
          answer: 2,
          why: "Suggest is followed by an -ing form (or a that-clause), never by a to-infinitive.",
        },
        {
          q: "If my phone ______ waterproof, I would take it to the swimming pool.",
          options: ["is", "were", "will be", "has been"],
          answer: 1,
          why: "'I would take' shows the second conditional, so the if-clause needs the past simple. Use were for every person.",
        },
        {
          q: "Noah: \"Why don't we buy Grandma an e-reader for her birthday?\" – Mia: \"______\"",
          options: ["Because she likes reading.", "Yes, we did it last year.", "No, thanks. I'm full.", "That's a great idea. She loves books."],
          answer: 3,
          why: "'Why don't we …?' is a suggestion, not a question about a reason, so the best reply accepts it.",
        },
        {
          q: "Our teacher recommended that we ______ our phones before the lesson.",
          options: ["switch off", "to switch off", "switching off", "switches off"],
          answer: 0,
          why: "Recommend (that) + subject + (should) + bare infinitive: that we (should) switch off.",
        },
        {
          q: "______ you charge your tablet tonight, it won't work in class tomorrow.",
          options: ["If", "Unless", "Because", "When"],
          answer: 1,
          why: "Unless = if … not: if you don't charge it, it won't work. 'If' and 'When' give the opposite meaning.",
        },
        {
          q: "My brother advised me ______ my password with anyone.",
          options: ["don't share", "not share", "not to share", "not sharing"],
          answer: 2,
          why: "Advise + someone + (not) to + verb. Put not before to.",
        },
        {
          q: "The battery ______ of this smartwatch is five days, so you don't have to charge it every night.",
          options: ["size", "age", "strength", "life"],
          answer: 3,
          why: "'Battery life' is the fixed phrase for how long a battery works before it needs charging.",
        },
        {
          q: "Leo: \"I'd recommend these headphones. They're wireless and quite cheap.\" – Chloe: \"______\"",
          options: ["You're welcome.", "Thanks for the tip. I'll try them.", "I'm afraid I can't.", "Never mind."],
          answer: 1,
          why: "Leo gives a recommendation, so Chloe thanks him for it. 'You're welcome' answers thanks, and 'Never mind' answers an apology.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "Ms Harper said to me, \"Why don't you turn off notifications while you study?\"",
          options: [
            "Ms Harper suggested me to turn off notifications while I studied.",
            "Ms Harper told me to keep notifications on while I studied.",
            "Ms Harper suggested that I should turn off notifications while I studied.",
            "Ms Harper asked me when I had turned off notifications.",
          ],
          answer: 2,
          why: "'Why don't you …?' is reported as a suggestion: suggest that + someone + should + verb. 'Suggest someone to do' is wrong.",
        },
        {
          q: "I don't have a smartwatch, so I can't count my steps.",
          options: [
            "If I had a smartwatch, I could count my steps.",
            "If I have a smartwatch, I can count my steps.",
            "If I didn't have a smartwatch, I couldn't count my steps.",
            "Unless I had a smartwatch, I could count my steps.",
          ],
          answer: 0,
          why: "A present situation that is not true becomes a second conditional, with the opposite meaning: don't have → had, can't → could.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "CHARGING POINT: \"Phones only. Do not leave your device unattended.\"",
          options: [
            "You can charge any device here, including laptops.",
            "You can charge your phone here, but you should stay with it.",
            "Leave your phone here and collect it later.",
            "Phones are not allowed near the charging point.",
          ],
          answer: 1,
          why: "'Phones only' means no other devices, and 'do not leave your device unattended' means stay with it while it charges.",
        },
        {
          q: "SILENT STUDY ZONE: \"Headphones must be used for all music and videos.\"",
          options: [
            "Music and videos are not allowed in this area at all.",
            "You must bring your own headphones to enter the room.",
            "You may play music quietly through your phone's speaker.",
            "You can listen to music or watch videos only with headphones.",
          ],
          answer: 3,
          why: "Music and videos are allowed, but only through headphones, so nobody else hears them.",
        },
        {
          q: "PHONE REPAIRS: \"Back up your data before you hand in your device. We are not responsible for lost files.\"",
          options: [
            "Save a copy of your files first, because the shop will not take the blame if they are lost.",
            "The shop will save a copy of your files for you before the repair.",
            "Bring your device back if any of your files are lost.",
            "You must delete all your files before the repair.",
          ],
          answer: 0,
          why: "'Back up your data' means make a copy, and 'not responsible for lost files' means the shop will not take the blame.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice E: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        title: "Tablets in the classroom",
        paras: [
          "Last year, Westfield School gave every Year 9 student a tablet. At first, many teachers were worried that students would play games instead of working. To solve the problem, the school installed an app that blocks games during lessons, and teachers suggested keeping the tablets flat on the desk when they were not in use. ______",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "Because of this, the school decided to ban the tablets from every lesson.",
            "For example, the tablets have a battery life of about ten hours.",
            "As a result, most students now use their tablets for learning, and their marks have improved.",
            "In addition, students suggested to bring their own games to school.",
          ],
          answer: 2,
          why: "The text describes a problem and a solution, so the last sentence should give the result. Banning the tablets does not follow from the solution, the battery is off the point, and 'suggested to bring' is wrong.",
        },
      ],
    },
  ],

  vnTip:
    "Câu giao tiếp (responses): \"Why don't we …?\", \"How about …?\" và \"Let's …\" là lời gợi ý, không phải câu hỏi lý do, nên đáp bằng \"That's a great idea\" hoặc từ chối lịch sự \"I'd love to, but …\". Đừng chọn đáp án bắt đầu bằng \"Because …\". Với lời khuyên hay lời giới thiệu (I'd recommend …), hãy đáp \"Thanks for the tip\" hoặc \"That's good advice\".",
};
