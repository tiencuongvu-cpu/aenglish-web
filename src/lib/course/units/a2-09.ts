/** A2 Unit 9, "Get active". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A2_09: CourseUnit = {
  level: "A2",
  no: 9,
  code: "A2-09",
  title: "Get active",
  theme: "Sport",
  topic: "health",
  ielts: "Speaking Part 1 starter: talk about sport with one reason and one example",
  goals: [
    "read a short article about a young swimmer and find key facts",
    "use superlatives (the fastest, the most important) to compare people and things",
    "use adverbs of manner (carefully, fast, well) to say how people do things",
    "understand a phone call to a sports centre and write down prices and times",
    "say consonant clusters (str-, spl-, -sts) without adding a vowel",
    "talk about a sport you enjoy, and write a short description and an email",
  ],

  warmup: {
    intro: "Work with a partner. Think about sport in your life.",
    questions: [
      "What sports do you play or watch?",
      "Who is the most active person in your family?",
      "Where can people do sport near your home?",
    ],
  },

  reading: {
    title: "The youngest record-breaker",
    lead: "Last Sunday, a fifteen-year-old girl from Đà Nẵng broke a city swimming record. We met her at the pool.",
    paras: [
      "Ruby Wilson is only fifteen, but she is already the fastest swimmer in Đà Nẵng. Last Sunday, at the city championships, she swam 100 metres in 58 seconds and broke a record from 2009. She is now the youngest person to hold this record.",
      "Ruby started swimming when she was six. \"My dad taught me in the sea near our house,\" she says. \"I was the worst swimmer in my class, so I practised every weekend.\" Now she trains hard at the city swimming pool six mornings a week. She gets up at half past four, and she is always the first person in the water.",
      "Her coach, Mr Wallace, has worked with young swimmers for twenty years. \"Ruby isn't the tallest or the strongest girl in the team,\" he says, \"but she works the hardest. She listens carefully, and she never gives up.\" He believes that the most important thing for a swimmer is to move smoothly and breathe calmly.",
      "Before the race, Ruby felt nervous. \"All the seats around the pool were full, and it was very noisy,\" she remembers. \"I closed my eyes and breathed slowly. Then I swam as fast as I could.\" When she saw her time on the big screen, she shouted happily, and her teammates jumped into the water.",
      "What is next for Ruby? She wants to compete in the national championships next year and, one day, win a medal for Vietnam. \"It is the biggest dream in my life,\" she says quietly. \"But first, I need to finish my homework!\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "What did Ruby do last Sunday?", options: ["She won a medal for Vietnam.", "She broke a city record.", "She started swimming."], answer: 1 },
          { q: "Why does Mr Wallace think Ruby is a good swimmer?", options: ["She is the tallest girl in the team.", "She trains with her dad in the sea.", "She works hard and listens carefully."], answer: 2 },
          { q: "How did Ruby feel before the race?", options: ["nervous", "bored", "angry"], answer: 0 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the article again. Write TRUE if the sentence agrees with the text, or FALSE if it does not.",
        items: [
          { q: "Ruby broke a record from 2009.", answer: "TRUE" },
          { q: "Ruby's mother taught her to swim.", answer: "FALSE" },
          { q: "Ruby was a very good swimmer when she was small.", answer: "FALSE" },
          { q: "Ruby trains at the pool six mornings a week.", answer: "TRUE" },
          { q: "Mr Wallace says Ruby is the strongest girl in the team.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Find the facts",
        instruction: "Complete the sentences. Use NO MORE THAN THREE WORDS AND/OR A NUMBER from the text.",
        items: [
          "Ruby swam 100 metres in [[58|fifty-eight]] seconds.",
          "She gets up at [[half past four]] to go to the pool.",
          "Mr Wallace has worked with young swimmers for [[twenty years|20 years]].",
          "Next year, Ruby wants to compete in the [[national championships]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["record", "noun", "the best result ever in a sport", "Who holds the school record for the high jump?"],
      ["coach", "noun", "a person who trains a sports player or a team", "Our coach tells us to drink a lot of water."],
      ["train", "verb", "practise a sport to get better at it", "The football team trains on Tuesday evenings."],
      ["race", "noun", "a competition to see who is the fastest", "My brother came second in the bicycle race."],
      ["compete", "verb", "try to win against other people", "Twenty schools will compete in the city games."],
      ["medal", "noun", "a round piece of metal you get for winning", "She won a gold medal at the school sports day."],
      ["swimming pool", "noun", "a place with water where people swim", "The new swimming pool opens at six in the morning."],
      ["stadium", "noun", "a big place with seats where people watch sport", "The stadium was full for the final."],
      ["court", "noun", "an area with lines for badminton, tennis or basketball", "We play basketball on the court behind the school."],
      ["pitch", "noun", "a field for football", "The pitch was wet after the rain."],
    ],
    vn: "\"train\" ở đây là động từ \"tập luyện\", không phải \"tàu hoả\". \"coach\" là huấn luyện viên (cũng có nghĩa là xe khách). Nói \"win a medal\" và \"break a record\", không nói \"get a record\".",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above.",
        items: [
          "Our football team plays on the [[pitch]] behind the school every Saturday.",
          "She came first in the race and won a gold [[medal]].",
          "Our [[coach]] says we must sleep well before a big game.",
          "Let's book a badminton [[court]] for Friday evening.",
          "Twelve teams will [[compete]] in the volleyball tournament.",
          "He ran 100 metres in 11 seconds and broke the school [[record]].",
        ],
      },
    ],
  },

  grammar: {
    title: "Superlatives and adverbs of manner",
    notice: "Find these in the article: the fastest swimmer, the worst swimmer, the most important thing, she listens carefully, breathe calmly. Which words describe a person or a thing? Which words say HOW someone does something?",
    rules: [
      ["the + short adjective + -est", "she is already the fastest swimmer in Đà Nẵng", "Compare one person or thing with all the others in a group. Always use the."],
      ["the most + long adjective", "the most important thing for a swimmer", "Use the most with adjectives of two or more syllables (not ending in -y): the most popular, the most difficult."],
      ["irregular: good → the best, bad → the worst", "I was the worst swimmer in my class", "Learn these by heart. Never say \"the goodest\" or \"the most good\"."],
      ["verb + adjective + -ly", "She listens carefully", "An adverb of manner says HOW someone does something. It usually comes after the verb, or after the object."],
      ["irregular adverbs: fast, hard, well", "Now she trains hard", "fast → fast, hard → hard, good → well. Hardly is a different word: it means almost not."],
    ],
    signals: {
      head: ["Spelling", "Examples"],
      rows: [
        ["most short adjectives: + -est", "fast → the fastest, young → the youngest"],
        ["one vowel + one consonant: double the consonant", "big → the biggest, hot → the hottest"],
        ["ends in -e: + -st", "nice → the nicest, safe → the safest"],
        ["ends in -y: y → i", "happy → the happiest, happily; easy → the easiest, easily"],
      ],
    },
    vn: "Người Việt hay quên \"the\" trước so sánh nhất (\"She is fastest swimmer\") và dùng tính từ sau động từ (\"She swims quick\"). Nhớ: the + -est / the most + tính từ; động từ + trạng từ (-ly).",
    trap: [
      { wrong: "He is the most tall boy in my class.", right: "He is the tallest boy in my class.", why: "Short adjectives take -est, not most." },
      { wrong: "She speaks English very good.", right: "She speaks English very well.", why: "After a verb, use the adverb well, not the adjective good." },
      { wrong: "Nick is best player in our team.", right: "Nick is the best player in our team.", why: "A superlative needs the in front of it." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "Peter is ___ runner in our class.", options: ["the fastest", "the most fast", "fastest"], answer: 0 },
          { q: "Please drive ___. The road is wet.", options: ["careful", "carefully", "the most careful"], answer: 1 },
          { q: "This is ___ day of the year. It's 38 degrees!", options: ["the most hot", "the hotest", "the hottest"], answer: 2 },
          { q: "My sister plays badminton very ___.", options: ["good", "well", "best"], answer: 1 },
          { q: "For me, maths is ___ subject at school.", options: ["the most difficult", "the difficultest", "most difficult"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the superlative",
        instruction: "Write the superlative form of the adjective in brackets. Include the.",
        items: [
          "Fansipan is (high) [[the highest]] mountain in Vietnam.",
          "That was (bad) [[the worst]] game of the season.",
          "Lily is (friendly) [[the friendliest]] person in our club.",
          "Which is (popular) [[the most popular]] sport in your country?",
          "This is (big) [[the biggest]] swimming pool in the city.",
        ],
      },
      {
        kind: "gaps",
        title: "C. Write the adverb",
        instruction: "Write the adverb of the adjective in brackets.",
        items: [
          "The old man walked (slow) [[slowly]] to the park.",
          "Our team played (bad) [[badly]] in the first half.",
          "She answered all the questions (easy) [[easily]].",
          "He runs very (fast) [[fast]].",
          "The children listened (quiet) [[quietly]] to the coach.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "She is the most young player in the team.", answer: "She is the youngest player in the team." },
          { q: "My brother swims very good.", answer: "My brother swims very well." },
          { q: "He works hardly every day.", answer: "He works hard every day." },
        ],
      },
    ],
  },

  listening: {
    title: "A call to the sports centre",
    context: "You will hear a phone call. Max wants to do more sport with his friends, so he calls a sports centre for information.",
    speakers: {
      Receptionist: "female, Vietnamese accent, friendly sports centre receptionist",
      Max: "male, young Vietnamese student, polite",
    },
    script: [
      ["Receptionist", "Good morning, Sunrise Sports Centre. How can I help you?"],
      ["Max", "Hi. I'd like some information, please. My friends and I want to get more active."],
      ["Receptionist", "Great! What sports do you like?"],
      ["Max", "We love badminton. Can we book a court?"],
      ["Receptionist", "Yes, of course. We have eight badminton courts. A court costs 80,000 dong an hour."],
      ["Max", "OK. And when is the centre open?"],
      ["Receptionist", "From six in the morning to ten at night. The quietest time is the afternoon, between two and four."],
      ["Max", "That's good. Do you have a gym too?"],
      ["Receptionist", "Yes, it's on the second floor. It's the biggest gym in the area, and all the machines are new."],
      ["Max", "How much does it cost?"],
      ["Receptionist", "A month in the gym costs 500,000 dong, but students pay 400,000."],
      ["Max", "Oh, I'm a student. Is there a running track?"],
      ["Receptionist", "Yes, there's a track outside, next to the football pitch. The track is free for everyone."],
      ["Max", "Free? Brilliant! And where exactly are you?"],
      ["Receptionist", "We're on Rosie Sen Street, opposite the city stadium. You can't miss us."],
      ["Max", "Perfect. Thanks very much."],
      ["Receptionist", "You're welcome. And don't forget to bring your student card!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why is Max calling?", options: ["to book a football match", "to ask for information about the centre", "to get a job at the gym"], answer: 1 },
          { q: "Which thing is free?", options: ["the running track", "the gym", "the badminton courts"], answer: 0 },
          { q: "What must Max bring?", options: ["some money", "a photo", "his student card"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Note completion",
        instruction: "Listen again. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Badminton court: [[80,000|80000]] dong an hour",
          "Quietest time: the [[afternoon]], between two and four",
          "Gym: on the [[second|2nd]] floor",
          "Gym for students: [[400,000|400000]] dong a month",
          "Running track: next to the football [[pitch]]",
          "Address: Rosie Sen Street, opposite the city [[stadium]]",
        ],
      },
    ],
  },

  pron: {
    title: "Consonant clusters: str-, spl-, -sts",
    explain: [
      "A consonant cluster is two or three consonant sounds together, with no vowel between them: str- in strong, spl- in splash, -sts in tourists.",
      "Keep the consonants together. Do not add a vowel (not \"sơ-trong\") and do not drop a sound at the end (tests, not \"tes\").",
      "Start slowly: s… t… r… ong, then say it faster: strong.",
    ],
    drill: [
      "strong, street, stretch, stress",
      "split, splash, splendid",
      "lists, tests, guests, tourists",
      "Stretch your legs before you start.",
      "She's the strongest girl on our street.",
      "The swimmers splash and split into two teams.",
      "The coach writes lists of tests for the swimmers.",
    ],
    vn: "Tiếng Việt không có cụm phụ âm, nên người học hay chèn thêm âm \"ơ\" (\"sơ-trông\") hoặc bỏ mất /s/ cuối (\"tes\" thay cho \"tests\"). Nói chậm từng âm, không thêm nguyên âm, rồi nói nhanh dần.",
    practice: [
      {
        kind: "choice",
        title: "How many syllables?",
        instruction: "Say each word aloud. How many syllables does it have? Do not add a vowel between the consonants.",
        items: [
          { q: "strong", options: ["1", "2", "3"], answer: 0 },
          { q: "splash", options: ["1", "2", "3"], answer: 0 },
          { q: "tourists", options: ["1", "2", "3"], answer: 1 },
          { q: "splendid", options: ["1", "2", "3"], answer: 1 },
          { q: "strongest", options: ["1", "2", "3"], answer: 1 },
          { q: "instruction", options: ["1", "2", "3"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you like sport? Why or why not?",
      "What sports are popular in your country?",
      "How often do you do exercise?",
      "Where do people do sport in your town?",
    ],
    card: {
      cue: "Describe a sport or activity you enjoy.",
      points: ["what it is", "where and when you do it", "who you do it with"],
      explain: "and explain why you enjoy it.",
    },
    notes: ["badminton", "sports centre near home, Tue + Sat evening", "with cousin Hannah, sometimes Dad", "Hannah = best player, moves quickly; me: slowly", "why: fun, healthy, relax after work"],
    model: {
      band: "around Band 4",
      text:
        "I want to talk about badminton. It is the most popular sport in my family. I play it at a sports centre near my home, every Tuesday and Saturday evening.\n\nI usually play with my cousin Hannah, and sometimes my dad plays with us. Hannah is the best player. She moves very quickly and she hits the shuttlecock really hard. I play more slowly, but I am getting better.\n\nI enjoy badminton because it is fun and it is good for my health. After a long day at work, I feel tired, but when I play, I forget my problems and I can relax. So badminton is my favourite activity.",
    },
    part3: [
      "Do you think children do enough sport today?",
      "Is it better to do sport in a team or alone? Why?",
      "Why do some people not like sport?",
    ],
    phrases: [
      "I want to talk about …",
      "It is the most popular … in …",
      "I usually play with …",
      "… is the best player. She / He …",
      "I enjoy it because …",
      "After a long day, …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Description",
        task: 2,
        prompt:
          "Your school website wants short texts about places to do sport. Write a description of the best place to do sport in your town. Say where it is, what people can do there and the best time to go.",
        target: "60–80 words",
        plan: [
          { role: "Opening", idea: "Name the place", develop: ["The best place to … is …", "It is the biggest …"] },
          { role: "Facilities", idea: "What people can do there", develop: ["a running track, courts, an outdoor gym"] },
          { role: "Time and people", idea: "The best time to go; what people do", develop: ["adverbs: walk slowly, run fast"] },
          { role: "Close", idea: "One more good point", develop: ["It is free! / Everyone can …"] },
        ],
        model:
          "The best place to do sport in my town is Hoa Sữa Park. It is the biggest park in the area, and it has a running track, two basketball courts and a small outdoor gym. The best time to go is early in the morning, when the air is the coolest. Older people walk slowly around the lake, and young people run fast on the track. Everyone can exercise there happily, and it is free!",
        trap: "Don't write \"the most big\" or \"the goodest\". Write \"the biggest\" and \"the best\". After a verb, use an adverb: \"walk slowly\", not \"walk slow\".",
      },
      {
        label: "Writing 2 · Email",
        task: 2,
        prompt:
          "Your English friend Sam is coming to live in Hà Nội and wants to join a sports club. Write an email to Sam. Tell Sam about a club you know, say when and where it meets, and explain why it is good.",
        target: "60–90 words",
        plan: [
          { role: "Opening", idea: "Answer Sam's question", develop: ["You asked about …", "I think the best one for you is …"] },
          { role: "Details", idea: "When and where it meets", develop: ["every Saturday at six", "next to the lake"] },
          { role: "Why it is good", idea: "Two reasons", develop: ["The coach is friendly and explains clearly.", "breakfast together after the run"] },
          { role: "Close", idea: "Invite Sam; sign off", develop: ["Come with me this Saturday!", "Best wishes,"] },
        ],
        model:
          "Hi Sam,\n\nYou asked about sports clubs. I think the best one for you is the Hồ Tây Running Club. It meets every Saturday at six in the morning, next to the lake. The runs are about five kilometres, so they aren't the longest, and people run slowly at the start. The coach is really friendly and explains everything clearly. After the run, everyone has breakfast together. Come with me this Saturday!\n\nBest wishes,\nAva",
      },
    ],
  },

  study: {
    grammar: [
      ["the + -est", "she is already the fastest swimmer in Đà Nẵng", "one person compared with all the others in a group"],
      ["the most + long adjective", "the most important thing for a swimmer", "adjectives with two or more syllables"],
      ["irregular superlative", "I was the worst swimmer in my class", "good → the best, bad → the worst"],
      ["verb + adverb of manner", "She listens carefully", "says how someone does something"],
    ],
    vocab: [
      ["coach", "a person who trains a sports player or team"],
      ["compete", "try to win against other people"],
      ["record", "the best result ever in a sport"],
      ["medal", "a prize you get for winning"],
      ["court", "an area with lines for badminton, tennis or basketball"],
      ["pitch", "a field for football"],
    ],
    phrases: ["break a record", "win a medal", "the city championships", "six mornings a week", "she never gives up", "as fast as I could", "book a court", "get more active"],
    sentences: [
      "I was the worst swimmer in my class, so I practised every weekend.",
      "She listens carefully, and she never gives up.",
      "It is the biggest dream in my life",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "This is the [[most]] expensive gym in the city.",
        "She came first and won a gold [[medal]].",
        "Please speak more [[slowly|clearly]]. I can't understand you.",
        "Can we book a badminton [[court]] for Friday evening?",
        "Our [[coach]] tells us to warm up before every game.",
        "Dan is the [[best]] player in our team. Nobody plays better.",
      ],
    },
  ],

  vnTip: "Mỗi tuần, viết 5 câu so sánh nhất về gia đình hoặc lớp của bạn (the tallest, the funniest, the best…) và 5 câu có trạng từ -ly (She sings beautifully). Đọc to từng câu, nhớ giữ rõ âm /s/ và /t/ ở cuối từ.",
};
