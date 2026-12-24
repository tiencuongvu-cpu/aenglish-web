/** A1 Unit 7, "Free time". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A1_07: CourseUnit = {
  level: "A1",
  no: 7,
  code: "A1-07",
  title: "Free time",
  theme: "Hobbies",
  topic: "culture",
  ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message",
  goals: [
    "read a club notice and find information",
    "use can and can't to talk about ability",
    "say how often you do things with always, usually, often, sometimes and never",
    "understand a conversation and complete a club form",
    "hear and say the difference between can and can't",
    "talk about your hobby and write a club form and a message",
  ],

  warmup: {
    intro: "Work with a partner. Look at these activities: football, swimming, drawing, the guitar, badminton, cooking.",
    questions: [
      "Which activities can you do?",
      "Which one do you want to learn?",
      "What do you do at the weekend?",
    ],
  },

  reading: {
    title: "Join the Sunflower Youth Club!",
    lead: "This notice is on the board at a community centre in Islington, London.",
    paras: [
      "Do you have free time at the weekend? Come to the Sunflower Youth Club! We are open on Saturday and Sunday from eight o'clock to five o'clock, and the club is free for students.",
      "Sports: You can play badminton, table tennis and football here. Our football team often plays matches with other clubs. Can't swim? No problem! Mr Owen gives swimming lessons every Sunday morning.",
      "Music and art: We have guitar and drawing classes for beginners. Our students usually start with easy songs and simple pictures.",
      "Meet our members! \"I'm Hannah, and I'm fifteen. I can play the piano, but I can't draw. I always come to the club on Saturday.\" \"I'm Leo. I can swim very well, so I sometimes help Mr Owen with his lessons. I'm never late!\"",
      "Do you want to join? Ask at the club office on the ground floor.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "A2 Key style: Reading Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "When is the club open?", options: ["every day", "on Saturday and Sunday", "only on Sunday"], answer: 1 },
          { q: "Who gives swimming lessons?", options: ["Mr Owen", "Hannah", "Leo"], answer: 0 },
          { q: "What can't Hannah do?", options: ["play the piano", "swim", "draw"], answer: 2 },
          { q: "How can you join the club?", options: ["Phone Mr Greg.", "Ask at the club office.", "Write an email."], answer: 1 },
          { q: "What can Leo do very well?", options: ["play the piano", "swim", "draw"], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the notice again. Write TRUE or FALSE.",
        items: [
          { q: "The club is free for students.", answer: "TRUE" },
          { q: "The football team never plays matches.", answer: "FALSE" },
          { q: "The guitar classes are for very good players.", answer: "FALSE" },
          { q: "Hannah can play the piano.", answer: "TRUE" },
          { q: "Leo is often late.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Find the word",
        instruction: "Complete the sentences. Write ONE WORD from the notice for each answer.",
        items: [
          "The club is open from eight o'clock to [[five]] o'clock.",
          "Mr Owen gives [[swimming]] lessons on Sunday morning.",
          "Students in the guitar class usually start with easy [[songs]].",
          "The club office is on the [[ground]] floor.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["free time", "noun", "time when you are not at work or school", "I read books in my free time."],
      ["badminton", "noun", "a sport: you hit a light ball with feathers over a high net", "We play badminton in the park after school."],
      ["table tennis", "noun", "a sport: you hit a small ball over a net on a table", "My dad and I play table tennis on Sunday."],
      ["team", "noun", "a group of people who play a sport together", "There are eleven players in a football team."],
      ["match", "noun", "a game between two teams or two players", "Our school has a football match on Friday."],
      ["swim", "verb", "move your body through water", "My little sister can swim."],
      ["guitar", "noun", "a musical instrument with six strings", "My cousin plays the guitar and sings."],
      ["draw", "verb", "make a picture with a pen or pencil", "I like drawing animals."],
      ["member", "noun", "a person in a club or group", "Our club has forty members."],
      ["join", "verb", "become a member of a club or group", "I want to join the art club."],
    ],
    vn: "Với nhạc cụ, dùng \"play the + nhạc cụ\": play the guitar, play the piano. Với môn thể thao thì không có \"the\": play football, play badminton.",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "Do you want to [[join]] our chess club?",
          "We have a football [[match]] on Saturday.",
          "She plays the [[guitar]] in the school band.",
          "Our club has a lot of new [[members]].",
          "I can't [[swim]], so I don't go to the pool.",
          "In my [[free time]], I watch films.",
        ],
      },
    ],
  },

  grammar: {
    title: "can / can't; how often?",
    notice: "Find these sentences in the text. Which words tell us what people are able to do? Which words tell us how often? I can play the piano, but I can't draw. / I always come to the club on Saturday. / I sometimes help Mr Owen with his lessons. / I'm never late!",
    rules: [
      ["can + verb", "I can swim very well.", "Ability. Same form for all people: I can, she can, they can. No to and no -s."],
      ["can't (cannot) + verb", "I can't draw.", "No ability."],
      ["Can + you + verb?", "Can you swim?", "Questions. Short answers: Yes, I can. / No, I can't."],
      ["always / usually / often / sometimes / never + verb", "I always come to the club on Saturday.", "How often. The adverb goes before the main verb."],
      ["am / is / are + adverb", "I'm never late!", "After am, is and are, the adverb goes after the verb."],
    ],
    signals: {
      head: ["Adverb", "How often?"],
      rows: [
        ["always", "100%"],
        ["usually", "about 80%"],
        ["often", "about 60%"],
        ["sometimes", "about 30%"],
        ["never", "0%"],
      ],
    },
    vn: "Người Việt hay đặt trạng từ tần suất ở cuối câu như tiếng Việt (\"I go to the club always\"). Trong tiếng Anh, always, usually, often, sometimes, never đứng trước động từ chính, nhưng đứng sau am/is/are.",
    trap: [
      { wrong: "She cans play the piano.", right: "She can play the piano.", why: "can never changes: no -s after he or she." },
      { wrong: "I can to swim.", right: "I can swim.", why: "After can, use the verb with no to." },
      { wrong: "I go always to the club on Saturday.", right: "I always go to the club on Saturday.", why: "Put always, usually, often, sometimes and never before the main verb." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "My brother ___ the guitar.", options: ["can play", "cans play"], answer: 0 },
          { q: "I can't ___ very well.", options: ["to draw", "draw"], answer: 1 },
          { q: "___ you play badminton?", options: ["Are", "Can"], answer: 1 },
          { q: "We ___ to the pool on Saturday.", options: ["go often", "often go"], answer: 1 },
          { q: "He ___ late for football.", options: ["is never", "never is"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. can or can't?",
        instruction: "Write can or can't.",
        items: [
          "Fish [[can]] swim, but they [[can't|cannot]] walk.",
          "Babies [[can't|cannot]] read.",
          "[[Can]] you play table tennis? Yes, I can.",
          "I [[can't|cannot]] play the piano, but I want to learn.",
        ],
      },
      {
        kind: "open",
        title: "C. Put the word in the right place",
        instruction: "Write the sentence again with the word in brackets.",
        items: [
          { q: "I play football after school. (often)", answer: "I often play football after school." },
          { q: "My sister is late. (never)", answer: "My sister is never late." },
          { q: "We have dinner at seven. (usually)", answer: "We usually have dinner at seven." },
          { q: "He goes swimming on Sunday. (sometimes)", answer: "He sometimes goes swimming on Sunday." },
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "He can plays the guitar.", answer: "He can play the guitar." },
          { q: "I don't can swim.", answer: "I can't swim." },
          { q: "They watch always TV in the evening.", answer: "They always watch TV in the evening." },
        ],
      },
    ],
  },

  listening: {
    title: "Joining the club",
    context: "You will hear Danny, a teenager, at the office of the Sunflower Youth Club. Ms Pearson works at the club.",
    speakers: {
      "Ms Pearson": "female, club office worker, warm and clear",
      Danny: "male, fourteen-year-old boy, a little shy",
    },
    script: [
      ["Ms Pearson", "Hello! Welcome to the Sunflower Youth Club. Do you want to join?"],
      ["Danny", "Yes, please."],
      ["Ms Pearson", "Great. What's your name?"],
      ["Danny", "Danny. Danny Taylor."],
      ["Ms Pearson", "And how old are you, Danny?"],
      ["Danny", "I'm fourteen."],
      ["Ms Pearson", "OK. What do you do in your free time?"],
      ["Danny", "I often play table tennis with my brother. I'm quite good!"],
      ["Ms Pearson", "Can you play football?"],
      ["Danny", "Yes, I can, but I don't play very often. I sometimes play with my friends after school."],
      ["Ms Pearson", "And can you swim?"],
      ["Danny", "No, I can't. I never go to the pool. But I want to learn."],
      ["Ms Pearson", "No problem. Mr Owen gives swimming lessons on Sunday morning."],
      ["Danny", "Great! And can I learn the guitar here? My sister can play the guitar, and I always listen to her."],
      ["Ms Pearson", "Yes, you can. The guitar class is on Saturday afternoon, at two o'clock."],
      ["Danny", "Perfect. I'm usually free on Saturday afternoon."],
      ["Ms Pearson", "Here's your club card. See you on Saturday!"],
      ["Danny", "Thank you!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "A2 Key style: Listening Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Who does Danny play table tennis with?", options: ["his sister", "his brother", "his friends"], answer: 1 },
          { q: "Why does Danny want swimming lessons?", options: ["He swims very well.", "His brother can't swim.", "He can't swim, and he wants to learn."], answer: 2 },
          { q: "When is the guitar class?", options: ["on Saturday afternoon", "on Sunday morning", "after school every day"], answer: 0 },
          { q: "Who plays the guitar in Danny's family?", options: ["his brother", "his sister", "his dad"], answer: 1 },
          { q: "What does Ms Pearson give Danny at the end?", options: ["a club card", "a guitar", "a timetable"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "A2 Key style: Listening Part 2 (gap fill)",
        instruction: "You will hear the recording again. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        items: [
          "Age: [[fourteen|14]]",
          "Plays football: [[sometimes]], after school",
          "Swimming lessons: on Sunday [[morning]]",
          "Wants to learn: the [[guitar]]",
          "Free on: Saturday [[afternoon]]",
        ],
      },
    ],
  },

  pron: {
    title: "can /kən/ and can't /kɑːnt/",
    explain: [
      "In a sentence, can is weak and short: /kən/. The main verb has the stress: I can SWIM.",
      "can't is strong and long: /kɑːnt/. The /t/ is often very soft, so listen for the long /ɑː/ and the stress: I CAN'T swim.",
      "In short answers, can is strong: Yes, I can /kæn/.",
    ],
    drill: [
      "I can swim.",
      "I can't swim.",
      "She can play the piano.",
      "He can't draw.",
      "Can you dance? Yes, I can.",
      "Can you play the guitar? No, I can't.",
      "We can play badminton, but we can't play tennis.",
    ],
    vn: "Người Việt hay đọc \"can\" và \"can't\" giống nhau vì bỏ âm /t/ cuối. Hãy đọc \"can\" thật nhẹ và nhanh trong câu khẳng định; đọc \"can't\" dài hơn, nhấn mạnh, và giữ âm /t/ nhẹ ở cuối.",
    practice: [
      {
        kind: "choice",
        title: "Weak can, strong can or can't?",
        instruction: "Say each sentence aloud. How do you say can or can't in it?",
        items: [
          { q: "I can swim.", options: ["/kən/ (weak)", "/kæn/ (strong)", "/kɑːnt/"], answer: 0 },
          { q: "Yes, I can.", options: ["/kən/ (weak)", "/kæn/ (strong)", "/kɑːnt/"], answer: 1 },
          { q: "I can't draw.", options: ["/kən/ (weak)", "/kæn/ (strong)", "/kɑːnt/"], answer: 2 },
          { q: "Can you dance?", options: ["/kən/ (weak)", "/kæn/ (strong)", "/kɑːnt/"], answer: 0 },
          { q: "She can't sing.", options: ["/kən/ (weak)", "/kæn/ (strong)", "/kɑːnt/"], answer: 2 },
          { q: "Yes, he can.", options: ["/kən/ (weak)", "/kæn/ (strong)", "/kɑːnt/"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    exam: "A2 Key",
    practice: "Practice in the format of the Cambridge A2 Key Speaking test, at A1 level",
    part1: ["What's your name?", "What do you do in your free time?", "Can you play a musical instrument?", "What sports can you play?"],
    pictures: ["A: playing football", "B: swimming", "C: a guitar lesson", "D: drawing", "E: playing table tennis"],
    collab: {
      task: "Here are some things to do at a youth club.",
      question: "Do you like these activities? Say why or why not.",
      prompts: ["football", "swimming", "guitar lessons", "drawing", "table tennis"],
      decide: "Which activity is the best for you?",
    },
    model: {
      band: "A1: a strong answer",
      text: "A: Do you like playing football?\nB: Yes, I do. I often play with my friends. What about you?\nA: I can play football, but I don't like it. I like swimming.\nB: I can't swim! I want to learn.\nA: Guitar lessons are fun. My sister can play the guitar.\nB: Really? I can't draw, so drawing isn't for me.\nA: Table tennis is good too. I think swimming is the best for me.\nB: For me, it's football!",
    },
    part4: ["Is it good for students to join a club? Why?", "What sports are popular in your country?"],
    phrases: [
      "Do you like playing …?",
      "I often … with my friends.",
      "I can …, but I can't …",
      "I want to learn.",
      "… isn't for me.",
      "For me, it's …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · A club form",
        task: 2,
        prompt:
          "You want to join the Sunflower Youth Club. Complete the form. Then write two or three sentences: what you can do, what you can't do and want to learn, and when you are free.",
        target: "30–50 words (with the form)",
        plan: [
          { role: "Form", idea: "Name, age, sports, what you want to learn", develop: ["Write short answers, not sentences"] },
          { role: "Sentence 1", idea: "Something you can do well", develop: ["I can … very well."] },
          { role: "Sentence 2", idea: "Something you can't do but want to learn", develop: ["I can't …, but I want to learn."] },
          { role: "Sentence 3", idea: "When you are free", develop: ["I'm usually free on …"] },
        ],
        model:
          "Name: Rachel Wilson\nAge: 13\nSports I can play: badminton, football\nI want to learn: drawing\n\nI can play badminton very well, and I sometimes play football with my friends. I can't draw, but I want to learn. I'm usually free on Sunday.",
        trap: "Write can + verb with no to: I can play. Don't write \"I can to play\" or \"I can playing\".",
      },
      {
        label: "Writing 2 · A2 Key style Part 6 (message)",
        task: 2,
        prompt:
          "Write a message to a friend about the Sunflower Youth Club.\n\nIn your message:\n• say what you can do there\n• say how often you go\n• ask your friend to come with you",
        notes: ["what you can do", "how often", "ask"],
        target: "Write 25 words or more.",
        plan: [
          { role: "Greeting", idea: "Say hello", develop: ["Hi …,"] },
          { role: "The club", idea: "What you can do there", develop: ["You can … there, and it's free."] },
          { role: "How often", idea: "When you go", develop: ["I often go on …"] },
          { role: "Invitation", idea: "Ask your friend to come", develop: ["Can you come with me …?"] },
        ],
        model:
          "Hi Nick,\n\nI'm a member of the Sunflower Youth Club now! You can play table tennis and football there, and it's free. I often go on Saturday morning. Can you come with me this Saturday? Please say yes!\n\nAdam",
      },
    ],
  },

  study: {
    grammar: [
      ["can + verb", "I can play the piano", "ability: can is the same for all people"],
      ["can't + verb", "but I can't draw", "no ability"],
      ["adverb + main verb", "I always come to the club on Saturday.", "how often: before the main verb"],
      ["be + adverb", "I'm never late!", "after am, is and are"],
    ],
    vocab: [
      ["free time", "time when you are not working or studying"],
      ["team", "a group of people who play a sport together"],
      ["match", "a game between two teams"],
      ["member", "a person in a club"],
      ["join", "become a member of a club"],
      ["beginner", "a person who is starting to learn"],
    ],
    phrases: ["at the weekend", "play badminton", "play the guitar", "give swimming lessons", "for beginners", "No problem!", "on the ground floor", "in your free time"],
    sentences: ["Do you have free time at the weekend?", "I can swim very well.", "Our football team often plays matches with other clubs."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "My sister [[can]] play the piano very well.",
        "I [[can't|cannot]] swim, so I want to take lessons.",
        "We [[always]] play football on Sunday. (100%)",
        "He is [[never]] late for class. (0%)",
        "Do you want to [[join]] our club?",
        "Our football [[team]] has eleven players.",
      ],
    },
  ],

  vnTip: "Viết 5 câu về bạn với always, usually, often, sometimes, never, rồi viết 3 câu với \"can\" và 2 câu với \"can't\". Đọc to và chú ý: \"can\" đọc nhẹ, \"can't\" đọc dài và mạnh.",
};
