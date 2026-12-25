/** Grade 10 Entrance English, Unit 9, "World Englishes". Original material. */
import type { CourseUnit } from "../types";

export const G9_09: CourseUnit = {
  level: "G9",
  no: 9,
  code: "G9-09",
  title: "World Englishes",
  theme: "English around the world",
  topic: "language",
  ielts: "Sentences from cues: relative clauses · Closest meaning: the passive · Word stress",
  goals: [
    "read an article about the many kinds of English spoken around the world and answer exam-style questions",
    "use defining relative clauses with who, which, that, where and when to say exactly which person, thing, place or time you mean",
    "use the present simple and past simple passive to talk about languages, words and where they come from",
    "understand a school radio interview and report a language learner's story",
    "put the stress on the right syllable in three-syllable words",
    "write an email about an English club and a paragraph giving advice on how to learn English",
  ],

  warmup: {
    intro: "Work with a partner. Think about the English you hear and read outside your English lessons: in songs, games, films, shops and on signs.",
    questions: [
      "Which English words do people in your town use every day, even when they are speaking their own language?",
      "Have you ever heard English spoken with an accent that was hard for you to understand? Where?",
      "Do you think it is important to sound like a speaker from Britain or America? Why or why not?",
    ],
  },

  reading: {
    title: "One language, many Englishes",
    lead: "Ms Harper, who teaches languages at Westfield High School, writes about the many kinds of English that are spoken around the world today.",
    paras: [
      "There was a time when English was spoken mainly in Britain. Today it is used by about one and a half billion people, but only around a quarter of them speak it as their first language. The rest are people who learned it at school, at work or online. This is why language experts now talk about 'World Englishes' instead of one single English.",
      "In some countries, English became an official language long ago. In Singapore, for example, it is one of four official languages, and most young people there are bilingual. The English that is heard on its streets has its own rhythm and includes words which come from Malay and Chinese. In India and Nigeria, too, local kinds of English have grown up with their own expressions and accents.",
      "Words travel in both directions. English has borrowed thousands of words from other languages. 'Shampoo' and 'pyjamas' were borrowed from Hindi and Urdu, 'tsunami' and 'karaoke' were taken from Japanese, and 'chocolate' came through Spanish from a language that was spoken in Mexico five hundred years ago. At the same time, English words such as 'weekend' and 'internet' are used in dozens of other languages.",
      "So which English should students learn? Many teachers believe that the aim is not to sound exactly like someone from London or New York. A speaker who is clear and polite will be understood almost anywhere. In fact, most conversations in English today take place between people who all learned it as a second language, for example a pilot from Brazil and an engineer from Korea.",
      "That does not mean accents are a problem. Every accent tells a story about the place where the speaker grew up. The best advice for learners is simple: listen to many different voices, practise a little every day and never be ashamed of where you come from. Being fluent is about communicating, not about being perfect.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Exam-style reading questions",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          { q: "What is the passage mainly about?", options: ["how English became the language of the internet", "why English spelling is so difficult", "the many kinds of English used around the world and what they mean for learners", "the best countries in which to study English"], answer: 2 },
          { q: "The word 'ashamed' in paragraph 5 is OPPOSITE in meaning to ______.", options: ["afraid", "proud", "sorry", "tired"], answer: 1 },
          { q: "The word 'it' in paragraph 2 refers to ______.", options: ["Singapore", "Malay", "a country", "English"], answer: 3 },
          { q: "The word 'expressions' in paragraph 2 is CLOSEST in meaning to ______.", options: ["phrases", "faces", "feelings", "letters"], answer: 0 },
          { q: "Which of the following is TRUE according to the passage?", options: ["Most people who speak English learned it as their first language.", "The word 'karaoke' was taken from Japanese.", "Singapore has only one official language.", "Teachers want every student to sound like someone from London."], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the article again. Write TRUE if the statement agrees with the text or FALSE if it does not.",
        items: [
          { q: "About a quarter of English speakers use it as their first language.", answer: "TRUE" },
          { q: "English has never borrowed words from other languages.", answer: "FALSE" },
          { q: "The word 'chocolate' came into English through Spanish.", answer: "TRUE" },
          { q: "The writer thinks that accents are a serious problem for learners.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete each sentence with words from the article. Copy them exactly.",
        items: [
          "Language experts now talk about '[[World Englishes]]' instead of one single English.",
          "The English of Singapore has its own [[rhythm]] and includes words from Malay and Chinese.",
          "English words such as 'weekend' and '[[internet]]' are used in dozens of other languages.",
          "Being fluent is about [[communicating]], not about being perfect.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["first language", "noun", "the language you learned first, as a small child", "Leo's first language is Italian, but he went to an English school."],
      ["official language", "noun", "a language that a country uses for laws, schools and public services", "Canada has two official languages, English and French."],
      ["bilingual", "adj", "able to speak two languages very well", "Children who grow up in Wales are often bilingual in Welsh and English."],
      ["fluent", "adj", "able to speak a language easily and well", "After a year in Edinburgh, Chloe was fluent in English."],
      ["borrowed word", "noun", "a word that one language takes from another language", "'Café' is a borrowed word: it came into English from French."],
      ["accent", "noun", "the way people from a place or country say words", "Mr Collins speaks English with a soft Scottish accent."],
      ["expression", "noun", "a word or group of words with a special meaning", "'Break a leg' is an expression that means 'good luck'."],
      ["communicate", "verb", "share ideas and information with other people", "We communicate with our partner school by video call."],
      ["native speaker", "noun", "a person who has spoken a language since they were a baby", "Our English club has a visitor who is a native speaker from New Zealand."],
      ["pronunciation", "noun", "the way you say the sounds of a word", "Grace's pronunciation is very clear, so everyone understands her."],
      ["subtitles", "noun (plural)", "words on the screen that show what people in a film are saying", "I watch Spanish films with English subtitles."],
      ["translate", "verb", "change words from one language into another", "Could you translate this menu into English for our visitors?"],
      ["confident", "adj", "sure of yourself and what you can do", "After a month of practice, Sam felt confident enough to speak in class."],
      ["ashamed", "adj", "feeling bad or embarrassed about something", "Never feel ashamed of a mistake: it shows that you are trying."],
    ],
    vn: "Phân biệt: \"accent\" là giọng vùng miền hay quốc gia (a Scottish accent), \"pronunciation\" là cách phát âm một từ. Nói \"fluent in English\" (giới từ in), \"translate A into B\" (giới từ into). \"Subtitles\" thường dùng số nhiều: watch a film with subtitles.",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list. Change the form if you need to.",
        items: [
          "My cousin is [[bilingual]]: she speaks English and Spanish equally well.",
          "French is an [[official language]] in Canada, so road signs are in two languages.",
          "'Karaoke' is a [[borrowed word]] that came into English from Japanese.",
          "I always watch cartoons with English [[subtitles]] to learn new words.",
          "Noah's [[first language]] is English, but he is learning Japanese at school.",
          "Mia speaks English with an Irish [[accent]] because she grew up in Dublin.",
        ],
      },
      {
        kind: "choice",
        title: "B. Word forms and collocations",
        instruction: "Choose the best answer.",
        items: [
          { q: "After two years in Kyoto, Daniel is ______ in Japanese.", options: ["fluent", "fluently", "fluency", "flow"], answer: 0 },
          { q: "Good ______ is important in every job.", options: ["communicate", "communicative", "communication", "communicator"], answer: 2 },
          { q: "Could you translate this letter ______ English for me?", options: ["to", "into", "in", "on"], answer: 1 },
          { q: "Everyone ______ mistakes when they learn a new language.", options: ["does", "takes", "has", "makes"], answer: 3 },
          { q: "I'm not very ______ when I speak English on the phone.", options: ["confidence", "confident", "confidently", "confide"], answer: 1 },
          { q: "His ______ of the word 'thorough' was perfect.", options: ["pronounce", "pronouncing", "pronunciation", "pronounced"], answer: 2 },
        ],
      },
    ],
  },

  grammar: {
    title: "Defining relative clauses and the passive (present and past)",
    notice:
      "Find these sentences in the article. Which word in capitals is about a person, a thing, a place or a time? Which verbs are passive (be + past participle)? Who did the action, and does the writer tell us? There was a time WHEN English was spoken mainly in Britain. / The rest are people WHO learned it at school … / … includes words WHICH come from Malay and Chinese. / 'Shampoo' and 'pyjamas' were borrowed from Hindi and Urdu … / Every accent tells a story about the place WHERE the speaker grew up.",
    rules: [
      ["who / that: for people", "A speaker who is clear and polite will be understood almost anywhere.", "A defining relative clause tells us which person we mean. There are no commas, and the sentence is not complete without it."],
      ["which / that: for things and animals", "The English that is heard on its streets has its own rhythm and includes words which come from Malay and Chinese.", "When which or that is the object of the clause, we can leave it out: the book (that) I read."],
      ["where for places, when for times", "Every accent tells a story about the place where the speaker grew up.", "Where = in or at which (a place); when = at, in or on which (a time): There was a time when …"],
      ["Present simple passive: am / is / are + past participle", "English words such as 'weekend' and 'internet' are used in dozens of other languages.", "Facts and things that happen regularly, when the action matters more than the person who does it."],
      ["Past simple passive: was / were + past participle (+ by …)", "'Shampoo' and 'pyjamas' were borrowed from Hindi and Urdu.", "A finished action in the past. Add by + the doer only when it is new or important information."],
    ],
    signals: {
      head: ["You want to say", "Use"],
      rows: [
        ["which person", "who / that: the girl who speaks three languages"],
        ["which thing", "which / that: the app that I use every day"],
        ["which place / which time", "where / when: the town where I grew up; the year when I started English"],
        ["a fact now (passive)", "is / are + past participle: English is spoken here."],
        ["a past event (passive)", "was / were + past participle: The word was borrowed from Japanese."],
      ],
    },
    vn: "Lỗi hay gặp: dùng \"which\" cho người, lặp lại đại từ sau đại từ quan hệ (the book which I read it → bỏ \"it\"), và quên \"be\" trong câu bị động (English speaks in Singapore → English is spoken). Với câu dựng từ gợi ý, nhìn danh từ đứng trước: người → who/that, vật → which/that, nơi chốn → where, thời gian → when.",
    trap: [
      { wrong: "The girl which sits next to me is bilingual.", right: "The girl who sits next to me is bilingual.", why: "Use who (or that) for people, not which." },
      { wrong: "This is the dictionary which I told you about it.", right: "This is the dictionary which I told you about.", why: "Which already stands for 'the dictionary', so do not add 'it' again." },
      { wrong: "English speaks in many countries.", right: "English is spoken in many countries.", why: "A language does not do the speaking: use the passive, be + past participle." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the word or phrase that best completes each sentence.",
        items: [
          { q: "The teacher ______ helped me with my pronunciation is from Edinburgh.", options: ["which", "who", "where", "when"], answer: 1 },
          { q: "This is the town ______ my grandmother learned English.", options: ["where", "which", "when", "who"], answer: 0 },
          { q: "I'll never forget the day ______ I gave my first talk in English.", options: ["where", "which", "who", "when"], answer: 3 },
          { q: "The app ______ helps me learn new words is free.", options: ["who", "where", "that", "when"], answer: 2 },
          { q: "English and French ______ in Canada.", options: ["speak", "are spoken", "is spoken", "are speaking"], answer: 1 },
          { q: "The word 'tsunami' ______ from Japanese.", options: ["was borrowed", "borrowed", "was borrow", "is borrowing"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the sentences",
        instruction: "Write a relative word (who, which, that, where or when) or the passive form of the verb in brackets.",
        items: [
          "A dictionary is a book [[which|that]] explains the meaning of words.",
          "Ms Harper is the teacher [[who|that]] runs our English club.",
          "Do you remember the year [[when]] you started learning English?",
          "That's the café [[where]] we practise speaking on Fridays.",
          "Today, English (use) [[is used]] in airports all over the world.",
          "The first English dictionary (write) [[was written]] more than four hundred years ago.",
          "These subtitles (make) [[were made]] by students last year.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same. Use a relative clause (1–3) or the passive (4–6).",
        items: [
          { q: "I have a friend. She speaks four languages.", answer: "I have a friend who / that speaks four languages." },
          { q: "This is the podcast. I listen to it every morning.", answer: "This is the podcast (which / that) I listen to every morning." },
          { q: "Singapore is a country. English is an official language there.", answer: "Singapore is a country where English is an official language." },
          { q: "People speak English in more than a hundred countries. → English …", answer: "English is spoken in more than a hundred countries." },
          { q: "A local artist designed our club's poster. → Our club's poster …", answer: "Our club's poster was designed by a local artist." },
          { q: "They translated the story into twelve languages. → The story …", answer: "The story was translated into twelve languages." },
        ],
      },
    ],
  },

  listening: {
    title: "Riverside Radio: a language learner's story",
    context: "You will hear Mia, a student presenter on her school radio, interviewing Daniel, a Year 10 student whose first language is Portuguese.",
    speakers: {
      Mia: "female, British, Year 10 student and radio presenter, lively",
      Daniel: "male, Year 10 student, fluent English with a light Portuguese accent, friendly",
    },
    script: [
      ["Mia", "Welcome back to Riverside Radio, the show that is made by students for students. Today's guest is Daniel, who joined our school two years ago. Daniel, English isn't your first language, is it?"],
      ["Daniel", "No, it isn't. My first language is Portuguese. My family moved here from Lisbon when I was eleven, and at first I could only say hello and thank you."],
      ["Mia", "That must have been hard. What was the most difficult thing?"],
      ["Daniel", "Understanding people. The English that was spoken in the playground was much faster than the English in my school books. The native speakers in my class talked so fast, and everyone seemed to have a different accent!"],
      ["Mia", "So how did you learn so quickly?"],
      ["Daniel", "A few things helped. First, I watched cartoons with English subtitles every evening. Then I joined the football club, where nobody cared about my grammar. They just wanted me to pass the ball!"],
      ["Mia", "And now you sound completely fluent."],
      ["Daniel", "Thanks, but I still make mistakes. My pronunciation of 'th' was a problem for a long time. Ms Harper, the teacher who runs the English club, gave me a list of tongue twisters, and I practised them in front of the mirror."],
      ["Mia", "Do you ever translate in your head?"],
      ["Daniel", "Not any more. I even dream in English now, and that feels strange! But I still speak Portuguese with my parents, so I'm bilingual."],
      ["Mia", "What's your advice for students who feel nervous about speaking?"],
      ["Daniel", "Don't wait until you're perfect. Every conversation makes you more confident. And remember that a mistake is just a step on the way."],
      ["Mia", "Great advice. Thanks for coming, Daniel."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Where did Daniel live before he moved to Riverside?", options: ["Madrid", "Lisbon", "Edinburgh"], answer: 1 },
          { q: "Why did Daniel enjoy the football club?", options: ["Nobody cared about his grammar.", "The coach spoke Portuguese.", "He was the best player in the team."], answer: 0 },
          { q: "What does Daniel say about mistakes?", options: ["He doesn't make them any more.", "Teachers should correct every one.", "A mistake is just a step on the way."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the notes",
        instruction: "Listen again. Complete the notes with words from the interview.",
        items: [
          "Daniel was [[eleven|11]] when his family moved.",
          "He watched cartoons with English [[subtitles]] every evening.",
          "He joined the [[football club]], where nobody cared about his grammar.",
          "Ms Harper gave him a list of [[tongue twisters]].",
          "He still speaks [[Portuguese]] with his parents.",
        ],
      },
    ],
  },

  pron: {
    title: "Stress in three-syllable words",
    explain: [
      "Many three-syllable nouns and adjectives are stressed on the first syllable: FEStival, HOliday, CHAracter, DIFficult, POpular, BEAUtiful.",
      "Words ending in -tion, -sion, -ic and -ial are stressed on the syllable just before the ending: transLAtion, exPRESsion, fanTAStic, ofFIcial. Many verbs that begin with a prefix are stressed on the second syllable: reMEMber, deVElop, disCOver.",
      "Words ending in -ee, -eer and -ese are stressed on the last syllable: volunTEER, engiNEER, JapaNESE, PortuGUESE.",
    ],
    drill: [
      "Ooo: festival, holiday, character, difficult, popular, beautiful",
      "oOo: translation, expression, fantastic, official, bilingual, remember",
      "ooO: volunteer, engineer, Japanese, Portuguese",
      "It's difficult to remember every expression.",
      "English is an official language in Singapore.",
      "Our Portuguese visitor is bilingual.",
    ],
    vn: "Tiếng Việt không có trọng âm từ, nên học sinh hay đọc đều các âm tiết. Với từ ba âm tiết trong đề thi: danh từ và tính từ thường nhấn âm 1 (FEStival, DIFficult); từ đuôi -tion, -sion, -ic, -ial nhấn ngay trước đuôi (transLAtion, ofFIcial); từ đuôi -ee, -eer, -ese nhấn âm cuối (volunTEER, JapaNESE).",
    practice: [
      {
        kind: "choice",
        title: "A. Exam practice: word stress",
        instruction: "Choose the word that has its main stress on a different syllable from the other three.",
        items: [
          { q: "", options: ["festival", "holiday", "expression", "character"], answer: 2 },
          { q: "", options: ["remember", "develop", "discover", "popular"], answer: 3 },
          { q: "", options: ["volunteer", "beautiful", "engineer", "Japanese"], answer: 1 },
          { q: "", options: ["official", "difficult", "translation", "fantastic"], answer: 1 },
          { q: "", options: ["bilingual", "animal", "family", "camera"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Find the stress",
        instruction: "Write 1, 2 or 3 for the stressed syllable. Then say the words aloud.",
        items: [
          "Portuguese → syllable [[3]]",
          "confident → syllable [[1]]",
          "translation → syllable [[2]]",
          "bilingual → syllable [[2]]",
          "accident → syllable [[1]]",
          "understand → syllable [[3]]",
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "How long have you been learning English?",
      "Which English accents do you find easy or difficult to understand?",
      "Do you know any English words that are used in your own language?",
      "Would you like to learn another language? Which one?",
    ],
    card: {
      cue: "Talk for one minute about someone you know who has learned another language.",
      points: ["who the person is and which language they learned", "how and where the language was learned", "what the person can do now with the language"],
      explain: "and explain what you have learned from their story.",
    },
    notes: [
      "who: my cousin Grace; learned Japanese",
      "why: a year at a school in Kyoto where only Japanese was spoken",
      "how: lessons she was given every morning; a family who invited her for dinner",
      "now: fluent, reads books written in Japanese; translates for visitors",
      "my lesson: practise every day; don't be ashamed of mistakes",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to talk about my cousin Grace, who learned Japanese when she was sixteen. She spent a year at a school in Kyoto where only Japanese was spoken, so at first she felt lost. She was given lessons every morning, and in the afternoons she joined classes with Japanese students. A family who lived next door often invited her for dinner, and that helped her a lot. Now Grace is fluent. She reads books that were written in Japanese, and she sometimes translates for visitors at the museum where she works. Her story taught me that a language is learned step by step. You have to practise every day, and you should never be ashamed of your mistakes.",
    },
    part3: [
      "Why do so many people around the world learn English?",
      "Is it better to learn a language at school or by living in another country? Why?",
      "Will people still need to learn languages when translation apps are perfect?",
    ],
    phrases: [
      "I'd like to talk about …, who …",
      "It was a place where …",
      "She was given … / It was taught by …",
      "At first she …, but …",
      "Now she can …",
      "Her story taught me that …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email: our English club",
        task: 2,
        prompt:
          "Your penfriend Chloe has asked you about the English club at your school. Write an email to Chloe. Say when and where the club meets, describe what is done there, and tell her about a person who has helped you.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Thank Chloe; introduce the club", develop: ["Thanks for your email!", "You asked me about …"] },
          { role: "When and where", idea: "Use the passive and where / when", develop: ["The club is run by …", "in the library, where …", "on Fridays, when …"] },
          { role: "What is done", idea: "Activities in the passive", develop: ["Films are shown with subtitles …", "Last month a quiz was organised by …"] },
          { role: "A person and close", idea: "A relative clause with who; a question; sign off", develop: ["A girl who … has helped me …", "Is there a club like this at your school?", "Write soon,"] },
        ],
        model:
          "Hi Chloe,\n\nThanks for your email! You asked me about our English club, so here is some news.\n\nThe club is run by Ms Harper, who teaches us English. We meet every Friday afternoon in the library, where there is a big screen and lots of comfortable chairs. Films are shown with subtitles, and short talks are given by students. Last month a quiz was organised by Year 10, and my team came second!\n\nThe person who has helped me most is a girl called Olivia. She was born in Canada, so she is bilingual, and she always corrects my pronunciation kindly.\n\nIs there a club like this at your school? Tell me about it in your next email.\n\nWrite soon,\nNoah",
        trap: "Do not use which for a person (a girl who …, not a girl which …). In the passive, do not forget be: Films are shown, not Films shown.",
      },
      {
        label: "Writing B · Advice paragraph: how to learn English well",
        task: 2,
        prompt:
          "A younger student at your school has asked you for advice on how to learn English well. Write a paragraph giving your best advice and explaining why it works.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "English can be learned by anyone", develop: ["English can be learned by anyone who …"] },
          { role: "Advice 1", idea: "Listen to many different voices", develop: ["First, …", "podcasts which are made for learners"] },
          { role: "Advice 2", idea: "Find a place to speak", develop: ["Second, find a club or a group where …"] },
          { role: "Advice 3 and conclusion", idea: "Keep a notebook; don't be afraid of mistakes; sum up", develop: ["Third, …", "Finally, …", "Remember that …"] },
        ],
        model:
          "English can be learned by anyone who practises a little every day. First, listen to as many different voices as you can. There are podcasts which are made especially for learners, and films can be watched with English subtitles. This helps you understand different accents. Second, find a club or a group where you can speak English without feeling nervous. Real conversations make you more confident than any textbook. Third, keep a notebook for the new words and expressions that you hear, and review them at the weekend. Finally, do not be ashamed of your mistakes. Most English speakers in the world learned it as a second language, so nobody expects you to be perfect. Remember that being understood is more important than sounding like a native speaker.",
        trap: "Give each piece of advice its own linking word (First, Second, Third, Finally) and add a reason after it. Do not write a list of orders with no explanation.",
      },
    ],
  },

  study: {
    grammar: [
      ["defining relative clause with who", "A speaker who is clear and polite will be understood almost anywhere", "who + verb tells us which person we mean; no commas"],
      ["relative clause with where", "Every accent tells a story about the place where the speaker grew up", "where = in which, after a noun for a place"],
      ["past simple passive", "'Shampoo' and 'pyjamas' were borrowed from Hindi and Urdu", "were + past participle: the action matters, not the doer"],
      ["present simple passive with by", "The club is run by Ms Harper, who teaches us English", "is + past participle + by + the doer when the doer is important"],
    ],
    vocab: [
      ["first language", "the language you learned first, as a child"],
      ["official language", "the language a country uses for laws and schools"],
      ["bilingual", "able to speak two languages very well"],
      ["fluent", "able to speak a language easily and well"],
      ["accent", "the way people from a place say words"],
      ["ashamed", "feeling bad or embarrassed about something"],
    ],
    phrases: ["speak it as their first language", "an official language", "words travel in both directions", "with their own expressions and accents", "practise a little every day", "watched cartoons with English subtitles", "translate in your head", "a step on the way"],
    sentences: [
      "Being fluent is about communicating, not about being perfect.",
      "Every conversation makes you more confident.",
      "Remember that being understood is more important than sounding like a native speaker.",
    ],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Word stress",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        { q: "", options: ["bilingual", "official", "Portuguese", "expression"], answer: 2, why: "'Portuguese' ends in -ese, so the stress is on the last syllable (PortuGUESE). The others are stressed on the second syllable: biLINgual, ofFIcial, exPRESsion." },
        { q: "", options: ["dialect", "festival", "carefully", "computer"], answer: 3, why: "'Computer' is stressed on the second syllable (comPUter). 'Dialect', 'festival' and 'carefully' are stressed on the first syllable." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        { q: "Singapore is a country ______ English is one of four official languages.", options: ["which", "where", "when", "who"], answer: 1, why: "After a noun for a place, use where (= in which) when a full clause follows: a country where English is …" },
        { q: "The word 'tsunami' ______ from Japanese many years ago.", options: ["borrowed", "is borrowed", "was borrowed", "has borrowed"], answer: 2, why: "The word did not do the borrowing, so we need the passive, and 'many years ago' needs the past simple: was borrowed." },
        { q: "Ms Harper is the teacher ______ helped me improve my pronunciation.", options: ["who", "which", "whose", "where"], answer: 0, why: "Use who for a person when it is the subject of the clause: the teacher who helped me. Which is for things." },
        { q: "Noah: \"Your English is really fluent, Mia!\" – Mia: \"______\"", options: ["Never mind.", "You're welcome.", "Go ahead.", "Thank you. I practise a lot with podcasts."], answer: 3, why: "We answer a compliment by thanking the speaker. 'You're welcome' answers thanks, and 'Never mind' answers an apology." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "The boy / who / I / meet / language camp / last summer / speak / three languages.",
          options: [
            "The boy which I met at the language camp last summer speaks three languages.",
            "The boy who I met him at the language camp last summer speaks three languages.",
            "The boy who I met at the language camp last summer speaks three languages.",
            "The boy who I met at the language camp last summer speak three languages.",
          ],
          answer: 2,
          why: "Use who for a person, do not repeat the object (him) inside the clause, and the main verb agrees with 'the boy': speaks.",
        },
        {
          q: "This / be / the café / we / practise / English / every Friday.",
          options: [
            "This is the café which we practise English every Friday.",
            "This is the café where we practise English every Friday.",
            "This is the café where we practise English there every Friday.",
            "This is the café when we practise English every Friday.",
          ],
          answer: 1,
          why: "The café is a place and the clause is complete, so we need where. 'Which' would need 'in' at the end, and 'there' must not be repeated.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "People speak English and French in Canada.",
          options: ["English and French are spoken in Canada.", "English and French were spoken in Canada.", "English and French speak in Canada.", "People in Canada are spoken English and French."],
          answer: 0,
          why: "The present simple active becomes are + past participle: are spoken. 'Were spoken' changes the tense, and a language cannot 'speak'.",
        },
        {
          q: "Someone translated this poem into twenty languages last year.",
          options: ["This poem is translated into twenty languages last year.", "This poem translated into twenty languages last year.", "This poem has translated into twenty languages last year.", "This poem was translated into twenty languages last year."],
          answer: 3,
          why: "'Last year' needs the past simple, and the poem did not do the translating: was translated. We leave out 'by someone' because the doer is unknown.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice E: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "How a new word joins the dictionary",
        paras: [
          "Every year, hundreds of new words (11) ______ to English dictionaries. Some of them are borrowed from other languages, and others are invented by people (12) ______ need a name for something new. 'Selfie', for example, was first used online in 2002 and was added to a well-known dictionary about ten years later.",
          "Before a word is accepted, dictionary editors look for proof that it has been used by many different people (13) ______ a long time. They read newspapers, books and websites, and they also listen (14) ______ songs, films and radio programmes. A word (15) ______ appears only once or twice is usually not included.",
          "Not every new word lasts. Some become (16) ______ after a few years and quietly disappear. Others become so common that we soon forget they were ever new.",
        ],
      },
      items: [
        { q: "", options: ["add", "are added", "are adding", "added"], answer: 1, why: "The words do not add themselves; someone adds them. A fact that happens every year needs the present simple passive: are added." },
        { q: "", options: ["which", "whose", "who", "where"], answer: 2, why: "'People' is a noun for persons and the gap is the subject of 'need', so we use who." },
        { q: "", options: ["for", "since", "during", "in"], answer: 0, why: "Use for + a period of time with the present perfect: for a long time. 'Since' needs a point in time." },
        { q: "", options: ["at", "for", "on", "to"], answer: 3, why: "The verb is always 'listen to' something: listen to songs." },
        { q: "", options: ["who", "that", "where", "when"], answer: 1, why: "'A word' is a thing, so we use that (or which) as the subject of the clause. Who is for people." },
        { q: "", options: ["fashion", "fashionable", "unfashionable", "fashionably"], answer: 2, why: "After 'become' we need an adjective, and the words then 'disappear', so the meaning is negative: unfashionable." },
      ],
    },
  ],

  vnTip: "Câu dựng từ gợi ý có mệnh đề quan hệ: (1) xem danh từ đứng trước là người (who/that), vật (which/that), nơi chốn (where) hay thời gian (when); (2) loại ngay đáp án lặp lại đại từ trong mệnh đề (who I met him, where … there); (3) kiểm tra động từ chính hòa hợp với chủ ngữ đầu câu. Với câu gần nghĩa dạng bị động: giữ nguyên thì của câu gốc (speak → is/are spoken, translated → was/were translated) và nhớ có \"be\".",
};
