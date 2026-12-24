/** Grade 10 Entrance English, Unit 2, "Our local community". Original material for the Hà Nội Grade 10 entrance exam course. */
import type { CourseUnit } from "../types";

export const G9_02: CourseUnit = {
  level: "G9",
  no: 2,
  code: "G9-02",
  title: "Our local community",
  theme: "Local community and city life",
  topic: "society",
  ielts: "Signs and notices · Pronunciation: -ed · Sentence completion: past forms",
  goals: [
    "read a then-and-now article about a town and answer exam-style questions on it",
    "talk about the past with the past simple, the past continuous and used to",
    "understand a conversation about a community clean-up day and note the details",
    "say -ed endings correctly as /t/, /d/ or /ɪd/",
    "understand signs and notices in a town and choose what they mean",
    "write an email about your neighbourhood and a short story set in your street",
  ],

  warmup: {
    intro: "Work with a partner. Think about the street or area where you live.",
    questions: [
      "What services are there near your home: a library, a clinic, a market, a sports centre?",
      "How has your neighbourhood changed since you were a small child?",
      "What is one problem in your area, and how could local people solve it?",
    ],
  },

  reading: {
    title: "Millbrook: then and now",
    lead: "Our school magazine asked Grace Walker, 15, to find out how her home town has changed. She talked to her grandfather and visited the new community centre.",
    paras: [
      "When my grandfather was a boy, Millbrook was a quiet market town by the River Arden. Most families knew each other, and children used to play football in the street because there were very few cars. Every Saturday, farmers came to the square to sell vegetables, eggs and cheese. 'Nobody locked their front doors in those days,' Grandad told me with a smile.",
      "Millbrook was also famous for its local crafts. Skilled workers made baskets, pottery and wooden toys in small workshops near the river. My great-grandmother used to weave baskets at home, and she taught Grandad how to do it. Sadly, when a large factory opened outside the town in the 1980s, cheap plastic goods replaced many handmade ones, and most of the workshops closed.",
      "Today, Millbrook is three times bigger. There is a modern hospital, a sports centre and a new library with free computers. However, growth has also brought problems. Traffic jams are common at rush hour, the air is less clean, and some people say the town has lost its friendly spirit. Last year, when I was walking to school, I counted more than forty cars waiting at one set of traffic lights.",
      "Not everyone has given up on the old Millbrook, though. In 2023, a group of residents turned an empty workshop into a community centre. Volunteers now run pottery and basket-weaving classes there, and teenagers help older people use their smartphones. While I was visiting the centre last month, I met Mrs Collins, who is ninety. She was teaching two boys from my school how to make a basket.",
      "'A town is not just its buildings,' she said. 'It is the people who care about it.' I think she is right. Millbrook will never be a small market town again, but its community is still very much alive.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Exam-style reading questions",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          {
            q: "What is the passage mainly about?",
            options: [
              "how a town has changed and how people keep its community alive",
              "why the factory near Millbrook closed in the 1980s",
              "how to make baskets and pottery at home",
              "traffic problems in big cities around the world",
            ],
            answer: 0,
          },
          {
            q: "Why did most of the workshops close?",
            options: [
              "The river flooded them.",
              "Young people did not want to learn crafts.",
              "Cheap plastic goods from a new factory replaced handmade ones.",
              "The town built a hospital on their land.",
            ],
            answer: 2,
          },
          {
            q: "The word 'she' in paragraph B refers to ______.",
            options: ["Grace", "Grace's great-grandmother", "Mrs Collins", "a skilled worker"],
            answer: 1,
          },
          {
            q: "The word 'run' in paragraph D is closest in meaning to ______.",
            options: ["move quickly", "escape", "repair", "organise"],
            answer: 3,
          },
        ],
      },
      {
        kind: "tfng",
        title: "True or false",
        instruction: "Read the article again. Write TRUE or FALSE.",
        items: [
          { q: "In the past, farmers sold food in the town square every Saturday.", answer: "TRUE" },
          { q: "The large factory opened in the centre of Millbrook.", answer: "FALSE" },
          { q: "Millbrook is now three times bigger than it was.", answer: "TRUE" },
          { q: "The community centre is a new building that opened in 2023.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete the sentences with words from the article. Use no more than two words for each gap.",
        items: [
          "Skilled workers in Millbrook made baskets, pottery and [[wooden toys]].",
          "The new library has free [[computers]].",
          "Grace once counted more than [[forty|40]] cars at one set of traffic lights.",
          "At the community centre, teenagers help older people use their [[smartphones]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["community centre", "noun", "a building where people from an area meet for classes, events and activities", "Our community centre holds a free art class every Sunday afternoon."],
      ["resident", "noun", "a person who lives in a particular place", "The residents of our street meet once a month to talk about local problems."],
      ["volunteer", "noun, verb", "a person who does useful work without being paid; to do this work", "My sister volunteers at the animal shelter on Saturdays."],
      ["local crafts", "noun", "traditional things that people in an area make by hand", "Tourists often buy local crafts as presents for their families."],
      ["weave", "verb", "make cloth or a basket by crossing threads or thin pieces over and under each other", "It can take a week to weave a large rug."],
      ["pottery", "noun", "pots, bowls and plates made from clay; the skill of making them", "She made a pottery bowl for her mum's birthday."],
      ["workshop", "noun", "a room or building where things are made or repaired", "My uncle repairs bikes in a small workshop behind his house."],
      ["handmade", "adj", "made by a person, not by a machine", "Handmade toys usually cost more than toys from a factory."],
      ["traffic jam", "noun", "a long line of cars that cannot move or can only move very slowly", "We were stuck in a traffic jam for an hour on the way to the airport."],
      ["rush hour", "noun", "the busy time of day when most people travel to or from work", "The trains are always crowded at rush hour."],
      ["litter", "noun", "paper, bottles and other rubbish that people leave in a public place", "Please take your litter home with you after the picnic."],
      ["pavement", "noun", "the path at the side of a road for people walking", "Children should walk on the pavement, not in the road."],
      ["council", "noun", "the group of people who are chosen to make decisions for a town or city", "The council has opened a new swimming pool near the station."],
    ],
    vn: "\"Litter\" (rác vứt bừa bãi) là danh từ không đếm được: nói \"pick up litter\", \"a lot of litter\", không nói \"litters\". \"Resident\" là người sống ở một khu vực, khác \"citizen\" (công dân của một quốc gia).",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "At [[rush hour]], the buses in our town are full of people going to work.",
          "Please put your [[litter]] in the bin.",
          "More than two hundred [[residents]] signed the letter to the council.",
          "My aunt sells [[handmade]] soap at the weekend market.",
          "The [[pavement]] outside our school is broken, so people have to walk in the road.",
          "Our [[community centre]] runs free English classes for adults.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocations",
        instruction: "Choose the word that goes best with the words around the gap.",
        items: [
          { q: "We were stuck in a traffic ______ for forty minutes.", options: ["crowd", "jam", "group", "pile"], answer: 1 },
          { q: "Volunteers ______ a free pottery class every Sunday.", options: ["run", "make", "play", "spend"], answer: 0 },
          { q: "Let's ______ part in the clean-up day this weekend.", options: ["make", "do", "take", "join"], answer: 2 },
          { q: "I signed ______ for the repair café at the library.", options: ["in", "on", "off", "up"], answer: 3 },
          { q: "Many young people have ______ up on traditional crafts because they take too long.", options: ["given", "taken", "made", "put"], answer: 0 },
          { q: "The council wants to ______ the problem of litter in the park.", options: ["answer", "solve", "win", "make"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Past simple, past continuous and used to",
    notice:
      "Find these sentences in the article. Which one describes a finished action at a known time? Which one describes an action in progress when something else happened? Which one describes a past habit that has stopped? A large factory opened outside the town in the 1980s. / Last year, when I was walking to school, I counted more than forty cars. / Children used to play football in the street.",
    rules: [
      ["Past simple: finished actions", "a large factory opened outside the town in the 1980s", "A completed action at a known past time: yesterday, last year, in 2023, two years ago. Regular verbs add -ed; learn the irregular ones (teach → taught, make → made)."],
      ["Past continuous: was / were + -ing", "She was teaching two boys from my school how to make a basket.", "An action in progress at a moment in the past."],
      ["Past continuous + past simple (when / while)", "While I was visiting the centre last month, I met Mrs Collins.", "The longer background action is in the past continuous; the short action that happens in the middle of it is in the past simple. While is usually followed by the past continuous."],
      ["Two actions in progress at the same time", "While my parents were working, I was looking after my brother.", "Use the past continuous for both actions."],
      ["used to + infinitive: past habits and states", "children used to play football in the street", "Something that happened regularly or was true in the past but is not true now. Negative: didn't use to. Question: Did you use to …? Not for one single action."],
    ],
    signals: {
      head: ["past simple", "past continuous", "used to"],
      rows: [
        ["yesterday, last week, in 2023, two years ago, then", "at 8 p.m. yesterday, while, when, all morning", "in the past, when I was a child, (not) any more"],
        ["finished actions, one after another", "background or interrupted actions", "old habits and states that are not true now"],
      ],
    },
    vn: "\"Used to + V\" (đã từng, nay không còn) khác \"be used to + V-ing\" (quen với việc gì). Phủ định và nghi vấn viết \"didn't use to\", \"Did you use to…?\" (không có -d). Sau \"while\" thường dùng quá khứ tiếp diễn: \"While I was walking…\".",
    trap: [
      { wrong: "When I walked to school, I was seeing an accident.", right: "When I was walking to school, I saw an accident.", why: "The long background action is in the past continuous and the short action is in the past simple. See is not usually used in the continuous." },
      { wrong: "My grandad was used to repair radios.", right: "My grandad used to repair radios.", why: "For an old habit, use used to + infinitive, with no be." },
      { wrong: "I didn't used to like vegetables.", right: "I didn't use to like vegetables.", why: "After did or didn't, write use to, not used to." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "While we ______ the park, it started to rain.", options: ["cleaned", "were cleaning", "are cleaning", "have cleaned"], answer: 1 },
          { q: "My town ______ a cinema, but it closed in 2019.", options: ["used to have", "was having", "is used to having", "has had"], answer: 0 },
          { q: "What ______ you doing when I phoned you last night?", options: ["did", "are", "was", "were"], answer: 3 },
          { q: "We ______ the old workshop last Saturday.", options: ["visit", "visited", "were visiting", "used to visit"], answer: 1 },
          { q: "______ you use to walk to primary school?", options: ["Did", "Were", "Do", "Have"], answer: 0 },
          { q: "I was watching TV when the lights suddenly ______ out.", options: ["were going", "go", "went", "used to go"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Past simple or past continuous?",
        instruction: "Write the verbs in brackets in the past simple or the past continuous.",
        items: [
          "When I (arrive) [[arrived]] at the community centre, the volunteers (paint) [[were painting]] the walls.",
          "At 7 p.m. yesterday, my parents (cook) [[were cooking]] dinner.",
          "Grace (meet) [[met]] Mrs Collins last month.",
          "While Jack (look) [[was looking]] after his brother, his friends (collect) [[were collecting|collected]] litter in the park.",
          "The town (not / have) [[didn't have|did not have]] a hospital fifty years ago.",
          "I (walk) [[was walking]] home when I (see) [[saw]] a fire engine.",
        ],
      },
      {
        kind: "gaps",
        title: "C. used to",
        instruction: "Complete the sentences with the correct form of used to and the verb in brackets.",
        items: [
          "People (not / lock) [[didn't use to lock|did not use to lock]] their doors in those days.",
          "There (be) [[used to be]] a big market in the square.",
          "(you / play) [[Did you use to play|did you use to play]] in the street when you were a child?",
          "My grandmother (weave) [[used to weave]] baskets at home.",
        ],
      },
      {
        kind: "open",
        title: "D. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same. Use the word in brackets.",
        items: [
          { q: "My grandad repaired radios when he was young, but he doesn't now. (used)", answer: "My grandad used to repair radios when he was young." },
          { q: "There isn't a cinema in our town now, but there was one in the past. (used)", answer: "There used to be a cinema in our town." },
          { q: "I was walking home. In the middle of my walk, it started to rain. (while)", answer: "While I was walking home, it started to rain." },
          { q: "Lily was reading. At the same time, her brother was playing the piano. (while)", answer: "Lily was reading while her brother was playing the piano." },
        ],
      },
    ],
  },

  listening: {
    title: "After the clean-up day",
    context: "You will hear two classmates, Chloe and Jack, talking on Monday morning about a community clean-up day in their town.",
    speakers: {
      Chloe: "female, British, Year 10 student, cheerful and quick",
      Jack: "male, British, Year 10 student, friendly and interested",
    },
    script: [
      ["Chloe", "Hi, Jack! I didn't see you at the clean-up day on Saturday. What happened?"],
      ["Jack", "Sorry I missed it. I was looking after my little brother, because my parents were working. How did it go?"],
      ["Chloe", "Really well! About sixty people came, and we collected thirty bags of litter from Riverside Park. When we arrived at eight, the playground was covered in plastic bottles."],
      ["Jack", "Thirty bags? That's amazing. The park used to be so clean when we were kids."],
      ["Chloe", "I know. We used to have picnics there every summer. Anyway, while we were cleaning the paths, a reporter from the Westfield News interviewed Mr Harris, the organiser."],
      ["Jack", "Mr Harris from the bakery? What did he say?"],
      ["Chloe", "He said the town council is going to put in more bins and better street lights. He also wants to start a repair café at the community centre."],
      ["Jack", "A repair café? What's that?"],
      ["Chloe", "It's an event where volunteers fix broken things for free, like lamps, bikes and clothes. Then people don't throw things away so quickly. The first one is on the fourteenth of March."],
      ["Jack", "That sounds brilliant. My grandad used to repair radios, actually. I'm sure he'd love to help."],
      ["Chloe", "Great! Tell him to sign up at the library. Oh, and Mr Harris mentioned one more problem. The pavements on Station Road are in bad condition. Last week an old lady fell over while she was crossing the road there."],
      ["Jack", "Oh no. Was she hurt?"],
      ["Chloe", "Not badly, luckily. But the residents have written a letter to the council about it."],
      ["Jack", "Good. Next time there's a clean-up day, I'll definitely come. Count me in!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why didn't Jack go to the clean-up day?", options: ["He was ill.", "He was looking after his brother.", "He was working at the bakery."], answer: 1 },
          { q: "What is a repair café?", options: ["a café that sells old radios", "a shop that repairs bikes for money", "an event where volunteers fix broken things for free"], answer: 2 },
          { q: "What will Jack probably do next?", options: ["tell his grandad about the repair café", "write a letter to the council", "interview Mr Harris for the newspaper"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "Note completion",
        instruction: "Listen again. Complete the notes. Write ONE OR TWO WORDS or a number for each answer.",
        items: [
          "People at the clean-up day: about [[sixty|60]]",
          "Place they cleaned: [[Riverside Park]]",
          "The council plans more bins and better [[street lights]]",
          "First repair café: the [[fourteenth|14th|14]] of March",
          "Bad pavements on [[Station Road]]",
        ],
      },
    ],
  },

  pron: {
    title: "-ed endings: /t/, /d/ and /ɪd/",
    explain: [
      "After the sounds /t/ and /d/, -ed is an extra syllable /ɪd/: wanted, needed, visited, decided, collected.",
      "After the voiceless sounds /p/, /k/, /f/, /s/, /ʃ/, /tʃ/ and /ks/, -ed is /t/: stopped, walked, laughed, missed, washed, watched, fixed.",
      "After all other sounds (voiced consonants and vowels), -ed is /d/: played, cleaned, lived, opened, arrived. The last sound matters, not the last letter: laughed ends in the sound /f/, so it is /t/.",
    ],
    drill: [
      "/t/: walked, stopped, fixed, watched, washed",
      "/d/: played, lived, cleaned, opened, arrived",
      "/ɪd/: wanted, needed, visited, collected, decided",
      "We collected thirty bags of litter.",
      "She walked to the market and looked at the handmade pottery.",
      "The factory opened, and the workshops closed.",
      "The residents visited the new library and loved it.",
    ],
    vn: "Người Việt hay bỏ đuôi -ed hoặc thêm âm \"ơ\" (walk-ơ). Chỉ đọc /ɪd/ sau âm /t/ và /d/; các trường hợp khác -ed không tạo thêm âm tiết: \"walked\" chỉ có một âm tiết /wɔːkt/.",
    practice: [
      {
        kind: "choice",
        title: "A. Exam practice: -ed endings",
        instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
        items: [
          { q: "", options: ["want^^ed^^", "need^^ed^^", "visit^^ed^^", "play^^ed^^"], answer: 3, why: "'Played' ends in /d/; the other three end in /ɪd/ because the verbs end in /t/ or /d/." },
          { q: "", options: ["walk^^ed^^", "stopp^^ed^^", "clean^^ed^^", "watch^^ed^^"], answer: 2, why: "'Cleaned' ends in /d/ after the voiced sound /n/; the others end in /t/." },
          { q: "", options: ["wash^^ed^^", "liv^^ed^^", "open^^ed^^", "arriv^^ed^^"], answer: 0, why: "'Washed' ends in /t/ after /ʃ/; the others end in /d/." },
          { q: "", options: ["laugh^^ed^^", "decid^^ed^^", "fix^^ed^^", "miss^^ed^^"], answer: 1, why: "'Decided' ends in /ɪd/ because the verb ends in /d/; the others end in /t/." },
          { q: "", options: ["collect^^ed^^", "invit^^ed^^", "repair^^ed^^", "start^^ed^^"], answer: 2, why: "'Repaired' ends in /d/; the others end in /ɪd/ because the verbs end in /t/." },
        ],
      },
      {
        kind: "choice",
        title: "B. Sort the -ed endings",
        instruction: "How do you say the -ed ending? Choose /t/, /d/ or /ɪd/.",
        items: [
          { q: "collected", options: ["/t/", "/d/", "/ɪd/"], answer: 2 },
          { q: "opened", options: ["/t/", "/d/", "/ɪd/"], answer: 1 },
          { q: "laughed", options: ["/t/", "/d/", "/ɪd/"], answer: 0 },
          { q: "needed", options: ["/t/", "/d/", "/ɪd/"], answer: 2 },
          { q: "travelled", options: ["/t/", "/d/", "/ɪd/"], answer: 1 },
          { q: "fixed", options: ["/t/", "/d/", "/ɪd/"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Where do you live, and what do you like about your area?",
      "What was your neighbourhood like when you were small?",
      "Did you use to play outside with other children in your street?",
      "Which local service do you use most: the library, the park or the sports centre?",
    ],
    card: {
      cue: "Talk for one minute about a change in your neighbourhood.",
      points: ["what the place used to be like", "what happened and when", "how people feel about the change now"],
      explain: "and say whether you think it was a good change or a bad one.",
    },
    notes: [
      "before: empty car park behind the shops, litter everywhere",
      "two years ago: residents wrote to the council",
      "volunteers planted trees; rain on the first day, nobody went home",
      "now: small park, playground, Saturday market",
      "my view: good change, neighbours talk more",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to talk about a change near my home. There used to be an empty car park behind the shops on my street. It was ugly, and there was litter everywhere. About two years ago, some residents wrote to the council and asked for help. Then volunteers planted trees and built a small playground. I was helping on the first day when it started to rain, but nobody went home! Now the place is a little park, and there is a market there every Saturday morning. Older people sit on the benches and chat, and children play safely. In my opinion, it was a really good change, because neighbours talk to each other more than before.",
    },
    part3: [
      "What can teenagers do to help their local community?",
      "Why do some traditional crafts disappear when towns grow?",
      "Is life better in a small town or in a big city? Why?",
    ],
    phrases: [
      "There used to be …, but now …",
      "When I was a child, we used to …",
      "About two years ago, …",
      "I was … when …",
      "Since then, …",
      "In my opinion, it was a good change because …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email about your neighbourhood",
        task: 2,
        prompt:
          "Your English friend Sam wants to know about the place where you live. Write an email to Sam. Tell Sam about a community event in your area last month and what you were doing there, and describe how your neighbourhood has changed since you were small.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Thank Sam and say what you are writing about", develop: ["Thanks for your email.", "You asked about my neighbourhood, so …"] },
          { role: "The event", idea: "What happened (past simple) and what you were doing (past continuous)", develop: ["Last month, our street held …", "While I was …, I met …"] },
          { role: "Then and now", idea: "Compare the past and the present with used to", develop: ["When I was small, there used to be …", "Now there is …"] },
          { role: "Close", idea: "Ask a question and sign off", develop: ["What is your neighbourhood like?", "Best wishes,"] },
        ],
        model:
          "Hi Sam,\n\nThanks for your email. You asked about my neighbourhood, so here is some news.\n\nLast month, our street held a community fair at the new community centre. Local people sold handmade pottery and cakes, and a band played in the car park. While I was helping at the book stall, I met an old man who knew my grandparents. He told me some funny stories about our street.\n\nMy area has changed a lot since I was small. There used to be a quiet field behind our flats, and we used to play football there every evening. Now there is a busy road and a supermarket.\n\nWhat is your neighbourhood like? Write soon!\n\nBest wishes,\nLeo",
        trap: "Write 'there used to be', not 'there was used to be'. Use the past continuous for the background (While I was helping …) and the past simple for the short action (I met …).",
      },
      {
        label: "Writing B · A story about your neighbourhood",
        task: 2,
        prompt: "Write a short story for your school magazine. Your story must begin with this sentence: 'It was a cold Saturday morning, and the whole street was still asleep.'",
        target: "100–130 words",
        plan: [
          { role: "Beginning", idea: "Set the scene with the past continuous", develop: ["Who was there? What were you doing?", "I was walking … when I heard …"] },
          { role: "Problem", idea: "Something happened (past simple)", develop: ["Suddenly, …", "He was holding …"] },
          { role: "Action", idea: "How the neighbours helped", develop: ["I knocked on …", "Meanwhile, …"] },
          { role: "Ending", idea: "How it finished and what you learned", develop: ["In the end, …", "That morning I learned that …"] },
        ],
        model:
          "It was a cold Saturday morning, and the whole street was still asleep. I was walking to the bakery with my dog when I heard someone crying. A small boy was sitting outside number 12. He was holding a broken bike, and he had a small cut on his knee. I knocked on Mrs Harper's door, because she used to be a nurse. She cleaned the cut and gave the boy a hot drink. Meanwhile, Mr Collins, who repairs bikes in his garage, fixed the chain in ten minutes. Soon half the street was outside, chatting and laughing. In the end, the boy rode home with a big smile. That morning I learned that a street is not just houses. It is people who help each other.",
        trap: "Do not change tense in the middle of the story: keep to past forms. Write 'I was walking … when I heard …', not 'I walk … when I hear …'.",
      },
    ],
  },

  study: {
    grammar: [
      ["used to: a past habit", "children used to play football in the street", "something that happened regularly in the past but does not happen now"],
      ["past simple: a finished action", "a large factory opened outside the town in the 1980s", "a completed action at a known time in the past"],
      ["past continuous + past simple", "when I was walking to school, I counted more than forty cars", "the background action (was walking) and the short action (counted)"],
      ["while + past continuous", "While I was visiting the centre last month, I met Mrs Collins", "while introduces the longer action"],
    ],
    vocab: [
      ["resident", "a person who lives in a particular place"],
      ["volunteer", "a person who does useful work without being paid"],
      ["local crafts", "traditional things people in an area make by hand"],
      ["handmade", "made by a person, not by a machine"],
      ["traffic jam", "a long line of cars that cannot move"],
      ["litter", "rubbish left in a public place"],
    ],
    phrases: ["local crafts", "a community centre", "at rush hour", "be stuck in a traffic jam", "collect litter", "run classes", "sign up for", "take part in"],
    sentences: [
      "Nobody locked their front doors in those days.",
      "A town is not just its buildings.",
      "The park used to be so clean when we were kids.",
    ],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "When I arrived at the community centre, the volunteers ______ the walls.",
          options: ["painted", "were painting", "are painting", "have painted"],
          answer: 1,
          why: "An action in progress when a short action (arrived) happened takes the past continuous: were painting.",
        },
        {
          q: "There ______ a small bakery on this corner, but it closed two years ago.",
          options: ["used to be", "was used to be", "is used to", "used to being"],
          answer: 0,
          why: "'Used to + infinitive' describes a past state that is not true now: there used to be.",
        },
        {
          q: "My grandparents ______ to Millbrook in 1975.",
          options: ["move", "were moving", "moved", "have moved"],
          answer: 2,
          why: "A finished action at a definite past time (in 1975) takes the past simple. The present perfect cannot be used with a finished time.",
        },
        {
          q: "Did you ______ walk to school when you lived in the old flat?",
          options: ["used to", "use to", "using to", "uses to"],
          answer: 1,
          why: "After 'did', use the base form: 'Did you use to …?', not 'used to'.",
        },
        {
          q: "The town council wants to keep local ______ alive, so it pays for pottery and weaving classes.",
          options: ["drafts", "crafty", "craftsman", "crafts"],
          answer: 3,
          why: "'Local crafts' means traditional things made by hand; the gap needs a plural noun.",
        },
        {
          q: "Chloe: \"Thanks so much for helping us at the clean-up day.\" – Jack: \"______\"",
          options: ["It was a pleasure. I really enjoyed it.", "Yes, I am helping you.", "No, thanks. I'm full.", "You're welcome to come with us."],
          answer: 0,
          why: "'It was a pleasure' is a polite reply when someone thanks you for your help.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        {
          q: "",
          options: ["help^^ed^^", "watch^^ed^^", "decid^^ed^^", "mix^^ed^^"],
          answer: 2,
          why: "'Decided' ends in /ɪd/ because the verb ends in /d/; helped, watched and mixed end in /t/.",
        },
        {
          q: "",
          options: ["travell^^ed^^", "cook^^ed^^", "plann^^ed^^", "show^^ed^^"],
          answer: 1,
          why: "'Cooked' ends in /t/ after the voiceless /k/; the others end in /d/.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "While / Grace / visit / the community centre, / she / meet / an old basket maker.",
          options: [
            "While Grace visited the community centre, she was meeting an old basket maker.",
            "While Grace is visiting the community centre, she met an old basket maker.",
            "While Grace was visiting community centre, she was met an old basket maker.",
            "While Grace was visiting the community centre, she met an old basket maker.",
          ],
          answer: 3,
          why: "'While' introduces the longer action in the past continuous (was visiting); the short action is in the past simple (met).",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "My grandfather repaired radios when he was younger, but he doesn't now.",
          options: [
            "My grandfather is used to repairing radios.",
            "My grandfather still repairs radios.",
            "My grandfather has never repaired radios.",
            "My grandfather used to repair radios.",
          ],
          answer: 3,
          why: "'Used to repair' means he did it regularly in the past but not now. 'Is used to repairing' means it is familiar to him.",
        },
        {
          q: "The phone rang in the middle of our dinner.",
          options: [
            "We were having dinner when the phone rang.",
            "We had dinner after the phone rang.",
            "We finished dinner, and then the phone rang.",
            "The phone rang before we started dinner.",
          ],
          answer: 0,
          why: "Dinner was in progress (past continuous) when the short action happened (the phone rang).",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice E: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "NO CYCLING ON THE PAVEMENT",
          options: [
            "You can ride your bike on the pavement only at night.",
            "You must not ride a bike on the path for people walking.",
            "You can leave your bike on the pavement.",
            "People on foot must walk in the road.",
          ],
          answer: 1,
          why: "'No cycling' means riding a bike is not allowed; the pavement is the path for people walking.",
        },
        {
          q: "NOTICE: \"Library closed for repairs until 3 May. Books can be returned at the community centre.\"",
          options: [
            "You cannot return any books until 3 May.",
            "The library will close on 3 May.",
            "The library is open, but some books are being repaired.",
            "You can take books back to the community centre while the library is closed.",
          ],
          answer: 3,
          why: "The library is closed until 3 May, and during that time books can be returned at the community centre.",
        },
        {
          q: "RIVERSIDE PARK: \"Dogs must be kept on a lead in the children's playground.\"",
          options: [
            "Dogs are not allowed anywhere in the park.",
            "Children must not play with dogs in the park.",
            "Owners must keep their dogs on a lead in the playground area.",
            "Dogs can run freely in the playground.",
          ],
          answer: 2,
          why: "Dogs are allowed, but in the playground their owners must hold them on a lead.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice F: Paragraph completion",
      instruction: "Read the paragraph and choose the sentence that best fills the gap.",
      passage: {
        title: "Westfield harbour",
        paras: [
          "Fifty years ago, Westfield had a busy fish market by the harbour. Every morning, boats came in at sunrise, and the whole town smelled of the sea. ______ Today, the old market hall is a museum, and visitors can learn how local people used to catch and sell fish.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "However, the fishing boats slowly disappeared when a large port opened along the coast.",
            "As a result, the fish market is busier than ever today.",
            "For example, the museum sells fresh fish every Sunday morning.",
            "In addition, many tourists were swimming in the harbour at sunrise.",
          ],
          answer: 0,
          why: "The gap must explain the change from a busy market to a museum; 'However' links the old picture to what happened next.",
        },
      ],
    },
  ],

  vnTip:
    "Với câu hỏi biển báo, đừng chọn đáp án chỉ vì nó lặp lại từ trên biển. Hãy tự hỏi: biển này cho phép, cấm hay khuyên điều gì, ở đâu, khi nào? Đáp án đúng thường dùng từ khác nhưng giữ nguyên nghĩa (NO CYCLING = must not ride a bike).",
};
