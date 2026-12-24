/** Grade 10 Entrance English, Unit 12, "Exam ready". Original material for the Hà Nội Grade 10 entrance exam course. */
import type { CourseUnit } from "../types";

export const G9_12: CourseUnit = {
  level: "G9",
  no: 12,
  code: "G9-12",
  title: "Exam ready",
  theme: "Volunteering and youth",
  topic: "society",
  ielts: "A full paper: all 13 parts, timed",
  goals: [
    "read an article with a strategy for every part of the entrance paper",
    "check the exam's key grammar: tag questions, articles, prepositions and suggestions",
    "use collocations with make, do, take and have to talk about volunteering",
    "understand a conversation about volunteering and note the key details",
    "review the sounds and stress patterns that the paper tests",
    "do a timed final rehearsal with all 13 question types of the paper",
  ],

  warmup: {
    intro: "Work with a partner. Think about the exam, and about ways young people help their community.",
    questions: [
      "Which part of the entrance paper do you find easiest, and which part is hardest?",
      "How do you plan your time in a 60-minute test?",
      "Have you ever done volunteer work? What did you do?",
    ],
  },

  reading: {
    title: "Forty questions, one plan",
    lead: "Mr Collins, an English teacher who has helped Grade 9 students prepare for the entrance exam for many years, explains how to deal with every part of the paper.",
    paras: [
      "Forty questions in sixty minutes sounds like a lot, doesn't it? In fact, it gives you ninety seconds for each question, which is plenty if you have a plan. I suggest dividing the paper into three groups: the quick questions, the sentence questions and the long texts. Don't just start at question 1 and hope for the best.",
      "Begin with the quick questions. For pronunciation and word stress (29–30 and 35–36), say each word quietly in your head. In sentence completion (21–28), look at the words around the gap before you read the options: is a noun, a verb or an adjective missing? For the response question, ask yourself who is speaking and what they want.",
      "Next, do the sentence questions. In closest meaning (33–34), make sure your answer keeps the same tense and the same meaning, not just the same words. In sentences from cues (31–32), check every verb form, article and preposition. For signs (15–16), imagine where you would see the sign and who it is for.",
      "Then spend most of your time on the long texts. For reading comprehension (3–8), read the questions first, then find the paragraph that answers each one. For the cloze (9–14) and the notice (17–20), read the whole text once, because the words after a gap often help. In paragraph completion, sentence order and sentence insertion (1, 2 and 37–40), look for linking words like 'however' and for words like 'this' or 'they', which point back to an earlier idea.",
      "Finally, keep five minutes at the end to check your answer sheet. A blank answer can never score, but a careful guess sometimes does. Why don't you practise this plan in every mock exam? By exam day, it will feel natural.",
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
            options: [
              "to explain why the entrance exam is difficult",
              "to give a plan for doing every part of the paper",
              "to describe the history of the entrance exam",
              "to help students choose a high school",
            ],
            answer: 1,
            why: "The writer goes through the paper group by group and gives advice for each part.",
          },
          {
            q: "According to the writer, which questions should students do first?",
            options: [
              "reading comprehension and the cloze",
              "closest meaning and sentences from cues",
              "the long texts",
              "pronunciation, word stress and sentence completion",
            ],
            answer: 3,
            why: "Paragraph B: \"Begin with the quick questions\", which are pronunciation, word stress and sentence completion.",
          },
          {
            q: "The word \"it\" in paragraph E refers to ______.",
            options: ["the answer sheet", "a careful guess", "the plan", "the mock exam"],
            answer: 2,
            why: "\"Why don't you practise this plan in every mock exam? By exam day, it will feel natural\": the plan will feel natural.",
          },
          {
            q: "Which piece of advice is NOT mentioned in the passage?",
            options: [
              "Read the questions before you read the text.",
              "Imagine where you would see a sign.",
              "Do not leave any answer blank.",
              "Write your answers in pencil first.",
            ],
            answer: 3,
            why: "The first three appear in paragraphs D, C and E. Nothing is said about pencils.",
          },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the passage again. Write TRUE if the statement agrees with the passage, or FALSE if it does not.",
        items: [
          { q: "The writer thinks students should always start at question 1.", answer: "FALSE" },
          { q: "Students have about ninety seconds for each question.", answer: "TRUE" },
          { q: "In closest meaning, the right answer always uses the same words as the given sentence.", answer: "FALSE" },
          { q: "The writer suggests keeping five minutes to check the answer sheet.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete each sentence with a word or words from the passage. Copy them exactly.",
        items: [
          "In sentence completion, look at the words around the [[gap]] before you read the options.",
          "In sentences from cues, check every verb form, [[article]] and preposition.",
          "For the cloze and the notice, read the [[whole text]] once.",
          "In sentence order and insertion questions, look for linking words like [[however]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["volunteer", "verb / noun", "work without pay to help others; a person who does this", "My sister volunteers at a hospital at weekends."],
      ["voluntary work", "noun", "work that you do without being paid", "She did voluntary work in a children's library last summer."],
      ["make a difference", "phrase", "have a good effect on a person or a situation", "Small actions, like picking up litter, can make a difference."],
      ["take care of", "phrase", "look after someone or something", "Who takes care of your cat when you are away?"],
      ["take part in", "phrase", "join an activity with other people", "Over two hundred students took part in the charity run."],
      ["make friends (with)", "phrase", "start a friendship", "It's easy to make friends at a summer camp."],
      ["have a go", "phrase", "try to do something (informal)", "I've never played the guitar, but I'd like to have a go."],
      ["do your best", "phrase", "try as hard as you can", "Don't worry about the result; just do your best."],
      ["have fun", "phrase", "enjoy yourself", "We had fun at the beach clean-up."],
      ["shelter", "noun", "a place that gives protection or a home to people or animals in need", "The animal shelter finds new homes for lost dogs."],
      ["sign up", "phrasal verb", "agree to join a course, club or activity, often by writing your name", "Forty students signed up for the reading project."],
      ["deadline", "noun", "the time or day by which something must be done", "The deadline for the history project is Friday."],
      ["childhood", "noun", "the time when you are a child", "My grandfather often talks about his childhood by the sea."],
    ],
    vn: "Học collocation theo cụm: make a difference, make friends, make an effort; do your best, do voluntary work, do homework; take part in, take care of; have fun, have a go. Không nói \"make your best\" hay \"do friends\".",
    practice: [
      {
        kind: "choice",
        title: "A. make, do, take or have?",
        instruction: "Choose the best word to complete each sentence.",
        items: [
          { q: "Volunteers at the shelter ______ care of the animals.", options: ["make", "do", "take", "have"], answer: 2 },
          { q: "Planting trees can ______ a real difference to a town.", options: ["make", "do", "take", "have"], answer: 0 },
          { q: "Just ______ your best in the exam.", options: ["make", "do", "take", "have"], answer: 1 },
          { q: "I've never tried climbing, but I'd like to ______ a go.", options: ["make", "do", "take", "have"], answer: 3 },
          { q: "Over a hundred students will ______ part in the charity run.", options: ["make", "do", "take", "have"], answer: 2 },
          { q: "We always ______ fun at the summer camp.", options: ["make", "do", "take", "have"], answer: 3 },
          { q: "Mia wants to ______ voluntary work in the summer holidays.", options: ["make", "do", "take", "have"], answer: 1 },
          { q: "It's easy to ______ friends when you join a club.", options: ["make", "do", "take", "have"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the phrases",
        instruction: "Complete each sentence with one word from the conversation.",
        items: [
          "I volunteer at the animal [[shelter]] on Saturday mornings.",
          "The [[deadline]] for the next group is the twentieth of June.",
          "How do I sign [[up]]?",
          "Do I need any [[experience]]?",
          "Don't worry. Everyone starts [[somewhere]].",
          "Bring a favourite book from your own [[childhood]].",
        ],
      },
    ],
  },

  grammar: {
    title: "The exam's grammar checklist: tag questions, articles, prepositions and suggestions",
    notice:
      "Find these in the article: a tag question at the end of a sentence; a suggestion with suggest; a suggestion with Why don't you …?; the phrase 'at the end'. Which form of the verb comes after suggest?",
    rules: [
      [
        "Tag questions: positive sentence + negative tag; negative sentence + positive tag, with the same auxiliary and a pronoun",
        "Forty questions in sixty minutes sounds like a lot, doesn't it?",
        "To check information or ask someone to agree. Special cases: I am … → aren't I?; Let's … → shall we?; everyone / nobody → they; nothing → it; never / hardly → positive tag.",
      ],
      [
        "Articles: a / an, the, or no article",
        "A blank answer can never score, but a careful guess sometimes does",
        "a / an: one of many, or the first time you mention it (go by sound: an hour, a university). the: something known or the only one (the top, the sun). No article: general plurals and uncountables (Volunteers read stories).",
      ],
      [
        "Prepositions of time, and after verbs and adjectives",
        "keep five minutes at the end to check your answer sheet",
        "at + clock time / the end; on + day / date; in + month / year / the morning. Learn patterns as chunks: depend on, interested in, good at, take part in, in charge of.",
      ],
      [
        "Suggestions: suggest + -ing; suggest (that) + someone + (should) + verb",
        "I suggest dividing the paper into three groups",
        "Never 'suggest to do'. You can also say: I suggest that you (should) divide the paper …",
      ],
      [
        "Why don't we / you + bare infinitive? Let's + verb. How about / What about + -ing?",
        "Why don't you practise this plan in every mock exam?",
        "Friendly suggestions in speech and in the exam's response questions.",
      ],
    ],
    signals: {
      head: ["Statement", "Tag"],
      rows: [
        ["You're interested in volunteering,", "aren't you?"],
        ["She doesn't like reading,", "does she?"],
        ["They have signed up,", "haven't they?"],
        ["I'm late,", "aren't I?"],
        ["Let's start now,", "shall we?"],
        ["Nobody came,", "did they?"],
      ],
    },
    vn: "Tiếng Việt chỉ cần thêm \"phải không?\" vào cuối mọi câu, nhưng câu hỏi đuôi tiếng Anh phải đổi theo trợ động từ và chủ ngữ: \"She is late, isn't she?\", \"You went there, didn't you?\". Sau \"suggest\" dùng V-ing hoặc mệnh đề \"that + S + (should) + V\", không dùng \"to V\".",
    trap: [
      { wrong: "I suggest to start with the easy questions.", right: "I suggest starting with the easy questions.", why: "After suggest, use an -ing form or a that-clause, never a to-infinitive." },
      { wrong: "Emma volunteers at the shelter, isn't it?", right: "Emma volunteers at the shelter, doesn't she?", why: "The tag uses the auxiliary of the verb (does for the present simple) and the subject pronoun (she)." },
      { wrong: "Why don't we to join the Reading Buddies?", right: "Why don't we join the Reading Buddies?", why: "After Why don't we / you, use the bare infinitive, with no 'to'." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "Noah has never volunteered before, ______?", options: ["hasn't he", "has he", "did he", "didn't he"], answer: 1 },
          { q: "Let's sign up for the charity run, ______?", options: ["shall we", "don't we", "will you", "do we"], answer: 0 },
          { q: "Ms Harper suggested ______ a favourite book to the first session.", options: ["bring", "to bring", "bringing", "brought"], answer: 2 },
          { q: "The training session is ______ the first Wednesday of every month.", options: ["in", "at", "on", "by"], answer: 2 },
          { q: "She is ______ honest person, so everyone trusts her.", options: ["a", "an", "the", "some"], answer: 1 },
          { q: "Emma is in charge ______ the dogs at the shelter.", options: ["for", "with", "about", "of"], answer: 3 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Prepositions and articles",
        instruction: "Complete each sentence with one preposition or one article.",
        items: [
          "The exam starts [[at]] 7.30 in the morning.",
          "Many students are interested [[in]] voluntary work.",
          "Leo took part [[in]] a beach clean-up last summer.",
          "The volunteers spent [[an]] hour reading with the children.",
          "[[The]] sun was shining when we finished the charity run.",
          "Success in the exam depends [[on]] good preparation.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same, beginning with the words given.",
        items: [
          { q: "\"Let's clean the park on Saturday,\" said Mia. → Mia suggested …", answer: "Mia suggested cleaning the park on Saturday. (or: Mia suggested that we (should) clean the park on Saturday.)" },
          { q: "Why don't you join the Reading Buddies? → I suggest …", answer: "I suggest (that) you (should) join the Reading Buddies. (or: I suggest joining the Reading Buddies.)" },
          { q: "How about having a go at the climbing wall? → Why don't …", answer: "Why don't we have a go at the climbing wall?" },
          { q: "Add a tag question: You have done your homework. → You have done your homework, …", answer: "You have done your homework, haven't you?" },
          { q: "Add a tag question: Nobody likes losing. → Nobody likes losing, …", answer: "Nobody likes losing, do they?" },
        ],
      },
    ],
  },

  listening: {
    title: "At the youth volunteering fair",
    context: "You will hear Emma, a Year 10 student, talking to Noah, a Year 9 student, at the Millbrook Youth Volunteering Fair. Later, Ms Harper, who runs a reading project at the library, joins them.",
    speakers: {
      Emma: "female, British, Year 10 student and experienced volunteer, friendly",
      Noah: "male, Australian, Year 9 student, curious",
      "Ms Harper": "female, British, youth worker who runs the library's reading project, warm and clear",
    },
    script: [
      ["Emma", "Hi! You're interested in volunteering, aren't you?"],
      ["Noah", "Yes, but I've never done any voluntary work before. I'm not sure where to start."],
      ["Emma", "Don't worry. Everyone starts somewhere. I volunteer at the animal shelter on Saturday mornings. I take care of the dogs: I feed them, clean their cages and take them for walks."],
      ["Noah", "That sounds fun. Is it hard work?"],
      ["Emma", "Sometimes, but you really feel you're making a difference. And I've made friends with people of all ages."],
      ["Noah", "I'd like to do something with books. I love reading."],
      ["Emma", "Then why don't you take part in the Reading Buddies project at the library? Volunteers read stories with young children after school. Ms Harper runs it. Oh, here she is."],
      ["Ms Harper", "Hello! Are you thinking of joining us?"],
      ["Noah", "Maybe. How much time would I need?"],
      ["Ms Harper", "Just one hour a week, on Wednesdays from four to five. We ask volunteers to stay for at least three months, because the children need someone they can trust."],
      ["Noah", "Do I need any experience?"],
      ["Ms Harper", "Not at all. We have a short training session on the first Wednesday of every month. You'll learn how to choose books and how to help a child who finds reading difficult."],
      ["Noah", "Great. I'll have a go. How do I sign up?"],
      ["Ms Harper", "Fill in this form and ask a parent to sign it. The deadline for the next group is the twentieth of June. And I suggest bringing a favourite book from your own childhood to the first session. The children love that."],
      ["Emma", "You'll enjoy it, Noah. Just do your best and have fun."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "What does Emma do at the animal shelter?", options: ["She looks after the dogs.", "She answers the phone.", "She raises money for the shelter."], answer: 0 },
          { q: "Why must Reading Buddies volunteers stay for at least three months?", options: ["The training is long and expensive.", "The children need someone they can trust.", "The library closes in the summer."], answer: 1 },
          { q: "What does Ms Harper suggest Noah brings to the first session?", options: ["a form signed by his teacher", "a new book for the library", "a favourite book from his childhood"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Note completion",
        instruction: "Listen again. Complete the notes. Write ONE OR TWO WORDS OR A NUMBER from the conversation.",
        items: [
          "Emma volunteers at the animal shelter on [[Saturday mornings]].",
          "Reading Buddies volunteers read stories with young children after [[school]].",
          "Time needed: one hour a week, on [[Wednesdays]] from four to five.",
          "There is a short [[training session]] on the first Wednesday of every month.",
          "Deadline for the next group: the [[twentieth|20th]] of June.",
        ],
      },
    ],
  },

  pron: {
    title: "Pronunciation and stress: a final review",
    explain: [
      "-ed endings: /ɪd/ after t and d (wanted, needed); /t/ after voiceless sounds such as p, k, s, ʃ, tʃ and f (helped, watched); /d/ after all other sounds (cleaned, played).",
      "-s and -es endings: /ɪz/ after s, z, ʃ, tʃ and dʒ (buses, watches, pages); /s/ after p, t, k, f and θ (books, cats); /z/ after all other sounds (dogs, plays).",
      "Stress: most two-syllable nouns and adjectives are stressed on the first syllable (HAP-py, TEACH-er), most two-syllable verbs on the second (re-LAX, de-CIDE). Words with -tion, -sion, -ic and -ity are stressed just before the ending.",
    ],
    drill: [
      "/ɪd/: We waited and needed more time.",
      "/t/: She helped, watched and laughed.",
      "/d/: They cleaned, played and enjoyed it.",
      "/ɪz/: the buses, the watches and the pages",
      "/s/ and /z/: books and maps; dogs and trees",
      "Stress: re-LAX, de-CIDE, HAP-py, TEACH-er, ed-u-CA-tion, ac-TIV-i-ty",
    ],
    vn: "Ba lỗi hay gặp nhất: (1) đọc \"-ed\" thành \"ét\" cho mọi động từ; (2) quên âm /s/ hoặc /z/ ở cuối từ; (3) nhấn sai trọng âm từ hai âm tiết. Trước ngày thi, mỗi tối hãy đọc to danh sách từ của các bài 1–11 trong 10 phút.",
    practice: [
      {
        kind: "choice",
        title: "A. Exam style: pronunciation",
        instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
        items: [
          { q: "", options: ["want^^ed^^", "need^^ed^^", "visit^^ed^^", "watch^^ed^^"], answer: 3, why: "'Watched' ends in /t/; the others end in /ɪd/." },
          { q: "", options: ["book^^s^^", "map^^s^^", "dog^^s^^", "cat^^s^^"], answer: 2, why: "'Dogs' ends in /z/; the others end in /s/." },
          { q: "", options: ["h^^ea^^d", "br^^ea^^d", "m^^ea^^t", "h^^ea^^vy"], answer: 2, why: "'Meat' has /iː/; the others have /e/." },
          { q: "", options: ["^^th^^ink", "^^th^^ose", "^^th^^ree", "^^th^^ank"], answer: 1, why: "'Those' begins with /ð/; the others begin with /θ/." },
          { q: "", options: ["watch^^es^^", "box^^es^^", "bus^^es^^", "play^^s^^"], answer: 3, why: "'Plays' ends in /z/; the others end in /ɪz/." },
        ],
      },
      {
        kind: "choice",
        title: "B. Exam style: word stress",
        instruction: "Choose the word that has its main stress on a different syllable from the other three.",
        items: [
          { q: "", options: ["happy", "teacher", "relax", "garden"], answer: 2, why: "re-LAX: 2nd syllable. The others: 1st." },
          { q: "", options: ["decide", "protect", "repeat", "visit"], answer: 3, why: "VIS-it: 1st syllable. The others: 2nd." },
          { q: "", options: ["volunteer", "important", "engineer", "Japanese"], answer: 1, why: "im-POR-tant: 2nd syllable. The others: 3rd." },
          { q: "", options: ["computer", "family", "holiday", "library"], answer: 0, why: "com-PU-ter: 2nd syllable. The others: 1st." },
          { q: "", options: ["technology", "environment", "photography", "information"], answer: 3, why: "in-for-MA-tion: 3rd syllable. The others: 2nd." },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Have you ever helped someone in your community? What did you do?",
      "Which kinds of volunteer work are popular with young people where you live?",
      "How do you feel about the entrance exam now?",
      "What will you do to relax on the evening before the exam?",
    ],
    card: {
      cue: "Talk for one minute about a volunteer activity you would like to do after the exam.",
      points: ["what the activity is and where it is", "what you would do", "what skills you could gain"],
      explain: "and explain why you would like to do it.",
    },
    notes: [
      "Reading Buddies: local library, after the exam",
      "read stories with young children, one hour a week",
      "help children who find reading hard; choose funny books",
      "skills: patience, talking to people of all ages, responsibility",
      "why: love books since a child; make a difference",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "After the exam, I'd like to take part in a reading project at our local library. It's called Reading Buddies, and volunteers spend one hour a week reading stories with young children.\n\nI would help children who find reading difficult, and I would choose books that make them laugh.\n\nI think I could gain a lot from it. I would learn to be patient, and I would become better at talking to people of different ages. It would also help me take responsibility for something important.\n\nThe main reason I want to do it is that I have loved books since I was a child. If one child starts to enjoy reading because of me, I will feel that I have made a difference.",
    },
    part3: [
      "Should volunteer work be part of every school's programme?",
      "What can young people learn from volunteering?",
      "Is it better to volunteer alone or with friends? Why?",
    ],
    phrases: [
      "After the exam, I'd like to …",
      "It's called …, and …",
      "I would help …",
      "I think I could gain …",
      "It would also help me …",
      "The main reason I want to do it is that …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email: suggesting a class volunteer project",
        task: 2,
        prompt:
          "Your class wants to do a volunteer project together after the exam. Write an email to your class teacher, Mr Collins. Suggest one project, say what the class would do, and explain why it is a good idea.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Say why you are writing and make the suggestion", develop: ["Dear Mr Collins,", "I'm writing to suggest …", "Why don't we …?"] },
          { role: "What we would do", idea: "Place, time and two or three tasks", develop: ["Every Saturday morning, we could …", "I suggest working in groups of …"] },
          { role: "Why it is a good idea", idea: "Two or three reasons", develop: ["We would make a real difference to …", "We would learn …, and we would have fun …"] },
          { role: "Close", idea: "Ask for a reply or a meeting", develop: ["Could we discuss this in class next week?", "Best regards,"] },
        ],
        model:
          "Dear Mr Collins,\n\nI'm writing to suggest a volunteer project for our class after the exam. Why don't we help at the Millbrook Community Garden during the summer holidays?\n\nThe garden grows vegetables for elderly people who live alone. Every Saturday morning, we could take care of the plants, water the vegetables and help to deliver boxes to people's homes. I suggest working in groups of five, so that everyone can take part without spending too much time.\n\nI think it is a good idea for three reasons. We would make a real difference to people in our town, we would learn new skills, and we would have fun together after a long, difficult year.\n\nCould we discuss this in class next week?\n\nBest regards,\nOlivia",
        trap: "Write 'I suggest working …' or 'I suggest that we work …', not 'I suggest to work …'. After 'Why don't we', use the bare infinitive: 'Why don't we help …'.",
      },
      {
        label: "Writing B · Paragraph: advice for exam day",
        task: 2,
        prompt:
          "Write a paragraph giving advice to a younger student who will take the entrance exam next year. Give at least three tips and explain why each one helps.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Introduce your tips", develop: ["If you are taking the entrance exam next year, here are my most useful tips."] },
          { role: "Tip 1", idea: "Revise early, a little every day; why", develop: ["First, …", "… is better than …, because …"] },
          { role: "Tip 2", idea: "Timed mock exams; why", develop: ["Second, …", "This helps you …, so you will not …"] },
          { role: "Tip 3 and close", idea: "Look after yourself; exam-day advice", develop: ["Third, take care of yourself.", "Finally, on exam day, …"] },
        ],
        model:
          "If you are taking the entrance exam next year, here are my most useful tips. First, start revising early and do a little every day. Ten minutes of new words each evening is better than three hours the night before, because your memory needs time. Second, do at least one timed mock exam every week. This helps you learn how long each part takes, so you will not panic on the day. Third, take care of yourself. Get enough sleep, eat a proper breakfast and have a short break when you feel tired. Finally, on exam day, read every question carefully and never leave an answer blank. Good luck: you can do it!",
        trap: "Use the imperative for advice (Start revising early. Do a mock exam.) and a linking word for each new tip (First, Second, Third, Finally).",
      },
    ],
  },

  study: {
    grammar: [
      ["tag question", "Forty questions in sixty minutes sounds like a lot, doesn't it?", "positive sentence + negative tag with the same auxiliary"],
      ["suggest + -ing", "I suggest dividing the paper into three groups", "never 'suggest to do'"],
      ["Why don't you + bare infinitive", "Why don't you practise this plan in every mock exam?", "a friendly suggestion; no 'to'"],
      ["at + the end", "keep five minutes at the end to check your answer sheet", "at the end of a period of time"],
    ],
    vocab: [
      ["make a difference", "have a good effect on someone or something"],
      ["take care of", "look after"],
      ["take part in", "join an activity"],
      ["have a go", "try to do something"],
      ["sign up", "agree to join an activity"],
      ["deadline", "the last day by which something must be done"],
    ],
    phrases: [
      "make a difference",
      "make friends",
      "take care of",
      "take part in",
      "have a go",
      "do your best",
      "have fun",
      "do voluntary work",
    ],
    sentences: [
      "A blank answer can never score, but a careful guess sometimes does.",
      "Everyone starts somewhere.",
      "Just do your best and have fun.",
    ],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Paragraph completion (Question 1)",
      instruction: "Read the paragraph and choose the sentence that best fills the gap.",
      passage: {
        paras: [
          "Many teenagers would like to volunteer but think they do not have enough time. In fact, a lot of projects need only an hour or two a week. ______ For example, the library's Reading Buddies meet for one hour every Wednesday, and the animal shelter needs dog walkers on Saturday mornings. Even a small amount of help can make a real difference.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "Therefore, volunteering is only possible during the summer holidays.",
            "However, most teenagers prefer to spend their free time online.",
            "Many of them also take place after school or at weekends, when students are free.",
            "Libraries are the most popular places for students to study.",
          ],
          answer: 2,
          why: "'Them' refers back to 'projects', and the examples that follow (Wednesday after school, Saturday mornings) show projects at times when students are free.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence order (Question 2)",
      instruction: "Choose the best order of the sentences a–c to complete the paragraph.",
      passage: {
        paras: [
          "Last spring, the students at Riverside High School decided to raise money for the town's animal shelter.",
          "a. Within two weeks, they had sold more than three hundred cakes.",
          "b. First, they asked parents and teachers to bake cakes for a sale.",
          "c. In the end, they gave the shelter enough money to build a new play area for the dogs.",
        ],
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: ["a – b – c", "b – a – c", "b – c – a", "c – a – b"],
          answer: 1,
          why: "'First' starts the plan (b), then the result of the sale (a), and 'In the end' closes the story (c).",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Reading comprehension (Questions 3–5)",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "Teenagers in the kitchen",
        paras: [
          "Every Sunday morning, the kitchen of the Westfield Community Centre is full of noise. About fifteen teenagers chop vegetables, stir large pots of soup and pack meals into boxes. By lunchtime, they have prepared around eighty meals for elderly people who live alone in the town.",
          "The project, called Sunday Soup, was started three years ago by Daniel Price, who was only fourteen at the time. He noticed that his elderly neighbour often ate nothing but bread because cooking had become too difficult for her. \"I thought there must be many other people like her,\" he explains.",
          "Today, local shops donate most of the vegetables, and a retired chef trains the volunteers. Many teenagers join to learn to cook, but they stay for a different reason. \"Delivering the boxes is the best part,\" says Chloe, 15. \"Some people don't see anyone else all week, so they really enjoy a chat.\"",
        ],
      },
      items: [
        {
          q: "What is the passage mainly about?",
          options: [
            "a project in which teenagers cook for elderly people",
            "a cooking competition for teenagers",
            "a restaurant run by a retired chef",
            "the best soup recipes for winter",
          ],
          answer: 0,
          why: "All three paragraphs describe Sunday Soup, where teenagers make meals for elderly people who live alone.",
        },
        {
          q: "The word \"her\" in paragraph 2 refers to ______.",
          options: ["Daniel's mother", "a retired chef", "Daniel's elderly neighbour", "Chloe"],
          answer: 2,
          why: "\"His elderly neighbour often ate nothing but bread because cooking had become too difficult for her\": 'her' is the neighbour.",
        },
        {
          q: "According to Chloe, what is the best part of the project?",
          options: ["chopping the vegetables", "learning from the chef", "eating the soup together", "delivering the meals and having a chat"],
          answer: 3,
          why: "Chloe says \"Delivering the boxes is the best part\", because people enjoy a chat.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Cloze passage (Questions 6–9)",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "A summer to remember",
        paras: [
          "Last summer, I spent four weeks as a volunteer at a wildlife centre near Lake Arden. My job was to (6) ______ care of injured birds until they were strong enough to fly again. The work was (7) ______ than I expected: I started at six every morning and cleaned cages for hours. However, I learned a great deal, and I became much more (8) ______. The best moment came on my last day, when we let go of a young owl (9) ______ wing had been broken in a storm. Watching it fly away was unforgettable.",
        ],
      },
      items: [
        {
          q: "",
          options: ["make", "do", "take", "have"],
          answer: 2,
          why: "The collocation is 'take care of', which means look after.",
        },
        {
          q: "",
          options: ["hard", "harder", "hardest", "more hardly"],
          answer: 1,
          why: "'Than' shows a comparison, and 'hard' is a short adjective, so we use 'harder'.",
        },
        {
          q: "",
          options: ["responsible", "responsibility", "responsibly", "irresponsible"],
          answer: 0,
          why: "After 'became much more' we need an adjective, and the positive meaning ('I learned a great deal') gives 'responsible'.",
        },
        {
          q: "",
          options: ["who", "which", "where", "whose"],
          answer: 3,
          why: "'Whose' shows possession: the owl's wing had been broken.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice E: Signs and notices (Questions 10–11)",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "CHARITY RUN NOTICE: \"Runners must collect their numbers by 8.30 a.m.\"",
          options: [
            "Runners have to pick up their numbers no later than 8.30 a.m.",
            "Runners can collect their numbers at any time during the race.",
            "Runners must start the race at exactly 8.30 a.m.",
            "Runners don't need a number before 8.30 a.m.",
          ],
          answer: 0,
          why: "'By 8.30' means at 8.30 or before, not later. 'Must' means it is necessary.",
        },
        {
          q: "LIBRARY NOTICE: \"Reading Buddies: no experience needed. Training provided.\"",
          options: [
            "Only experienced volunteers can join Reading Buddies.",
            "Volunteers must pay for their own training.",
            "You can join Reading Buddies even if you have never done it before.",
            "Reading Buddies is a training course for librarians.",
          ],
          answer: 2,
          why: "'No experience needed' means beginners are welcome, and the library gives the training.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice F: Notice completion (Questions 12–13)",
      instruction: "Read the notice and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "MILLBROOK YOUTH VOLUNTEERING FAIR",
        paras: [
          "Come and find out how you can help your community! The fair will be held in the town hall (12) ______ Saturday 19 June, from 10 a.m. to 3 p.m.",
          "More than twenty local groups will be there. Talk to volunteers, find a project you like and sign (13) ______ on the day. Entry is free.",
        ],
      },
      items: [
        {
          q: "",
          options: ["in", "at", "by", "on"],
          answer: 3,
          why: "Use 'on' with days and dates: on Saturday 19 June.",
        },
        {
          q: "",
          options: ["off", "up", "out", "over"],
          answer: 1,
          why: "'Sign up' means agree to join an activity by giving your name.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice G: Sentence completion and responses (Questions 14–17)",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "Emma has volunteered at the animal shelter ______ she was twelve.",
          options: ["since", "for", "when", "ago"],
          answer: 0,
          why: "With the present perfect, 'since' + a point in the past (she was twelve). 'For' needs a length of time.",
        },
        {
          q: "You've signed the form, ______?",
          options: ["have you", "didn't you", "don't you", "haven't you"],
          answer: 3,
          why: "A positive sentence with 'have' (You've = You have) takes the negative tag 'haven't you?'.",
        },
        {
          q: "If more young people volunteered, our town ______ a better place.",
          options: ["is", "will be", "would be", "has been"],
          answer: 2,
          why: "A second conditional: If + past simple, … would + verb.",
        },
        {
          q: "Noah: \"Why don't we take part in the charity run this year?\" – Emma: \"______\"",
          options: ["Yes, we did it last year.", "That sounds great. Let's sign up today.", "Because I'm too busy.", "No, thanks. I'm full."],
          answer: 1,
          why: "'Why don't we …?' is a suggestion, not a question about a reason, so the best reply accepts it.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice H: Pronunciation (Question 18)",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        {
          q: "",
          options: ["c^^oo^^k", "g^^oo^^d", "b^^oo^^k", "f^^oo^^d"],
          answer: 3,
          why: "'Food' has the long /uː/; 'cook', 'good' and 'book' have the short /ʊ/.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice I: Sentences from cues (Question 19)",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "I / suggest / we / organise / book sale / raise / money / the library.",
          options: [
            "I suggest that we organise a book sale to raise money for the library.",
            "I suggest we to organise a book sale to raise money for the library.",
            "I suggest that we organising a book sale for raise money to the library.",
            "I suggest that we organise book sale raising money the library.",
          ],
          answer: 0,
          why: "suggest (that) + we + bare infinitive; 'a book sale' needs an article; 'to raise money for' shows purpose.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice J: Closest meaning (Question 20)",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "\"Why don't you join the Reading Buddies, Noah?\" said Emma.",
          options: [
            "Emma asked Noah why he didn't want the Reading Buddies to join.",
            "Emma refused to let Noah join the Reading Buddies.",
            "Emma suggested that Noah should join the Reading Buddies.",
            "Emma suggested Noah to join the Reading Buddies.",
          ],
          answer: 2,
          why: "'Why don't you …?' is reported as a suggestion: suggest that + someone + should + verb. 'Suggest someone to do' is wrong.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice K: Word stress (Question 21)",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        {
          q: "",
          options: ["referee", "potato", "guarantee", "kangaroo"],
          answer: 1,
          why: "po-TA-to is stressed on the 2nd syllable; ref-er-EE, guar-an-TEE and kan-ga-ROO on the 3rd.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice L: Sentence insertion (Questions 22–23)",
      instruction: "Read the passage and choose the sentence or phrase that best fits each numbered gap.",
      passage: {
        title: "Why volunteer?",
        paras: [
          "Volunteering is not only good for the people you help. (22) ______ Studies in several countries have shown that young volunteers often feel happier and more confident than other teenagers. They also learn practical skills, such as how to work in a team and how to solve problems.",
          "There is another benefit, too. Many colleges and employers like to see volunteer work on an application form. (23) ______ So if you are not sure what to do with your free time, why not give it a try?",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "Therefore, nobody should volunteer more than once a year.",
            "For example, the weather was terrible that day.",
            "However, volunteers usually earn a high salary.",
            "It can also be good for you.",
          ],
          answer: 3,
          why: "'Not only good for the people you help' prepares for 'also good for you', and the next sentences describe benefits for volunteers.",
        },
        {
          q: "",
          options: [
            "It shows them that you care about other people and can take responsibility.",
            "As a result, volunteers never need to study.",
            "This is why colleges do not accept volunteers.",
            "They have a lot of free time at weekends.",
          ],
          answer: 0,
          why: "'Them' refers to colleges and employers, and the sentence explains why they like to see volunteer work.",
        },
      ],
    },
  ],

  vnTip:
    "Trong 60 phút, hãy chia thời gian: nhóm câu nhanh (ngữ âm, trọng âm, hoàn thành câu) khoảng 15 phút; nhóm câu viết lại câu và biển báo khoảng 12 phút; các đoạn văn dài khoảng 28 phút; còn 5 phút soát phiếu trả lời. Không bỏ trống câu nào: loại trừ phương án sai rồi mới chọn.",
};
