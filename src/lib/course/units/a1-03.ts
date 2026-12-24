/** A1 Unit 3, "Things around me". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A1_03: CourseUnit = {
  level: "A1",
  no: 3,
  code: "A1-03",
  title: "Things around me",
  theme: "Everyday objects",
  topic: "education",
  ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message",
  goals: [
    "name everyday objects and colours in English",
    "use a, an and plural nouns correctly",
    "use this, that, these and those to show things",
    "understand a short conversation about a lost bag",
    "say plural -s endings as /s/, /z/ or /ɪz/",
    "label a picture and write a short notice",
  ],

  warmup: {
    intro: "Open your bag. Put three things on your desk.",
    questions: [
      "What are the three things in English?",
      "What colour are they?",
      "What is your favourite thing in your bag?",
    ],
  },

  reading: {
    title: "My desk, my things",
    lead: "Leo Baker is a student in London. Here are the things on his desk.",
    paras: [
      "This is my desk. It's small, but it's my favourite place in the house. That's my laptop. It's old and grey, but it's very good.",
      "These are my books. The red book is an English dictionary, and the blue books are for maths. Those are my pens and pencils. The pens are black, and the pencils are green.",
      "This is an orange mug. It's a present from my sister. And that's my phone. It's white. These two boxes are for my photos and my old watches.",
      "Oh, and what's that next to the door? It's an umbrella. It's yellow, and it's very big. London is very rainy in summer!",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "A2 Key style: Reading Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Leo's laptop is ___.", options: ["new and grey", "old and grey", "old and white"], answer: 1 },
          { q: "The red book is ___.", options: ["an English dictionary", "a maths book", "a present from his sister"], answer: 0 },
          { q: "The orange mug is a present from ___.", options: ["his mother", "his friend", "his sister"], answer: 2 },
          { q: "What colour is the umbrella?", options: ["white", "yellow", "green"], answer: 1 },
          { q: "Where is the umbrella?", options: ["next to the door", "on the desk", "in a box"], answer: 0 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the text again. Write TRUE or FALSE.",
        items: [
          { q: "Leo's desk is very big.", answer: "FALSE" },
          { q: "His pens are black.", answer: "TRUE" },
          { q: "His phone is white.", answer: "TRUE" },
          { q: "The two boxes are for his books.", answer: "FALSE" },
          { q: "The umbrella is next to the door.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete the sentences. Write ONE WORD from the text for each answer.",
        items: [
          "The blue books are for [[maths]].",
          "Leo's pencils are [[green]].",
          "The two boxes are for Leo's photos and his old [[watches]].",
          "London is very [[rainy]] in summer.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["desk", "noun", "a table for work or study", "My desk is next to the window."],
      ["laptop", "noun", "a small computer that you can carry", "Her laptop is new and silver."],
      ["dictionary", "noun", "a book or an app with words and their meanings", "Look for the word in your dictionary."],
      ["pencil case", "noun", "a small bag or box for pens and pencils", "My pencil case is pink."],
      ["notebook", "noun", "a book with empty pages for writing", "Write the new words in your notebook."],
      ["mug", "noun", "a big cup for hot drinks", "This mug is for my tea."],
      ["box", "noun (plural: boxes)", "a container with four sides, often made of paper or wood", "The box is full of old toys."],
      ["umbrella", "noun", "you hold it over your head when it rains", "Take an umbrella today."],
      ["key", "noun", "a small metal thing for opening a door", "This key is for the front door."],
      ["colour", "noun", "red, blue, green, yellow, black, white …", "Blue is my favourite colour."],
    ],
    vn: "Người Việt hay nói \"a bag blue\" theo trật tự tiếng Việt (cái túi xanh). Trong tiếng Anh, màu đứng TRƯỚC danh từ: a blue bag, a red book. Hỏi màu: \"What colour is it?\"",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above.",
        items: [
          "Write your homework in your [[notebook]].",
          "My pens and pencils are in my [[pencil case]].",
          "It's very rainy today. Take your [[umbrella]].",
          "What's \"cái bàn\" in English? Look in a [[dictionary]].",
          "What [[colour]] is your phone? – It's black.",
          "Where's my [[key]]? It isn't in my bag.",
        ],
      },
    ],
  },

  grammar: {
    title: "a / an; plural nouns; this, that, these, those",
    notice: "Find these in the text: an English dictionary / an orange mug / These are my books. / Those are my pens and pencils. / two boxes. Why an and not a? Which words have -s or -es at the end?",
    rules: [
      ["a + consonant sound", "a small blue backpack", "Use a or an for ONE thing: a pen, a desk, a laptop."],
      ["an + vowel sound (a, e, i, o, u)", "It's an umbrella.", "an orange mug, an English dictionary, an old laptop"],
      ["plural: + -s / -es", "These two boxes are for my photos and my old watches.", "Most nouns: + s (books, pens). After s, x, sh, ch: + es (boxes, watches). Some are different: child → children, person → people."],
      ["this / these: near me", "This is my desk. These are my books.", "this + one thing; these + two or more things"],
      ["that / those: not near me", "That's my laptop. Those are my pens and pencils.", "that + one thing; those + two or more things"],
    ],
    signals: {
      head: ["", "One thing", "Two or more things"],
      rows: [
        ["near me", "this", "these"],
        ["not near me", "that", "those"],
      ],
    },
    vn: "Tiếng Việt không thêm gì vào danh từ khi nói số nhiều (\"hai quyển sách\"), nhưng tiếng Anh phải thêm -s: two books. Chọn a hay an theo ÂM đầu, không theo chữ cái: an umbrella, nhưng a university (vì âm /juː/).",
    trap: [
      { wrong: "This are my books.", right: "These are my books.", why: "Two or more things: these / those + are." },
      { wrong: "It's a umbrella.", right: "It's an umbrella.", why: "umbrella starts with a vowel sound, so use an." },
      { wrong: "I have two book.", right: "I have two books.", why: "After two, three, many … the noun needs -s." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. a or an?",
        instruction: "Choose a or an.",
        items: [
          { q: "___ umbrella", options: ["a", "an"], answer: 1 },
          { q: "___ pencil", options: ["a", "an"], answer: 0 },
          { q: "___ orange bag", options: ["a", "an"], answer: 1 },
          { q: "___ big desk", options: ["a", "an"], answer: 0 },
          { q: "___ old laptop", options: ["a", "an"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. One thing, two things",
        instruction: "Write the plural.",
        items: [
          "one book, two [[books]]",
          "one box, three [[boxes]]",
          "one watch, two [[watches]]",
          "one key, four [[keys]]",
          "one child, three [[children]]",
        ],
      },
      {
        kind: "choice",
        title: "C. this, that, these or those?",
        instruction: "Choose the correct word.",
        items: [
          { q: "(near me, one thing) ___ is my pen.", options: ["This", "These", "Those"], answer: 0 },
          { q: "(not near me, two things) ___ are my bags.", options: ["That", "Those", "These"], answer: 1 },
          { q: "(near me, three things) ___ are my keys.", options: ["This", "Those", "These"], answer: 2 },
          { q: "(not near me, one thing) ___ is my umbrella.", options: ["That", "Those", "These"], answer: 0 },
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "This are my pencils.", answer: "These are my pencils." },
          { q: "It's a orange mug.", answer: "It's an orange mug." },
          { q: "My bag is very big. I have three notebook in it.", answer: "My bag is very big. I have three notebooks in it." },
        ],
      },
    ],
  },

  listening: {
    title: "Is this your bag?",
    context: "You will hear a conversation at an English club. Adam is a student. His bag isn't in his classroom. Jenny works at the front desk.",
    speakers: {
      Adam: "male, young adult student, a bit worried",
      Jenny: "female, British, works at the front desk, kind and calm",
    },
    script: [
      ["Adam", "Excuse me. My bag isn't in the classroom. Is it here?"],
      ["Jenny", "Oh no! What colour is it?"],
      ["Adam", "It's blue. It's a small blue backpack."],
      ["Jenny", "Is this your bag?"],
      ["Adam", "No, it isn't. That's a black bag. My bag is blue."],
      ["Jenny", "OK. And what's in your bag?"],
      ["Adam", "Two notebooks, a pencil case and an umbrella. Oh, and my keys!"],
      ["Jenny", "Your keys? Are these your keys?"],
      ["Adam", "Let me see. Three keys on a red key ring. Yes, they are! Thank you!"],
      ["Jenny", "And look! What's that under the table? Is that your bag?"],
      ["Adam", "Yes, it is! My notebooks, my pencil case … but where's my umbrella?"],
      ["Jenny", "Is it a green umbrella?"],
      ["Adam", "Yes. It's green and white."],
      ["Jenny", "Those umbrellas over there are from the classrooms. Is this your umbrella?"],
      ["Adam", "Yes! That's my umbrella. Thank you very much!"],
      ["Jenny", "You're welcome. Have a nice day!"],
      ["Adam", "You too. Bye!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "A2 Key style: Listening Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "What is Adam's problem?", options: ["His phone isn't in his bag.", "His bag isn't in the classroom.", "His keys are at home."], answer: 1 },
          { q: "The black bag is ___.", options: ["Adam's bag", "Jenny's bag", "not Adam's bag"], answer: 2 },
          { q: "At the end, Adam is ___.", options: ["happy", "sad", "angry"], answer: 0 },
          { q: "What colour is Adam's bag?", options: ["black", "blue", "green"], answer: 1 },
          { q: "Who has Adam's keys?", options: ["Jenny", "his teacher", "another student"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "A2 Key style: Listening Part 2 (gap fill)",
        instruction: "You will hear the recording again. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        items: [
          "In the bag: two [[notebooks]], a pencil case and an umbrella",
          "Keys: [[3|three]] keys",
          "Key ring: [[red]]",
          "Where is the bag? Under the [[table]]",
          "Umbrella: [[green]] and white",
        ],
      },
    ],
  },

  pron: {
    title: "Plural -s: /s/, /z/ and /ɪz/",
    explain: [
      "The plural ending -s has three sounds.",
      "/s/ after the sounds p, t, k, f: desks, laptops, books, notebooks. /z/ after vowel sounds and most other sounds: pens, keys, phones, pencils.",
      "/ɪz/ after the sounds s, z, sh, ch, x, dge: boxes, watches, glasses, pencil cases. Only /ɪz/ adds a syllable: box (one) → box-es (two).",
    ],
    drill: [
      "/s/: books, desks, laptops, notebooks",
      "/z/: pens, keys, phones, pencils",
      "/ɪz/: boxes, watches, glasses, pencil cases",
      "These are my books.",
      "Those are my pens.",
      "These two boxes are for my watches.",
      "Three keys on a red key ring.",
    ],
    vn: "Người Việt hay bỏ âm -s ở cuối, nên \"books\" nghe như \"book\". Khi nói số nhiều, hãy nói rõ âm cuối /s/, /z/ hoặc /ɪz/. Với boxes, watches, hãy thêm một âm tiết: box-es, watch-es.",
    practice: [
      {
        kind: "choice",
        title: "Which sound is the ending?",
        instruction: "Say each word aloud. Choose the sound of the -s ending.",
        items: [
          { q: "pens", options: ["/s/", "/z/", "/ɪz/"], answer: 1 },
          { q: "books", options: ["/s/", "/z/", "/ɪz/"], answer: 0 },
          { q: "watches", options: ["/s/", "/z/", "/ɪz/"], answer: 2 },
          { q: "desks", options: ["/s/", "/z/", "/ɪz/"], answer: 0 },
          { q: "keys", options: ["/s/", "/z/", "/ɪz/"], answer: 1 },
          { q: "glasses", options: ["/s/", "/z/", "/ɪz/"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    exam: "A2 Key",
    practice: "Practice in the format of the Cambridge A2 Key Speaking test, at A1 level",
    part1: ["What's your name?", "What's in your bag today?", "What colour is your bag?", "What's your favourite colour?"],
    pictures: ["A: a phone", "B: a laptop", "C: a dictionary", "D: an umbrella", "E: a water bottle"],
    collab: {
      task: "Here are some things students take to school.",
      question: "Are these things important for students? Say why or why not.",
      prompts: ["a phone", "a laptop", "a dictionary", "an umbrella", "a water bottle"],
      decide: "Which thing do you need every day?",
    },
    model: {
      band: "A1: a strong answer",
      text: "A: Is a phone important for students?\nB: Yes, it is. I have my phone every day. What about you?\nA: Me too. A laptop is good, but it's big.\nB: Yes. I don't have a dictionary. It's on my phone!\nA: Ha! An umbrella is important in London. It's very rainy.\nB: That's true. And a water bottle?\nA: Yes, it's good. I think I need my phone every day.\nB: I agree.",
    },
    part4: ["What are the important things in a student's bag?", "What colours are popular for school bags?"],
    phrases: [
      "Is … important for students?",
      "Yes, it is. / No, it isn't.",
      "I have my … every day.",
      "…, but it's big.",
      "That's true.",
      "I agree.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Label a picture",
        task: 2,
        prompt:
          "Look at your desk, or a photo of it. Write labels for eight things. Use a or an, a colour, and plurals where you need them.",
        target: "8 labels (about 40 words)",
        plan: [
          { role: "One thing", idea: "a / an + colour + noun", develop: ["a grey laptop", "an orange mug"] },
          { role: "Two or more", idea: "number + colour + plural noun", develop: ["two blue notebooks", "three black pens"] },
          { role: "Check", idea: "Read your labels again", develop: ["an before a vowel sound", "-s / -es on plurals"] },
        ],
        model:
          "1 a grey laptop\n2 an English dictionary\n3 two blue notebooks\n4 three black pens\n5 an orange mug\n6 a small white lamp\n7 two brown boxes for my photos\n8 four green pencils in a pink pencil case",
        trap: "The colour comes before the noun: a blue notebook, not a notebook blue.",
      },
      {
        label: "Writing 2 · A2 Key style Part 6 (note)",
        task: 2,
        prompt:
          "Your bag isn't in your classroom. Write a note for the noticeboard at your English club.\n\nIn your note:\n• say what your bag is like\n• say what is in it\n• give your name and your class",
        notes: ["what it is like", "what is in it", "name and class"],
        target: "Write 25 words or more.",
        plan: [
          { role: "Title", idea: "A short, clear title", develop: ["LOST: MY BAG!"] },
          { role: "The bag", idea: "Size and colour", develop: ["It's a small red bag."] },
          { role: "In the bag", idea: "Three or four things", develop: ["two English books, a black pencil case, an umbrella"] },
          { role: "Me", idea: "Name, class and thanks", develop: ["My name is … and I'm in Class …", "Thank you!"] },
        ],
        model:
          "LOST: MY BAG!\n\nIt's a small red bag. In the bag: two English books, a black pencil case and an umbrella. The umbrella is yellow. My name is Ruby Moore, and I'm in Class A1, Room 12. Thank you!",
        trap: "Use an before a vowel sound: an umbrella, an English book.",
      },
    ],
  },

  study: {
    grammar: [
      ["an + vowel sound", "It's an umbrella.", "an before a, e, i, o, u sounds"],
      ["plural -es", "These two boxes are for my photos and my old watches", "box → boxes, watch → watches"],
      ["these + are", "These are my books.", "two or more things near me"],
      ["those + are", "Those are my pens and pencils.", "two or more things not near me"],
    ],
    vocab: [
      ["dictionary", "a book or app with words and meanings"],
      ["laptop", "a small computer you can carry"],
      ["pencil case", "a small bag for pens and pencils"],
      ["notebook", "a book for writing in"],
      ["umbrella", "you hold it over your head when it rains"],
      ["key", "a small metal thing for opening a door"],
    ],
    phrases: [
      "What colour is it?",
      "a small blue backpack",
      "an English dictionary",
      "a present from my sister",
      "next to the door",
      "Is this your bag?",
      "Yes, they are!",
      "Have a nice day!",
    ],
    sentences: ["This is my desk.", "Is this your bag?", "That's my umbrella."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "It's [[an]] orange bag.",
        "(near me) [[These]] are my new shoes.",
        "I have three [[boxes]] for my photos.",
        "What [[colour]] is your umbrella? – It's yellow.",
        "(not near me, one thing) [[That]] is my laptop.",
        "Write the new words in your [[notebook]].",
      ],
    },
  ],

  vnTip: "Dán giấy nhớ tiếng Anh lên các đồ vật trong phòng: a lamp, two pillows, an umbrella. Mỗi lần nhìn thấy, đọc to và nhớ nói rõ âm -s cuối của danh từ số nhiều.",
};
