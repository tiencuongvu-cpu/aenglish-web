/** Grade 10 Entrance English, Unit 6, "Living with technology". Original material for the Hà Nội Grade 10 entrance exam course. */
import type { CourseUnit } from "../types";

export const G9_06: CourseUnit = {
  level: "G9",
  no: 6,
  code: "G9-06",
  title: "Living with technology",
  theme: "Electronic devices",
  topic: "science",
  ielts: "Sentences from cues: relative clauses · Sentence completion · Signs and notices",
  goals: [
    "read a review of a new device and find its good and bad points",
    "join ideas with who, which, that, whose, where and when",
    "tell defining and non-defining relative clauses apart and use commas correctly",
    "follow someone explaining how to use a device, and explain it yourself",
    "stress words ending in -ee, -eer, -ese, -ique and -oo on the last syllable",
    "build sentences from cues, complete sentences and understand signs about technology",
  ],

  warmup: {
    intro: "Work with a partner. Make a list of all the electronic devices in your home.",
    questions: [
      "Which device could you not live without? Why?",
      "Who do you ask for help when a device or an app doesn't work?",
      "What do you do to keep your information safe online?",
    ],
  },

  reading: {
    title: "Review: the Pulse 2 smartwatch",
    lead: "Our technology writer, Leo Marsh, spent two weeks with a new smartwatch that is designed for teenagers.",
    paras: [
      "Smartwatches used to be expensive gadgets which only adults wore. The Pulse 2, which costs about half the price of most adult models, is made for students aged twelve to sixteen. I tested it for two weeks at home, at school and on the football pitch, where it really impressed me.",
      "The first thing that you notice is the screen. It is bright enough to read in sunshine, and the battery, which charges in less than an hour, lasts for five days. The watch counts your steps, measures your sleep and reminds you to drink water. There is also a 'school mode', which turns off games and messages during lessons. Teachers whose students forget to silence their phones will love this feature.",
      "Setting it up is simple. You download the free app, connect the watch to your phone by Bluetooth and choose a username. Parents can link their own phone to the account, so they can see where their child is. Some students I spoke to were not happy about this. \"I understand why my mum wants it,\" said Chloe, 14, \"but I'd like a bit of privacy too.\"",
      "Like any device that connects to the internet, the Pulse 2 needs careful use. Choose a strong password, never share your location with people who you don't know, and update the software when the app tells you to. The company, whose head office is in Copenhagen, says it never sells users' data, but it is always wise to check the privacy settings.",
      "So is it worth buying? For students who want to be more active and better organised, yes. It is not perfect: the speaker is quiet and the strap feels cheap. But for a first smartwatch, it is a smart choice. Score: 4 out of 5.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Exam-style reading questions",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          {
            q: "What is the main purpose of the passage?",
            options: ["to review a smartwatch for teenagers", "to explain how smartwatches are made", "to warn students not to wear smartwatches", "to compare five different smartwatches"],
            answer: 0,
            why: "The writer tests one watch, describes its good and bad points and gives it a score, so it is a review.",
          },
          {
            q: "The word 'they' in paragraph C refers to ______.",
            options: ["students", "parents", "teachers", "the company"],
            answer: 1,
            why: "'Parents can link their own phone to the account, so they can see where their child is.' The parents see where their child is.",
          },
          {
            q: "The word 'privacy' in paragraph C is closest in meaning to ______.",
            options: ["the cost of a new device", "a quiet place at school", "the right to keep your life to yourself", "a strong password"],
            answer: 2,
            why: "Chloe does not want her mum to see everything she does: she wants to keep some of her life to herself.",
          },
          {
            q: "Which of the following is NOT mentioned as a problem with the Pulse 2?",
            options: ["The speaker is quiet.", "The strap feels cheap.", "The battery runs out quickly.", "Some students want more privacy."],
            answer: 2,
            why: "The battery lasts for five days, so it is a good point, not a problem.",
          },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the review again. Write TRUE if the statement agrees with the text or FALSE if it does not.",
        items: [
          { q: "The Pulse 2 is cheaper than most adult smartwatches.", answer: "TRUE" },
          { q: "The battery takes more than two hours to charge.", answer: "FALSE" },
          { q: "In school mode, games and messages are turned off.", answer: "TRUE" },
          { q: "The writer gave the watch the top score.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete each sentence with words from the review (no more than two words).",
        items: [
          "The battery of the Pulse 2 lasts for [[five days|5 days]].",
          "You connect the watch to your phone by [[Bluetooth]].",
          "Never share your [[location]] with people who you don't know.",
          "The company's head office is in [[Copenhagen]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["device", "noun", "a machine or tool made for a special job, such as a phone or a tablet", "Please put all your devices in your bag before the lesson."],
      ["gadget", "noun", "a small, clever machine or tool", "My uncle loves gadgets: he has a robot that cleans the floor."],
      ["charge", "verb", "put electricity into a battery", "I charge my phone every night."],
      ["download", "verb", "copy an app, a file or a program from the internet onto your device", "You can download the dictionary app for free."],
      ["connect", "verb", "join a device to another device or to the internet", "Can you help me connect the printer to my laptop?"],
      ["username", "noun", "the name you use to sign in to an app or a website", "Don't use your full name as your username."],
      ["password", "noun", "a secret word or set of letters and numbers that lets you use an account", "A strong password has letters, numbers and symbols."],
      ["privacy", "noun", "the right to keep your personal life and information to yourself", "Some apps don't respect their users' privacy."],
      ["location", "noun", "the place where someone or something is", "The map app shows your location as a blue dot."],
      ["data", "noun", "information, especially facts or numbers kept on a computer", "The school keeps all the exam data on a safe server."],
      ["update", "verb", "add the newest version of software to a device", "Update your apps regularly to fix problems."],
      ["icon", "noun", "a small picture on a screen that you tap or click to open an app", "Tap the envelope icon to read your messages."],
      ["tap", "verb", "touch a screen quickly and lightly with your finger", "Tap twice on a photo to make it bigger."],
      ["delete", "verb", "remove something from a device or a computer", "I deleted all the old photos from my phone."],
    ],
    vn: "\"Data\" là danh từ không đếm được trong tiếng Anh hằng ngày: nói \"a lot of data\", không nói \"many datas\". \"Download an app\" (tải xuống) khác \"upload a photo\" (tải lên). \"Charge\" ở đây là sạc pin, không phải tính phí.",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "My phone is dead. Can I [[charge]] it here?",
          "To open the camera, [[tap]] the small camera picture on the screen.",
          "You should never tell anyone your [[password]], not even your best friend.",
          "When I [[connect|connected]] my headphones by Bluetooth, the music started.",
          "If you don't need an app any more, you can [[delete]] it.",
          "Turn off the [[location]] setting if you don't want the app to know where you are.",
          "This shop sells phones, tablets and other [[devices|gadgets]].",
        ],
      },
      {
        kind: "choice",
        title: "B. Technology collocations",
        instruction: "Choose the verb that goes best with the words.",
        items: [
          { q: "______ an app from the internet", options: ["download", "charge", "delete", "tap"], answer: 0 },
          { q: "______ a strong password", options: ["do", "choose", "take", "put"], answer: 1 },
          { q: "______ the software when a new version comes out", options: ["upload", "connect", "update", "remove"], answer: 2 },
          { q: "______ a video call to your grandparents", options: ["send", "take", "write", "make"], answer: 3 },
          { q: "______ your location with your family", options: ["share", "split", "divide", "give up"], answer: 0 },
          { q: "check the privacy ______ of a new app", options: ["sets", "settings", "setters", "seatings"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Relative clauses: who, which, that, whose, where and when",
    notice:
      "Find these sentences in the review. Does the word in capitals refer to a person, a thing, a place or a possession? Which sentences have commas? Teachers WHOSE students forget to silence their phones will love this feature. / Like any device THAT connects to the internet … / The Pulse 2, WHICH costs about half the price of most adult models, is made for students …",
    rules: [
      ["who / that: for people", "For students who want to be more active and better organised, yes.", "Who (or that) begins a clause that tells us which person or people we mean."],
      ["which / that: for things and animals", "Like any device that connects to the internet, the Pulse 2 needs careful use.", "Which (or that) tells us which thing we mean."],
      ["whose: for possession", "Teachers whose students forget to silence their phones will love this feature.", "Whose + noun means 'his', 'her', 'its' or 'their'. It is used for people and for companies or things."],
      ["where for places, when for times", "That's the time when she's usually at home.", "Where = in or at which (a place); when = at or on which (a time)."],
      ["non-defining clauses: extra information between commas", "The Pulse 2, which costs about half the price of most adult models, is made for students aged twelve to sixteen.", "The sentence is complete without the clause. Use commas, and never use that."],
    ],
    signals: {
      head: ["Defining clause", "Non-defining clause"],
      rows: [
        ["tells us which person or thing we mean", "adds extra information about someone or something we already know"],
        ["no commas", "commas before and after (or before and at the end of the sentence)"],
        ["who, which, that, whose, where, when", "who, which, whose, where, when (never that)"],
        ["The app that I use most is free.", "My phone, which I bought in May, is already slow."],
      ],
    },
    vn: "Lỗi hay gặp: lặp lại tân ngữ sau đại từ quan hệ (the app which I told you about it → bỏ \"it\"), dùng \"which\" cho người, và dùng \"that\" sau dấu phẩy. Với câu dựng từ gợi ý (cues), xem danh từ đứng trước là người, vật, nơi chốn hay thời gian để chọn đúng who/which/where/when.",
    trap: [
      { wrong: "The girl which sits next to me has a new phone.", right: "The girl who sits next to me has a new phone.", why: "Use who (or that) for people, not which." },
      { wrong: "My tablet, that I bought last year, is very slow.", right: "My tablet, which I bought last year, is very slow.", why: "Never use that in a non-defining clause between commas." },
      { wrong: "This is the app which I told you about it.", right: "This is the app which I told you about.", why: "Which already stands for 'the app', so do not add it again." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the word that best completes each sentence.",
        items: [
          { q: "The girl ______ laptop broke had to borrow one from the library.", options: ["who", "whose", "which", "where"], answer: 1 },
          { q: "This is the shop ______ I bought my headphones.", options: ["where", "which", "when", "who"], answer: 0 },
          { q: "I'll never forget the day ______ I got my first phone.", options: ["where", "which", "who", "when"], answer: 3 },
          { q: "The app ______ helps me learn new words is free.", options: ["who", "where", "which", "whose"], answer: 2 },
          { q: "My cousin, ______ is a software engineer, fixed my computer.", options: ["that", "who", "which", "whose"], answer: 1 },
          { q: "Mr Collins, ______ class won the coding competition, was very proud.", options: ["whose", "who", "that", "which"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete with a relative word",
        instruction: "Complete each sentence with who, which, that, whose, where or when.",
        items: [
          "A charger is something [[which|that]] gives power to a battery.",
          "Ms Harper is the teacher [[who|that]] showed us how to make a website.",
          "Do you remember the year [[when]] smartphones became popular?",
          "That's the café [[where]] you can charge your phone for free.",
          "I have a friend [[whose]] brother designs video games.",
          "Our tablet, [[which]] we bought four years ago, still works perfectly.",
        ],
      },
      {
        kind: "open",
        title: "C. Join the sentences",
        instruction: "Join the two sentences with a relative clause. Use commas where you need them.",
        items: [
          { q: "I have a friend. She makes videos about science.", answer: "I have a friend who makes videos about science." },
          { q: "This is the laptop. My uncle gave it to me.", answer: "This is the laptop (which / that) my uncle gave me." },
          { q: "That's the boy. His drone landed on our roof.", answer: "That's the boy whose drone landed on our roof." },
          { q: "The library is a quiet place. We do our homework there.", answer: "The library is a quiet place where we do our homework." },
          { q: "My grandmother lives in Kyoto. She has just bought her first smartphone.", answer: "My grandmother, who lives in Kyoto, has just bought her first smartphone." },
        ],
      },
    ],
  },

  listening: {
    title: "Grandad's new tablet",
    context: "You will hear Grace helping her grandfather to set up and use his new tablet.",
    speakers: {
      Grace: "female, British, 15-year-old student, patient and cheerful",
      Grandad: "male, British, retired man in his seventies, warm, a little unsure about technology",
    },
    script: [
      ["Grace", "Right, Grandad. This is your new tablet. First, let's charge it. The cable that came in the box goes in here, at the bottom."],
      ["Grandad", "This little hole? Lovely. And how do I turn it on?"],
      ["Grace", "Press the button on the side and hold it for three seconds. There you go. Now it's asking for a password. Choose one that you'll remember but other people can't guess. Not your birthday!"],
      ["Grandad", "What about the name of the dog I had when I was a boy? Nobody knows that."],
      ["Grace", "Perfect. Add a number at the end, too. Okay, now see these little pictures? They're called icons. Each icon opens an app. You just tap it once, gently, with one finger."],
      ["Grandad", "Like this? Oh! It's the camera. I can see my own nose!"],
      ["Grace", "Ha! Yes. Now, the app which you'll use most is this green one. It's for video calls. I've already added Aunt Emma, whose number was in your old phone, and Uncle Daniel."],
      ["Grandad", "So if I want to see the baby, I tap Emma's name?"],
      ["Grace", "Exactly. Then tap the camera symbol. Try Sunday afternoon. That's the time when she's usually at home."],
      ["Grandad", "Grace, I sometimes get messages from people who say I've won a prize. Should I answer them?"],
      ["Grace", "No, never. If a message asks for your bank details or a password, delete it. Real companies don't ask for those things by message. And if you're not sure, ring me first."],
      ["Grandad", "And where should I keep it at night?"],
      ["Grace", "On the table next to your bed, where the charger is. Plug it in every evening, and it'll be ready in the morning."],
      ["Grandad", "You're a better teacher than the instruction book, you know!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why is Grace helping her grandfather?", options: ["He has a new tablet.", "His old phone is broken.", "He wants to learn to take photos."], answer: 0 },
          { q: "What does Grace say about the password?", options: ["It should be his birthday.", "It should be easy for him to remember but hard for others to guess.", "It should be written in the instruction book."], answer: 1 },
          { q: "What should Grandad do with messages that ask for bank details?", options: ["Answer them quickly.", "Send them to Aunt Emma.", "Delete them."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the notes",
        instruction: "Listen again. Complete Grandad's notes with words from the conversation.",
        items: [
          "To turn it on: press the button on the side and hold it for [[three seconds|3 seconds]].",
          "The little pictures are called [[icons]].",
          "The green app is for [[video calls]].",
          "Aunt Emma is usually at home on [[Sunday afternoon]].",
          "At night: keep the tablet on the table next to my [[bed]].",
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
      "The engineer has a unique technique.",
      "The volunteer from Japan speaks Japanese and Chinese.",
    ],
    vn: "Trong bài thi trọng âm, từ có đuôi -ee, -eer, -ese, -ique, -oo gần như luôn nhấn vào chính đuôi đó (âm tiết cuối). Khi thấy một từ như vậy trong 4 lựa chọn, hãy so trọng âm của 3 từ còn lại với nó trước.",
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
      "How much time do you spend on screens each day?",
      "Which app do you find most useful? Why?",
      "Do you ever help older people in your family with technology?",
    ],
    card: {
      cue: "Talk for one minute about a device that you use every day.",
      points: ["what it is and when you got it", "what you use it for", "how you use it safely"],
      explain: "and explain how your life would be different without it.",
    },
    notes: [
      "device: small silver laptop, 14th birthday, from a shop near school",
      "use: homework, projects that need research, a word app",
      "video calls: cousin who lives in Edinburgh",
      "safety: strong password, no photos to people I don't know",
      "without it: go to the library, computers often busy",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to talk about my laptop, which I got for my fourteenth birthday. It's a small silver one that my parents bought from a shop near our school. I use it every day for homework, especially for projects that need a lot of research. I also use an app which helps me learn new words, and I make video calls to my cousin, who lives in Edinburgh. To stay safe, I use a strong password, and I never share photos with people whose names I don't know. Without my laptop, my life would be much harder. I'd have to go to the library, where the computers are often busy, every time I had homework. For me, it's not just a device. It's my study partner.",
    },
    part3: [
      "Should children under twelve have their own smartphones? Why or why not?",
      "How can young people protect their personal information online?",
      "Do you think people talk to each other less because of technology?",
    ],
    phrases: [
      "I'd like to talk about …, which …",
      "It's a … that …",
      "I use it every day for …",
      "To stay safe, I …",
      "Without it, my life would be …",
      "For me, it's not just a … It's …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email: how to use a video-call app",
        task: 2,
        prompt:
          "Your cousin Noah has just got a tablet and wants to make video calls to your grandparents, who live in another country. Write an email to Noah. In your email, explain how to set up and use the video-call app, say when is a good time to call, and give one or two tips for staying safe online.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "React to the news", develop: ["Great news about your new tablet!", "Here's how to …"] },
          { role: "Steps", idea: "Set up and make a call", develop: ["First, download the app which …", "Then … To make a call, just …"] },
          { role: "Time and safety", idea: "When to call; one or two safety tips", develop: ["The best time to call is …, when …", "Never accept calls from people whose …"] },
          { role: "Close", idea: "Friendly ending", develop: ["Have fun, and say hello from me!"] },
        ],
        model:
          "Hi Noah,\n\nGreat news about your new tablet! Here's how to make video calls to Grandma and Grandpa.\n\nFirst, download the app which has a green camera icon. It's free. Open it, choose a username and set a password that nobody can guess. Then tap 'Contacts' and add Grandma's number, which is in our family group chat. To make a call, just tap her name and then the camera symbol.\n\nThe best time to call is Sunday evening, when they've finished dinner and they're relaxing.\n\nOne more thing: never accept calls from people whose names you don't recognise, and don't share your location in the app.\n\nHave fun, and say hello from me!\n\nOlivia",
        trap: "Choose the relative word from the noun before it: an app which / that, a time when, people whose names. Do not repeat the object: \"the app which you use it\" is wrong.",
      },
      {
        label: "Writing B · Paragraph: a device that matters to me",
        task: 2,
        prompt: "Write a paragraph describing a device or app which you use every day. Say what it is, how you got it, what you use it for, and why it is important to you. Use at least three relative clauses.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Name the device", develop: ["The device which I use most is …"] },
          { role: "How you got it", idea: "Who gave it, when", develop: ["My aunt, who …, gave it to me …"] },
          { role: "What you use it for", idea: "One or two uses; the best feature", develop: ["The best feature is …, which …"] },
          { role: "Why it matters", idea: "Your feelings", develop: ["For me, it is more than a gadget. It is …"] },
        ],
        model:
          "The device which I use most is my e-reader, a small, light screen that holds hundreds of books. My aunt, who works in a bookshop in Westfield, gave it to me two years ago. Before that, I rarely read for fun, but now I read every evening and on the bus, when there is nothing else to do. The best feature is the built-in dictionary, which explains any word I don't know with one tap. The battery lasts for weeks, and the screen doesn't hurt my eyes like a phone screen does. For me, it is more than a gadget. It is a library that fits in my school bag, and it has made me a much more confident reader.",
        trap: "Put commas around extra information (My aunt, who works in a bookshop, …) but not around information that tells us which one (a library that fits in my school bag).",
      },
    ],
  },

  study: {
    grammar: [
      ["whose: possession", "Teachers whose students forget to silence their phones will love this feature", "whose + noun"],
      ["non-defining which, with commas", "The Pulse 2, which costs about half the price of most adult models, is made for students aged twelve to sixteen", "extra information; never that"],
      ["defining that, for things", "Like any device that connects to the internet", "no commas; that or which"],
      ["when for times", "That's the time when she's usually at home", "when = on or at which"],
    ],
    vocab: [
      ["device", "a machine made for a special job"],
      ["download", "copy an app or file from the internet"],
      ["privacy", "the right to keep your life to yourself"],
      ["location", "the place where someone is"],
      ["update", "add the newest version of software"],
      ["delete", "remove from a device"],
    ],
    phrases: [
      "download the free app",
      "connect … by Bluetooth",
      "choose a strong password",
      "share your location",
      "update the software",
      "check the privacy settings",
      "make a video call",
      "tap the icon",
    ],
    sentences: [
      "Like any device that connects to the internet, the Pulse 2 needs careful use.",
      "Real companies don't ask for those things by message.",
      "It is a library that fits in my school bag, and it has made me a much more confident reader.",
    ],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Word stress",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        { q: "", options: ["engineer", "volunteer", "Japanese", "computer"], answer: 3, why: "'Computer' is stressed on the second syllable (comPUter); the others take the stress on the ending: engiNEER, volunTEER, JapaNESE." },
        { q: "", options: ["unique", "technique", "comment", "bamboo"], answer: 2, why: "'Comment' is stressed on the first syllable (COMment); the others are stressed on the ending: uNIQUE, techNIQUE, bamBOO." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        { q: "The woman ______ designed this app is only nineteen years old.", options: ["who", "which", "whose", "where"], answer: 0, why: "The noun before the gap is a person and the gap is the subject of 'designed', so use who." },
        { q: "We visited a factory ______ smartphones are put together.", options: ["which", "where", "when", "whose"], answer: 1, why: "A factory is a place, and the clause is complete (smartphones are put together), so use where." },
        { q: "My grandfather still remembers the time ______ there were no mobile phones.", options: ["which", "where", "when", "who"], answer: 2, why: "'The time' is a time, so use when." },
        { q: "Is that the student ______ tablet was left in the computer room?", options: ["who", "which", "that", "whose"], answer: 3, why: "The gap is followed by a noun (tablet) and shows possession: the student's tablet, so use whose." },
        { q: "Before you install a new app, check its privacy ______ carefully.", options: ["settings", "sets", "setters", "setups"], answer: 0, why: "The collocation is 'privacy settings': the choices that control who can see your information." },
        { q: "Grace: \"Could you show me how to turn on subtitles?\" – Leo: \"______\"", options: ["You're welcome.", "Sure. Just tap the settings icon here.", "Yes, I could.", "No, thanks. I can do it myself."], answer: 1, why: "Grace asks for help, so Leo agrees and helps. 'Yes, I could' does not actually help her, and 'No, thanks' answers an offer." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "The phone / I / buy / last week / already / break.",
          options: [
            "The phone I bought it last week has already broken.",
            "The phone who I bought last week has already broken.",
            "The phone which I bought last week has already broken.",
            "The phone which I buy last week already broke it.",
          ],
          answer: 2,
          why: "Use which for a thing, the past simple for 'last week', and do not repeat 'it'. 'Already' goes with the present perfect: has already broken.",
        },
        {
          q: "Leo / be / the boy / whose / sister / teach / us / coding / last year.",
          options: [
            "Leo is the boy who his sister taught us coding last year.",
            "Leo is the boy whose his sister taught us coding last year.",
            "Leo is the boy whose sister teaches us coding last year.",
            "Leo is the boy whose sister taught us coding last year.",
          ],
          answer: 3,
          why: "Whose replaces 'his', so do not use both. 'Last year' needs the past simple: taught.",
        },
        {
          q: "Kyoto / be / the city / where / my cousin / study / robotics / now.",
          options: [
            "Kyoto is the city where my cousin is studying robotics now.",
            "Kyoto is the city which my cousin is studying robotics now.",
            "Kyoto is the city where my cousin studies robotics there now.",
            "Kyoto is the city where my cousin studied robotics now.",
          ],
          answer: 0,
          why: "Where stands for 'in the city', so do not add 'there'. 'Now' needs the present continuous: is studying.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "LIBRARY COMPUTERS: \"Please log out when you finish. Do not save files on the desktop.\"",
          options: [
            "You must save your work on the desktop before you leave.",
            "Sign out at the end and keep your files somewhere else.",
            "You can only use the computers for one hour.",
            "Turn the computer off at the wall when you finish.",
          ],
          answer: 1,
          why: "'Log out' means sign out, and 'do not save files on the desktop' means keep them in another place.",
        },
        {
          q: "NOTICE: \"Free Wi-Fi for customers only. Ask at the counter for today's password.\"",
          options: [
            "Anyone walking past can use the Wi-Fi without a password.",
            "The Wi-Fi password is the same every day.",
            "You need to be a customer to get the Wi-Fi password.",
            "Customers must bring their own password.",
          ],
          answer: 2,
          why: "'For customers only' means you must buy something there, and 'today's password' shows it changes every day.",
        },
        {
          q: "EXAM ROOM: \"All smartwatches must be removed and placed in your bag before the exam starts.\"",
          options: [
            "You must take off your smartwatch and put it away before the exam.",
            "You may wear your smartwatch if it is switched off.",
            "Smartwatches will be collected after the exam.",
            "You can check the time on your smartwatch during the exam.",
          ],
          answer: 0,
          why: "'Removed and placed in your bag' means you take it off your wrist and put it in your bag.",
        },
      ],
    },
  ],

  vnTip:
    "Câu hỏi biển báo (signs and notices): đừng chọn đáp án chỉ vì nó lặp lại nhiều từ giống trong biển. Hãy tự hỏi: biển này yêu cầu, cấm hay cho phép điều gì, và với ai? Sau đó chọn câu diễn đạt đúng ý đó bằng từ khác (log out = sign out, customers only = phải là khách hàng).",
};
