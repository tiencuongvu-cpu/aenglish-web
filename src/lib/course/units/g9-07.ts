/** Grade 10 Entrance English, Unit 7, "Natural wonders of the world". Original material. */
import type { CourseUnit } from "../types";

export const G9_07: CourseUnit = {
  level: "G9",
  no: 7,
  code: "G9-07",
  title: "Natural wonders of the world",
  theme: "Natural wonders and protecting them",
  topic: "nature",
  ielts: "Closest meaning: reported speech · Reading comprehension: words in context · Pronunciation",
  goals: [
    "read an article about a famous natural site and answer exam-style questions on the main idea, reference words and words in context",
    "report statements, yes/no questions with if or whether, wh-questions, requests and reminders with the right tense, word order and verb pattern",
    "understand a conversation about a school trip and note the facts a guide gave",
    "say the letters o and u as /ʌ/, /əʊ/, /uː/ or /ʊ/ and find the different one in an exam question",
    "talk for one minute about a trip to a natural place and report what a guide told you",
    "write an email reporting what a guide said and a paragraph describing a natural wonder",
  ],

  warmup: {
    intro: "Work with a partner. Look at these natural wonders: a waterfall, a cave, a glacier, a coral reef, a desert and a volcano.",
    questions: [
      "Which of these natural wonders have you seen, in real life or on screen?",
      "What makes a natural place a 'wonder': its size, its beauty or something else?",
      "How can visitors harm beautiful natural places?",
    ],
  },

  reading: {
    title: "Inside the Kestrel Caves",
    lead: "Chloe, a Year 10 student, writes for her school magazine. She joined a guided tour of a famous natural site and reports what the guide told her group.",
    paras: [
      "Every year, thousands of visitors travel to Lake Arden National Park to see one of its most famous natural wonders: the Kestrel Caves. Last month our geography class joined them. From the outside, the entrance looks small, but inside there is a majestic hall of limestone with shining columns that hang from the roof like frozen waterfalls.",
      "Our guide, Mr Collins, has worked in the park for twenty years. He told us that the caves had taken more than two million years to form. He explained that rainwater slowly dissolved the rock. When Grace asked him how fast the columns grew, he said that they grew about one centimetre every hundred years.",
      "The caves are also home to a rich ecosystem. Mr Collins said that more than forty kinds of insects, fish and bats lived there, and that some of them could not be found anywhere else on Earth. This biodiversity is fragile. A boy in our group asked whether visitors could touch the walls. The guide said that they could not, because the oil on our skin would stop the stone from growing.",
      "Next, he asked us to switch off our phone torches near the bats and reminded us to stay on the wooden paths. These rules matter because the caves have become a popular destination. Last year more than 200,000 people visited, and the damage was starting to show. Now every group needs a permit, and only 1,500 visitors a day are allowed in.",
      "At the end of the tour, I asked Mr Collins what young people could do to help. He told me that sustainable tourism started with small choices: travelling by train or bus, carrying a refillable bottle and sharing what we had learnt. I left the caves with wet shoes and a clear message. A natural wonder can survive for millions of years, but it needs our care to survive the next fifty.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Exam-style reading questions",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          { q: "What is the article mainly about?", options: ["a visit to famous caves and what the guide said about protecting them", "how to become a cave guide in a national park", "why tourists should stop visiting national parks", "the history of the village near Lake Arden"], answer: 0, why: "Every paragraph is about the visit to the caves, and most of it reports the guide's facts and rules." },
          { q: "The word 'them' in paragraph 3 refers to ______.", options: ["the visitors", "the walls of the caves", "the kinds of insects, fish and bats", "the caves"], answer: 2, why: "'Some of them could not be found anywhere else' is about the forty kinds of insects, fish and bats." },
          { q: "The word 'fragile' in paragraph 3 is CLOSEST in meaning to ______.", options: ["strong", "easily damaged", "very old", "hidden"], answer: 1, why: "The next sentences explain that even the oil on our skin can harm the caves, so 'fragile' means easily damaged." },
          { q: "Which of the following is TRUE according to the passage?", options: ["The columns grow about one centimetre every year.", "Visitors may touch the walls if their hands are clean.", "Mr Collins started working in the park last year.", "Every group now needs a permit to enter the caves."], answer: 3, why: "Paragraph 4 says 'Now every group needs a permit'. The columns grow one centimetre every hundred years, and nobody may touch the walls." },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the article again. Write TRUE if the statement agrees with the text or FALSE if it does not.",
        items: [
          { q: "From the outside, the entrance to the caves looks small.", answer: "TRUE" },
          { q: "The caves took about two thousand years to form.", answer: "FALSE" },
          { q: "Mr Collins asked the group to switch off their phone torches near the bats.", answer: "TRUE" },
          { q: "More than 1,500 visitors a day can enter the caves.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete each sentence with words from the article. Copy them exactly.",
        items: [
          "Inside the caves there is a majestic hall of [[limestone]].",
          "Mr Collins has worked in the park for [[twenty years]].",
          "Last year more than [[200,000]] people visited the caves.",
          "According to Mr Collins, sustainable tourism started with [[small choices]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["natural wonder", "noun", "an amazing place made by nature, not by people", "The waterfall is the best-known natural wonder in the region."],
      ["majestic", "adjective", "very big, beautiful and impressive", "From the boat we watched a majestic eagle fly over the cliffs."],
      ["limestone", "noun", "a light grey or white rock; over a long time, water makes caves in it", "Many old cottages in the village are built of limestone."],
      ["ecosystem", "noun", "all the plants and animals in one area and the way they live together", "Even a small pond is a complete ecosystem."],
      ["biodiversity", "noun (uncountable)", "the number and variety of plants and animals in a place", "Tropical forests are famous for their rich biodiversity."],
      ["fragile", "adjective", "easily broken or damaged", "Coral is fragile, so divers must never stand on it."],
      ["destination", "noun", "the place where someone is going, often on holiday", "Edinburgh is a favourite destination for school trips."],
      ["permit", "noun", "an official paper that allows you to do something", "You need a fishing permit to fish in this river."],
      ["sustainable", "adjective", "able to continue for a long time without harming the environment", "The hotel uses solar power to be more sustainable."],
      ["breathtaking", "adjective", "extremely beautiful or surprising", "The sunset over the desert was breathtaking."],
      ["landscape", "noun", "everything you can see in an area of land, such as hills, rivers and fields", "The landscape of the Andes changes from green valleys to snowy peaks."],
      ["erosion", "noun", "slow damage to rock or soil by water, wind or ice", "Trees along the river help to stop erosion."],
      ["conservation", "noun", "the protection of nature, wildlife and old places", "The club raises money for the conservation of sea turtles."],
    ],
    vn: "\"Permit\" là danh từ (giấy phép, nhấn âm đầu /ˈpɜːmɪt/) và cũng là động từ (cho phép, nhấn âm sau /pəˈmɪt/). \"Biodiversity\" là danh từ không đếm được, không thêm -s. \"Sustainable\" (bền vững) hay đi với tourism, development, energy.",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word from the list. Change the form if you need to.",
        items: [
          "Boats need a special [[permit]] to sail close to the island.",
          "The rainforest has amazing [[biodiversity]]: scientists find new insects there every year.",
          "Kyoto is a popular [[destination]] for families in spring.",
          "Strong winds and heavy rain cause [[erosion]] on the cliffs.",
          "The view from the top of the mountain was [[breathtaking]].",
          "These old trees are very [[fragile]], so please don't climb them.",
        ],
      },
      {
        kind: "choice",
        title: "B. Word forms and collocations",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "The forest is a ______ area, so nobody can build houses there.", options: ["protect", "protected", "protection", "protective"], answer: 1 },
          { q: "Tourism can be ______ if visitors respect nature and local people.", options: ["sustain", "sustainably", "sustainable", "sustainability"], answer: 2 },
          { q: "The team works on the ______ of rare birds.", options: ["conserve", "conservation", "conservative", "conserved"], answer: 1 },
          { q: "You have to ______ a permit before you camp in the park.", options: ["make", "do", "take", "get"], answer: 3 },
          { q: "The mountains look ______ in the snow.", options: ["majesty", "majestic", "majestically", "majesties"], answer: 1 },
          { q: "The ______ of the waterfall attracts photographers from all over the world.", options: ["beautiful", "beautify", "beauty", "beautifully"], answer: 2 },
        ],
      },
    ],
  },

  grammar: {
    title: "Reported speech: statements, questions, requests and reminders",
    notice:
      "Find these sentences in the article. Which one reports a statement? Which one reports a yes/no question? Which one reports a wh-question? Which one reports a reminder? He told us that the caves had taken more than two million years to form. / A boy in our group asked whether visitors could touch the walls. / I asked Mr Collins what young people could do to help. / … he asked us to switch off our phone torches near the bats and reminded us to stay on the wooden paths.",
    rules: [
      ["Statements: say (that) … / tell someone (that) …, usually one tense back", "He told us that the caves had taken more than two million years to form.", "present → past; present continuous → past continuous; present perfect and past simple → past perfect; will → would; can → could."],
      ["Yes/no questions: ask (someone) + if / whether + subject + verb", "A boy in our group asked whether visitors could touch the walls.", "Use if or whether, then statement word order. No do / does / did and no question mark."],
      ["Wh-questions: ask (someone) + wh-word + subject + verb", "I asked Mr Collins what young people could do to help.", "Keep the question word, then statement word order: He asked how fast the columns grew (not how fast did the columns grow)."],
      ["Requests: ask someone (not) to + infinitive", "He asked us to switch off our phone torches near the bats.", "Use ask for a polite request and tell for an order or advice. Negative: asked us not to touch."],
      ["Reminders: remind someone (not) to + infinitive", "He reminded us to stay on the wooden paths.", "'Remember to …' and 'Don't forget to …' are reported with remind someone to do something."],
    ],
    signals: {
      head: ["Direct speech", "Reported speech"],
      rows: [
        ["am / is / are; do / does", "was / were; did"],
        ["have done; did", "had done"],
        ["will; can", "would; could"],
        ["today; tomorrow; here; this", "that day; the next day; there; that"],
      ],
    },
    vn: "Khi tường thuật: lùi thì (is → was, will → would, can → could) và đổi đại từ, trạng từ (tomorrow → the next day). Câu hỏi tường thuật không đảo ngữ, không dùng do/does/did: asked where I lived. \"Say\" không có người ngay sau, \"tell\" phải có người. \"Don't forget to…\" → reminded + người + to V.",
    trap: [
      { wrong: "The guide said us that the path was closed.", right: "The guide told us that the path was closed.", why: "Tell needs a person after it; say does not (The guide said that the path was closed)." },
      { wrong: "Mia asked the ranger how deep was the lake.", right: "Mia asked the ranger how deep the lake was.", why: "A reported question uses statement word order: subject before verb." },
      { wrong: "The teacher reminded us bring a raincoat.", right: "The teacher reminded us to bring a raincoat.", why: "The pattern is remind someone to do something." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "\"I live near the coast,\" Grace said. → Grace said that she ______ near the coast.", options: ["lives", "lived", "has lived", "is living"], answer: 1 },
          { q: "The ranger ______ us that the path was closed.", options: ["told", "said", "spoke", "talked"], answer: 0 },
          { q: "Noah asked me ______ I had ever climbed a volcano.", options: ["what", "that", "whether", "do"], answer: 2 },
          { q: "Ms Harper reminded us ______ our permits at the gate.", options: ["show", "showing", "to showing", "to show"], answer: 3 },
          { q: "The guide asked us where ______ from.", options: ["did we come", "we came", "do we come", "came we"], answer: 1 },
          { q: "\"Please don't feed the birds,\" the ranger said. → The ranger asked us ______ the birds.", options: ["not to feed", "don't feed", "to not feeding", "no feed"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the reported sentences",
        instruction: "Write one or two words in each gap.",
        items: [
          "\"The lake is frozen,\" said Leo. → Leo said that the lake [[was]] frozen.",
          "\"We will visit the glacier tomorrow,\" said the guide. → The guide said that they [[would]] visit the glacier the next day.",
          "\"Can you see the eagle?\" Mia asked me. → Mia asked me if I [[could]] see the eagle.",
          "\"Where did you take this photo?\" Sam asked Chloe. → Sam asked Chloe where she [[had taken]] that photo.",
          "\"Remember to wear strong boots,\" the teacher told us. → The teacher reminded us [[to wear]] strong boots.",
          "\"Is the cave open today?\" I asked. → I asked [[if|whether]] the cave was open that day.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Rewrite the sentence in reported speech so it means the same as the first one.",
        items: [
          { q: "\"I have never seen such a big waterfall,\" said Emma.", answer: "Emma said (that) she had never seen such a big waterfall." },
          { q: "\"How deep is the lake?\" Daniel asked the guide.", answer: "Daniel asked the guide how deep the lake was." },
          { q: "\"Are you afraid of heights?\" the instructor asked Olivia.", answer: "The instructor asked Olivia if / whether she was afraid of heights." },
          { q: "\"Could you take a photo of us, please?\" Grace said to me.", answer: "Grace asked me to take a photo of them." },
          { q: "\"Don't forget to switch off the lights,\" Mum said to me.", answer: "Mum reminded me to switch off the lights." },
        ],
      },
    ],
  },

  listening: {
    title: "What the ranger told us",
    context: "You will hear two Year 9 students, Leo and Mia, talking about a class trip to Glenmoor Falls that Leo missed. Later their teacher, Ms Harper, joins them.",
    speakers: {
      Leo: "male, British, Year 9 student, curious and friendly",
      Mia: "female, Irish, Year 9 student, lively and clear",
      "Ms Harper": "female, British, Year 9 teacher, warm and organised",
    },
    script: [
      ["Leo", "Hi, Mia. How was the trip to Glenmoor Falls? I'm so annoyed I was ill."],
      ["Mia", "It was breathtaking, Leo. The water falls about eighty metres into a deep green pool, and the whole landscape around it is covered in pine forest."],
      ["Leo", "Did you have a guide?"],
      ["Mia", "Yes, a ranger called Ms Grant. She told us that the falls had moved almost two hundred metres up the valley in the last ten thousand years."],
      ["Leo", "Moved? How can a waterfall move?"],
      ["Mia", "That's exactly what Noah asked her! She explained that erosion slowly broke the rock at the edge, so the falls went back a little every year."],
      ["Leo", "Amazing. Could you swim in the pool?"],
      ["Mia", "No. Sam asked whether we could swim, and she said it was too dangerous because the water was very cold and very deep."],
      ["Leo", "Fair enough. What else did she talk about?"],
      ["Mia", "Conservation, mostly. She said that the park had planted ten thousand trees since 2020, and she asked us to tell our families about the volunteer days in spring."],
      ["Leo", "I might go to one of those. When are they?"],
      ["Mia", "The first one is on the twelfth of April. Oh, here's Ms Harper. She wants to talk to you."],
      ["Ms Harper", "Welcome back, Leo. Has Mia told you about the project?"],
      ["Leo", "Not yet, Miss."],
      ["Ms Harper", "Everyone has to write a description of a natural place, about a hundred and twenty words. Mia, could you remind Leo to send it to me by Friday?"],
      ["Mia", "Of course. I'll remind him on Thursday too."],
      ["Ms Harper", "Thank you. And Leo, ask Mia whether she took any photos. They'd be really useful."],
      ["Mia", "I took about fifty! I'll share them tonight."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why couldn't the students swim in the pool?", options: ["The ranger had no time.", "The water was too cold and deep.", "They had no swimming things."], answer: 1 },
          { q: "What did the ranger ask the students to do?", options: ["tell their families about the volunteer days", "plant trees in the park", "write about the waterfall"], answer: 0 },
          { q: "What must Leo send to Ms Harper by Friday?", options: ["his photos of the falls", "a form for the volunteer day", "a description of a natural place"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the notes",
        instruction: "Listen again. Complete the notes with words from the conversation.",
        items: [
          "Glenmoor Falls: the water falls about [[eighty|80]] metres into a deep green pool",
          "The falls have moved almost [[two hundred|200]] metres up the valley",
          "The park has planted [[ten thousand|10,000|10000]] trees since 2020",
          "First volunteer day: the [[twelfth|12th]] of April",
          "Mia took about [[fifty|50]] photos",
        ],
      },
    ],
  },

  pron: {
    title: "The letters o and u: /ʌ/, /əʊ/, /uː/ and /ʊ/",
    explain: [
      "The letter o often sounds /ʌ/ (come, love, month, wonder) or /əʊ/ (go, stone, hole, frozen). In a few words it is /uː/ (move, lose, prove) or /ʊ/ (woman, wolf).",
      "The letter u often sounds /ʌ/ (sun, cut, jump) or /uː/ (rule, June, dune, flute). In some short words it is /ʊ/ (put, push, full, pull).",
      "A final silent e often makes o say /əʊ/ (stone, hole) and u say /uː/ (rule, flute), but come, love, glove and move break the rule. Learn each word with its sound.",
    ],
    drill: [
      "/ʌ/: come, love, month, wonder, sun, jump",
      "/əʊ/: go, stone, hole, frozen, ocean",
      "/uː/: move, lose, rule, June, dune",
      "/ʊ/: put, push, full, woman, wolf",
      "My mother loves the frozen ocean in the sun.",
      "We moved closer to the dunes in June.",
      "A woman pushed a full cart up the stony hill.",
    ],
    vn: "Chữ o và u có nhiều cách đọc. Đề thi hay gài những từ như come, love, glove (/ʌ/ dù có e cuối), move, lose (/uː/) và woman (/ʊ/). Hãy học từ kèm phiên âm, đừng đoán theo chữ cái.",
    practice: [
      {
        kind: "choice",
        title: "A. Exam practice: o and u",
        instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
        items: [
          { q: "", options: ["l^^o^^ve", "m^^o^^nth", "s^^o^^n", "c^^o^^ld"], answer: 3 },
          { q: "", options: ["j^^u^^mp", "p^^u^^t", "p^^u^^sh", "f^^u^^ll"], answer: 0 },
          { q: "", options: ["r^^u^^le", "J^^u^^ne", "c^^u^^t", "fl^^u^^te"], answer: 2 },
          { q: "", options: ["h^^o^^me", "w^^o^^man", "b^^o^^ne", "sm^^o^^ke"], answer: 1 },
          { q: "", options: ["m^^o^^ve", "l^^o^^se", "pr^^o^^ve", "gl^^o^^ve"], answer: 3 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Which sound?",
        instruction: "Write /ʌ/, /əʊ/, /uː/ or /ʊ/ for the vowel letter in brackets. Then say the words aloud.",
        items: [
          "ocean (o) → [[/əʊ/|əʊ]]",
          "wonder (o) → [[/ʌ/|ʌ]]",
          "pull (u) → [[/ʊ/|ʊ]]",
          "dune (u) → [[/uː/|uː]]",
          "frozen (o) → [[/əʊ/|əʊ]]",
          "cover (o) → [[/ʌ/|ʌ]]",
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Have you ever visited a natural place such as a lake, a beach or a mountain?",
      "Which natural wonder in the world would you most like to see?",
      "Do you prefer visiting natural places or cities? Why?",
      "What do you do to stay safe on a long walk?",
    ],
    card: {
      cue: "Talk for one minute about a trip to a natural place where a guide or a teacher told you something interesting.",
      points: ["where you went and what the place was like", "what the guide told you, asked you or reminded you to do", "what you learnt from the trip"],
      explain: "and explain why you still remember this trip.",
    },
    notes: [
      "place: Eagle Rock Canyon, last summer; red cliffs, narrow river",
      "guide: ranger Mr Price; river made the canyon over millions of years",
      "brother's question: snakes? yes, but usually shy",
      "rules: drink plenty of water; don't leave the path",
      "learnt: a natural wonder can be fragile",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to talk about a trip to Eagle Rock Canyon last summer. My family and I drove there early in the morning, and the landscape was breathtaking: red cliffs, a narrow river and almost no trees. We joined a free tour with a ranger called Mr Price. He told us that the river had made the canyon over millions of years. My little brother asked him whether there were any snakes, and he said there were, but they were usually shy. Before we started, he reminded us to drink plenty of water and asked us not to leave the path. I still remember the trip because I learnt that a natural wonder can be very fragile, even when it looks strong.",
    },
    part3: [
      "Why do so many people want to visit natural wonders?",
      "Should famous natural places limit the number of visitors? Why or why not?",
      "What can young people do to protect natural places?",
    ],
    phrases: [
      "Our guide told us that …",
      "Someone asked him whether …",
      "She explained that …",
      "He reminded us to …",
      "She asked us not to …",
      "I still remember it because …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email: what the guide told us",
        task: 2,
        prompt:
          "Last weekend you went on a guided walk at a natural place. Your English friend Jack could not come. Write an email to Jack. Tell him where you went, what the guide told you and what the guide asked or reminded you to do.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Say where you went and react", develop: ["What a shame you missed …!", "The views were …"] },
          { role: "Facts", idea: "Report two things the guide said", develop: ["Our guide told us that …", "She said (that) …"] },
          { role: "A question", idea: "Report a question and the answer", develop: ["… asked her whether …, but she said …"] },
          { role: "Rules and close", idea: "Report a request and a reminder; suggest a plan", develop: ["She asked us to …", "… reminded us to …", "Shall we …?"] },
        ],
        model:
          "Hi Jack,\n\nWhat a shame you missed the walk along the cliffs at Seal Point on Saturday! The views were breathtaking.\n\nOur guide, Ms Bell, told us that about two hundred grey seals lived on the rocks below. She said that they had their babies there every autumn. Chloe asked her whether we could go down to the beach, but she said it was closed until December to protect the seals.\n\nBefore the walk, Ms Bell asked us to keep our voices down near the cliff edge, and at the end she reminded us to take our rubbish home. She also told us that the park needed volunteers to count the seals in spring. Shall we sign up together?\n\nWrite back soon,\nEmma",
        trap: "Do not write \"She asked whether could we go down to the beach\". After if or whether, use statement word order: whether we could go …",
      },
      {
        label: "Writing B · Paragraph: describe a natural wonder",
        task: 2,
        prompt:
          "Write a paragraph about a natural wonder anywhere in the world that you know or would like to see. Say where it is, what it looks like and what visitors should do to protect it.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Name the place and where it is", develop: ["One natural wonder I would love to see is …"] },
          { role: "Description", idea: "Size, colours, sounds, what makes it special", develop: ["It is a huge …", "From time to time …"] },
          { role: "Visitors", idea: "How people see it", develop: ["Visitors watch from …, so they can …"] },
          { role: "Protection and ending", idea: "A problem, what you would do, your opinion", develop: ["However, a wonder like this is fragile.", "I believe sustainable tourism …"] },
        ],
        model:
          "One natural wonder I would love to see is the Perito Moreno Glacier in the south of Argentina. It is a huge river of ice that ends in a lake, and its front is a majestic wall of blue ice about seventy metres high. From time to time, pieces as big as houses break off and fall into the water with a noise like thunder. Visitors watch from wooden walkways, so they can enjoy the view without damaging the area. However, a wonder like this is fragile. If I went there, I would follow the rangers' advice, stay on the paths and take all my rubbish home. I believe sustainable tourism is the only way to protect such places for the future.",
        trap: "Describe the place in the present simple (It is …, pieces break off …). Use the past only for a trip you really made.",
      },
    ],
  },

  study: {
    grammar: [
      ["Reported statement: one tense back", "He told us that the caves had taken more than two million years to form", "tell someone (that) + past perfect for an earlier action"],
      ["Reported yes/no question", "A boy in our group asked whether visitors could touch the walls", "ask + if / whether + subject + verb"],
      ["Reported wh-question", "I asked Mr Collins what young people could do to help", "wh-word + subject + verb, no question word order"],
      ["Reminders and requests", "reminded us to stay on the wooden paths", "remind / ask someone (not) to + infinitive"],
    ],
    vocab: [
      ["majestic", "very big, beautiful and impressive"],
      ["ecosystem", "the plants and animals of one area living together"],
      ["biodiversity", "the variety of plants and animals in a place"],
      ["destination", "the place someone is travelling to"],
      ["permit", "an official paper that allows you to do something"],
      ["sustainable", "able to continue without harming the environment"],
    ],
    phrases: ["a natural wonder", "a rich ecosystem", "a popular destination", "sustainable tourism", "The views were breathtaking", "keep our voices down", "take our rubbish home"],
    sentences: [
      "These rules matter because the caves have become a popular destination.",
      "A natural wonder can survive for millions of years, but it needs our care to survive the next fifty.",
      "I still remember the trip because I learnt that a natural wonder can be very fragile, even when it looks strong.",
    ],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        { q: "", options: ["d^^u^^ne", "fl^^u^^te", "r^^u^^de", "h^^u^^nt"], answer: 3, why: "In 'hunt' the u is /ʌ/. In 'dune', 'flute' and 'rude' the final silent e makes u say /uː/." },
        { q: "", options: ["wh^^o^^le", "fr^^o^^zen", "w^^o^^nder", "^^o^^cean"], answer: 2, why: "In 'wonder' the o is /ʌ/, as in 'won'. In 'whole', 'frozen' and 'ocean' it is /əʊ/." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        { q: "The guide told us that the waterfall ______ over a hundred metres high.", options: ["was", "were", "has", "be"], answer: 0, why: "A reported statement usually moves one tense back, so 'is' becomes 'was'. 'Waterfall' is singular, so 'were' is wrong." },
        { q: "The ranger asked us ______ we had a permit to camp by the lake.", options: ["that", "whether", "what", "did"], answer: 1, why: "A reported yes/no question uses if or whether. 'That' introduces a statement, and 'what' needs a wh-question." },
        { q: "Before the walk, Ms Harper reminded everyone ______ a bottle of water.", options: ["bring", "bringing", "brought", "to bring"], answer: 3, why: "The pattern is remind someone to do something, so we need the to-infinitive." },
        { q: "Mia asked the guide how old ______.", options: ["were the caves", "are the caves", "the caves were", "did the caves be"], answer: 2, why: "A reported wh-question uses statement word order (subject + verb) and moves the tense back: the caves were." },
        { q: "Coral reefs have amazing ______: thousands of different plants and animals live there.", options: ["biodiversity", "destination", "permit", "erosion"], answer: 0, why: "Biodiversity is the variety of plants and animals in a place, which the second half of the sentence describes." },
        { q: "Leo: \"Could you remind me to pack my raincoat tonight?\" – Mia: \"______\"", options: ["No, I couldn't.", "Sure, I'll send you a message.", "You're welcome.", "Yes, I remember it."], answer: 1, why: "Leo makes a request, so Mia agrees and says how she will help. 'You're welcome' answers thanks, and 'No, I couldn't' is not a polite answer to a request." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "\"The glacier is getting smaller every year,\" the scientist said.",
          options: ["The scientist told that the glacier was getting smaller every year.", "The scientist said that the glacier was getting bigger every year.", "The scientist said that the glacier was getting smaller every year.", "The scientist asked if the glacier was getting smaller every year."],
          answer: 2,
          why: "'Is getting' moves back to 'was getting'. 'Told' needs a person after it, 'bigger' changes the meaning, and the original is a statement, not a question.",
        },
        {
          q: "\"Have you ever seen the northern lights?\" Daniel asked me.",
          options: ["Daniel asked me if I had ever seen the northern lights.", "Daniel asked me had I ever seen the northern lights.", "Daniel asked me if he had ever seen the northern lights.", "Daniel told me that I had ever seen the northern lights."],
          answer: 0,
          why: "A yes/no question is reported with if + statement word order; 'have seen' becomes 'had seen' and 'you' becomes 'I'.",
        },
        {
          q: "\"Don't forget to take your rubbish home,\" the guide said to the visitors.",
          options: ["The guide told the visitors not to take their rubbish home.", "The guide asked the visitors whether they took their rubbish home.", "The guide reminded the visitors take their rubbish home.", "The guide reminded the visitors to take their rubbish home."],
          answer: 3,
          why: "'Don't forget to do' is reported as remind someone to do. The third option has no 'to', and the first gives the opposite meaning.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "The dunes that sing",
        paras: [
          "Deep in the Saffron Desert, there is a group of sand dunes that can sing. On dry, windy afternoons, a low humming sound rolls across the valley. It can last for several minutes and is loud enough to be heard ten kilometres away. Local people have known about the sound for centuries, but scientists only began to study it about thirty years ago.",
          "The explanation is simpler than many visitors expect. When the top layer of sand becomes dry and slides down the steep side of a dune, billions of tiny grains rub against each other. They move together, like the strings of a giant instrument, and the whole slope starts to vibrate. If the sand is wet or dirty, the dunes stay silent.",
          "Today the dunes are a popular destination. Tour companies bring jeeps full of tourists, and some visitors slide down the slopes on boards to make the sand sing. Researchers warn that this activity is harmful. Tyre tracks and litter mix dust and plastic into the clean sand, and in some areas the singing has already become weaker.",
          "To protect this rare wonder, the park has introduced new rules. Vehicles must now park two kilometres from the dunes, and visitors may only climb one large dune, which rangers check every week. The park manager admits that some tour companies are unhappy, but she believes the rules will keep the dunes singing for future generations.",
        ],
      },
      items: [
        { q: "The word 'steep' in paragraph 2 is OPPOSITE in meaning to ______.", options: ["high", "gentle", "sharp", "rocky"], answer: 1, why: "A steep slope rises very quickly; a gentle slope rises slowly. 'High' and 'sharp' are close to steep, not opposite." },
        { q: "The word 'They' in paragraph 2 refers to ______.", options: ["the scientists", "the dunes", "the grains of sand", "the strings"], answer: 2, why: "The sentence before says that billions of tiny grains rub against each other; 'They move together' continues that idea." },
        { q: "The word 'harmful' in paragraph 3 is CLOSEST in meaning to ______.", options: ["damaging", "exciting", "expensive", "useful"], answer: 0, why: "The next sentence says the tracks and litter make the singing weaker, so 'harmful' means damaging." },
        { q: "Which of the following is TRUE according to the passage?", options: ["Scientists have studied the singing dunes for centuries.", "The dunes sing loudest after heavy rain.", "Visitors can now drive their jeeps to the foot of the dunes.", "The singing has become weaker in some parts of the desert."], answer: 3, why: "Paragraph 3 says that in some areas the singing has already become weaker. Scientists began only thirty years ago, wet sand is silent, and vehicles park two kilometres away." },
        { q: "What is the passage mainly about?", options: ["how tour companies make money in the desert", "a natural wonder, why it happens and how it is being protected", "the history of the people who live in the Saffron Desert", "how to slide down sand dunes safely"], answer: 1, why: "The passage describes the singing dunes, explains the sound and reports the new rules to protect them. The other options are small details or not in the text." },
      ],
    },
  ],

  vnTip: "Với câu chọn câu gần nghĩa về câu tường thuật, hãy soát bốn điểm: say/tell (tell phải có người theo sau), lùi thì (is → was, have seen → had seen), đổi đại từ (you → I/we, your → their) và trật tự câu hỏi (asked if I had…, không đảo ngữ). \"Don't forget to…\" hay \"Remember to…\" → reminded + người + to V. Loại ngay phương án sai một trong bốn điểm này.",
};
