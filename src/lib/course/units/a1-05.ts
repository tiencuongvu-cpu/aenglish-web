/** A1 Unit 5, "My day". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A1_05: CourseUnit = {
  level: "A1",
  no: 5,
  code: "A1-05",
  title: "My day",
  theme: "Daily routines",
  topic: "education",
  ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message",
  goals: [
    "read about a student's day and find times and information",
    "use the present simple with I, you, we and they, and don't",
    "tell the time and use at, in and on with time phrases",
    "understand a short interview about a teacher's day",
    "say numbers like thirteen and thirty with the right stress",
    "talk about your day and write your timetable and a short message",
  ],

  warmup: {
    intro: "Work with a partner. Think about a normal school day or work day.",
    questions: [
      "What time is it now?",
      "What time do you get up on a school day or a work day?",
      "What is your favourite part of the day?",
    ],
  },

  reading: {
    title: "A day in my life",
    lead: "Max is a student in London. Read about his school day.",
    paras: [
      "Hi, I'm Max. I'm sixteen, and I'm a student in London. My school days are busy! I get up at half past five every day. I have a shower, and then I get dressed.",
      "My family and I have breakfast together at six o'clock. My parents drink tea, and I drink milk. I go to school by bike. My classes start at seven o'clock and finish at half past eleven.",
      "I don't have school in the afternoon. I have lunch at home, and then I do my homework. On Tuesday and Thursday, I go to an English class at a quarter to three.",
      "My parents work in a bank. They come home at half past five. We have dinner at seven, and then we watch TV. I go to bed at ten o'clock. I'm tired, but I'm happy!",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "A2 Key style: Reading Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "What time does Max get up?", options: ["at half past five", "at six o'clock", "at seven o'clock"], answer: 0 },
          { q: "How does Max go to school?", options: ["by bus", "on foot", "by bike"], answer: 2 },
          { q: "When do Max's classes finish?", options: ["at twelve o'clock", "at half past eleven", "at a quarter to three"], answer: 1 },
          { q: "Who comes home at half past five?", options: ["Max", "Max's parents", "Max's English teacher"], answer: 1 },
          { q: "When does Max go to an English class?", options: ["every day", "on Tuesday and Thursday", "on Saturday"], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the text again. Write TRUE or FALSE.",
        items: [
          { q: "Max is sixteen.", answer: "TRUE" },
          { q: "Max has breakfast alone.", answer: "FALSE" },
          { q: "Max's parents drink milk at breakfast.", answer: "FALSE" },
          { q: "Max has school in the afternoon.", answer: "FALSE" },
          { q: "Max has an English class on Tuesday and Thursday.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Find the word",
        instruction: "Complete the sentences. Write ONE WORD from the text for each answer.",
        items: [
          "Max has a [[shower]] in the morning.",
          "His classes start at [[seven]] o'clock.",
          "After lunch, Max does his [[homework]].",
          "Max's parents work in a [[bank]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["get up", "phrasal verb", "leave your bed in the morning", "My grandparents get up at five o'clock."],
      ["have a shower", "phrase", "wash your body under running water", "I have a shower in the evening."],
      ["get dressed", "phrase", "put on your clothes", "We get dressed after breakfast."],
      ["have breakfast", "phrase", "eat the first meal of the day", "We have breakfast at eight at the weekend."],
      ["start", "verb", "begin", "Our English lessons start at half past six."],
      ["finish", "verb", "end; stop", "My lessons finish at nine o'clock."],
      ["homework", "noun", "work from school that you do at home", "I do my homework in my bedroom."],
      ["come home", "phrase", "arrive at your home", "We come home at six in the evening."],
      ["go to bed", "phrase", "get into your bed to sleep", "On Saturday, I go to bed late."],
      ["o'clock, half past, a quarter past, a quarter to", "phrases", "telling the time: 7:00, 7:30, 7:15, 6:45", "It's seven o'clock. It's half past seven. It's a quarter past seven. It's a quarter to seven."],
    ],
    vn: "Không nói \"I come to home\": nói \"come home\", \"go home\" (không có \"to\"). \"a quarter to three\" là 2 giờ 45 (3 giờ kém 15), không phải 3 giờ 15.",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above.",
        items: [
          "I'm hungry in the morning, so I [[have breakfast]] at home.",
          "Our lessons [[start]] at eight o'clock and finish at ten.",
          "It's late and I'm tired, so I [[go to bed]].",
          "My parents [[come home]] from work at six o'clock.",
          "Our teacher gives us a lot of [[homework]].",
          "I [[get up]] at six o'clock, and then I have a shower.",
        ],
      },
    ],
  },

  grammar: {
    title: "Present simple: I, you, we, they",
    notice: "Find these sentences in the text. Do they tell us about now, or about things Max does every day? I get up at half past five every day. / I don't have school in the afternoon. / They come home at half past five.",
    rules: [
      ["I / you / we / they + verb", "I get up at half past five every day.", "Things we do every day or again and again: habits and routines."],
      ["don't (do not) + verb", "I don't have school in the afternoon.", "The negative. The verb does not change."],
      ["Do + you / we / they + verb?", "What time do you get up?", "Questions. Short answers: Yes, I do. / No, I don't."],
      ["at + clock time", "We have dinner at seven.", "at seven o'clock, at half past five, at a quarter to three"],
      ["in the + part of the day; on + day", "On Tuesday and Thursday, I go to an English class.", "in the morning, in the afternoon, in the evening; on Monday, on Saturday"],
    ],
    signals: {
      head: ["at", "in", "on"],
      rows: [
        ["at six o'clock", "in the morning", "on Monday"],
        ["at a quarter past seven", "in the afternoon", "on Friday"],
        ["at night", "in the evening", "on Sunday"],
        ["at the weekend", "in the summer", "on my birthday"],
      ],
    },
    vn: "Tiếng Việt không chia động từ, nên người học hay thêm \"am/are\" trước động từ: \"I am get up at six\". Ở thì hiện tại đơn chỉ cần chủ ngữ + động từ: \"I get up at six\". Câu phủ định dùng \"don't\", không dùng \"not\" đứng một mình.",
    trap: [
      { wrong: "I am get up at six o'clock.", right: "I get up at six o'clock.", why: "In the present simple, don't put am, is or are before the verb." },
      { wrong: "I not have school in the afternoon.", right: "I don't have school in the afternoon.", why: "Make the negative with don't + verb." },
      { wrong: "We have dinner in seven o'clock.", right: "We have dinner at seven o'clock.", why: "Use at with clock times and in with parts of the day." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "I ___ to school by bus.", options: ["am go", "go"], answer: 1 },
          { q: "We ___ coffee in the evening.", options: ["don't drink", "not drink"], answer: 0 },
          { q: "___ you have lunch at school?", options: ["Are", "Do"], answer: 1 },
          { q: "My English class is ___ the afternoon.", options: ["in", "at", "on"], answer: 0 },
          { q: "They watch TV ___ Saturday.", options: ["in", "at", "on"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the verb in the correct form",
        instruction: "Use the verb in brackets. Write a positive verb, a negative with don't, or a question.",
        items: [
          "My parents (work) [[work]] in a hospital.",
          "We (not / watch) [[don't watch|do not watch]] TV in the morning.",
          "(you / go) [[Do you go]] to bed early?",
          "They (not / eat) [[don't eat|do not eat]] breakfast at home.",
          "I (finish) [[finish]] work at five o'clock.",
        ],
      },
      {
        kind: "gaps",
        title: "C. at, in or on?",
        instruction: "Write at, in or on.",
        items: [
          "I get up [[at]] half past six.",
          "We play football [[on]] Sunday.",
          "I do my homework [[in]] the evening.",
          "They sleep [[at]] night.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "I am go to school at seven.", answer: "I go to school at seven." },
          { q: "You like coffee?", answer: "Do you like coffee?" },
          { q: "We not have breakfast at home.", answer: "We don't have breakfast at home." },
        ],
      },
    ],
  },

  listening: {
    title: "The school magazine: a teacher's day",
    context: "You will hear Mia, a student, asking her English teacher, Mr Ben, about his day for the school magazine.",
    speakers: {
      Mia: "female, teenage student, clear and friendly",
      "Mr Ben": "male, British, English teacher, slow and clear",
    },
    script: [
      ["Mia", "Hello, Mr Ben. I write for the school magazine. Do you have five minutes?"],
      ["Mr Ben", "Hi, Mia. Yes, of course."],
      ["Mia", "Great! It's about your day. What time do you get up?"],
      ["Mr Ben", "I get up at a quarter past six. It's early for me!"],
      ["Mia", "Do you have breakfast at home?"],
      ["Mr Ben", "No, I don't. I have breakfast at a café near my flat. I love pancakes!"],
      ["Mia", "How do you go to school?"],
      ["Mr Ben", "I go by bus. I take bus number thirteen. Not thirty, thirteen!"],
      ["Mia", "What time do your classes start?"],
      ["Mr Ben", "At half past seven. I teach five classes every day."],
      ["Mia", "Do you have lunch at school?"],
      ["Mr Ben", "Yes, I do. I have lunch with the other teachers at a quarter to twelve."],
      ["Mia", "And what do you do in the evening?"],
      ["Mr Ben", "I finish work at five o'clock. In the evening, I cook dinner and I study Spanish."],
      ["Mia", "Wow! What time do you go to bed?"],
      ["Mr Ben", "At eleven o'clock. I'm very tired at night!"],
      ["Mia", "Thank you, Mr Ben."],
      ["Mr Ben", "You're welcome, Mia."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "A2 Key style: Listening Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Why does Mia talk to Mr Ben?", options: ["She is late for class.", "She works at a café.", "She writes for the school magazine."], answer: 2 },
          { q: "Where does Mr Ben have breakfast?", options: ["at home", "at a café", "at school"], answer: 1 },
          { q: "What does Mr Ben do in the evening?", options: ["He cooks dinner and studies Spanish.", "He teaches five classes.", "He watches TV with friends."], answer: 0 },
          { q: "What time does Mr Ben get up?", options: ["at a quarter past six", "at half past seven", "at a quarter to twelve"], answer: 0 },
          { q: "How does Mr Ben go to school?", options: ["by bike", "by bus", "on foot"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "A2 Key style: Listening Part 2 (gap fill)",
        instruction: "You will hear the recording again. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        items: [
          "Bus number: [[thirteen|13]]",
          "Classes start: at half past [[seven|7]]",
          "Classes every day: [[five|5]]",
          "Lunch: with the other [[teachers]]",
          "Evening: cooks dinner and studies [[Spanish]]",
        ],
      },
    ],
  },

  pron: {
    title: "Numbers: thirteen or thirty?",
    explain: [
      "Numbers 13 to 19 end in -teen. The stress is on -teen, and the vowel is long: thirTEEN, fourTEEN, fifTEEN. Say the /n/ at the end.",
      "Numbers 30, 40, 50 and so on end in -ty. The stress is on the first part, and -ty is short: THIRty, FORty, FIFty.",
      "When you give a time, a bus number or a price, the right stress helps people hear the number.",
    ],
    drill: [
      "thirteen, thirty",
      "fourteen, forty",
      "fifteen, fifty",
      "sixteen, sixty",
      "I take bus number thirteen. Not thirty, thirteen!",
      "My lesson is forty minutes, not fourteen.",
      "We have fifteen minutes for lunch, not fifty!",
    ],
    vn: "Người Việt hay nói \"thirteen\" và \"thirty\" giống nhau vì bỏ âm cuối. Với -teen, kéo dài âm /iː/, nhấn vào \"teen\" và nói rõ /n/ ở cuối. Với -ty, nhấn vào âm đầu và đọc \"ty\" thật ngắn.",
    practice: [
      {
        kind: "choice",
        title: "Where is the stress?",
        instruction: "Say each number aloud. Choose the right stress (the CAPITAL letters).",
        items: [
          { q: "thirteen", options: ["THIRteen", "thirTEEN"], answer: 1 },
          { q: "forty", options: ["FORty", "forTY"], answer: 0 },
          { q: "fifteen", options: ["FIFteen", "fifTEEN"], answer: 1 },
          { q: "sixty", options: ["SIXty", "sixTY"], answer: 0 },
          { q: "eighteen", options: ["EIGHteen", "eighTEEN"], answer: 1 },
          { q: "ninety", options: ["NINEty", "nineTY"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    exam: "A2 Key",
    practice: "Practice in the format of the Cambridge A2 Key Speaking test, at A1 level",
    part1: ["What's your name?", "What time do you get up?", "Do you have breakfast at home?", "What do you do in the evening?"],
    pictures: ["A: by bus", "B: by bike", "C: by car", "D: on foot", "E: by train"],
    collab: {
      task: "Here are some ways to go to school or work.",
      question: "Do you like these ways to travel? Say why or why not.",
      prompts: ["by bus", "by bike", "by car", "on foot", "by train"],
      decide: "Which is the best way to go to school?",
    },
    model: {
      band: "A1: a strong answer",
      text: "A: Do you like going to school by bus?\nB: No, I don't. The bus is slow in the morning. What about you?\nA: I go to school by bike. It's fast, and I like it.\nB: I like walking. My school is near my house.\nA: A car is good when it's rainy.\nB: Yes, that's true. And the train?\nA: The train is good, but it isn't near my home.\nB: I think a bike is the best way.\nA: Me too!",
    },
    part4: ["What time do students in your country start school?", "How do you go to school or work?"],
    phrases: [
      "I go to school by …",
      "It's fast. / It's slow.",
      "My school is near my house.",
      "… is good when it's rainy.",
      "I think … is the best way.",
      "Me too!",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · My timetable",
        task: 2,
        prompt:
          "Look at Jade's timetable for a school day and read her text. Then make your own timetable and write about your day.",
        table: {
          caption: "Jade's school-day timetable (example)",
          head: ["Time", "Activity"],
          rows: [
            ["6:00", "get up, have a shower"],
            ["6:30", "have breakfast"],
            ["7:00 to 11:30", "classes"],
            ["2:00", "do homework"],
            ["7:00", "have dinner"],
            ["10:00", "go to bed"],
          ],
        },
        target: "30–50 words",
        plan: [
          { role: "Morning", idea: "When you get up and have breakfast", develop: ["I get up at …", "I have breakfast at …"] },
          { role: "School or work", idea: "When it starts and finishes", develop: ["My classes start at … and finish at …"] },
          { role: "Afternoon and evening", idea: "Two or three things you do", develop: ["At … o'clock, I …", "I go to bed at …"] },
        ],
        model:
          "I get up at six o'clock, and I have a shower. I have breakfast at half past six. My classes start at seven and finish at half past eleven. At two o'clock, I do my homework. I have dinner at seven, and I go to bed at ten.",
        trap: "Write at before clock times: at six o'clock, at half past six. Don't write \"in six o'clock\".",
      },
      {
        label: "Writing 2 · A2 Key style Part 6 (message)",
        task: 2,
        prompt:
          "Jack is your new friend from Australia. He asks: \"What do you do on a school day?\" Write a message to Jack.\n\nIn your message:\n• say when you get up\n• say how you go to school\n• say what you do in the evening",
        notes: ["get up", "go to school", "evening"],
        target: "Write 25 words or more.",
        plan: [
          { role: "Greeting", idea: "Say hello", develop: ["Hi Jack,"] },
          { role: "Morning", idea: "When you get up; how you go to school", develop: ["I get up at …", "I go to school by …"] },
          { role: "Evening", idea: "Two things you do", develop: ["In the evening, I … and I …"] },
          { role: "Close", idea: "Ask a question; write your name", develop: ["What about you?"] },
        ],
        model:
          "Hi Jack,\n\nI get up at a quarter past six on school days. I go to school by bus, and my classes start at seven. In the evening, I do my homework and I watch TV. What about you?\n\nLily",
      },
    ],
  },

  study: {
    grammar: [
      ["I / we / they + verb", "I get up at half past five every day.", "a routine: something you do again and again"],
      ["don't + verb", "I don't have school in the afternoon.", "the negative: the verb does not change"],
      ["Do you …?", "What time do you get up?", "a question about someone's routine"],
      ["at + time", "We have dinner at seven", "use at with clock times"],
    ],
    vocab: [
      ["get up", "leave your bed in the morning"],
      ["get dressed", "put on your clothes"],
      ["start", "begin"],
      ["finish", "end"],
      ["come home", "arrive at your home"],
      ["a quarter to three", "2:45"],
    ],
    phrases: ["every day", "have a shower", "have breakfast together", "go to school by bike", "do my homework", "in the afternoon", "go to bed", "at half past five"],
    sentences: ["I go to school by bike.", "I don't have school in the afternoon.", "I'm tired, but I'm happy!"],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "I get [[up]] at six o'clock every day.",
        "We [[don't]] have school on Sunday.",
        "[[Do]] you have breakfast at home?",
        "My English classes start [[at]] a quarter past five.",
        "After dinner, I do my [[homework]].",
        "I'm tired, so I go to [[bed]] at half past nine.",
      ],
    },
  ],

  vnTip: "Mỗi tối, viết 5 câu về một ngày của bạn có giờ giấc: \"I get up at…\", \"I have lunch at…\". Đọc to các con số và nhớ nhấn đúng: thirTEEN, THIRty.",
};
