/** B1 Unit 8, "Places to visit". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B1_08: CourseUnit = {
  level: "B1",
  no: 8,
  code: "B1-08",
  title: "Places to visit",
  theme: "Travel and tourism",
  topic: "places",
  ielts: "B1 Preliminary Reading Part 3 and Listening Parts 3–4; Speaking: interview and a photograph; Writing: a Part 1 email and a Part 2 story",
  goals: [
    "read a travel blog and find details about places, prices and times",
    "use defining relative clauses with who, which, that, where and whose",
    "understand two friends planning a weekend trip",
    "link words together in fast speech",
    "describe a travel photograph for about one minute in B1 Preliminary Speaking Part 2",
    "write a B1 Preliminary email to plan a trip and a story",
  ],

  warmup: {
    intro: "Work with a partner. Think of the best trip you have ever taken.",
    questions: [
      "Where did you go, and who did you go with?",
      "What is one place in your country that every visitor should see? Why?",
      "Do you prefer busy places with lots to do or quiet places where you can relax?",
    ],
  },

  reading: {
    title: "Three slow days in Whitby",
    lead: "Travel blogger Natalie was tired of crowded holiday towns. This summer, she took the early train north to a town that many travellers still miss.",
    paras: [
      "Everyone I know has been to Brighton or Newquay, so this summer I wanted a beach town that wasn't full of tour groups. A friend who grew up nearby told me about Whitby, a quiet fishing town on the Yorkshire coast. I took the early train from London, and by the afternoon I was sitting by the sea with a cup of hot tea.",
      "I stayed at Little Wave, a family guesthouse which is just two streets from the beach. My room cost £70 a night, and breakfast was included. The owner, Mrs Thornton, is a woman who seems to know everybody in town. On my first evening, she drew me a map of the places that only local people know about.",
      "On day two, I hired a bike and rode north along the coast road. The views were amazing: green hills on one side and bright blue water on the other. My favourite stop was a windy bay where you can walk along the cliffs above the sea. Go early in the morning, because by eleven o'clock the sun can be very strong and there is almost no shade.",
      "That afternoon, I took a small boat to a beach which has the most beautiful cliffs I have ever seen. The trip cost £15, and a boatman whose family has fished here for generations showed us where to watch the seals. If you go, take your own water and snacks. The few stalls on the beach are expensive.",
      "Whitby is also a great place for people who love seafood. Every evening, I ate at a harbour restaurant where you choose your fish, crab or shellfish from a bucket and the cook prepares it in front of you. Dinner for two people was about £50. The grilled scallops with spring onion were the best thing I ate all week.",
      "Is there anything I didn't like? The town has started to change. New hotels are going up along the beach, and some of the old fishing areas have become building sites. My advice? Visit soon, travel slowly, and choose places that are run by local families. That way, your money stays in the town that you came to enjoy.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "B1 Preliminary Reading Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Why did Natalie choose Whitby?", options: ["She wanted somewhere less crowded.", "It was the cheapest place to fly to.", "Her family lives there.", "She had been there as a child."], answer: 0 },
          { q: "What did Mrs Thornton do on the first evening?", options: ["She cooked dinner for the writer.", "She drew a map of local places.", "She took the writer to the beach.", "She lent the writer a bike."], answer: 1 },
          { q: "Why does the writer advise going to the bay early?", options: ["The bay gets crowded with tour groups.", "The sun is very strong later and there is little shade.", "The coast road closes at eleven.", "The seals leave in the afternoon."], answer: 1 },
          { q: "What does the writer say about the boat trip?", options: ["It was too expensive.", "You should take your own food and drink.", "The boatman was new to the job.", "There were no seals that day."], answer: 1 },
          { q: "What is the writer's advice at the end?", options: ["Stay in the new hotels by the beach.", "Visit in winter, when it is quiet.", "Use businesses that local families run.", "Travel by car to see more places."], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "Reading skills: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "The writer travelled to Whitby by plane.", answer: "FALSE" },
          { q: "Breakfast was included in the price of the room.", answer: "TRUE" },
          { q: "The writer had ridden a bike along the coast many times before this trip.", answer: "NOT GIVEN" },
          { q: "The boatman's family has fished in the area for a long time.", answer: "TRUE" },
          { q: "The stalls on the beach sell cheap food and drinks.", answer: "FALSE" },
        ],
      },
      {
        kind: "headings",
        title: "Reading skills: Matching headings",
        instruction: "Choose the correct heading for paragraphs C, D and E from the list of headings. There are more headings than paragraphs.",
        headings: [
          "A boat trip to clear water",
          "Too hot to go out",
          "Fresh from the sea",
          "A ride along the coast",
          "Where to buy souvenirs",
          "A friendly place to stay",
        ],
        items: [
          { para: "Paragraph C", answer: 3 },
          { para: "Paragraph D", answer: 0 },
          { para: "Paragraph E", answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "The writer travelled from London on the [[early train]].",
          "Little Wave guesthouse is two streets from the [[beach]].",
          "A room at the guesthouse cost [[£70|70]] a night.",
          "The writer's favourite stop on the coast road was a [[windy bay]].",
          "At the harbour restaurant, customers choose their seafood from a [[bucket]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["coastal", "adj", "near the sea", "Liverpool is a busy coastal city."],
      ["tour group", "noun", "a group of tourists who travel together, often with a guide", "A big tour group arrived, and the museum suddenly got very noisy."],
      ["guesthouse", "noun", "a small, cheap hotel, often run by a family", "We stayed in a guesthouse near the old town."],
      ["book", "verb", "arrange to have a room, ticket or table at a future time", "You should book your train ticket early before Christmas."],
      ["hire", "verb", "pay to use something for a short time", "We hired bicycles and rode around the lake."],
      ["view", "noun", "what you can see from a place", "Our room had a view of the mountains."],
      ["cliff", "noun", "a high, steep side of rock, often next to the sea", "Don't walk too close to the edge of the cliff."],
      ["shade", "noun", "an area that the sun does not reach", "Let's sit in the shade of that big tree."],
      ["stall", "noun", "a small table or shop in a market or on the street", "She bought a sandwich from a stall outside the station."],
      ["local", "adj", "from or in the area where you are", "Try the local food. It's cheaper and tastier."],
      ["crowded", "adj", "full of people", "The market is very crowded on Sunday mornings."],
      ["sightseeing", "noun", "visiting famous or interesting places as a tourist", "We did some sightseeing in the morning and rested in the afternoon."],
    ],
    vn: "\"book\" ở đây là động từ \"đặt trước\" (book a room, book a ticket), không phải \"quyển sách\". \"view\" là cảnh nhìn từ một chỗ (a room with a sea view); \"scenery\" là phong cảnh nói chung và không đếm được: nói \"beautiful scenery\", không nói \"sceneries\".",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "We [[hired]] bicycles and rode around the old town.",
          "It was so hot that we sat in the [[shade]] and drank lemonade.",
          "From the top of the hill, there is a wonderful [[view]] of the valley.",
          "The train station was so [[crowded]] before Christmas that we could hardly move.",
          "Remember to [[book]] the hotel early, because it's a holiday weekend.",
          "We didn't go to a restaurant. We ate at a small [[stall]] in the night market.",
        ],
      },
    ],
  },

  grammar: {
    title: "Defining relative clauses: who, which, that, where, whose",
    notice: "Find these phrases in the text. Does each one tell us about a person, a thing or a place? A friend who grew up nearby / a family guesthouse which is just two streets from the beach / a windy bay where you can walk along the cliffs / a boatman whose family has fished here for generations",
    rules: [
      ["who / that for people", "A friend who grew up nearby told me about Whitby.", "The clause tells us which person we mean. who is more common than that for people."],
      ["which / that for things", "a beach which has the most beautiful cliffs I have ever seen", "The clause tells us which thing we mean. that is more common in speech."],
      ["where for places", "a harbour restaurant where you choose your fish", "where = in / at that place. The clause has its own subject (you choose)."],
      ["whose for possession", "a boatman whose family has fished here for generations", "whose = his / her / their. It connects a person to something that belongs to them."],
      ["Leaving out the pronoun", "Everyone I know has been to Brighton or Newquay", "When who / which / that is the OBJECT of the clause, you can leave it out: everyone (that) I know."],
    ],
    signals: {
      head: ["Pronoun", "Use for", "Example"],
      rows: [
        ["who", "people", "a woman who seems to know everybody"],
        ["which", "things", "a guesthouse which is near the beach"],
        ["that", "people or things", "places that only local people know about"],
        ["where", "places", "a bay where you can walk along the cliffs"],
        ["whose", "possession", "a boatman whose family fishes here"],
      ],
    },
    vn: "Tiếng Việt hay dùng \"mà\" hoặc không dùng từ nối (\"người bạn lớn lên ở đó\"), nên người học hay viết \"I have a friend lives in Huế\". Khi đại từ quan hệ làm chủ ngữ của mệnh đề, không được bỏ nó: a friend who lives in Huế.",
    trap: [
      { wrong: "I have a friend lives in Harrogate.", right: "I have a friend who lives in Harrogate.", why: "When the relative pronoun is the subject of the clause, you cannot leave it out." },
      { wrong: "She's the guide which showed us the caves.", right: "She's the guide who showed us the caves.", why: "Use who or that for people, not which." },
      { wrong: "Bath is a town which many tourists visit it every year.", right: "Bath is a town which many tourists visit every year.", why: "which already means \"it\", so do not add it again." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct word",
        instruction: "Choose the best answer.",
        items: [
          { q: "The man ___ sells ice cream on the beach is very friendly.", options: ["who", "which", "where"], answer: 0 },
          { q: "This is the café ___ we met for the first time.", options: ["which", "where", "who"], answer: 1 },
          { q: "I lost the camera ___ my father gave me.", options: ["who", "where", "that"], answer: 2 },
          { q: "She's the girl ___ brother works as a tour guide.", options: ["who", "whose", "which"], answer: 1 },
          { q: "Harrogate is a city ___ is famous for its flowers.", options: ["where", "who", "which"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. who, which, where or whose?",
        instruction: "Complete each sentence with who, which, where or whose. Sometimes that is also correct.",
        items: [
          "A tour guide is a person [[who|that]] shows visitors around a place.",
          "Is this the hotel [[where]] you stayed last year?",
          "The train [[which|that]] leaves at 8 p.m. arrives in York the next morning.",
          "I met a woman [[whose]] daughter is in my class.",
          "We found a small restaurant [[where]] the owner cooks everything herself.",
        ],
      },
      {
        kind: "open",
        title: "C. Join the sentences",
        instruction: "Join the two sentences with who, which, where or whose.",
        items: [
          { q: "We stayed in a homestay. It had a garden full of flowers.", answer: "We stayed in a homestay which (that) had a garden full of flowers." },
          { q: "I know a man. He makes boats by hand.", answer: "I know a man who (that) makes boats by hand." },
          { q: "That's the market. My mum buys fish there.", answer: "That's the market where my mum buys fish." },
          { q: "I talked to a boy. His uncle owns the guesthouse.", answer: "I talked to a boy whose uncle owns the guesthouse." },
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "The beach which we swam was very clean.", answer: "The beach where we swam was very clean." },
          { q: "I want to visit a country has snow in winter.", answer: "I want to visit a country which (that) has snow in winter." },
          { q: "The tour guide who we met him yesterday was very funny.", answer: "The tour guide who we met yesterday was very funny." },
        ],
      },
    ],
  },

  listening: {
    title: "Planning a weekend away",
    context: "You will hear two friends, Holly and Ben, planning a weekend trip from London to the Wye Valley.",
    speakers: {
      "Holly": "female, office worker in her twenties, organised and cheerful",
      Ben: "male, Australian, English teacher in London, relaxed",
    },
    script: [
      ["Holly", "So, Ben, are we still going away next weekend?"],
      ["Ben", "Definitely. I really need to get out of the city. Where were you thinking?"],
      ["Holly", "What about the Wye Valley? It's only about three hours by bus, and there's lots to do."],
      ["Ben", "Sounds good. But isn't it really crowded at weekends?"],
      ["Holly", "Some parts are. The boat trips get busy, especially in the afternoon. So I think we should take the first boat on Saturday, at seven o'clock."],
      ["Ben", "Seven? That's early!"],
      ["Holly", "I know, but the river's beautiful in the morning, and it's cooler. Trust me."],
      ["Ben", "OK, OK. And where are we going to stay?"],
      ["Holly", "I found a homestay that has free bikes for guests. It's run by a family who also keeps sheep, so the rooms look out over the fields. It's eighty pounds a night for a room with two beds."],
      ["Ben", "That's not bad at all. Should we book it now?"],
      ["Holly", "Yeah, I'll do it tonight. They've only got three rooms."],
      ["Ben", "And what about sightseeing? I don't want to spend the whole weekend in a boat."],
      ["Holly", "Ha! No. On Saturday afternoon, we could cycle to a cave which my cousin told me about. It isn't in the guidebooks, so it's really quiet."],
      ["Ben", "Perfect. Is there a viewpoint somewhere? I'd love to take some photos."],
      ["Holly", "There's a hill with about five hundred steps. From the top, you can see the whole valley."],
      ["Ben", "Five hundred steps! I'd better start training."],
      ["Holly", "You'll be fine. Oh, and we have to try the local trout. It's the dish that the valley is famous for."],
      ["Ben", "Trout? Hmm, I'll try anything once. So, how are we getting there?"],
      ["Holly", "There's a bus at half past five on Friday evening. We can go straight after work and sleep at the homestay."],
      ["Ben", "Great. Then we'll be ready for that seven o'clock boat."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "B1 Preliminary Listening Part 4: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Why does Ben want to go away?", options: ["He wants to leave the city for a while.", "He has never seen the Wye Valley.", "His cousin lives there."], answer: 0 },
          { q: "How does Ben feel about the seven o'clock boat at first?", options: ["He thinks it is too early.", "He thinks it is too expensive.", "He thinks it will be crowded."], answer: 0 },
          { q: "Why does Holly want to take the first boat?", options: ["It is cheaper.", "It is quieter and cooler.", "The later boats are full."], answer: 1 },
          { q: "Why will Holly book the homestay tonight?", options: ["The price will go up tomorrow.", "It has only a few rooms.", "Ben asked her to do it."], answer: 1 },
          { q: "Why is the cave a good place to visit?", options: ["It isn't in the guidebooks, so it's quiet.", "Ben has seen photos of it.", "It is next to the homestay."], answer: 0 },
          { q: "When will they travel to the Wye Valley?", options: ["early on Saturday morning", "on Sunday", "on Friday after work"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B1 Preliminary Listening Part 3: Gap fill",
        instruction: "For each question, write the correct answer in the gap. Write one or two words or a number or a date or a time.",
        items: [
          "Journey by bus: about [[3|three]] hours",
          "Homestay: run by a family who also keeps [[sheep]]",
          "Price: £[[80|eighty]] a night for a room with two beds",
          "Number of rooms at the homestay: [[3|three]]",
          "Saturday afternoon: cycle to a [[cave]]",
          "Hill with a view: about [[500|five hundred]] steps",
        ],
      },
    ],
  },

  pron: {
    title: "Linking in fast speech",
    explain: [
      "In fast speech, English speakers don't stop between words. When one word ends in a consonant sound and the next word starts with a vowel sound, the two words join: an_island sounds like \"a-nisland\".",
      "When one word ends with the same consonant sound that the next word starts with, say the sound only once, but make it a little longer: the night_train, next_to.",
      "In this book, _ shows where two words join. Linking makes you sound natural, and it helps you hear words that seem to disappear in listening tests.",
    ],
    drill: [
      "I stayed_in_a small guesthouse.",
      "We hired_a bike_and rode_along the coast.",
      "Get_up early and book_a boat.",
      "It's_a place_I'd love to visit_again.",
      "We took the night_train.",
      "The bus_stop_is next_to the market.",
    ],
    vn: "Người Việt quen nói từng từ tách rời và hay bỏ âm cuối, nên \"hired a\" nghe thành \"hai a\". Hãy giữ âm cuối và nối nó sang nguyên âm của từ sau: hired_a nghe như \"hai-ơ-đơ\".",
    practice: [
      {
        kind: "choice",
        title: "Which words link?",
        instruction: "Say each sentence aloud. Choose the two words that join together (consonant sound + vowel sound).",
        items: [
          { q: "We stayed in a hotel.", options: ["stayed in", "We stayed", "a hotel"], answer: 0 },
          { q: "Turn left at the bank.", options: ["Turn left", "left at", "the bank"], answer: 1 },
          { q: "It's a long way.", options: ["a long", "long way", "It's a"], answer: 2 },
          { q: "She took a photo of the lake.", options: ["took a", "a photo", "the lake"], answer: 0 },
          { q: "The museum opens at nine.", options: ["The museum", "museum opens", "at nine"], answer: 1 },
          { q: "Let's book a table.", options: ["a table", "Let's book", "book a"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    exam: "B1 Preliminary",
    part1: [
      "What's your name? Where do you live?",
      "Do you like travelling? Why or why not?",
      "How often do you go on holiday?",
      "Do you prefer to travel alone or with other people? Why?",
      "What is a popular place for tourists in your town?",
    ],
    pictures: [
      "Two young people with big rucksacks are standing at a busy railway station, looking up at a timetable board. One of them is holding a paper map.",
      "A family is having a picnic on a hill with a view of the sea. The children are eating sandwiches, and a dog is lying on the blanket next to them.",
    ],
    longTurn: {
      task: "Now, I'd like each of you to talk on your own about something. I'm going to give each of you a photograph and I'd like you to talk about it.",
      question: "Tell us what you can see in your photograph.",
      partner: "",
    },
    collab: {
      task: "Some friends are planning a weekend away together. Here are some places they could go.",
      question: "Talk together about what they could do in each place.",
      prompts: ["a big city", "a beach town", "a campsite in the mountains", "a farm stay in the countryside", "a theme park"],
      decide: "Which place would be the best for a group of friends?",
    },
    model: {
      band: "B1 Preliminary: a strong answer (Grade A)",
      text: "In my photograph, I can see two young people at a railway station. They're both carrying big rucksacks, so I think they're going on a long trip, maybe a walking holiday.\n\nThey're looking up at the timetable board. The girl is holding a paper map, and the boy looks a bit worried. Perhaps their train is late, or perhaps they can't find the right platform. Behind them, there are lots of other people, so it must be a busy time of day.\n\nI'd like to travel like this one day. It looks exciting.",
    },
    part4: [
      "Why do people enjoy visiting new places?",
      "What are the good and bad effects of tourism on a small town?",
      "Do you think people will travel more or less in the future? Why?",
      "Is it better to plan a holiday carefully or just go? Why?",
    ],
    phrases: [
      "I can see two … who …",
      "so I think they're …",
      "Perhaps …, or perhaps …",
      "It must be …",
      "Behind them, there are …",
      "I'd like to … one day.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · B1 Preliminary Part 1 (email)",
        task: 2,
        prompt: "Read this email from your English-speaking friend Kevin and the notes you have made.\n\nFrom: Kevin\n\nHi! Have you thought about our trip in the summer holiday? (1)\n\nWhere should we go? (2)\n\nHow will we get there, and where can we stay? (3)\n\nWhat can we do there? (4)\n\nKevin",
        notes: ["Yes!", "Suggest …", "Explain", "Give two ideas"],
        instruction: "Write your email to Kevin using all the notes.",
        target: "Write about 100 words.",
        plan: [
          {
            role: "Opening",
            idea: "Answer note 1",
            develop: ["Yes, I've been thinking about it!"],
          },
          {
            role: "Note 2",
            idea: "Suggest a place, with a relative clause",
            develop: ["How about …? It's a … which …"],
          },
          {
            role: "Note 3",
            idea: "Travel and a place to stay",
            develop: ["We could take …", "My aunt knows a family who …"],
          },
          {
            role: "Note 4 and close",
            idea: "Two things to do; ask for an answer",
            develop: ["First, … Second, …", "Let me know by Friday."],
          },
        ],
        model: "Hi Kevin,\n\nYes, I've been thinking about it!\n\nHow about Grasmere? It's a village in the Lake District which is about four hours from London by train.\n\nWe could take the early train on Saturday morning. My aunt knows a family who runs a small guesthouse there, so we could stay with them. It's cheap, and breakfast is included.\n\nThere are two things I really want to do. First, we can hire bikes and ride round the lake. Second, there's a hill with an amazing view, so we could walk up and take some photos.\n\nWhat do you think? Let me know by Friday.\n\nSee you,\nFinn",
        trap: "Use relative clauses (which, who, where) to add information about places and people.",
      },
      {
        label: "Writing 2 · B1 Preliminary Part 2 (story)",
        task: 2,
        prompt: "Your English teacher has asked you to write a story.\n\nYour story must begin with this sentence:\n\nWhen we got off the bus, we realised that we were in the wrong town.\n\nWrite your story.",
        target: "Write about 100 words.",
        plan: [
          {
            role: "Beginning",
            idea: "Use the first sentence; where you wanted to go",
            develop: ["We were going to …, a town which …"],
          },
          {
            role: "Middle",
            idea: "What happened next; a person who helped",
            develop: ["A woman who … told us …"],
          },
          {
            role: "End",
            idea: "How it ended",
            develop: ["In the end, …", "It was the best mistake …"],
          },
        ],
        model: "When we got off the bus, we realised that we were in the wrong town. My sister and I wanted to go to Keswick, a town which is famous for its lake, but we had taken the wrong bus.\n\nIt was getting dark, and the next bus wasn't until the morning. Then an old woman who was walking her dog stopped and asked if we were lost. She took us to a little café where her son worked, and he cooked us the best fish and chips I've ever had.\n\nIn the end, we stayed the night at a guesthouse nearby. It was the best mistake we ever made.",
      },
    ],
  },

  study: {
    grammar: [
      ["who for people", "A friend who grew up nearby told me about Whitby", "who + verb: tells us which person"],
      ["which for things", "a beach which has the most beautiful cliffs I have ever seen", "which / that + verb: tells us which thing"],
      ["where for places", "a harbour restaurant where you choose your fish", "where + subject + verb: what happens in that place"],
      ["whose for possession", "a boatman whose family has fished here for generations", "whose + noun: something that belongs to the person"],
    ],
    vocab: [
      ["coastal", "near the sea"],
      ["guesthouse", "a small hotel, often run by a family"],
      ["hire", "pay to use something for a short time"],
      ["shade", "an area the sun does not reach"],
      ["stall", "a small shop in a market or on the street"],
      ["crowded", "full of people"],
    ],
    phrases: [
      "a quiet coastal city",
      "breakfast was included",
      "hired a bike",
      "the views were amazing",
      "the most beautiful cliffs I have ever seen",
      "run by local families",
      "in front of you",
      "the dish that the valley is famous for",
    ],
    sentences: [
      "Visit soon, travel slowly, and choose places that are run by local families.",
      "My room cost £70 a night, and breakfast was included.",
      "My aunt knows a family who runs a small guesthouse there, so we could stay with them.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "The man [[who|that]] owns this café is my uncle.",
        "Snowdonia is a town [[where]] you can see mountains from every street.",
        "We [[hired|rented]] a boat for two hours and explored the bay.",
        "Is this the bag [[which|that]] you bought in Bath?",
        "I have a friend [[whose]] parents run a guesthouse in York.",
        "The beach was so [[crowded]] that we couldn't find a place to sit.",
      ],
    },
  ],

  vnTip: "Khi tả một nơi trong Speaking Part 2, hãy dùng ít nhất 3 mệnh đề quan hệ: a place where…, a person who…, something that… Ghi âm phần nói 2 phút, rồi nghe lại xem bạn có nối âm và giữ âm cuối không.",
};
