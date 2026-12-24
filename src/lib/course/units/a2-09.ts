/** A2 Unit 9, "Get active". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A2_09: CourseUnit = {
  level: "A2",
  no: 9,
  code: "A2-09",
  title: "Get active",
  theme: "Sport",
  topic: "health",
  ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story",
  goals: [
    "read a short article about a young swimmer and find key facts",
    "use superlatives (the fastest, the most important) to compare people and things",
    "use adverbs of manner (carefully, fast, well) to say how people do things",
    "understand a phone call to a sports centre and write down prices and times",
    "say consonant clusters (str-, spl-, -sts) without adding a vowel",
    "talk with a partner about sports (A2 Key Speaking), and write a message and a picture story",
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
    lead: "Last Sunday, a fifteen-year-old girl from Brighton broke a city swimming record. We met her at the pool.",
    paras: [
      "Ruby Wilson is only fifteen, but she is already the fastest swimmer in Brighton. Last Sunday, at the city championships, she swam 100 metres in 58 seconds and broke a record from 2009. She is now the youngest person to hold this record.",
      "Ruby started swimming when she was six. \"My dad taught me in the sea near our house,\" she says. \"I was the worst swimmer in my class, so I practised every weekend.\" Now she trains hard at the city swimming pool six mornings a week. She gets up at half past four, and she is always the first person in the water.",
      "Her coach, Mr Wallace, has worked with young swimmers for twenty years. \"Ruby isn't the tallest or the strongest girl in the team,\" he says, \"but she works the hardest. She listens carefully, and she never gives up.\" He believes that the most important thing for a swimmer is to move smoothly and breathe calmly.",
      "Before the race, Ruby felt nervous. \"All the seats around the pool were full, and it was very noisy,\" she remembers. \"I closed my eyes and breathed slowly. Then I swam as fast as I could.\" When she saw her time on the big screen, she shouted happily, and her teammates jumped into the water.",
      "What is next for Ruby? She wants to compete in the national championships next year and, one day, win a medal for Britain. \"It is the biggest dream in my life,\" she says quietly. \"But first, I need to finish my homework!\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "A2 Key Reading Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "What did Ruby do last Sunday?", options: ["She won a medal for Britain.", "She broke a city record.", "She started swimming."], answer: 1 },
          { q: "Who taught Ruby to swim?", options: ["her dad", "her coach", "her teacher"], answer: 0 },
          { q: "Why does Mr Wallace think Ruby is a good swimmer?", options: ["She is the tallest girl in the team.", "She trains with her dad in the sea.", "She works hard and listens carefully."], answer: 2 },
          { q: "How did Ruby feel before the race?", options: ["nervous", "bored", "angry"], answer: 0 },
          { q: "What does Ruby want to do next year?", options: ["finish school", "swim in the national championships", "teach young swimmers"], answer: 1 },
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
      ["the + short adjective + -est", "she is already the fastest swimmer in Brighton", "Compare one person or thing with all the others in a group. Always use the."],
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
          "Ben Nevis is (high) [[the highest]] mountain in the UK.",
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
      Receptionist: "female, friendly sports centre receptionist",
      Max: "male, young student, polite",
    },
    script: [
      ["Receptionist", "Good morning, Sunrise Sports Centre. How can I help you?"],
      ["Max", "Hi. I'd like some information, please. My friends and I want to get more active."],
      ["Receptionist", "Great! What sports do you like?"],
      ["Max", "We love badminton. Can we book a court?"],
      ["Receptionist", "Yes, of course. We have eight badminton courts. A court costs twelve pounds an hour."],
      ["Max", "OK. And when is the centre open?"],
      ["Receptionist", "From six in the morning to ten at night. The quietest time is the afternoon, between two and four."],
      ["Max", "That's good. Do you have a gym too?"],
      ["Receptionist", "Yes, it's on the second floor. It's the biggest gym in the area, and all the machines are new."],
      ["Max", "How much does it cost?"],
      ["Receptionist", "A month in the gym costs thirty pounds, but students pay twenty-five."],
      ["Max", "Oh, I'm a student. Is there a running track?"],
      ["Receptionist", "Yes, there's a track outside, next to the football pitch. The track is free for everyone."],
      ["Max", "Free? Brilliant! And where exactly are you?"],
      ["Receptionist", "We're on Rose Street, opposite the city stadium. You can't miss us."],
      ["Max", "Perfect. Thanks very much."],
      ["Receptionist", "You're welcome. And don't forget to bring your student card!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "A2 Key Listening Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Why is Max calling?", options: ["to book a football match", "to ask for information about the centre", "to get a job at the gym"], answer: 1 },
          { q: "What sport do Max and his friends love?", options: ["football", "swimming", "badminton"], answer: 2 },
          { q: "What does the receptionist say about the gym?", options: ["It is the biggest in the area.", "It is closed on Sundays.", "It is on the first floor."], answer: 0 },
          { q: "Which thing is free?", options: ["the running track", "the gym", "the badminton courts"], answer: 0 },
          { q: "What must Max bring?", options: ["some money", "a photo", "his student card"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "A2 Key Listening Part 2: Gap fill",
        instruction: "You will hear the recording again. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        items: [
          "Badminton court: £[[12|twelve]] an hour",
          "Quietest time: the [[afternoon]], between two and four",
          "Gym: on the [[second|2nd]] floor",
          "Gym for students: £[[25|twenty-five]] a month",
          "Running track: next to the football [[pitch]]",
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
    exam: "A2 Key",
    part1: [
      "What's your name? Where do you live?",
      "Do you like sport? Why or why not?",
      "How often do you do exercise?",
      "Where do people do sport in your town?",
      "Tell me about a sport you played at school.",
    ],
    pictures: ["A: swimming", "B: playing football", "C: running", "D: playing badminton", "E: going to the gym"],
    collab: {
      task: "Here are some different sports and activities.",
      question: "Do you like doing these sports? Say why or why not.",
      prompts: ["swimming", "football", "running", "badminton", "the gym"],
      decide: "Which of these sports is the best for staying healthy? Why?",
    },
    model: {
      band: "A2 Key: a strong answer (Grade A)",
      text: "A: Do you like swimming?\nB: Yes, I love it. It's the most relaxing sport, I think. What about you?\nA: I can't swim very well. I like football more, because I play with my friends.\nB: Football's fun, but it's the most dangerous! Do you like running?\nA: Not really. It's the most boring sport for me. Badminton is better.\nB: I agree. And the gym? I think it's too expensive.\nA: Yes, and running outside is free!",
    },
    part4: ["Do you think children do enough sport today? Why?", "Is it better to do sport in a team or alone? Why?"],
    phrases: [
      "Do you like …?",
      "It's the most … sport, I think.",
      "I like … more, because …",
      "It's the most boring …",
      "… is better.",
      "I agree.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · A2 Key Part 6 (message)",
        task: 2,
        prompt: "Your English friend Sam wants to join a sports club in your town. Write a message to Sam.\n\nIn your message:\n• say which club is the best\n• say when it meets\n• say why it is good",
        notes: ["which club", "when", "why"],
        target: "Write 25 words or more.",
        plan: [
          {
            role: "Point 1",
            idea: "A superlative",
            develop: ["The best club is …"],
          },
          {
            role: "Point 2",
            idea: "Time and place",
            develop: ["It meets every … at …"],
          },
          {
            role: "Point 3",
            idea: "Why, with an adverb",
            develop: ["The coach explains everything clearly."],
          },
        ],
        model: "Hi Sam,\n\nThe best club is the Richmond Running Club. It meets every Saturday at six in the morning, next to the lake. The coach is very friendly and explains everything clearly. Come with me this Saturday!\n\nAva",
        trap: "Adjective or adverb? The coach is clear (adjective). She explains clearly (adverb).",
      },
      {
        label: "Writing 2 · A2 Key Part 7 (picture story)",
        task: 2,
        prompt: "Look at the three pictures. Write the story shown in the pictures.\n\nPicture 1: A girl is standing nervously at the start of a race. There are lots of people watching.\n\nPicture 2: She is running fast, and she is behind the other runners.\n\nPicture 3: She is crossing the finish line first, and her friends are cheering.",
        target: "Write 35 words or more.",
        plan: [
          {
            role: "Picture 1",
            idea: "Who, where, feelings",
            develop: ["Jess was at the start of …. She felt …"],
          },
          {
            role: "Picture 2",
            idea: "Adverbs: how she ran",
            develop: ["She started slowly, but …"],
          },
          {
            role: "Picture 3",
            idea: "How it ended",
            develop: ["In the end, …"],
          },
        ],
        model: "Jess was at the start of the school race. There were lots of people, and she felt very nervous. She started slowly, and the other runners were in front of her. But then she ran faster and faster. In the end, she crossed the finish line first, and her friends cheered loudly.",
      },
    ],
  },

  study: {
    grammar: [
      ["the + -est", "she is already the fastest swimmer in Brighton", "one person compared with all the others in a group"],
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
