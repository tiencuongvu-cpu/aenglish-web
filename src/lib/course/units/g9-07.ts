/** Grade 10 Entrance English, Unit 7, "Travel and natural wonders". Original material. */
import type { CourseUnit } from "../types";

export const G9_07: CourseUnit = {
  level: "G9",
  no: 7,
  code: "G9-07",
  title: "Travel and natural wonders",
  theme: "Tourism",
  topic: "places",
  ielts: "Closest meaning: conditionals and wish · Signs and notices · Pronunciation: -s endings",
  goals: [
    "read a travel blog and answer exam-style questions on the main idea, details and words in context",
    "use conditional sentences (types 1 and 2), unless and wish to talk about travel plans and problems",
    "understand people planning a school trip and note the key details",
    "say -s endings as /s/, /z/ or /ɪz/ and find the different one in an exam question",
    "talk for one minute about a natural place you would like to visit",
    "write an email with travel advice and a paragraph about a natural wonder",
  ],

  warmup: {
    intro: "Work with a partner. Think about the most beautiful natural place you have ever seen, in real life or in a film.",
    questions: [
      "Would you rather spend a holiday in the mountains, by the sea or in a big city? Why?",
      "What problems can travellers have on a trip?",
      "If you could visit any place in the world, where would you go?",
    ],
  },

  reading: {
    title: "Chloe's travel blog: three days at Lake Arden",
    lead: "Fifteen-year-old Chloe writes a blog about her family's trips. This week she describes a visit to a national park in the mountains.",
    paras: [
      "Last month my family spent three days at Lake Arden National Park. The lake lies between two mountains, and the water is so clear that you can see fish near the bottom. Every morning a thin mist covers the surface, and by nine o'clock the sun burns it away. If you get up early, you will see the whole valley turn gold.",
      "The park's most famous natural wonder is the Kestrel Caves, a group of limestone caves about two kilometres from the lake. A guide took us through the largest one, which is home to thousands of bats. Visitors must stay on the wooden paths, and nobody is allowed to touch the walls. Our guide, Mr Collins, explained why. \"Unless people follow the rules, these caves will lose their colours within a few years. The oil on our hands damages the stone.\"",
      "Of course, the trip was not perfect. On the second day it rained heavily, and the boat tours were cancelled. Some tourists had also left plastic bottles along the paths. I wish more visitors understood that a beautiful place can be spoiled very quickly. If everyone took their rubbish home, the park would stay clean without extra workers.",
      "Lake Arden is becoming more popular every year. Last summer more than 200,000 people visited, and the local community now depends on tourism. Families rent rooms to travellers and work as guides. From next year, visitors will need to book tickets online, and only 1,500 people a day will be allowed into the caves.",
      "So, should you go? Definitely, but plan carefully. If you visit in spring or autumn, you will avoid the crowds and the summer heat. Pack a raincoat and comfortable shoes, and check the weather forecast before you leave. If I were a first-time visitor, I would stay for at least three nights. I wish I could go back tomorrow!",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Exam-style reading questions",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          { q: "What is the passage mainly about?", options: ["a family visit to a national park, with advice for other visitors", "the history of the Kestrel Caves", "why tourism is bad for local families", "how to get a job as a tour guide"], answer: 0 },
          { q: "In paragraph A, the word 'it' in 'the sun burns it away' refers to ______.", options: ["the lake", "the mist", "the surface", "the valley"], answer: 1 },
          { q: "The word 'spoiled' in paragraph C is closest in meaning to ______.", options: ["visited", "protected", "damaged", "crowded"], answer: 2 },
          { q: "Which of the following is TRUE according to the passage?", options: ["The boat tours ran every day of Chloe's trip.", "Visitors may touch the cave walls if they are careful.", "Fewer people visited Lake Arden last summer than before.", "From next year, the number of cave visitors will be limited."], answer: 3 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the blog again. Write TRUE if the statement agrees with the text or FALSE if it does not.",
        items: [
          { q: "The water in Lake Arden is very clear.", answer: "TRUE" },
          { q: "The Kestrel Caves are about twenty kilometres from the lake.", answer: "FALSE" },
          { q: "According to Mr Collins, the oil on people's hands damages the stone.", answer: "TRUE" },
          { q: "Chloe thinks summer is the best time to visit the park.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete each sentence with words from the blog. Copy them exactly.",
        items: [
          "The largest cave is home to thousands of [[bats]].",
          "Visitors must stay on the [[wooden paths]].",
          "On the second day, the [[boat tours]] were cancelled.",
          "From next year, only [[1,500|1500]] people a day will be allowed into the caves.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["natural wonder", "noun", "a beautiful or amazing place made by nature, not by people", "The waterfall is the most famous natural wonder in the region."],
      ["limestone", "noun", "a light grey or white rock; over thousands of years, water makes caves in it", "Many old houses in the village are built of limestone."],
      ["mist", "noun", "a thin cloud of very small drops of water near the ground", "We couldn't see the bridge because of the morning mist."],
      ["spoil", "verb", "make something less good, beautiful or enjoyable", "Loud music can spoil a quiet evening on the beach."],
      ["depend on", "phrasal verb", "need someone or something in order to live, work or succeed", "Many small shops depend on visitors in the summer."],
      ["tourism", "noun", "the business of travel, hotels and trips for visitors", "Tourism brings jobs to small mountain towns."],
      ["crowd", "noun", "a large number of people in one place", "There was a huge crowd at the station on Friday evening."],
      ["accommodation", "noun (uncountable)", "a place to stay, such as a hotel, a hostel or a campsite", "Book your accommodation early if you travel in August."],
      ["itinerary", "noun", "a plan of a journey, with the places and the times", "Our itinerary includes two museums and a boat trip."],
      ["delay", "noun / verb", "a time when you have to wait longer than planned", "Heavy snow caused long delays at the airport."],
      ["luggage", "noun (uncountable)", "the bags and cases you take on a journey", "How much luggage can I take on the plane?"],
      ["souvenir", "noun", "a small thing you buy to remember a place", "I bought a fridge magnet as a souvenir of Edinburgh."],
      ["sightseeing", "noun", "visiting famous or interesting places as a tourist", "We spent two days sightseeing in Kyoto."],
      ["pack light", "phrase", "take only a few things with you on a trip", "If you pack light, it is easy to travel by train."],
    ],
    vn: "\"Luggage\" và \"accommodation\" là danh từ không đếm được: nói \"a lot of luggage\", không nói \"luggages\". \"Tourism\" là ngành du lịch, \"tourist\" là khách du lịch. Nói \"go sightseeing\", không nói \"go to sightseeing\".",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list. Change the form if you need to.",
        items: [
          "Our flight had a two-hour [[delay]], so we arrived after midnight.",
          "Please don't leave your [[luggage]] in the middle of the corridor.",
          "We found cheap [[accommodation]] in a youth hostel near the beach.",
          "The town [[depends on|depend on]] tourism: most families work in hotels and cafés.",
          "I always buy a small [[souvenir]] for my grandmother when I travel.",
          "The view was hidden by a thick [[mist]], so we couldn't see the mountains.",
        ],
      },
      {
        kind: "choice",
        title: "B. Travel collocations",
        instruction: "Choose the word that goes best with the words in the sentence.",
        items: [
          { q: "The ferry was ______ because of the strong wind.", options: ["cancelled", "deleted", "finished", "closed"], answer: 0 },
          { q: "If you ______ light, you won't need a big suitcase.", options: ["carry", "pack", "bring", "hold"], answer: 1 },
          { q: "Remember to ______ your tickets online before you go.", options: ["make", "do", "book", "keep"], answer: 2 },
          { q: "We went early in the morning to ______ the crowds.", options: ["prevent", "refuse", "stop", "avoid"], answer: 3 },
          { q: "Always check the weather ______ before you go walking in the hills.", options: ["forecast", "news", "report card", "list"], answer: 0 },
          { q: "Tourists should take their ______ home and keep the beach clean.", options: ["luggage", "rubbish", "souvenirs", "crowds"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Conditional sentences (types 1 and 2), unless and wish",
    notice:
      "Find these sentences in the blog. Which one is about a real possibility? Which one imagines a situation that is not true now? Which one shows that Chloe wants something to be different? If you get up early, you will see the whole valley turn gold. / If everyone took their rubbish home, the park would stay clean without extra workers. / I wish more visitors understood that a beautiful place can be spoiled very quickly.",
    rules: [
      ["Type 1: If + present simple, will / can / may + infinitive", "If you visit in spring or autumn, you will avoid the crowds and the summer heat.", "A real possibility now or in the future. Never use will in the if-clause."],
      ["Type 2: If + past simple, would / could + infinitive", "If everyone took their rubbish home, the park would stay clean without extra workers.", "An imagined or unlikely situation now or in the future. The past form does not mean past time."],
      ["If I were …, I would …", "If I were a first-time visitor, I would stay for at least three nights.", "In type 2, use were for every person. If I were you … is the usual way to give advice."],
      ["unless = if … not", "Unless people follow the rules, these caves will lose their colours within a few years.", "Unless people follow = If people don't follow. Do not add not after unless."],
      ["wish + past simple / could; wish + would", "I wish I could go back tomorrow!", "wish + past simple or could: a present situation you want to be different. wish + someone would: you want another person to change what they do."],
    ],
    signals: {
      head: ["Type 1", "Type 2", "wish"],
      rows: [
        ["real and possible", "imagined or unlikely", "not true now, but you want it"],
        ["If it rains, we'll stay inside.", "If I had a boat, I'd sail round the lake.", "I wish I lived near the sea."],
      ],
    },
    vn: "Tiếng Việt dùng \"nếu\" cho mọi loại câu điều kiện, nên học sinh hay viết \"If it will rain…\". Không dùng will sau if. Câu điều kiện loại 2 và wish dùng động từ lùi một thì (can → could, am → were) dù nói về hiện tại. Với \"unless\", không thêm \"not\".",
    trap: [
      { wrong: "If it will rain tomorrow, we will stay at the hostel.", right: "If it rains tomorrow, we will stay at the hostel.", why: "In type 1, use the present simple after if, not will." },
      { wrong: "Unless you don't book early, there will be no rooms left.", right: "Unless you book early, there will be no rooms left.", why: "Unless already means 'if not', so do not add don't." },
      { wrong: "I wish I can speak Japanese for my trip to Kyoto.", right: "I wish I could speak Japanese for my trip to Kyoto.", why: "After wish, move the verb one step back: can → could, am → were, have → had." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "If we ______ the early train, we'll arrive before lunch.", options: ["catch", "will catch", "caught", "would catch"], answer: 0 },
          { q: "If I ______ more money, I would travel round the world.", options: ["have", "had", "will have", "would have"], answer: 1 },
          { q: "You won't see the sunrise ______ you get up before six.", options: ["if", "when", "unless", "because"], answer: 2 },
          { q: "I wish my brother ______ stop playing games on the coach and look at the view.", options: ["will", "can", "is", "would"], answer: 3 },
          { q: "If I ______ you, I would book the hostel today.", options: ["am", "be", "were", "have been"], answer: 2 },
          { q: "What ______ you do if you lost your passport abroad?", options: ["will", "would", "do", "did"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Put the verb in the correct form",
        instruction: "Write the correct form of the verb in brackets.",
        items: [
          "If it (be) [[is]] sunny tomorrow, we will walk to the waterfall.",
          "If I (live) [[lived]] near the sea, I would swim every day.",
          "Unless you (take) [[take]] a map, you may get lost in the forest.",
          "I wish I (have) [[had]] a better camera for this trip.",
          "If you (not / hurry) [[don't hurry|do not hurry]], you will miss the boat.",
          "She (help) [[would help|'d help]] us if she knew the way.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same as the first one. Begin with the words in brackets.",
        items: [
          { q: "If you don't book a room early, you won't find one in July. (Unless …)", answer: "Unless you book a room early, you won't find one in July." },
          { q: "I can't swim, so I can't join the boat trip. (If …)", answer: "If I could swim, I could join the boat trip." },
          { q: "It's a pity I don't speak French. (I wish …)", answer: "I wish I spoke French." },
          { q: "My sister talks loudly on the bus, and I don't like it. (I wish my sister …)", answer: "I wish my sister wouldn't talk so loudly on the bus." },
          { q: "We don't have a car, so we have to take the coach. (If …)", answer: "If we had a car, we wouldn't have to take the coach." },
        ],
      },
    ],
  },

  listening: {
    title: "Planning the class trip",
    context: "You will hear a teacher, Ms Harper, and two Year 9 students, Leo and Mia, planning a two-day class trip to Glenmoor Falls.",
    speakers: {
      "Ms Harper": "female, British, Year 9 teacher, warm and organised",
      Leo: "male, British, Year 9 student, keen and practical",
      Mia: "female, Irish, Year 9 student, quick and friendly",
    },
    script: [
      ["Ms Harper", "Thanks for staying behind, you two. We need to plan the class trip to Glenmoor Falls. The head teacher has agreed to two days in June, so we have to choose our accommodation this week."],
      ["Leo", "I've found two options, Miss. There's a youth hostel near the waterfall. It costs twenty-five pounds a night, and breakfast is included. The other one is a campsite. It's cheaper, but if it rains, the tents will get wet."],
      ["Mia", "And it rains a lot in Glenmoor in June. If we stayed at the campsite, half the class would complain all night!"],
      ["Ms Harper", "Fair point. The hostel, then. Now, the itinerary. What should we do on the first day?"],
      ["Mia", "In the morning we could walk to the top of the falls. The path takes about two hours. Then, unless the river is too high, there's a boat trip in the afternoon."],
      ["Leo", "And on the second day we could go sightseeing in the old town. The mining museum is free for school groups."],
      ["Ms Harper", "Lovely. Transport is my biggest worry. Last year the coach broke down and we had a three-hour delay. I wish the school had its own bus!"],
      ["Leo", "What about the train? There's one at half past seven, and it gets in at ten."],
      ["Ms Harper", "Good idea. But the hostel is a twenty-minute walk from the station, so everyone will carry their own luggage. Tell the class to pack light: one small bag each."],
      ["Mia", "Can people buy souvenirs?"],
      ["Ms Harper", "Yes, but no more than ten pounds each, please. And remind everyone that the signed forms are due on Friday. Unless I get a form, that student can't come."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why does Mia prefer the hostel?", options: ["It is cheaper than the campsite.", "The weather is often wet in June.", "It is next to the train station."], answer: 1 },
          { q: "What happened on last year's trip?", options: ["The coach broke down.", "The train was cancelled.", "Some students got lost."], answer: 0 },
          { q: "How will the class probably travel to Glenmoor?", options: ["by coach", "by school bus", "by train"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the notes",
        instruction: "Listen again. Complete the notes with words from the conversation.",
        items: [
          "Youth hostel: [[twenty-five|25]] pounds a night, breakfast included",
          "Walk to the top of the falls: about [[two hours|2 hours]]",
          "Day 2: the [[mining museum]] is free for school groups",
          "Train leaves at half past [[seven|7]]",
          "Souvenirs: no more than [[ten pounds|10 pounds]] each",
        ],
      },
    ],
  },

  pron: {
    title: "-s endings: /s/, /z/ and /ɪz/",
    explain: [
      "After the voiceless sounds /p/, /t/, /k/, /f/ and /θ/, the -s ending is /s/: maps, trips, lakes, cliffs.",
      "After vowel sounds and the voiced sounds /b/, /d/, /g/, /v/, /l/, /m/, /n/, /ŋ/ and /r/, it is /z/: caves, hills, guides, rooms, valleys.",
      "After /s/, /z/, /ʃ/, /tʃ/ and /dʒ/ (and x, which sounds /ks/), the ending is /ɪz/ and adds a syllable: buses, beaches, bridges, boxes. Listen to the last sound, not the last letter: laughs ends in /f/, so it is /s/; times ends in /m/, so it is /z/.",
    ],
    drill: [
      "/s/: maps, trips, lakes, cliffs, tickets",
      "/z/: caves, hills, guides, rooms, valleys",
      "/ɪz/: buses, beaches, bridges, places, wishes",
      "The bus leaves at seven and crosses three bridges.",
      "Chloe likes lakes, but her brother loves beaches.",
      "The guide takes groups through the caves and changes the route when it rains.",
    ],
    vn: "Học sinh hay bỏ âm cuối -s, nên \"lakes\" nghe như \"lake\". Chỉ có /ɪz/ là thêm một âm tiết (bus-es, beach-es); /s/ và /z/ không thêm âm tiết. Đề thi hay gài từ như \"laughs\" (/s/), \"times\" (/z/) hay \"changes\" (/ɪz/): hãy nhìn âm cuối, không nhìn chữ cái.",
    practice: [
      {
        kind: "choice",
        title: "A. Exam practice: -s endings",
        instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
        items: [
          { q: "", options: ["map^^s^^", "trip^^s^^", "cave^^s^^", "lake^^s^^"], answer: 2 },
          { q: "", options: ["bus^^es^^", "beach^^es^^", "bridg^^es^^", "hill^^s^^"], answer: 3 },
          { q: "", options: ["cliff^^s^^", "guide^^s^^", "room^^s^^", "valley^^s^^"], answer: 0 },
          { q: "", options: ["laugh^^s^^", "stop^^s^^", "plan^^s^^", "book^^s^^"], answer: 2 },
          { q: "", options: ["chang^^es^^", "plac^^es^^", "wish^^es^^", "tim^^es^^"], answer: 3 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Which sound?",
        instruction: "Write /s/, /z/ or /ɪz/ for the ending of each word. Then say the words aloud.",
        items: [
          "souvenirs → [[/z/|z]]",
          "tickets → [[/s/|s]]",
          "coaches → [[/ɪz/|ɪz|iz]]",
          "forests → [[/s/|s]]",
          "rivers → [[/z/|z]]",
          "prizes → [[/ɪz/|ɪz|iz]]",
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you like travelling? Why or why not?",
      "Where did you go on your last holiday?",
      "Do you prefer the countryside or the city for a holiday?",
      "What do you always take with you on a trip?",
    ],
    card: {
      cue: "Talk for one minute about a natural place you would like to visit.",
      points: ["where it is and what it is like", "who you would go with and what you would do there", "what problems you might have on the trip"],
      explain: "and explain why you would like to visit this place.",
    },
    notes: [
      "place: the fjords in Norway; deep blue water, high cliffs",
      "with: my parents and my cousin Sam",
      "do: boat trip, walk up to a viewpoint, photos",
      "problems: expensive, often rains; warm clothes and raincoats",
      "why: love quiet places; winter = northern lights?",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd love to visit the fjords in Norway. A fjord is a long, narrow piece of sea between very high cliffs, and the water is a deep blue colour. If I went there, I would go with my parents and my cousin Sam. We would take a boat trip along a fjord and walk up to a high viewpoint to take photos. Of course, there might be some problems. Norway is quite expensive, and it often rains, so we would need warm clothes and good raincoats. The main reason I want to go is that I love quiet places with amazing views. If we travel in winter, we might even see the northern lights. I really wish I could go next year!",
    },
    part3: [
      "Why do people enjoy visiting natural wonders?",
      "How can tourists damage beautiful places?",
      "Should famous places limit the number of visitors? Why or why not?",
    ],
    phrases: [
      "If I went there, I would …",
      "If we travel in …, we might …",
      "I really wish I could …",
      "The main reason I want to go is that …",
      "One problem might be that …",
      "Unless we …, we will …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email with travel advice",
        task: 2,
        prompt:
          "Your English friend Jack is going to visit Lake Arden National Park with his family next month. Write an email to Jack. Tell him the best time to go, what he should do there and what he should take.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "React to his news", develop: ["Great news that you're visiting …!", "I went there last …"] },
          { role: "When to go", idea: "Best time and one tip", develop: ["If you can, go …", "If I were you, I would …"] },
          { role: "What to do", idea: "Two places or activities", develop: ["Don't miss …, but …", "Unless you book, you might …"] },
          { role: "What to take and close", idea: "Packing advice; a wish; sign off", develop: ["Pack light, but take …", "I wish I could come with you!"] },
        ],
        model:
          "Hi Jack,\n\nGreat news that you're visiting Lake Arden! I went there last spring, and I loved it.\n\nIf you can, go in the second half of the month. The weather is usually drier then, and there are fewer crowds. If I were you, I would get up early on the first morning, because the mist over the lake looks amazing at sunrise.\n\nDon't miss the Kestrel Caves, but book your tickets online first. Unless you book, you might not get in. You should also try the boat tour if the weather is good.\n\nPack light, but take a raincoat and comfortable shoes. I wish I could come with you!\n\nBest wishes,\nEmma",
        trap: "Do not write \"If you will go in spring, you will …\". After if, use the present simple: If you go in spring, you will see …",
      },
      {
        label: "Writing B · Paragraph: a natural wonder",
        task: 2,
        prompt:
          "Write a paragraph about a natural wonder anywhere in the world that you would like to visit. Say what it is like, what you would do there and how visitors can help to protect it.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Name the place", develop: ["The natural wonder I would most like to visit is …"] },
          { role: "Description", idea: "Size, colours, what makes it special", develop: ["It is a huge …", "its rocks change colour …"] },
          { role: "What you would do", idea: "Type 2 conditional", develop: ["If I went there, I would …", "I would also like to …, although …"] },
          { role: "Protection and ending", idea: "A problem, a solution, a wish", develop: ["If every visitor …, the area would …", "I wish all tourists understood that …"] },
        ],
        model:
          "The natural wonder I would most like to visit is the Grand Canyon in the USA. It is a huge valley, more than four hundred kilometres long, and its rocks change colour from red to orange when the sun goes down. If I went there, I would walk along the edge in the early morning and watch the light on the cliffs. I would also like to take a short helicopter ride, although it is quite expensive. However, millions of people visit every year, so the canyon needs protection. If every visitor stayed on the paths and took their rubbish home, the area would stay clean and safe. I wish all tourists understood that a natural wonder can be spoiled very quickly.",
        trap: "In type 2, the if-clause uses the past simple and the main clause uses would: If every visitor stayed …, the area would stay … Do not write \"If every visitor stays …, the area would stay …\".",
      },
    ],
  },

  study: {
    grammar: [
      ["Type 1 conditional: a real possibility", "If you get up early, you will see the whole valley turn gold", "if + present simple, will + infinitive"],
      ["Type 2 conditional: an imagined situation", "If everyone took their rubbish home, the park would stay clean without extra workers", "if + past simple, would + infinitive"],
      ["unless = if … not", "Unless people follow the rules, these caves will lose their colours within a few years", "no not after unless"],
      ["wish + could: a wish about now or the future", "I wish I could go back tomorrow", "can → could after wish"],
    ],
    vocab: [
      ["natural wonder", "an amazing place made by nature"],
      ["accommodation", "a place to stay"],
      ["itinerary", "a plan of a journey"],
      ["delay", "a time when you wait longer than planned"],
      ["spoil", "make something less good or beautiful"],
      ["pack light", "take only a few things on a trip"],
    ],
    phrases: ["book tickets online", "go sightseeing", "pack light", "a three-hour delay", "avoid the crowds", "check the weather forecast", "depend on tourism", "take your rubbish home"],
    sentences: ["Of course, the trip was not perfect.", "Lake Arden is becoming more popular every year.", "Pack a raincoat and comfortable shoes, and check the weather forecast before you leave."],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        { q: "", options: ["hostel^^s^^", "ticket^^s^^", "guide^^s^^", "river^^s^^"], answer: 1, why: "'Tickets' ends in the voiceless sound /t/, so -s is /s/. The other words end in voiced sounds, so -s is /z/." },
        { q: "", options: ["coach^^es^^", "box^^es^^", "lak^^es^^", "bridg^^es^^"], answer: 2, why: "In 'lakes' the e is silent and -s comes after /k/, so it is /s/. In the others -es is /ɪz/ after /tʃ/, /ks/ and /dʒ/." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        { q: "If it ______ tomorrow, the boat tours will be cancelled.", options: ["will rain", "rains", "rained", "would rain"], answer: 1, why: "Type 1 conditional: if + present simple, then will + infinitive. Do not use will after if." },
        { q: "If I ______ a car, I would drive to the coast every weekend.", options: ["have", "will have", "had", "am having"], answer: 2, why: "'I would drive' shows type 2, an imagined situation, so the if-clause needs the past simple: had." },
        { q: "You can't enter the caves ______ you have booked a ticket.", options: ["unless", "if", "when", "although"], answer: 0, why: "'Unless' means 'if not': you can't enter if you have not booked. 'If' and 'when' give the opposite meaning." },
        { q: "We had to wait at the airport for five hours because of a long ______.", options: ["luggage", "souvenir", "itinerary", "delay"], answer: 3, why: "A delay is a time when you wait longer than planned, so it fits 'wait … because of'." },
        { q: "Leo: \"If I were you, I'd take a raincoat. It might rain.\" – Mia: \"______\"", options: ["Yes, I'd love to.", "You're welcome.", "That's good advice. Thanks!", "No, it doesn't matter."], answer: 2, why: "Leo gives advice, so Mia thanks him for it. 'You're welcome' answers thanks, and 'I'd love to' answers an invitation." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "We don't have enough time, so we can't visit the waterfall.",
          options: ["If we have enough time, we can visit the waterfall.", "If we didn't have enough time, we couldn't visit the waterfall.", "Unless we have enough time, we can visit the waterfall.", "If we had enough time, we could visit the waterfall."],
          answer: 3,
          why: "The situation is not true now, so use type 2 and change the negative to positive: don't have → had, can't → could.",
        },
        {
          q: "It's a pity I can't speak Spanish on this trip.",
          options: ["I wish I could speak Spanish on this trip.", "I wish I can speak Spanish on this trip.", "I wish I couldn't speak Spanish on this trip.", "I'm happy that I can speak Spanish on this trip."],
          answer: 0,
          why: "'It's a pity' becomes 'I wish'. After wish, can becomes could, and the wish is positive: I wish I could …",
        },
        {
          q: "If you don't follow the path, you will get lost.",
          options: ["Unless you don't follow the path, you will get lost.", "Unless you follow the path, you will get lost.", "If you follow the path, you will get lost.", "Unless you follow the path, you won't get lost."],
          answer: 1,
          why: "Unless = if … not, so 'if you don't follow' becomes 'unless you follow'. Do not add a second not.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "STAY ON THE PATHS. DO NOT TOUCH THE CAVE WALLS.",
          options: ["Visitors can touch the walls if they stay on the paths.", "The paths are closed, so visitors should hold the walls for support.", "Visitors must keep to the paths and keep their hands off the walls.", "Visitors may leave the paths to look at the walls more closely."],
          answer: 2,
          why: "'Stay on' means keep to, and 'do not touch' means keep your hands off. The other answers allow something the sign forbids.",
        },
        {
          q: "NOTICE: \"Boat tours may be cancelled without warning in bad weather. Full refunds will be given.\"",
          options: ["Tours run in all weather, and no money is returned.", "You must tell the office before you cancel a tour in bad weather.", "If you cancel your tour, you will get half your money back.", "If the weather is bad, the tour may not run, but you will get all your money back."],
          answer: 3,
          why: "'May be cancelled' means the tour might not run, and a 'full refund' means you get all your money back.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice E: Notice completion",
      instruction: "Read the notice and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Lake Arden National Park: information for visitors",
        paras: [
          "From 1 March, all visitors to the Kestrel Caves must book a ticket online at least 24 hours (13) ______ advance. Tickets cannot be bought at the entrance.",
          "Cave tours leave every hour (14) ______ 9 a.m. and 4 p.m. Please arrive fifteen minutes early and leave large bags in the lockers near the car park.",
          "The lake is home to rare birds, so please do not feed them, and (15) ______ care on the wet rocks by the water.",
          "If you lose something during your visit, please (16) ______ in touch with the information centre next to the main gate.",
        ],
      },
      items: [
        { q: "", options: ["in", "on", "at", "by"], answer: 0, why: "The fixed phrase is 'in advance', which means before the time." },
        { q: "", options: ["from", "between", "since", "during"], answer: 1, why: "'Between … and …' gives the start and end times. 'From' would need 'to', not 'and'." },
        { q: "", options: ["take", "make", "do", "have"], answer: 0, why: "The collocation is 'take care', which means be careful." },
        { q: "", options: ["put", "make", "take", "get"], answer: 3, why: "'Get in touch with' means contact someone." },
      ],
    },
  ],

  vnTip: "Với câu hỏi chọn câu gần nghĩa nhất về câu điều kiện và wish, hãy kiểm tra hai điều: câu gốc nói về sự thật hiện tại hay khả năng có thật; và nghĩa khẳng định/phủ định đã được đảo đúng chưa (I don't have a car → If I had a car; I can't swim → I wish I could swim). Phương án giữ nguyên \"not\" sau \"unless\" luôn sai.",
};
