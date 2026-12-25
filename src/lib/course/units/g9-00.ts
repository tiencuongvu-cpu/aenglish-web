/** Grade 10 Entrance English, Starter unit, "How the exam works". Original material. */
import type { CourseUnit } from "../types";

export const G9_00: CourseUnit = {
  level: "G9",
  no: 0,
  code: "G9-00",
  title: "How the exam works",
  theme: "School life and study",
  topic: "education",
  ielts: "The whole paper · Reading comprehension · Pronunciation · Sentence completion",
  goals: [
    "explain how the English entrance paper works: 40 questions, 60 minutes and 12 parts, from the reading text (Questions 1–6) to passage completion (Questions 37–40)",
    "read a teacher's article about the paper and answer questions on the main idea, reference words and words in context",
    "name the word classes and the parts of a sentence, and choose a tense from its time words",
    "hear the difference between short and long vowel sounds and answer pronunciation questions",
    "talk for one minute about how you study English",
    "write an email asking a teacher for advice and a paragraph about your exam plan",
  ],

  warmup: {
    intro: "Work with a partner. Think about the tests and exams you have taken this year.",
    questions: [
      "Which subject do you find easiest, and which do you find most difficult?",
      "How do you usually get ready for a big test?",
      "What do you already know about the English paper of the Grade 10 entrance exam?",
    ],
  },

  reading: {
    title: "Forty questions, sixty minutes: a teacher's guide to the paper",
    lead: "Ms Harper has taught Grade 9 English for twelve years. This is the advice she gives her students at the start of every exam year.",
    paras: [
      "The paper has 40 multiple-choice questions, and you have 60 minutes to answer them. Each question is worth 0.25 points, so a perfect paper scores ten. There is no listening, speaking or writing test. This course follows the twelve topics you study in Grade 9.",
      "The 40 questions are divided into 12 parts, always in the same order. The paper opens with a reading text and six questions. Next come two signs, two closest-meaning sentences, an announcement with four gaps, a short text to complete and three sentences to put in order. Then come a cloze passage and eight single questions. Near the end are two sentences from cues, two pronunciation and two word stress questions, and a passage with four gaps.",
      "Time is the biggest challenge. Sixty minutes gives you about ninety seconds a question, but the parts are not equal. A pronunciation question takes ten seconds, while the reading text can take twelve minutes. Because the reading comes first, some students panic. My advice is to start with the parts you find easiest. That way, you collect sure points early and stay calm. If a question is taking too long, mark it, move on and come back later.",
      "Next, look after your answer sheet. Some students lose points because they shade the wrong box, not because they do not know the answer. Every five questions, check carefully that the number on the paper matches the number on the sheet. Never leave a box empty: you do not lose points for a wrong answer, so a careful guess is always better than nothing.",
      "Finally, remember that the paper rewards habits, not luck. Students who read English every day, keep a word notebook and learn words in groups, such as 'make a decision' or 'pay attention to', do much better in the cloze and sentence parts. Start now, and by May the paper will feel like an old friend.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Exam-style reading questions",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          {
            q: "What is the main idea of the article?",
            options: [
              "The English paper is much easier than students think.",
              "The article explains how the paper works and how to do well in it.",
              "Listening and speaking are the most important skills for the exam.",
              "Students should study only grammar before the exam.",
            ],
            answer: 1,
            why: "Every paragraph is about the paper (its parts, timing and answer sheet) or how to prepare for it, so this option covers the whole article.",
          },
          {
            q: "The word 'it' in paragraph 3 refers to ______.",
            options: ["the long reading text", "the paper", "a question that is taking too long", "your advice"],
            answer: 2,
            why: "'If a question is taking too long, mark it': you mark the question and come back to it later.",
          },
          {
            q: "The word 'calm' in paragraph 3 is OPPOSITE in meaning to ______.",
            options: ["worried", "relaxed", "quiet", "careful"],
            answer: 0,
            why: "Staying calm means staying relaxed and not afraid. The opposite is worried, the feeling of students who 'panic' when they lose time.",
          },
          {
            q: "Which of the following is TRUE according to the article?",
            options: [
              "The paper includes a short writing task.",
              "Students lose points for wrong answers.",
              "The reading text comes at the end of the paper.",
              "Ms Harper suggests starting with the parts you find easiest.",
            ],
            answer: 3,
            why: "Paragraph 3 says 'My advice is to start with the parts you find easiest'. There is no writing test, no points are lost for wrong answers and the paper opens with the reading text.",
          },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the article again. Are these statements TRUE or FALSE?",
        items: [
          { q: "The English paper has a listening section.", answer: "FALSE" },
          { q: "Each question is worth the same number of points.", answer: "TRUE" },
          { q: "Ms Harper thinks students should always answer the questions in the order they appear.", answer: "FALSE" },
          { q: "The reading text is the first part of the paper.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete each sentence with ONE word or a number from the article.",
        items: [
          "Students have [[60|sixty]] minutes to answer all the questions.",
          "Some students lose points because they shade the wrong [[box]].",
          "Students should compare the numbers on the paper and the sheet every [[five|5]] questions.",
          "Students who keep a word [[notebook]] do better in the cloze and sentence parts.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["multiple-choice", "adj", "with several answers, and you choose the right one", "Our history test had twenty multiple-choice questions."],
      ["divide (into)", "verb", "split something into smaller parts or groups", "The coach divided the team into two groups."],
      ["challenge", "noun", "something difficult that tests your skill or strength", "Running five kilometres was a real challenge for me."],
      ["pronunciation", "noun", "the way you say a word", "Listening to songs can improve your pronunciation."],
      ["answer sheet", "noun", "the paper where you mark your answers in a test", "Write your name and number at the top of the answer sheet."],
      ["guess", "noun / verb", "an answer you give when you are not sure", "I didn't know the answer, so I made a guess."],
      ["habit", "noun", "something you do often and regularly, sometimes without thinking", "Drinking water before breakfast is a healthy habit."],
      ["score", "verb", "get points in a test, game or match", "She scored 9 out of 10 in the maths quiz."],
      ["pay attention to", "phrase", "watch, listen to or think about something carefully", "Pay attention to the instructions before you start."],
      ["subject", "noun", "something you study at school, such as maths, history or physics", "Geography is my favourite subject."],
      ["timetable", "noun", "a list of the times when lessons or events happen", "Check the timetable to see when the art club meets."],
      ["definition", "noun", "a sentence that explains what a word means", "Look up the definition of 'heritage' in your dictionary."],
      ["revise", "verb", "study again what you have learnt, before a test", "I'm revising chemistry this weekend because the test is on Monday."],
      ["notebook", "noun", "a small book for writing notes in", "Leo keeps a notebook for new science words."],
    ],
    vn: "\"revise\" trong tiếng Anh-Anh nghĩa là ôn bài trước khi thi, không phải \"sửa lại\". Nói \"make a guess\", \"pay attention to\" (có \"to\"), không nói \"pay attention on\".",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list. Change the form if you need to.",
        items: [
          "Before the test, I always [[revise]] my notes from the last three weeks.",
          "Please write your name at the top of the [[answer sheet]].",
          "If you really don't know the answer, make a careful [[guess]].",
          "Learning a new language is a big [[challenge]], but it is worth it.",
          "Reading for ten minutes before bed is a good [[habit]].",
          "Physics is my favourite [[subject]] because I love experiments.",
          "Our teacher [[divided]] the class into four teams for the quiz.",
        ],
      },
      {
        kind: "gaps",
        title: "B. Word forms",
        instruction: "Complete each sentence with the correct form of the word in brackets.",
        items: [
          "Your [[pronunciation]] has improved a lot this year. (pronounce)",
          "Can you give me a simple [[definition]] of this word? (define)",
          "Ms Harper always speaks [[clearly]], so everyone can follow her. (clear)",
          "Making a [[decision]] quickly is important in a timed exam. (decide)",
          "Jack is a very [[careful]] student. He checks everything twice. (care)",
          "My older sister wants to become a [[scientist]]. (science)",
          "Good [[preparation]] is the key to success in any exam. (prepare)",
        ],
      },
    ],
  },

  grammar: {
    title: "Word classes, sentence parts and the tenses at a glance",
    notice:
      "Find these words in the article and say their word class (noun, verb, adjective or adverb): challenge, careful, check, carefully. Then find one sentence in the present simple, one in the present continuous and one with will.",
    rules: [
      ["Noun: a person, thing or idea", "Time is the biggest challenge.", "Nouns often come after a, an, the, my or an adjective. Typical endings: -tion, -ment, -ness, -er, -ist."],
      ["Adjective: describes a noun", "a careful guess", "Adjectives come before a noun or after be, feel, look, seem. Typical endings: -ful, -ous, -ive, -al, -able."],
      ["Verb and adverb", "check carefully", "A verb is an action or a state. An adverb tells you how, when or how often something happens. Many adverbs end in -ly."],
      ["Sentence parts: subject + verb + object (+ adverbial)", "The paper has 40 multiple-choice questions.", "Every full sentence needs a subject and a verb. Phrases of time and place (every day, in the hall) usually go at the end or at the start."],
      ["The tenses at a glance", "Ms Harper has taught Grade 9 English for twelve years. / If a question is taking too long … / by May the paper will feel like an old friend.", "Present simple: facts and habits. Present continuous: now. Present perfect: from the past until now. Past simple: a finished time. Will: the future."],
    ],
    signals: {
      head: ["Tense", "Time words", "Example"],
      rows: [
        ["present simple", "always, usually, often, every day, on Mondays", "We usually have English on Mondays."],
        ["present continuous", "now, at the moment, Look!, Listen!", "Look! They are filling in their answer sheets."],
        ["present perfect", "since, for, already, yet, ever, never, so far", "I have kept a word notebook since September."],
        ["past simple", "yesterday, last week, ago, in 2024", "My brother took the exam last year."],
        ["will (future)", "tomorrow, next week, soon, in the future", "The results will come out next month."],
      ],
    },
    vn: "Câu hỏi chọn từ loại: nhìn từ đứng trước và sau chỗ trống. Sau a/an/the hoặc tính từ là danh từ; trước danh từ là tính từ; sau động từ thường là trạng từ. Tiếng Việt không đổi hình thức từ, nên học sinh hay viết \"She speaks English very good\" thay vì \"very well\".",
    trap: [
      { wrong: "She speak English very good.", right: "She speaks English very well.", why: "Add -s to the verb after he, she or it in the present simple, and use the adverb well to describe a verb." },
      { wrong: "I have finished my homework yesterday.", right: "I finished my homework yesterday.", why: "With a finished past time such as yesterday or last week, use the past simple, not the present perfect." },
      { wrong: "My brother is having a new phone.", right: "My brother has a new phone.", why: "have meaning own is a state verb, so we do not use it in the continuous." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Word classes and word forms",
        instruction: "Choose the best answer.",
        items: [
          { q: "Which word is a noun? \"The careful student checked her answers quickly.\"", options: ["careful", "student", "checked", "quickly"], answer: 1 },
          { q: "Which word is an adverb? \"Mia speaks English fluently at home.\"", options: ["speaks", "English", "fluently", "home"], answer: 2 },
          { q: "Our teacher gave us some ______ advice before the test.", options: ["use", "useful", "usefully", "usefulness"], answer: 1 },
          { q: "Jack answered all the questions ______.", options: ["correct", "correction", "correctness", "correctly"], answer: 3 },
          { q: "What is the subject of this sentence? \"Every morning, my brother walks to school.\"", options: ["Every morning", "my brother", "walks", "to school"], answer: 1 },
          { q: "Hurry up! The exam ______ in five minutes.", options: ["starts", "started", "has started", "is start"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. The tenses at a glance",
        instruction: "Write the correct form of the verb in brackets.",
        items: [
          "Ms Harper (teach) [[has taught|'s taught|has been teaching|'s been teaching]] at Riverside High School since 2014.",
          "Look! The students (fill) [[are filling|'re filling]] in their answer sheets.",
          "My brother (take) [[took]] the entrance exam last year.",
          "We usually (have) [[have]] English on Mondays and Thursdays.",
          "I think the next reading text (be) [[will be|'ll be|is going to be|'s going to be]] about the environment.",
          "Grace (not / like) [[doesn't like|does not like]] long reading texts.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same. Use the word in brackets.",
        items: [
          { q: "Mia is a careful reader. (carefully)", answer: "Mia reads carefully." },
          { q: "I started learning English five years ago. (for)", answer: "I have learnt (learned) English for five years." },
          { q: "Jack is a fast runner. (runs)", answer: "Jack runs fast." },
          { q: "This is my first visit to this school. (never)", answer: "I have never visited this school before." },
          { q: "Our teacher explained the rules clearly. (gave)", answer: "Our teacher gave a clear explanation of the rules." },
        ],
      },
    ],
  },

  listening: {
    title: "Starting a word notebook",
    context: "You will hear Ms Harper, an English teacher, talking to two Grade 9 students, Jack and Mia, at the start of a lesson about how to keep a word notebook.",
    speakers: {
      "Ms Harper": "female, British, English teacher, warm and clear",
      Jack: "male, British, Grade 9 student, friendly and a little lazy",
      Mia: "female, Australian, Grade 9 student, curious",
    },
    script: [
      ["Ms Harper", "Right, before we start today, I want to talk about word notebooks. Jack, Mia, you both have one, don't you?"],
      ["Jack", "Sort of. I write new words at the back of my maths book, next to my timetable."],
      ["Ms Harper", "Well, that's a start, but words get lost there. I'd like you to keep a separate notebook just for English, and divide it into topics: school subjects, health, the environment and so on."],
      ["Mia", "What should we write for each word? Just the meaning?"],
      ["Ms Harper", "No, four things. First, the word and its word class, for example 'decide, verb'. Second, a short definition in English. Third, the other forms, like 'decision'. And fourth, an example sentence that you write yourself."],
      ["Jack", "That sounds like a lot of work."],
      ["Ms Harper", "It takes about ten minutes a day. And it really helps in the exam, because so many questions test words and word forms."],
      ["Mia", "Should we write the pronunciation too? I always mix up words like 'ship' and 'sheep'."],
      ["Ms Harper", "Good idea, Mia. Underline the sound that's difficult for you, and say the word aloud when you write it."],
      ["Jack", "And when should we revise the words?"],
      ["Ms Harper", "Little and often. Look at today's words tonight, again after three days and again after a week. Each time, cover the meaning and test yourself. If you forget a word, put a small dot next to it. Three dots means it needs extra attention."],
      ["Mia", "I like that. Can we use our phones instead of paper?"],
      ["Ms Harper", "You can, but I'd start with paper. Writing by hand helps your memory. OK, let's add our first word: science. Jack, what do we call a person who studies science?"],
      ["Jack", "A scientist! And the adjective is 'scientific'."],
      ["Ms Harper", "Perfect. Write them both down."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Where does Jack write new words at the moment?", options: ["in a special English notebook", "at the back of his maths book", "on his phone"], answer: 1 },
          { q: "When should students revise their new words?", options: ["only the night before a test", "once a week, on Sundays", "on the same day, after three days and after a week"], answer: 2 },
          { q: "Why does Ms Harper suggest starting with paper?", options: ["Writing by hand helps you remember.", "Phones are not allowed at school.", "Paper notebooks are cheaper."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the notes",
        instruction: "Listen again. Complete the notes. Write ONE WORD OR A NUMBER for each answer.",
        items: [
          "Divide the notebook into [[topics]], such as school subjects and health.",
          "For each word, write a short [[definition]] in English.",
          "Keeping the notebook takes about [[ten|10]] minutes a day.",
          "If you forget a word, put a small [[dot]] next to it.",
          "The adjective from 'science' is [[scientific]].",
        ],
      },
    ],
  },

  pron: {
    title: "Short and long vowel sounds, and how the paper tests them",
    explain: [
      "English has short vowels such as /ɪ/ (ship), /e/ (bed), /æ/ (cat), /ʌ/ (cup), /ɒ/ (hot) and /ʊ/ (book), and long vowels such as /iː/ (sheep), /ɑː/ (car), /ɔː/ (door), /uː/ (food) and /ɜː/ (bird).",
      "The same letters can make different sounds: ea is /iː/ in teach and clean but /e/ in head and bread; oo is /uː/ in food but /ʊ/ in book.",
      "In the paper, Questions 33–34 test sounds: four words have the same letters underlined. Say each word quietly in your head and listen for the one that sounds different. Never choose by spelling alone. Questions 35–36 then test word stress.",
    ],
    drill: [
      "ship /ɪ/ – sheep /iː/",
      "full /ʊ/ – fool /uː/",
      "cup /ʌ/ – car /ɑː/",
      "head /e/ – heat /iː/",
      "Please sit in this seat.",
      "Look at this book about food.",
      "The first word in her third sentence is wrong.",
    ],
    vn: "Tiếng Việt không phân biệt nguyên âm dài và ngắn rõ như tiếng Anh, nên \"ship\" và \"sheep\", \"full\" và \"fool\" dễ bị đọc giống nhau. Âm dài (/iː/, /uː/) kéo dài hơi hơn; âm ngắn (/ɪ/, /ʊ/) nói gọn và thả lỏng miệng.",
    practice: [
      {
        kind: "choice",
        title: "A. Exam-style pronunciation",
        instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
        items: [
          { q: "", options: ["h^^ea^^d", "t^^ea^^ch", "br^^ea^^d", "h^^ea^^vy"], answer: 1, why: "teach has /iː/; head, bread and heavy have /e/." },
          { q: "", options: ["f^^oo^^d", "s^^oo^^n", "m^^oo^^n", "b^^oo^^k"], answer: 3, why: "book has /ʊ/; food, soon and moon have /uː/." },
          { q: "", options: ["p^^u^^t", "c^^u^^p", "b^^u^^s", "s^^u^^n"], answer: 0, why: "put has /ʊ/; cup, bus and sun have /ʌ/." },
          { q: "", options: ["s^^i^^t", "f^^i^^sh", "l^^i^^ke", "b^^i^^g"], answer: 2, why: "like has /aɪ/; sit, fish and big have /ɪ/." },
          { q: "", options: ["c^^a^^t", "f^^a^^ther", "h^^a^^nd", "m^^a^^p"], answer: 1, why: "father has /ɑː/; cat, hand and map have /æ/." },
        ],
      },
      {
        kind: "choice",
        title: "B. Same sound",
        instruction: "Choose the word that has the same vowel sound as the word in capitals.",
        items: [
          { q: "FOOD", options: ["book", "blue", "foot"], answer: 1 },
          { q: "SHEEP", options: ["piece", "pin", "bread"], answer: 0 },
          { q: "HEAD", options: ["meat", "said", "speak"], answer: 1 },
          { q: "CUP", options: ["put", "full", "love"], answer: 2 },
          { q: "BIRD", options: ["word", "beard", "card"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "What subjects are you studying this year?",
      "Which subject do you enjoy most, and why?",
      "How much time do you spend on English every day?",
      "Do you prefer studying alone or with friends?",
    ],
    card: {
      cue: "Talk for one minute about how you study English.",
      points: ["what you do every week", "what you find easy and what you find difficult", "one thing you are going to change before the exam"],
      explain: "and say why this change will help you.",
    },
    notes: [
      "4 English lessons a week + evening class on Thursdays",
      "every day: 15 minutes of reading, word notebook",
      "easy: grammar (clear rules); difficult: pronunciation, long texts",
      "change: a timer for reading practice",
      "why: read faster, no running out of time, calmer",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to talk about how I study English. At school, we have four English lessons a week, and I also go to an evening class on Thursdays. Every day, I read something short in English for about fifteen minutes, and I write new words in my word notebook.\n\nI find grammar quite easy, because the rules are clear. However, pronunciation is difficult for me, and long reading texts make me nervous.\n\nBefore the exam, I'm going to change one thing: I'm going to use a timer when I practise reading. At the moment, I read too slowly, so I often run out of time. If I practise with a timer, I'll get faster, and I'll feel much calmer on the day.",
    },
    part3: [
      "Why do some students feel nervous before big exams?",
      "Is it better to study a little every day or a lot just before a test?",
      "How can parents help teenagers who are preparing for an important exam?",
    ],
    phrases: [
      "I'd like to talk about …",
      "At the moment, I …",
      "I find … quite easy, because …",
      "However, … is difficult for me.",
      "Before the exam, I'm going to …",
      "If I …, I'll …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · An email asking for advice",
        task: 2,
        prompt:
          "Your English teacher, Ms Harper, has asked every student to write to her about the entrance exam. Write an email to her. Say which parts of the paper you find easy and which parts you find difficult, explain how you study now, and ask for one piece of advice.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Greet the teacher and say why you are writing", develop: ["Dear Ms Harper,", "I'm writing to tell you about …"] },
          { role: "Easy and difficult parts", idea: "One easy part and one difficult part, each with a reason", develop: ["I find … quite easy, because …", "However, … is harder for me."] },
          { role: "How you study now", idea: "Your habits, in the present simple", develop: ["At the moment, I study … every evening.", "At weekends, I usually …"] },
          { role: "Your question and close", idea: "Ask politely and sign off", develop: ["Could you give me some advice on …?", "Thank you for your help. / Best wishes,"] },
        ],
        model:
          "Dear Ms Harper,\n\nI'm writing to tell you about my preparation for the entrance exam.\n\nI find the pronunciation and sentence completion questions quite easy, because I've practised them a lot this year. However, the long reading text at the start of the paper is harder for me. I read slowly, and I sometimes choose an answer that is only partly true.\n\nAt the moment, I study English for about forty minutes every evening. I usually do one practice exercise and add five new words to my word notebook. At weekends, I read short articles about science and sport.\n\nCould you give me some advice on reading faster? Should I read the questions before the text, or the text first?\n\nThank you for your help.\n\nBest wishes,\nGrace",
        trap: "Write to a teacher politely: use Could you …? or I would be grateful if …, not Tell me …. Use the present simple for your habits (I study every evening), not I am studying every evening.",
      },
      {
        label: "Writing B · A paragraph about your exam plan",
        task: 2,
        prompt:
          "Write a paragraph about your plan for the months before the entrance exam. Say what you will do every day and every week, which parts of the paper you will practise most, and how you will check your progress.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "How much time you have and that you have a plan", develop: ["I have about … months before the entrance exam, so …"] },
          { role: "Every day", idea: "Your daily study", develop: ["First, I will … every day.", "word notebook"] },
          { role: "The parts you will practise", idea: "Which parts and why", develop: ["Next, I will spend most of my time on …, because …"] },
          { role: "Checking progress", idea: "Practice papers and scores", develop: ["On Saturdays, I will …", "Finally, I will record my score …"] },
        ],
        model:
          "I have about five months before the entrance exam, so I have made a clear plan. First, I will study English for forty minutes every day, and I will keep a word notebook for each topic. Next, I will spend most of my time on the reading and cloze passages, because they have twelve questions together and I still make mistakes with word forms. On Saturdays, I will do one practice paper in exactly sixty minutes, and on Sundays I will check every wrong answer and write the rule in my notebook. Finally, I will record my score every week. If my score goes up slowly but steadily, I will know that my plan is working.",
        trap: "Use linking words to order your plan (First, Next, Finally). After will, use the verb without to: I will study, not I will to study or I will studying.",
      },
    ],
  },

  study: {
    grammar: [
      ["present simple: a fact about the paper", "The paper has 40 multiple-choice questions", "use it for facts and things that are always true"],
      ["present continuous: an action in progress", "If a question is taking too long", "something that is happening at this moment"],
      ["present perfect: from the past until now", "I've practised them a lot this year", "this year is not finished, so use have + past participle"],
      ["will: the future", "by May the paper will feel like an old friend", "a prediction about the future"],
    ],
    vocab: [
      ["multiple-choice", "with several answers, and you choose the right one"],
      ["answer sheet", "the paper where you mark your answers"],
      ["challenge", "something difficult that tests your skill"],
      ["habit", "something you do often and regularly"],
      ["definition", "a sentence that explains what a word means"],
      ["revise", "study again before a test"],
    ],
    phrases: ["keep a word notebook", "pay attention to", "move on", "a careful guess", "test yourself", "run out of time", "give me some advice on"],
    sentences: ["Time is the biggest challenge.", "Never leave a box empty", "Writing by hand helps your memory."],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice · Questions 1–2: Reading comprehension (in the paper: Questions 1–6)",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "The ten-minute rule",
        paras: [
          "Leo Martin, a Grade 9 student at Riverside High School, used to spend whole evenings on his homework. He started at seven, but he checked his phone every few minutes, and he rarely finished before eleven.",
          "Last term, his science teacher suggested a simple plan. Before he starts, Leo writes down every task and how long it should take. Then he works for twenty-five minutes with his phone in another room, and he takes short breaks of no more than ten minutes. That is why he calls it the ten-minute rule.",
          "Now Leo usually finishes by nine. \"It isn't magic,\" he says. \"I just stopped doing three things at once.\"",
        ],
      },
      items: [
        {
          q: "The word 'it' in paragraph 2 refers to ______.",
          options: ["the plan", "each task", "his phone", "the break"],
          answer: 1,
          why: "Leo writes down 'every task and how long it should take': 'it' is each task on his list.",
        },
        {
          q: "What is the passage mainly about?",
          options: [
            "why Leo's teacher gives too much homework",
            "how Leo uses his phone to study",
            "why science is Leo's favourite subject",
            "how a simple rule helped Leo finish his homework faster",
          ],
          answer: 3,
          why: "The passage describes Leo's old problem, the rule his teacher suggested and the result (he now finishes by nine).",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice · Question 3: Signs and notices (in the paper: Questions 7–8)",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "EXAM ROOM: \"Leave all bags at the front. Take only pens, pencils and an eraser to your desk.\"",
          options: [
            "You can keep your bag under your desk if it is small.",
            "You must buy pens and pencils at the front of the room.",
            "Put your bag at the front and bring only writing things to your seat.",
            "Bags are not allowed in the school building.",
          ],
          answer: 2,
          why: "The notice says all bags stay at the front of the room, and only pens, pencils and an eraser go to the desk.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice · Question 4: Closest meaning (in the paper: Questions 9–10)",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "No part of the paper is as long as the reading text.",
          options: [
            "The reading text is shorter than the other parts.",
            "Some parts of the paper are longer than the reading text.",
            "The reading text is the longest part of the paper.",
            "The reading text is as long as the other parts.",
          ],
          answer: 2,
          why: "'No part is as long as X' means that X is longer than every other part, so X is the longest: a superlative.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice · Question 5: Notice completion (in the paper: Questions 11–14)",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "PRACTICE PAPER FOR GRADE 9",
        paras: [
          "All Grade 9 students will sit a practice English paper (5) ______ Saturday morning in the main hall. Please arrive by 7.30 a.m. and bring two pencils and an eraser.",
        ],
      },
      items: [
        {
          q: "",
          options: ["on", "in", "at", "by"],
          answer: 0,
          why: "Use on with days and parts of a named day: on Saturday, on Saturday morning. We say in the morning, but on Saturday morning.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice · Question 6: Paragraph completion (in the paper: Question 15)",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "Many students think that a good memory is the secret of exam success. ______ For example, a student who reads English for fifteen minutes every day will meet hundreds of new words in a year without memorising a single list. Small daily habits, not last-minute effort, make the biggest difference.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "However, memory is the only thing that examiners check.",
            "Therefore, students should stop reading and learn lists instead.",
            "In fact, regular practice matters much more than a good memory.",
            "As a result, most exams now test speaking instead of memory.",
          ],
          answer: 2,
          why: "The next sentence gives an example of daily practice, so the gap must say that regular practice is more important than memory.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice · Question 7: Sentence order (in the paper: Question 16)",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "Our school library has started a new reading club for Grade 9 students.",
          "a. On Fridays, they meet in the library to talk about the story.",
          "b. Every Tuesday, members choose a short English story and read it at home.",
          "c. At the end of each meeting, they vote for the next week's story.",
        ],
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: ["a – b – c", "b – a – c", "c – a – b", "a – c – b"],
          answer: 1,
          why: "'They' and 'the story' in a need 'members' and 'a short English story' from b, and 'each meeting' in c needs the meeting in a, so the order is b – a – c.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice · Question 8: Cloze passage (in the paper: Questions 17–22)",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        paras: [
          "Keeping a word notebook is one of the most useful (8) ______ a student can form. Write each new word with its word class and an example sentence, and look back at the page after a few days.",
        ],
      },
      items: [
        {
          q: "",
          options: ["customs", "habits", "manners", "hobbies"],
          answer: 1,
          why: "We form a habit: something we do regularly. Customs belong to a whole society, manners are polite behaviour and hobbies are free-time activities.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice · Questions 9–10: Sentence completion and responses (in the paper: Questions 23–30)",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "Our class ______ three practice papers since September.",
          options: ["does", "did", "is doing", "has done"],
          answer: 3,
          why: "'Since September' shows a period from the past until now, so we use the present perfect.",
        },
        {
          q: "Jack: \"I got 9.5 on the practice paper!\" – Mia: \"______\"",
          options: [
            "Congratulations! You must be really pleased.",
            "Never mind. Better luck next time.",
            "You're welcome.",
            "Yes, please. I'd love to.",
          ],
          answer: 0,
          why: "Jack shares good news, so Mia congratulates him. 'Never mind' answers bad news, 'You're welcome' answers thanks and 'Yes, please' answers an offer.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice · Question 11: Sentences from cues (in the paper: Questions 31–32)",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "My sister / study / English / since / she / be / six.",
          options: [
            "My sister studies English since she was six.",
            "My sister has studied English since she is six.",
            "My sister studied English since she has been six.",
            "My sister has studied English since she was six.",
          ],
          answer: 3,
          why: "The main clause uses the present perfect (has studied), and the time after since is a finished point in the past (she was six).",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice · Question 12: Pronunciation (in the paper: Questions 33–34)",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        {
          q: "",
          options: ["b^^ea^^ch", "br^^ea^^kfast", "m^^ea^^t", "cl^^ea^^n"],
          answer: 1,
          why: "In breakfast, ea is /e/; in beach, meat and clean it is /iː/.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice · Question 13: Word stress (in the paper: Questions 35–36)",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        {
          q: "",
          options: ["biology", "chemistry", "history", "literature"],
          answer: 0,
          why: "biology is stressed on the second syllable (bi-OL-o-gy); chemistry, history and literature are stressed on the first.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice · Question 14: Passage completion (in the paper: Questions 37–40)",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        paras: [
          "On the morning of the exam, try to arrive early and sit quietly for a few minutes. When the paper arrives, look through all twelve parts before you write anything. After that, (14) ______, so that you collect sure points first. If you finish early, use the extra minutes to check your answer sheet, not to change answers you were sure about.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "beginning with the parts you find easiest",
            "begin with the questions you find hardest",
            "begin with the parts you find easiest",
            "the parts you find easiest",
          ],
          answer: 2,
          why: "The gap needs an instruction (an imperative verb) like the other steps, and 'collect sure points first' means starting with the easiest parts. The -ing form and the noun phrase have no main verb, and the hardest questions do not give sure points.",
        },
      ],
    },
  ],

  vnTip: "Đề có 12 phần, mở đầu bằng bài đọc dài (câu 1–6). Nếu thấy bài đọc khó, hãy làm trước các câu phát âm, trọng âm (câu 33–36) và câu đơn (câu 23–30), mỗi câu chỉ 10–30 giây, rồi quay lại bài đọc với 12–15 phút. Khi làm nhảy phần, cứ 5 câu lại so số câu trên đề với phiếu trả lời một lần, và không bỏ trống câu nào.",
};
