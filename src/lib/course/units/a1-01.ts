/** A1 Unit 1, "Hello!". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A1_01: CourseUnit = {
  level: "A1",
  no: 1,
  code: "A1-01",
  title: "Hello!",
  theme: "Meeting people",
  topic: "society",
  ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message",
  goals: [
    "say hello and goodbye and introduce yourself",
    "use I am, you are, my and your correctly",
    "say the English alphabet and spell your name aloud",
    "use the numbers 1 to 20 and the names of some countries",
    "understand a short first conversation and complete a form",
    "write a short message to your new class",
  ],

  warmup: {
    intro: "Stand up. Say hello to three people in your class.",
    questions: [
      "What's your name?",
      "Where are you from?",
      "How do you say \"Xin chào\" in English?",
    ],
  },

  reading: {
    title: "Hello from Class A1!",
    lead: "Three people write on the class web page of the Green Leaf English Club in London.",
    paras: [
      "Hello! My name is Hannah Smith. My first name is Hannah: H-A-N-N-A-H. I'm eighteen, and I'm from England. My home is in Liverpool, but I'm a student at a university in London now. Nice to meet you!",
      "Hi, everyone. I'm Kenji Sato, and I'm from Japan. My surname is Sato: S-A-T-O. I'm twenty. I'm in London with my family, and I'm a student in this class. My English is not very good, but I'm very happy to be here.",
      "Good morning! I'm Amelia Brown, and I'm your English teacher. I'm from Australia. My first name is long, so please call me Amy. Your classroom is Room 12. Are you ready? Welcome to Class A1!",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "A2 Key style: Reading Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Hannah is a student in ___.", options: ["Liverpool", "London", "Japan"], answer: 1 },
          { q: "Kenji is ___.", options: ["a teacher", "from Australia", "a student"], answer: 2 },
          { q: "Amelia Brown is ___.", options: ["a teacher", "a student", "from Japan"], answer: 0 },
          { q: "Please call the teacher ___.", options: ["Amelia", "Amy", "Ms Sato"], answer: 1 },
          { q: "How old is Kenji?", options: ["eighteen", "twenty", "twelve"], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the text again. Write TRUE or FALSE.",
        items: [
          { q: "Hannah is eighteen.", answer: "TRUE" },
          { q: "Kenji is from Australia.", answer: "FALSE" },
          { q: "Kenji is happy to be in the class.", answer: "TRUE" },
          { q: "Amelia Brown is a student.", answer: "FALSE" },
          { q: "The classroom is Room 12.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete the sentences. Write ONE WORD OR A NUMBER from the text for each answer.",
        items: [
          "Hannah is from [[England]].",
          "Hannah is a student at a [[university]] in London.",
          "Kenji is [[twenty|20]] years old.",
          "Amelia Brown is from [[Australia]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["hello", "exclamation", "a word you say when you meet someone", "Hello, I'm Tom."],
      ["good morning", "phrase", "hello (before 12 o'clock in the day)", "Good morning, Mrs Davis!"],
      ["goodbye", "exclamation", "a word you say when you go", "Goodbye! See you tomorrow."],
      ["first name", "noun", "your own name, for example Hannah or Lucas", "Her first name is Lily."],
      ["surname", "noun", "your family name, for example Smith or Brown", "My surname is Taylor."],
      ["spell", "verb", "say or write the letters of a word in the right order", "Please spell your surname for me."],
      ["country", "noun", "a nation, for example England, Japan or France", "Thailand is a country in Asia."],
      ["number", "noun", "1, 2, 3 … or one, two, three …", "My lucky number is seven."],
      ["student", "noun", "a person who studies at a school or university", "I'm a student in Class 10A."],
      ["Nice to meet you.", "phrase", "a friendly thing to say when you meet someone for the first time", "Hi, Anna. Nice to meet you."],
    ],
    vn: "surname = họ (Nguyễn, Trần), first name = tên (Hà, Minh). Trên mẫu đơn tiếng Anh, đừng viết cả họ và tên vào ô First name. \"Nice to meet you\" chỉ dùng khi gặp ai đó lần đầu tiên.",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete the sentences. Use a word from the list above or a number.",
        items: [
          "It's 8 a.m. at school. The teacher says, \"[[Good morning|Hello|Hi]], class!\"",
          "My first name is Max, and my [[surname]] is Taylor.",
          "How do you [[spell]] Smith? – S-M-I-T-H.",
          "Australia is a very big [[country]].",
          "Hi, I'm Sam. – Hello, Sam. Nice to [[meet]] you.",
          "Ten plus ten is [[twenty|20]].",
        ],
      },
    ],
  },

  grammar: {
    title: "be: I am, you are; my and your",
    notice: "Find these in the text: I'm eighteen. / My first name is Hannah. / I'm your English teacher. / Are you ready? What is the long form of I'm? Which word comes first in the question?",
    rules: [
      ["I am / I'm", "I'm eighteen, and I'm from England.", "Talk about yourself: your name, age, country and job. I'm = I am."],
      ["you are / you're", "You're in Class A1.", "Talk to one person or to a group. You're = you are."],
      ["Questions: Are you …?", "Are you ready?", "Put are before you. Short answers: Yes, I am. / No, I'm not."],
      ["Negative: I'm not / you aren't", "No, I'm not. I'm from Lyon.", "Put not after am or are. You aren't = you are not."],
      ["my / your + noun", "My surname is Sato. What's your name?", "my = of me; your = of you. They don't change: my book, my books."],
    ],
    signals: {
      head: ["Subject pronoun", "be", "Short form"],
      rows: [
        ["I", "am", "I'm"],
        ["you", "are", "you're"],
        ["he / she / it", "is", "he's / she's / it's"],
        ["we", "are", "we're"],
        ["they", "are", "they're"],
      ],
    },
    vn: "Tiếng Việt nói \"Tôi 18 tuổi\", \"Tôi đến từ Việt Nam\" mà không cần động từ, nhưng tiếng Anh luôn cần am / is / are: I'm 18. I'm from Vietnam. Đừng viết \"I from Vietnam\".",
    trap: [
      { wrong: "I from England.", right: "I'm from England.", why: "An English sentence needs a verb. Don't forget am ('m)." },
      { wrong: "What your name?", right: "What's your name?", why: "The question needs is: What is = What's." },
      { wrong: "I'm 18 years.", right: "I'm 18. / I'm 18 years old.", why: "Say the number only, or the number + years old." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. am, is or are?",
        instruction: "Choose the correct word.",
        items: [
          { q: "I ___ a student.", options: ["am", "is", "are"], answer: 0 },
          { q: "You ___ my new teacher.", options: ["am", "are", "is"], answer: 1 },
          { q: "My name ___ Kenji.", options: ["are", "am", "is"], answer: 2 },
          { q: "___ you from Liverpool?", options: ["Am", "Are", "Is"], answer: 1 },
          { q: "No, I ___ not. I'm from York.", options: ["are", "is", "am"], answer: 2 },
          { q: "It ___ nice to meet you.", options: ["is", "am", "are"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. my or your?",
        instruction: "Write my or your.",
        items: [
          "I'm Rosie. [[My]] surname is Wilson.",
          "Excuse me, what's [[your]] surname?",
          "Hello, Lucas. [[Your]] room is Room 12.",
          "I'm from York, but [[my]] home is in London now.",
        ],
      },
      {
        kind: "gaps",
        title: "C. Questions and short answers",
        instruction: "Complete the questions and answers with one word.",
        items: [
          "[[What's]] your name? – My name's Peter.",
          "Where [[are]] you from? – I'm from Thailand.",
          "Are you twenty? – No, I'm [[not]]. I'm nineteen.",
          "Are you a student? – Yes, I [[am]].",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "I from Japan.", answer: "I'm from Japan." },
          { q: "What your name?", answer: "What's your name?" },
          { q: "I'm 16 years.", answer: "I'm 16. / I'm 16 years old." },
        ],
      },
    ],
  },

  listening: {
    title: "At the English club",
    context: "You will hear a conversation at the front desk of the Green Leaf English Club. Laura works at the desk. Lucas is a new student.",
    speakers: {
      Laura: "female, receptionist, friendly and clear",
      Lucas: "male, French accent, teenage student, polite",
    },
    script: [
      ["Laura", "Good morning! Welcome to the Green Leaf English Club."],
      ["Lucas", "Good morning. I'm a new student."],
      ["Laura", "Great! I'm Laura. What's your name, please?"],
      ["Lucas", "My name's Lucas Martin."],
      ["Laura", "Nice to meet you, Lucas. How do you spell your surname?"],
      ["Lucas", "Martin. M-A-R-T-I-N."],
      ["Laura", "M-A-R-T-I-N. Thank you. And your first name is Lucas. Is that L-U-C-A-S?"],
      ["Lucas", "Yes, that's right."],
      ["Laura", "And what country are you from?"],
      ["Lucas", "I'm from France."],
      ["Laura", "Are you from Paris?"],
      ["Lucas", "No, I'm not. I'm from Lyon. That's L-Y-O-N."],
      ["Laura", "Lovely. And how old are you, Lucas?"],
      ["Lucas", "I'm seventeen."],
      ["Laura", "Seventeen. Thank you. OK, you're in Class A1. Your teacher is Amy Brown, from Australia."],
      ["Lucas", "Amy Brown. OK. And what's the room number?"],
      ["Laura", "It's Room twelve."],
      ["Lucas", "Sorry, is that twelve or twenty?"],
      ["Laura", "Twelve. One, two."],
      ["Lucas", "Thank you very much."],
      ["Laura", "You're welcome. Goodbye, Lucas!"],
      ["Lucas", "Goodbye!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "A2 Key style: Listening Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Lucas is ___.", options: ["a teacher", "a new student", "the receptionist"], answer: 1 },
          { q: "Lucas is from ___.", options: ["Lyon, in France", "Paris, in France", "Australia"], answer: 0 },
          { q: "The room number is ___.", options: ["20", "2", "12"], answer: 2 },
          { q: "What is Laura's job?", options: ["She works at the front desk.", "She is a teacher.", "She is a student."], answer: 0 },
          { q: "Lucas is in Class ___.", options: ["A1", "A2", "B1"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "A2 Key style: Listening Part 2 (gap fill)",
        instruction: "You will hear the recording again. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        items: [
          "Surname: [[Martin]]",
          "Country: [[France]]",
          "City: [[Lyon]]",
          "Age: [[17|seventeen]]",
          "Teacher: Amy [[Brown]]",
        ],
      },
    ],
  },

  pron: {
    title: "The alphabet; spelling names aloud",
    explain: [
      "English letters are in groups with the same vowel sound: /eɪ/ A H J K; /iː/ B C D E G P T V; /e/ F L M N S X Z (zed); /aɪ/ I Y; /əʊ/ O; /uː/ Q U W; /ɑː/ R.",
      "When you spell a name, say the letters slowly, with a short stop after each one: M-A-R-T-I-N.",
      "For two letters the same, say double: Emma = E, double M, A.",
    ],
    drill: [
      "/eɪ/: A, H, J, K",
      "/iː/: B, C, D, E, G, P, T, V",
      "/e/: F, L, M, N, S, X, Z",
      "/aɪ/: I, Y  ·  /əʊ/: O",
      "/uː/: Q, U, W  ·  /ɑː/: R",
      "Amy: A-M-Y.",
      "Sato: S-A-T-O.",
      "Martin: M-A-R-T-I-N.",
    ],
    vn: "Người Việt hay đọc chữ cái theo kiểu tiếng Việt (A là \"a\", E là \"e\", I là \"i\"). Trong tiếng Anh, A đọc là /eɪ/, E là /iː/, I là /aɪ/. Hay nhầm nhất là E với I, và G (/dʒiː/) với J (/dʒeɪ/).",
    practice: [
      {
        kind: "choice",
        title: "Which letter has the same sound?",
        instruction: "Say the letters aloud. Choose the letter with the same vowel sound.",
        items: [
          { q: "A", options: ["E", "H", "I"], answer: 1 },
          { q: "E", options: ["B", "F", "I"], answer: 0 },
          { q: "I", options: ["E", "Y", "A"], answer: 1 },
          { q: "F", options: ["M", "P", "G"], answer: 0 },
          { q: "U", options: ["O", "W", "R"], answer: 1 },
          { q: "J", options: ["G", "E", "K"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    exam: "A2 Key",
    practice: "Practice in the format of the Cambridge A2 Key Speaking test, at A1 level",
    part1: ["What's your name?", "How do you spell your first name?", "Where are you from?", "Are you a student?"],
    pictures: ["A: at school", "B: at an English club", "C: online", "D: at a party", "E: at a sports club"],
    collab: {
      task: "Here are some places to meet new people.",
      question: "Do you like meeting new people in these places? Say why or why not.",
      prompts: ["at school", "at an English club", "online", "at a party", "at a sports club"],
      decide: "Which place is the best for meeting new friends?",
    },
    model: {
      band: "A1: a strong answer",
      text: "A: Do you like meeting new people at school?\nB: Yes, I do. My classmates are very nice. What about you?\nA: Yes. And I like the English club. It's fun.\nB: Are new friends online good?\nA: No, I don't think so. I like to see people.\nB: Me too. A party is good, but it's very noisy.\nA: Yes, it is. I think school is the best place. Our friends are there every day.\nB: Yes, I agree.",
    },
    part4: ["Are you happy in your English class? Why?", "Is your teacher from this country?"],
    phrases: ["Do you like …?", "Yes, I do. / No, I don't.", "What about you?", "Me too.", "I think … is the best place.", "Yes, I agree."],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · A form",
        task: 2,
        prompt:
          "You are a new student at an English club. Complete the form with your information. Then write one or two sentences about you.",
        target: "25–40 words",
        plan: [
          { role: "Name", idea: "First name and surname", develop: ["Surname = family name: Smith, Taylor, Baker", "Capital letters: Mia, not mia"] },
          { role: "Details", idea: "Age, country, city, class", develop: ["Age: a number only", "Country: England; City: London"] },
          { role: "About me", idea: "One or two sentences", develop: ["I'm a student at …", "I'm happy to be in this class."] },
        ],
        model:
          "First name: Mia\nSurname: Baker\nAge: 16\nCountry: England\nCity: London\nClass: A1\nTeacher: Amy Brown\nAbout me: I'm a student at a high school in Camden. I'm very happy to be in this class.",
        trap: "On an English form, Surname is your family name. Write Baker in Surname and Mia in First name.",
      },
      {
        label: "Writing 2 · A2 Key style Part 6 (message)",
        task: 2,
        prompt:
          "You are a new student in an English class. Write a message to your new class on the class web page.\n\nIn your message:\n• say hello and give your name and how to spell it\n• say where you are from and how old you are\n• say goodbye",
        notes: ["hello and name", "from and age", "goodbye"],
        target: "Write 25 words or more.",
        plan: [
          { role: "Hello", idea: "Start the message", develop: ["Hi, everyone!", "Hello, Class A1!"] },
          { role: "About me", idea: "Name, spelling, age, city and country", develop: ["My name is … My first name is …: M-I-A.", "I'm sixteen, and I'm from …"] },
          { role: "Goodbye", idea: "End the message", develop: ["Nice to meet you!", "Your name at the end"] },
        ],
        model:
          "Hi, everyone!\n\nMy name is Mia Baker. My first name is Mia: M-I-A. I'm sixteen, and I'm from London, in England. I'm a student at a high school in Camden. Nice to meet you!\n\nMia",
        trap: "Use capital letters for names, cities, countries and I: I'm from England, not i'm from england.",
      },
    ],
  },

  study: {
    grammar: [
      ["I + am ('m)", "I'm eighteen, and I'm from England.", "I'm = I am. Don't forget the verb."],
      ["you + are ('re)", "you're in Class A1", "you're = you are"],
      ["Are you …? (question)", "Are you from Paris?", "are comes before you in a question"],
      ["my / your + noun", "My surname is Sato", "my = of me; your = of you"],
    ],
    vocab: [
      ["first name", "your own name"],
      ["surname", "your family name"],
      ["spell", "say the letters of a word"],
      ["country", "a nation: England, Japan, France"],
      ["Nice to meet you.", "what you say when you meet someone new"],
    ],
    phrases: [
      "What's your name, please?",
      "How do you spell your surname?",
      "What country are you from?",
      "How old are you?",
      "Welcome to Class A1!",
      "Thank you very much.",
      "You're welcome.",
    ],
    sentences: ["Nice to meet you, Lucas.", "I'm very happy to be here.", "How do you spell your surname?"],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word or a number in each gap.",
      items: [
        "Hello! My name [[is]] Lily.",
        "[[Are]] you a student? – Yes, I am.",
        "What's [[your]] name? – My name is Tom.",
        "How do you [[spell]] your surname?",
        "I'm not from Japan. I'm from Korea. Korea is a [[country]] in Asia.",
        "Eight plus nine is [[seventeen|17]].",
      ],
    },
  ],

  vnTip: "Mỗi ngày, tập đánh vần to tên của bạn, tên bố mẹ và tên đường nhà bạn bằng chữ cái tiếng Anh. Khi nghe người khác đánh vần, viết ngay từng chữ cái ra giấy rồi kiểm tra lại.",
};
