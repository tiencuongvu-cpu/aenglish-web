/** Grade 10 Entrance English, Unit 9, "English around the world". Original material. */
import type { CourseUnit } from "../types";

export const G9_09: CourseUnit = {
  level: "G9",
  no: 9,
  code: "G9-09",
  title: "English around the world",
  theme: "Languages and communication",
  topic: "language",
  ielts: "Closest meaning: reported speech · Responses: requests and thanks · Word stress",
  goals: [
    "read an article in which young learners talk about English and answer exam-style questions",
    "report statements, questions, requests and commands with the correct tenses and word order",
    "understand a class conversation about a video call with a partner school",
    "make and answer requests and thank people politely",
    "put the stress on the right syllable in three-syllable words",
    "write an email reporting what people said and a paragraph giving your opinion about learning languages",
  ],

  warmup: {
    intro: "Work with a partner. Think about where you hear, read and use English outside your English lessons.",
    questions: [
      "Why do you think so many people around the world learn English?",
      "Which is the hardest for you: speaking, listening, reading or writing?",
      "Have you ever talked to someone in English outside school? What happened?",
    ],
  },

  reading: {
    title: "One language, many voices",
    lead: "At Lakeside International Summer Camp, teenagers from twelve countries spend three weeks together. Our reporter, Jack Turner, asked some of them about learning English.",
    paras: [
      "English is spoken by about one and a half billion people, but most of them are not native speakers. They learn it at school, use it at work or need it to travel. At Lakeside Camp, where teenagers from twelve countries live and study together for three weeks, English is the only language that everyone shares.",
      "I asked Sofia, 15, from Spain, why she had come to the camp. She told me that she had studied English for eight years but had never used it outside the classroom. \"At school we learn grammar rules,\" she said. \"Here I have to communicate.\" She added that she felt much more confident than on her first day.",
      "Lucas, 16, from Brazil, explained that he had learned most of his English from video games and online videos. He said that he could understand almost everything, but he found speaking much harder. When I asked him what his best tip was, he told me to stop worrying about mistakes. \"Nobody laughs at you here,\" he said, \"because everyone is learning.\"",
      "Hana, 14, from Japan, said that pronunciation was her biggest challenge. Her teacher at home had told her to listen to podcasts every day and repeat short sentences aloud. Then she asked me whether native speakers ever found English spelling difficult. I had to admit that they often do!",
      "The camp director, Ms Harper, believes that English is a tool, not a goal. She said that the aim of the camp was not to sound like a British or American speaker. \"The goal is to be understood,\" she told me. Before I left, she asked me to remind readers that every language, including their own, is part of who they are.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Exam-style reading questions",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          { q: "What is the passage mainly about?", options: ["the history of the English language", "teenagers at a summer camp talking about learning English", "why English spelling is difficult", "how to become a camp director"], answer: 1 },
          { q: "In paragraph C, the word 'he' in 'he found speaking much harder' refers to ______.", options: ["Sofia's teacher", "the reporter", "Lucas", "the camp director"], answer: 2 },
          { q: "The word 'confident' in paragraph B is closest in meaning to ______.", options: ["sure of yourself", "nervous", "careful", "polite"], answer: 0 },
          { q: "Which of the following is NOT mentioned in the passage?", options: ["Lucas learned English from video games.", "Hana's teacher advised her to listen to podcasts.", "Sofia has studied English for eight years.", "Ms Harper teaches Spanish at the camp."], answer: 3 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the article again. Write TRUE if the statement agrees with the text or FALSE if it does not.",
        items: [
          { q: "Teenagers from twelve countries attend the camp.", answer: "TRUE" },
          { q: "Before the camp, Sofia had often used English outside the classroom.", answer: "FALSE" },
          { q: "Lucas finds speaking easier than understanding.", answer: "FALSE" },
          { q: "Ms Harper thinks that the goal is to be understood.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete each sentence with words from the article. Copy them exactly.",
        items: [
          "Most people who speak English are not [[native speakers]].",
          "Lucas learned most of his English from video games and [[online videos]].",
          "Hana said that [[pronunciation]] was her biggest challenge.",
          "Ms Harper believes that English is a [[tool]], not a goal.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["native speaker", "noun", "a person who learned a language as a baby, as their first language", "Our English club has a visitor who is a native speaker from New Zealand."],
      ["communicate", "verb", "share ideas and information with other people", "We communicate with our partner school by email."],
      ["confident", "adj", "sure of yourself and what you can do", "After a month of practice, Leo felt confident enough to speak in class."],
      ["pronunciation", "noun", "the way you say the sounds of a word", "Her pronunciation is very clear."],
      ["challenge", "noun", "something new and difficult that tests what you can do", "Learning to write Chinese characters was a real challenge."],
      ["mistake", "noun", "something that is not correct", "I made two spelling mistakes in my email."],
      ["admit", "verb", "say that something is true, often when you don't want to", "I have to admit that I forgot to do my homework."],
      ["share", "verb", "have or use something together with others; let others see or use something", "Could you share your notes with the group?"],
      ["podcast", "noun", "a recorded programme that you can listen to online", "I listen to a short science podcast on the way to school."],
      ["bilingual", "adj", "able to speak two languages very well", "Children who grow up in Wales are often bilingual in Welsh and English."],
      ["official language", "noun", "a language that a country uses for laws, schools and public services", "Canada has two official languages, English and French."],
      ["accent", "noun", "the way people from a place or country say words", "He speaks English with a Scottish accent."],
      ["subtitles", "noun (plural)", "words on the screen that show what people in a film are saying", "I watch Spanish films with English subtitles."],
      ["feedback", "noun (uncountable)", "comments about how well someone has done something", "The teacher gave us useful feedback on our presentations."],
    ],
    vn: "Nói \"make a mistake\", không nói \"do a mistake\". \"Accent\" là giọng vùng miền hay quốc gia, còn \"pronunciation\" là cách phát âm một từ. \"Subtitles\" thường ở số nhiều (watch a film with subtitles); \"feedback\" không đếm được (some useful feedback, không nói \"a feedback\").",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list. Change the form if you need to.",
        items: [
          "My cousin is [[bilingual]]: she speaks English and Spanish equally well.",
          "I always watch cartoons with English [[subtitles]] to learn new words.",
          "Don't worry about making [[mistakes]]. Everyone makes them.",
          "Our teacher gave us helpful [[feedback]] on our speaking test.",
          "French is an [[official language]] in Canada.",
          "Speaking in front of the whole class is a big [[challenge]] for me.",
        ],
      },
      {
        kind: "choice",
        title: "B. Word forms and collocations",
        instruction: "Choose the best answer.",
        items: [
          { q: "She speaks English with a strong Irish ______.", options: ["accent", "voice", "sound", "pronunciation"], answer: 0 },
          { q: "I'm not very ______ when I speak English on the phone.", options: ["confidence", "confident", "confidently", "confide"], answer: 1 },
          { q: "Good ______ is important in every job.", options: ["communicate", "communicative", "communication", "communicator"], answer: 2 },
          { q: "Everyone ______ mistakes when they learn a new language.", options: ["does", "takes", "has", "makes"], answer: 3 },
          { q: "His ______ of the word 'thorough' was perfect.", options: ["pronounce", "pronunciation", "pronouncing", "pronounced"], answer: 1 },
          { q: "Could you ______ this sentence into English for me?", options: ["translate", "move", "turn over", "speak"], answer: 0 },
        ],
      },
    ],
  },

  grammar: {
    title: "Reported speech: statements, questions, requests and commands",
    notice:
      "Find these sentences in the article. Which one reports a statement? Which one reports a question? Which one reports advice or a command? Which one reports a request? She told me that she had studied English for eight years / When I asked him what his best tip was / he told me to stop worrying about mistakes / she asked me to remind readers",
    rules: [
      ["Statements: say (that) … / tell someone (that) …, usually one tense back", "She said that the aim of the camp was not to sound like a British or American speaker.", "present → past; present continuous → past continuous; present perfect and past simple → past perfect; will → would; can → could."],
      ["Wh- questions: ask (someone) + wh-word + subject + verb", "When I asked him what his best tip was, he told me to stop worrying about mistakes.", "No question word order and no do / does / did: He asked me where I lived (not where did I live)."],
      ["Yes/no questions: ask (someone) + if / whether + subject + verb", "Then she asked me whether native speakers ever found English spelling difficult.", "Use if or whether, then statement word order."],
      ["Commands and requests: tell / ask someone + (not) to + infinitive", "Her teacher at home had told her to listen to podcasts every day and repeat short sentences aloud.", "tell = an order or advice; ask = a polite request. Negative: told me not to worry."],
      ["Other changes: pronouns, time and place words", "'I'll call you tomorrow.' → She said she would call me the next day.", "I → he / she; my → his / her; now → then; today → that day; tomorrow → the next day; here → there; this → that."],
    ],
    signals: {
      head: ["Direct speech", "Reported speech"],
      rows: [
        ["am / is / are; do / does", "was / were; did"],
        ["have done; did", "had done"],
        ["will; can", "would; could"],
        ["today; tomorrow; here", "that day; the next day; there"],
      ],
    },
    vn: "Khi tường thuật câu hỏi, không đảo trợ động từ: He asked me where I lived (không phải where did I live). \"Say\" không có tân ngữ người ngay sau (said that…), còn \"tell\" phải có người (told me that…). Mệnh lệnh phủ định: told / asked + người + not to V.",
    trap: [
      { wrong: "She said me that she was tired.", right: "She told me that she was tired.", why: "Tell needs a person after it; say does not (She said that she was tired)." },
      { wrong: "He asked me where did I live.", right: "He asked me where I lived.", why: "A reported question uses statement word order, with no did." },
      { wrong: "The teacher told us don't talk.", right: "The teacher told us not to talk.", why: "Report a negative command with not to + infinitive." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "She ______ me that she had lived in Canada.", options: ["said", "told", "spoke", "talked"], answer: 1 },
          { q: "He asked me ______ I spoke any other languages.", options: ["that", "what", "if", "do"], answer: 2 },
          { q: "Our teacher told us ______ our phones in the exam room.", options: ["not to use", "don't use", "not use", "to not using"], answer: 0 },
          { q: "\"I am learning Spanish,\" Tom said. → Tom said that he ______ Spanish.", options: ["is learning", "was learning", "has learned", "learns"], answer: 1 },
          { q: "Mia asked me where ______ my English.", options: ["did I practise", "do I practise", "I practise did", "I practised"], answer: 3 },
          { q: "\"Can you help me with my homework?\" Mia asked. → Mia asked me ______ her with her homework.", options: ["help", "helping", "to help", "helped"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the reported sentences",
        instruction: "Write one or two words in each gap.",
        items: [
          "\"I live in Toronto.\" → Ethan said that he [[lived]] in Toronto.",
          "\"We will call you tomorrow.\" → They said that they [[would]] call me the next day.",
          "\"Are you a native speaker?\" → She asked me [[if|whether]] I was a native speaker.",
          "\"Where do you study?\" → He asked me where I [[studied]].",
          "\"Please speak more slowly.\" → I asked her [[to speak]] more slowly.",
          "\"Don't be late.\" → The teacher told us [[not to be]] late.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Rewrite the sentence in reported speech so it means the same as the first one.",
        items: [
          { q: "\"I have finished the translation,\" said Leo.", answer: "Leo said (that) he had finished the translation." },
          { q: "\"What time does the lesson start?\" Grace asked me.", answer: "Grace asked me what time the lesson started." },
          { q: "\"Do you understand the question?\" the teacher asked us.", answer: "The teacher asked us if / whether we understood the question." },
          { q: "\"Please turn off your camera,\" the host said to Sam.", answer: "The host asked Sam to turn off his / her camera." },
          { q: "\"Don't translate every word,\" my teacher said to me.", answer: "My teacher told me not to translate every word." },
        ],
      },
    ],
  },

  listening: {
    title: "Our first video call",
    context: "You will hear a teacher, Mr Collins, and two students, Emma and Noah, talking about a video call with their partner school in Singapore.",
    speakers: {
      "Mr Collins": "male, British, English teacher, friendly and calm",
      Emma: "female, British, Year 9 student, lively",
      Noah: "male, British, Year 9 student, thoughtful",
    },
    script: [
      ["Mr Collins", "Good morning, everyone. Yesterday you had your first video call with our partner school in Singapore. Emma, what did your partner tell you?"],
      ["Emma", "My partner's called Rachel. She told me that English was one of four official languages in Singapore. She said she spoke English at school but Mandarin with her grandparents."],
      ["Mr Collins", "So she's bilingual. Interesting! Did you ask her about our accent?"],
      ["Emma", "Yes! I asked her whether our accent was difficult to understand. She laughed and said that we spoke too fast!"],
      ["Mr Collins", "That's useful feedback. Noah, how about you?"],
      ["Noah", "My partner, Ethan, asked me how long I had been learning French. I said three years, and he told me that he was learning French too. He said he watched French films with subtitles every weekend, and he asked me to send him a list of good films."],
      ["Mr Collins", "What a great idea. Could you share the list with the whole class as well?"],
      ["Noah", "Sure, no problem. I'll put it on the class website this evening."],
      ["Mr Collins", "Thanks a lot, Noah."],
      ["Noah", "You're welcome."],
      ["Mr Collins", "Now, for next week, I'd like you to prepare three questions for your partner about their daily life. Please don't ask anything too personal. And remember to speak slowly and clearly, because English is a second language for millions of people around the world. Emma, could you remind everyone about the time of the next call?"],
      ["Emma", "Of course. It's on Thursday at eight o'clock in the morning, because of the time difference."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Where is the partner school?", options: ["in France", "in Singapore", "in Canada"], answer: 1 },
          { q: "What did Rachel say about Emma's class?", options: ["They spoke too fast.", "Their accent was very strong.", "They asked too many questions."], answer: 0 },
          { q: "What does Mr Collins ask Noah to do?", options: ["call Ethan again", "watch a French film", "share the list of films with the class"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the notes",
        instruction: "Listen again. Complete the notes with words from the conversation.",
        items: [
          "Singapore: English is one of [[four|4]] official languages",
          "Rachel speaks [[Mandarin]] with her grandparents",
          "Noah has been learning French for [[three years|3 years]]",
          "Ethan watches French films with [[subtitles]] every weekend",
          "Homework: prepare [[three questions|3 questions]] about your partner's daily life",
        ],
      },
    ],
  },

  pron: {
    title: "Stress in three-syllable words",
    explain: [
      "Many three-syllable nouns and adjectives are stressed on the first syllable: FEStival, HOliday, CHAracter, DIFficult, POpular, BEAUtiful.",
      "Words ending in -tion, -sion and -ic are stressed on the syllable just before the ending: transLAtion, deCIsion, fanTAStic. Many verbs that begin with a prefix are stressed on the second syllable: reMEMber, deVElop, disCOver.",
      "Words ending in -ee, -eer and -ese are stressed on the last syllable: volunTEER, engiNEER, JapaNESE, PortuGUESE.",
    ],
    drill: [
      "Ooo: festival, holiday, character, difficult, popular, beautiful",
      "oOo: translation, decision, fantastic, remember, develop, discover",
      "ooO: volunteer, engineer, Japanese, Portuguese",
      "It's difficult to remember every new word.",
      "The volunteers made a fantastic decision.",
      "Our Japanese visitor speaks beautiful English.",
    ],
    vn: "Tiếng Việt không có trọng âm từ, nên học sinh hay đọc đều các âm tiết. Với từ ba âm tiết trong đề thi: danh từ và tính từ thường nhấn âm 1 (FAmily, DIFficult); từ đuôi -tion, -sion, -ic nhấn ngay trước đuôi (transLAtion, fanTAStic); từ đuôi -ee, -eer, -ese nhấn âm cuối (volunTEER, JapaNESE).",
    practice: [
      {
        kind: "choice",
        title: "A. Exam practice: word stress",
        instruction: "Choose the word that has its main stress on a different syllable from the other three.",
        items: [
          { q: "", options: ["festival", "holiday", "decision", "character"], answer: 2 },
          { q: "", options: ["remember", "develop", "discover", "popular"], answer: 3 },
          { q: "", options: ["volunteer", "beautiful", "engineer", "Japanese"], answer: 1 },
          { q: "", options: ["fantastic", "difficult", "translation", "important"], answer: 1 },
          { q: "", options: ["museum", "animal", "family", "camera"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Find the stress",
        instruction: "Write 1, 2 or 3 for the stressed syllable. Then say the words aloud.",
        items: [
          "understand → syllable [[3]]",
          "confident → syllable [[1]]",
          "translation → syllable [[2]]",
          "Portuguese → syllable [[3]]",
          "example → syllable [[2]]",
          "favourite → syllable [[1]]",
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "How long have you been learning English?",
      "What do you find most difficult about English?",
      "Do you use English outside school? When?",
      "Would you like to learn another language? Which one?",
    ],
    card: {
      cue: "Talk for one minute about a conversation you had with someone in English.",
      points: ["who you talked to and where", "what they said to you and what you asked them", "how you felt during the conversation"],
      explain: "and explain what you learned from it.",
    },
    notes: [
      "who: a tourist from Australia, at the bus stop near my school",
      "she asked: which bus went to the city museum",
      "I told her: take the number 12, get off after four stops; asked where she was from",
      "she said: travelling for a month; my English was very clear",
      "felt: nervous, then proud; learned: don't be afraid of mistakes",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to talk about a short conversation I had last month with a tourist from Australia. I was waiting at the bus stop near my school when she came up to me. She asked me which bus went to the city museum. At first I was nervous, but I told her to take the number 12 and to get off after four stops. Then I asked her where she was from and how long she was staying. She said that she was travelling for a month, and she told me that my English was very clear. I felt really proud! I learned that real conversations are not as scary as I thought, so I shouldn't be afraid of making mistakes.",
    },
    part3: [
      "Why do so many people around the world learn English?",
      "Is it better to learn English at school or by yourself? Why?",
      "Will people still need to learn languages when translation apps are perfect?",
    ],
    phrases: [
      "She asked me where / whether …",
      "I told her to …",
      "He said that …",
      "At first I was …, but …",
      "I learned that …",
      "Could you …? – Sure, no problem.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email: what our partners said",
        task: 2,
        prompt:
          "Your class had a video call with a partner school abroad, but your friend Sam was ill and missed it. Write an email to Sam. Say who you talked to, report what they said and asked, and tell Sam what the teacher asked everyone to do for next week.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Hope Sam is better; the call", develop: ["I hope you're feeling better!", "You missed a great video call …"] },
          { role: "Your partner", idea: "Report two statements and a question", develop: ["She told me that …", "She asked me how long I had been …"] },
          { role: "The teacher", idea: "Report a request and a command", develop: ["Mr Collins asked us to …", "He also told us not to …"] },
          { role: "Request and close", idea: "Ask Sam for something; sign off", develop: ["Could you send me …?", "See you soon,"] },
        ],
        model:
          "Hi Sam,\n\nI hope you're feeling better! You missed a great video call with our partner school in Singapore yesterday.\n\nMy partner was a girl called Rachel. She told me that English was one of four official languages in her country, and she said that she spoke Mandarin with her grandparents. She asked me how long I had been learning English, and she was surprised when I said nine years.\n\nAt the end, Mr Collins asked us to prepare three questions about daily life for next week's call. He also told us not to speak too fast!\n\nCould you send me your questions before Thursday? Then we can check them together.\n\nSee you soon,\nEmma",
        trap: "Move the tenses back when you report: \"English is …\" → She told me that English was … Do not write \"She said me that …\": use She told me that … or She said that …",
      },
      {
        label: "Writing B · Opinion paragraph: do we still need to learn languages?",
        task: 2,
        prompt:
          "Some people say that translation apps will soon make learning languages unnecessary. Do you agree? Write a paragraph giving your opinion and your reasons.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Your opinion", develop: ["Some people say that …, but I do not agree."] },
          { role: "Other side", idea: "What is good about apps", develop: ["It is true that …", "very useful when you travel"] },
          { role: "Reasons", idea: "Friends, culture, mistakes", develop: ["an app cannot help you make real friends", "a reported example: she told me that …", "apps still make mistakes with …"] },
          { role: "Conclusion", idea: "Repeat your opinion in new words", develop: ["In my opinion, … are a useful tool, but they will never replace …"] },
        ],
        model:
          "Some people say that translation apps will soon make learning languages unnecessary, but I do not agree. It is true that apps are getting better every year, and they are very useful when you travel. However, an app cannot help you make real friends. When my cousin visited Canada last summer, she told me that people were much friendlier when she tried to speak English herself. Learning a language also teaches you about another culture, and it trains your memory. In addition, apps still make mistakes with jokes, accents and polite expressions, so people can easily misunderstand each other. In my opinion, translation apps are a useful tool, but they will never replace the pleasure of speaking to someone in their own language.",
        trap: "Use linking words to add and contrast reasons: It is true that …, However, …, also, In addition, … In my opinion, … Do not start every sentence with \"And\".",
      },
    ],
  },

  study: {
    grammar: [
      ["reported statement", "She told me that she had studied English for eight years but had never used it outside the classroom", "tell + person + that; present perfect → past perfect"],
      ["reported wh- question", "When I asked him what his best tip was", "statement word order after the wh-word"],
      ["reported yes/no question", "she asked me whether native speakers ever found English spelling difficult", "ask + whether / if + statement order"],
      ["reported request", "she asked me to remind readers that every language, including their own, is part of who they are", "ask + person + to + infinitive"],
    ],
    vocab: [
      ["native speaker", "a person whose first language it is"],
      ["communicate", "share ideas and information"],
      ["confident", "sure of yourself"],
      ["bilingual", "able to speak two languages very well"],
      ["official language", "the language a country uses for laws and schools"],
      ["subtitles", "words on the screen that show what people say"],
    ],
    phrases: ["communicate in English", "make mistakes", "a native speaker", "an official language", "watch films with subtitles", "speak slowly and clearly", "be understood", "repeat short sentences aloud"],
    sentences: ["English is spoken by about one and a half billion people, but most of them are not native speakers.", "Nobody laughs at you here.", "The goal is to be understood."],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Word stress",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        { q: "", options: ["holiday", "festival", "computer", "character"], answer: 2, why: "'Computer' is stressed on the second syllable (comPUter). The others are stressed on the first syllable." },
        { q: "", options: ["Japanese", "volunteer", "engineer", "favourite"], answer: 3, why: "'Favourite' is stressed on the first syllable. Words ending in -ese and -eer are stressed on the last syllable." },
        { q: "", options: ["confident", "fantastic", "difficult", "popular"], answer: 1, why: "Words ending in -ic are stressed just before the ending: fanTAStic. The others are stressed on the first syllable." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        { q: "The teacher asked us ______ our dictionaries to the next lesson.", options: ["to bring", "bring", "bringing", "brought"], answer: 0, why: "A reported request is ask + person + to + infinitive: asked us to bring." },
        { q: "Lucas asked me where ______ English.", options: ["did I learn", "I had learned", "had I learned", "do I learn"], answer: 1, why: "A reported question uses statement word order (subject before verb) and moves the tense back: I had learned." },
        { q: "Grace: \"Could you lend me your English dictionary, please?\" – Sam: \"______\"", options: ["Yes, I could.", "No, thanks.", "You're welcome.", "Sure. Here you are."], answer: 3, why: "'Could you …?' is a request, so we agree and give the thing: 'Sure. Here you are.' 'Yes, I could' answers a question about ability." },
        { q: "Mia: \"Thank you so much for helping me with my pronunciation.\" – Mr Collins: \"______\"", options: ["Never mind.", "Yes, please.", "It's my pleasure.", "I'm afraid not."], answer: 2, why: "We answer thanks with 'It's my pleasure' or 'You're welcome'. 'Never mind' answers an apology." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "\"I am learning Korean this year,\" Sophie said.",
          options: ["Sophie said that she had learned Korean the year before.", "Sophie told that she was learning Korean that year.", "Sophie said that I was learning Korean that year.", "Sophie said that she was learning Korean that year."],
          answer: 3,
          why: "Am learning → was learning, I → she and this year → that year. 'Told' needs a person after it.",
        },
        {
          q: "\"Do you often watch films in English?\" Leo asked me.",
          options: ["Leo asked me if I often watched films in English.", "Leo asked me did I often watch films in English.", "Leo asked me if he often watched films in English.", "Leo told me to watch films in English more often."],
          answer: 0,
          why: "A yes/no question is reported with if + statement word order, the tense moves back, and 'you' becomes 'I'.",
        },
        {
          q: "\"Don't translate every word,\" the teacher said to us.",
          options: ["The teacher told us to translate every word.", "The teacher asked us why we didn't translate every word.", "The teacher told us don't translate every word.", "The teacher told us not to translate every word."],
          answer: 3,
          why: "A negative command is reported with tell + person + not to + infinitive.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Why learn a second language?",
        paras: [
          "Today, more than half of the world's people speak at least two languages. Some of them grew up in families (11) ______ two languages were used at home. Others learned a second language at school or picked it up while they were living abroad.",
          "Learning a language takes time, but it brings many benefits. Scientists have found that people who speak two languages are often better at solving problems and (12) ______ attention. A second language also makes it easier to travel, to study in another country and to (13) ______ friends with people from different cultures.",
          "So what is the best way to learn? Most teachers agree that you should practise a little every day (14) ______ studying for hours once a week. Watching films with subtitles, listening to songs and joining a speaking club are all (15) ______ ways to improve. Above all, do not be afraid of making mistakes. As one teacher told her students, every mistake shows that you are (16) ______ to communicate.",
        ],
      },
      items: [
        { q: "", options: ["which", "who", "where", "what"], answer: 2, why: "'Where' introduces a relative clause about a place or situation: families where two languages were used." },
        { q: "", options: ["paying", "keeping", "taking", "making"], answer: 0, why: "The collocation is 'pay attention', and after 'better at' we need the -ing form: paying." },
        { q: "", options: ["do", "make", "have", "get"], answer: 1, why: "The collocation is 'make friends with someone'." },
        { q: "", options: ["instead of", "because of", "in spite of", "thanks to"], answer: 0, why: "'Instead of' shows a choice between two ways: a little every day, not hours once a week." },
        { q: "", options: ["use", "useful", "usefully", "useless"], answer: 1, why: "An adjective is needed before the noun 'ways', and the meaning is positive: useful." },
        { q: "", options: ["try", "tried", "trying", "to try"], answer: 2, why: "'You are … to communicate' needs the present continuous: you are trying." },
      ],
    },
  ],

  vnTip: "Với câu chọn câu gần nghĩa nhất dạng câu tường thuật, kiểm tra lần lượt: (1) động từ tường thuật (said / told + người / asked); (2) lùi thì (is → was, will → would, have done → had done); (3) đổi đại từ và trạng từ (my → his/her, tomorrow → the next day); (4) câu hỏi tường thuật không đảo trợ động từ. Mệnh lệnh phủ định luôn là \"told + người + not to V\".",
};
