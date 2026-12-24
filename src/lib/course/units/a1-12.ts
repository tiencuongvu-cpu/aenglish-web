/** A1 Unit 12, "Celebrations". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A1_12: CourseUnit = {
  level: "A1",
  no: 12,
  code: "A1-12",
  title: "Celebrations",
  theme: "Festivals and plans",
  topic: "culture",
  ielts: "Speaking Part 1 starter: talk about festivals and your plans",
  goals: [
    "read about a family's plans for Christmas and find the main facts",
    "use be going to for plans and would like to for wishes",
    "say dates with ordinal numbers: the first, the twelfth, the thirty-first",
    "understand a short conversation about a birthday party",
    "say /θ/ in ordinal numbers clearly",
    "write a short invitation to a party",
  ],

  warmup: {
    intro: "Work with a partner. Think about festivals and parties in your family.",
    questions: [
      "What is your favourite festival?",
      "When is your birthday?",
      "What are you going to do next weekend?",
    ],
  },

  reading: {
    title: "Our Christmas plans",
    lead: "Fiona is fifteen and lives in London. Christmas is two weeks away, and her family is very busy.",
    paras: [
      "Christmas is the biggest festival in Britain. It's on the twenty-fifth of December. This year, we're going to celebrate it at my grandparents' house in Norfolk.",
      "Before Christmas, we're going to clean the house. My dad is going to buy a small Christmas tree, and my mum and I are going to make mince pies. I'm going to wrap the presents too!",
      "On the first day, Christmas Day, we're going to visit my dad's family. On the second day, Boxing Day, we're going to visit my mum's family. On the third day, I'm going to visit my best friend. Children get small presents in red stockings.",
      "Christmas is also a time for wishes. This year, I would like to be a better student, and I'd like to travel to Brighton in the summer. What are your plans?",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "Where is Fiona's family going to celebrate Christmas?", options: ["at home in London", "at her grandparents' house", "in Brighton"], answer: 1 },
          { q: "Who is going to buy a Christmas tree?", options: ["Fiona's dad", "Fiona's mum", "Fiona"], answer: 0 },
          { q: "Who is Fiona going to visit on the third day?", options: ["her dad's family", "her mum's family", "her best friend"], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the text again. Write TRUE or FALSE.",
        items: [
          { q: "Christmas is on the twenty-fifth of December.", answer: "TRUE" },
          { q: "Fiona's family is going to celebrate Christmas in London.", answer: "FALSE" },
          { q: "Fiona and her mum are going to make mince pies.", answer: "TRUE" },
          { q: "On Christmas Day, the family is going to visit Fiona's mum's family.", answer: "FALSE" },
          { q: "Fiona would like to travel to Brighton in the summer.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete the sentences. Write ONE OR TWO WORDS from the text.",
        items: [
          "Christmas is the biggest [[festival]] in Britain.",
          "Fiona's grandparents live in [[Norfolk]].",
          "Before Christmas, the family is going to [[clean]] the house.",
          "Children get small presents in red [[stockings]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["festival", "noun", "a special day or time when a lot of people celebrate", "Halloween is a festival for children."],
      ["celebrate", "verb", "do something special and happy for an important day", "We celebrate my grandma's birthday with a big dinner."],
      ["Boxing Day", "noun", "the day after Christmas Day, the 26th of December", "We always visit my aunt on Boxing Day."],
      ["Christmas tree", "noun", "a small green tree with lights; many families put one in the living room for Christmas", "There is a Christmas tree in our living room."],
      ["wrap", "verb", "put leaves or paper around something", "Can you help me wrap this present?"],
      ["stocking", "noun", "a big red sock for small presents at Christmas", "My little brother finds sweets in his stocking."],
      ["wish", "noun", "something you hope for", "My wish for this year is to pass my English test."],
      ["first / second / third", "ordinal numbers", "numbers for order or dates: 1st, 2nd, 3rd", "My birthday is on the third of May."],
      ["party", "noun", "a time when friends meet to eat, play and have fun together", "We're going to have a party at the end of the school year."],
      ["invite", "verb", "ask someone to come to a party or an event", "I'd like to invite you to my house for dinner."],
    ],
    vn: "Số thứ tự: first (1st), second (2nd), third (3rd), sau đó thêm -th: fourth (4th), fifth (5th). Viết ngày \"15th March\" nhưng đọc \"the fifteenth of March\". \"stocking\" là \"chiếc tất đựng quà Giáng sinh\".",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above.",
        items: [
          "January is the [[first|1st]] month of the year.",
          "Children love Christmas because they get [[presents]].",
          "We [[celebrate]] Bonfire Night with fireworks and sparklers.",
          "Can you help me [[wrap]] this present for Mum?",
          "I'd like to [[invite]] all my classmates to my party.",
          "My [[wish]] for the new year is to be healthy and happy.",
        ],
      },
    ],
  },

  grammar: {
    title: "be going to and would like to",
    notice: "Find these sentences in the text. Which ones are plans? Which one is a wish? \"We're going to clean the house.\" / \"My dad is going to buy a small Christmas tree.\" / \"I'm going to wrap the presents too!\"",
    rules: [
      ["I am ('m) going to + verb", "I'm going to visit my best friend", "A plan: you decided it before now."],
      ["he / she / it is ('s) going to + verb", "My dad is going to buy a small Christmas tree", "One other person's plan."],
      ["we / you / they are ('re) going to + verb", "we're going to clean the house", "Two or more people."],
      ["Negative and question", "Are you going to visit your grandparents?", "I'm not going to … / Is she going to …? Yes, she is. / No, she isn't."],
      ["would like to + verb ('d like to)", "I'd like to travel to Brighton in the summer", "A wish, or something you want to do. It is more polite than want to."],
    ],
    signals: {
      head: ["Future time phrases", "Examples"],
      rows: [
        ["tomorrow", "I'm going to clean my room tomorrow."],
        ["next week / next year", "We're going to visit York next year."],
        ["this weekend / this summer", "She's going to learn to swim this summer."],
        ["on Christmas Day", "We're going to visit my grandparents on Christmas Day."],
      ],
    },
    vn: "Người Việt hay nói \"I going to\" (thiếu am) hoặc \"I'm going to visited\" (thêm -ed). Công thức: am / is / are + going to + động từ nguyên mẫu. \"I'd like to\" cũng là \"Tôi muốn…\" nhưng lịch sự hơn \"I want to\".",
    trap: [
      { wrong: "I going to visit my grandma.", right: "I'm going to visit my grandma.", why: "You need am / is / are before going to." },
      { wrong: "She is going to buys flowers.", right: "She is going to buy flowers.", why: "After going to, use the base verb: buy, not buys." },
      { wrong: "I would like travel to Harrogate.", right: "I would like to travel to Harrogate.", why: "would like + to + verb." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "My parents ___ going to clean the house.", options: ["is", "are"], answer: 1 },
          { q: "I'm going to ___ my cousins at Christmas.", options: ["visit", "visiting", "visited"], answer: 0 },
          { q: "Would you like ___ to my party?", options: ["come", "to come", "coming"], answer: 1 },
          { q: "___ your brother going to make mince pies?", options: ["Are", "Is", "Am"], answer: 1 },
          { q: "We ___ going to stay at home this Christmas. We're going to travel.", options: ["aren't", "isn't"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write be going to + verb",
        instruction: "Use be going to and the verb in brackets.",
        items: [
          "Next week, my sister (buy) [[is going to buy|'s going to buy]] a new dress.",
          "We (watch) [[are going to watch|'re going to watch]] the fireworks at the lake.",
          "I (not / eat) [[am not going to eat|'m not going to eat]] too many sweets this Christmas.",
          "My friends (have) [[are going to have|'re going to have]] a party on Saturday.",
          "Dad (decorate) [[is going to decorate|'s going to decorate]] the house with flowers.",
        ],
      },
      {
        kind: "gaps",
        title: "C. would like to",
        instruction: "Write would like to and the verb in brackets.",
        items: [
          "My mum (go) [[would like to go|'d like to go]] to York next spring.",
          "We (invite) [[would like to invite|'d like to invite]] you to our party.",
          "(you / come) [[Would you like to come]] to my birthday party?",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "We are going to visiting Bath.", answer: "We are going to visit Bath." },
          { q: "He going to make a cake.", answer: "He is going to make a cake." },
          { q: "I would like go to the fireworks.", answer: "I would like to go to the fireworks." },
        ],
      },
    ],
  },

  listening: {
    title: "A birthday party",
    context: "You will hear two classmates, Laura and Ben. Laura is planning a party.",
    speakers: {
      Laura: "student, teenage girl, excited",
      Ben: "student, teenage boy, Australian accent, friendly",
    },
    script: [
      ["Laura", "Hi, Ben. It's my birthday next month, and I'm going to have a party. Would you like to come?"],
      ["Ben", "Yes, I'd love to! When is it?"],
      ["Laura", "My birthday is on the twelfth of March, but the party is on Saturday, the fourteenth."],
      ["Ben", "The fourteenth of March. OK. Where is it going to be?"],
      ["Laura", "At my house. It's on High Street, number thirty."],
      ["Ben", "Great. What are you going to do?"],
      ["Laura", "We're going to eat pizza and play games. And my brother is going to play the guitar."],
      ["Ben", "Cool! What time does it start?"],
      ["Laura", "At six o'clock in the evening."],
      ["Ben", "Would you like me to bring something?"],
      ["Laura", "Yes, please. Can you bring some drinks? Maybe orange juice."],
      ["Ben", "Sure. Are you going to invite all our class?"],
      ["Laura", "No, just ten friends. My house is small!"],
      ["Ben", "OK. I'd like to make you a birthday card, too."],
      ["Laura", "Aw, thank you!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why is Laura going to have a party?", options: ["It's Christmas.", "It's her birthday.", "It's the end of the school year."], answer: 1 },
          { q: "Who is going to play the guitar?", options: ["Laura's brother", "Ben", "Laura"], answer: 0 },
          { q: "What is Ben going to bring?", options: ["pizza", "a guitar", "orange juice"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the party notes",
        instruction: "Listen again. Complete the notes. Write ONE WORD OR A NUMBER for each answer.",
        items: [
          "Laura's birthday: the [[twelfth|12th]] of March",
          "Party: Saturday, the [[fourteenth|14th]] of March",
          "Place: Laura's house, number [[thirty|30]], High Street",
          "Time: [[six|6]] o'clock in the evening",
          "Food: [[pizza]]",
          "Number of friends: [[ten|10]]",
        ],
      },
    ],
  },

  pron: {
    title: "Ordinal numbers and /θ/",
    explain: [
      "Most ordinal numbers end in -th /θ/: fourth, fifth, sixth, twelfth, twentieth. First, second and third are different.",
      "To say /θ/, put the tip of your tongue between your teeth and blow out gently. It is not /t/ and it is not /s/.",
      "Sometimes /θ/ comes after another consonant: fifth /fɪfθ/, sixth /sɪksθ/, twelfth /twelfθ/. Say them slowly first.",
    ],
    drill: [
      "fourth, fifth, sixth",
      "seventh, eighth, ninth, tenth",
      "twelfth, thirteenth, twentieth",
      "My birthday is on the fourth of May.",
      "The party is on the fourteenth.",
      "Thanks! I think it's on the thirtieth.",
    ],
    vn: "Người Việt hay đọc /θ/ thành /t/ (\"tank you\") hoặc /s/ (\"sank you\"). Hãy đặt đầu lưỡi giữa hai hàm răng. Nhớ đọc rõ âm cuối: \"fifth\" khác \"fifty\", \"sixth\" khác \"six\".",
    practice: [
      {
        kind: "choice",
        title: "Say the number",
        instruction: "Choose the correct word for each number. Then say it aloud.",
        items: [
          { q: "5th", options: ["five", "fifth", "fifty"], answer: 1 },
          { q: "3rd", options: ["third", "three", "thirty"], answer: 0 },
          { q: "12th", options: ["twelve", "twentieth", "twelfth"], answer: 2 },
          { q: "20th", options: ["twentieth", "twenty", "twelfth"], answer: 0 },
          { q: "2nd", options: ["two", "second", "twice"], answer: 1 },
          { q: "30th", options: ["thirteenth", "thirty", "thirtieth"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "What is your favourite festival?",
      "What do you usually do at Christmas?",
      "Do you like parties? Why / why not?",
      "What are you going to do next weekend?",
    ],
    card: {
      cue: "Describe a celebration you are going to have soon.",
      points: ["what it is and when it is", "who is going to be there", "what you are going to do"],
      explain: "and say why you are happy about it.",
    },
    notes: ["Bonfire Night: the fifth of November", "grandma's house in Ely, all my cousins", "going to make a bonfire, eat toffee apples", "evening: watch the fireworks in the park", "happy: see my cousins again"],
    model: {
      band: "A1 model",
      text:
        "I'd like to talk about Bonfire Night. It's on the fifth of November. This year, I'm going to celebrate it at my grandma's house in Ely. All my cousins are going to be there. We're going to make a bonfire and eat toffee apples. In the evening, we're going to watch the fireworks in the park. I'm very happy because I'd like to see all my cousins again.",
    },
    part3: [
      "Why do children love Christmas?",
      "How do people in your family celebrate birthdays?",
      "Which festival in another country would you like to see?",
    ],
    phrases: [
      "I'm going to …",
      "We're going to …",
      "Would you like to come?",
      "I'd love to!",
      "It's on the … of …",
      "I'd like to …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing · An invitation",
        task: 2,
        prompt:
          "You are going to have a party. Write an invitation to a friend. Say what the party is for, give the date, the time and the place, and say what you are going to do.",
        target: "30–50 words",
        plan: [
          { role: "Hello", idea: "Greet your friend", develop: ["Hi …,"] },
          { role: "Invitation", idea: "Say what the party is for and invite your friend", develop: ["I'm going to have a … party.", "I'd like to invite you!"] },
          { role: "Details", idea: "Date, time and place", develop: ["It's on the … of …", "at … o'clock, at my house"] },
          { role: "Plans and end", idea: "What you are going to do; ask and sign off", develop: ["We're going to …", "Would you like to come?", "See you there!"] },
        ],
        model:
          "Hi Kevin,\n\nI'm going to have a New Year party, and I'd like to invite you! It's on the thirty-first of December, at eight o'clock in the evening, at my house. We're going to eat pizza and watch the fireworks. Would you like to come?\n\nSee you there!\nSarah",
        trap: "Write dates with st, nd, rd or th: the 31st of December, the 2nd of May. Say \"the thirty-first of December\", not \"thirty-one December\".",
      },
    ],
  },

  study: {
    grammar: [
      ["we're going to + verb", "we're going to clean the house", "a plan for the future"],
      ["he / she is going to + verb", "My dad is going to buy a small Christmas tree", "another person's plan"],
      ["I'm going to + verb", "I'm going to visit my best friend", "my plan"],
      ["would like to + verb", "I would like to be a better student", "a wish; polite"],
    ],
    vocab: [
      ["festival", "a special time when people celebrate"],
      ["celebrate", "do something special for an important day"],
      ["stocking", "a big red sock for presents at Christmas"],
      ["wrap", "put leaves or paper around something"],
      ["wish", "something you hope for"],
      ["invite", "ask someone to come to a party"],
    ],
    phrases: ["Boxing Day", "the biggest festival", "make mince pies", "on Christmas Day", "a time for wishes", "Would you like to come?", "I'd love to!", "on the twelfth of March"],
    sentences: ["Christmas is also a time for wishes.", "Would you like to come?", "I'm going to wrap the presents too!"],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Write one word or number in each gap.",
      items: [
        "We're [[going]] to visit our grandparents at Christmas.",
        "My sister [[is]] going to make a cake for the party.",
        "Would you like [[to]] come to my party?",
        "Children get small presents in red [[stockings]].",
        "December is the [[twelfth|12th]] month of the year.",
        "Christmas is the biggest [[festival]] in Britain.",
      ],
    },
  ],

  vnTip: "Viết 3 kế hoạch thật của bạn cho tháng tới bằng \"I'm going to…\" và 1 mong ước bằng \"I'd like to…\". Ghi ngày sinh của người thân bằng tiếng Anh (the fourth of May) và đọc to, chú ý âm /θ/.",
};
