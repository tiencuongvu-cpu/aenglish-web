/** B1 Unit 8, "Places to visit". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B1_08: CourseUnit = {
  level: "B1",
  no: 8,
  code: "B1-08",
  title: "Places to visit",
  theme: "Travel and tourism",
  topic: "places",
  ielts: "Speaking Part 2: describe a place you have visited",
  goals: [
    "read a travel blog and find details about places, prices and times",
    "use defining relative clauses with who, which, that, where and whose",
    "understand two friends planning a weekend trip",
    "link words together in fast speech",
    "describe a place you have visited for one to two minutes in IELTS Speaking Part 2",
    "write an email to plan a trip and a short opinion essay about tourism",
  ],

  warmup: {
    intro: "Work with a partner. Think of the best trip you have ever taken.",
    questions: [
      "Where did you go, and who did you go with?",
      "What is one place in Vietnam that every visitor should see? Why?",
      "Do you prefer busy places with lots to do or quiet places where you can relax?",
    ],
  },

  reading: {
    title: "Three slow days in Quy Nhơn",
    lead: "Travel blogger Natalie was tired of crowded holiday towns. This summer, she took the night train south to a city that many travellers still miss.",
    paras: [
      "Everyone I know has been to Đà Nẵng or Nha Trang, so this summer I wanted a beach town that wasn't full of tour groups. A friend who grew up nearby told me about Quy Nhơn, a quiet coastal city in central Vietnam. I took the night train from Hà Nội, and the next afternoon I was sitting by the sea with a glass of fresh coconut juice.",
      "I stayed at Sóng Nhỏ, a family guesthouse which is just two streets from the beach. My room cost 350,000 đồng a night, and breakfast was included. The owner, Mrs Thornton, is a woman who seems to know everybody in town. On my first evening, she drew me a map of the places that only local people know about.",
      "On day two, I hired a motorbike and rode north along the coast road. The views were amazing: green hills on one side and bright blue water on the other. My favourite stop was a windy bay where you can walk along the cliffs above the sea. Go early in the morning, because by eleven o'clock the sun is very strong and there is almost no shade.",
      "That afternoon, I took a small boat to a beach which has the clearest water I have ever seen. The trip cost 150,000 đồng, and a boatman whose family has fished here for generations showed us where to swim with the fish. If you go, take your own water and snacks. The few stalls on the beach are expensive.",
      "Quy Nhơn is also a great place for people who love seafood. Every evening, I ate at a street restaurant where you choose your fish, crab or shellfish from a bucket and the cook prepares it in front of you. Dinner for two people was about 300,000 đồng. The grilled scallops with spring onion were the best thing I ate all week.",
      "Is there anything I didn't like? The city has started to change. New hotels are going up along the beach, and some of the old fishing areas have become building sites. My advice? Visit soon, travel slowly, and choose places that are run by local families. That way, your money stays in the town that you came to enjoy.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "Why did Natalie choose Quy Nhơn?", options: ["She wanted somewhere less crowded.", "It was the cheapest place to fly to.", "Her family lives there."], answer: 0 },
          { q: "What did Mrs Thornton do on the first evening?", options: ["She cooked dinner for the writer.", "She drew a map of local places.", "She took the writer to the beach."], answer: 1 },
          { q: "What is the writer's advice at the end?", options: ["Stay in the new hotels by the beach.", "Visit in winter, when it is quiet.", "Use businesses that local families run."], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "The writer travelled to Quy Nhơn by plane.", answer: "FALSE" },
          { q: "Breakfast was included in the price of the room.", answer: "TRUE" },
          { q: "The writer had ridden a motorbike many times before this trip.", answer: "NOT GIVEN" },
          { q: "The boatman's family has fished in the area for a long time.", answer: "TRUE" },
          { q: "The stalls on the beach sell cheap food and drinks.", answer: "FALSE" },
        ],
      },
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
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
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "The writer travelled from Hà Nội on the [[night train]].",
          "Sóng Nhỏ guesthouse is two streets from the [[beach]].",
          "A room at the guesthouse cost [[350,000 đồng|350,000]] a night.",
          "The writer's favourite stop on the coast road was a [[windy bay]].",
          "At the street restaurant, customers choose their seafood from a [[bucket]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["coastal", "adj", "near the sea", "Hải Phòng is a busy coastal city."],
      ["tour group", "noun", "a group of tourists who travel together, often with a guide", "A big tour group arrived, and the museum suddenly got very noisy."],
      ["guesthouse", "noun", "a small, cheap hotel, often run by a family", "We stayed in a guesthouse near the old town."],
      ["book", "verb", "arrange to have a room, ticket or table at a future time", "You should book your train ticket early before Tết."],
      ["hire", "verb", "pay to use something for a short time", "We hired bicycles and rode around the lake."],
      ["view", "noun", "what you can see from a place", "Our room had a view of the mountains."],
      ["cliff", "noun", "a high, steep side of rock, often next to the sea", "Don't walk too close to the edge of the cliff."],
      ["shade", "noun", "an area that the sun does not reach", "Let's sit in the shade of that big tree."],
      ["stall", "noun", "a small table or shop in a market or on the street", "She bought a bánh mì from a stall outside the station."],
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
          "It was so hot that we sat in the [[shade]] and drank sugarcane juice.",
          "From the top of the hill, there is a wonderful [[view]] of the rice fields.",
          "The train station was so [[crowded]] before Tết that we could hardly move.",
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
      ["who / that for people", "A friend who grew up nearby told me about Quy Nhơn.", "The clause tells us which person we mean. who is more common than that for people."],
      ["which / that for things", "a beach which has the clearest water I have ever seen", "The clause tells us which thing we mean. that is more common in speech."],
      ["where for places", "a street restaurant where you choose your fish", "where = in / at that place. The clause has its own subject (you choose)."],
      ["whose for possession", "a boatman whose family has fished here for generations", "whose = his / her / their. It connects a person to something that belongs to them."],
      ["Leaving out the pronoun", "Everyone I know has been to Đà Nẵng or Nha Trang", "When who / which / that is the OBJECT of the clause, you can leave it out: everyone (that) I know."],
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
      { wrong: "I have a friend lives in Đà Lạt.", right: "I have a friend who lives in Đà Lạt.", why: "When the relative pronoun is the subject of the clause, you cannot leave it out." },
      { wrong: "She's the guide which showed us the caves.", right: "She's the guide who showed us the caves.", why: "Use who or that for people, not which." },
      { wrong: "Hội An is a town which many tourists visit it every year.", right: "Hội An is a town which many tourists visit every year.", why: "which already means \"it\", so do not add it again." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct word",
        instruction: "Choose the best answer.",
        items: [
          { q: "The man ___ sells coconuts on the beach is very friendly.", options: ["who", "which", "where"], answer: 0 },
          { q: "This is the café ___ we met for the first time.", options: ["which", "where", "who"], answer: 1 },
          { q: "I lost the camera ___ my father gave me.", options: ["who", "where", "that"], answer: 2 },
          { q: "She's the girl ___ brother works as a tour guide.", options: ["who", "whose", "which"], answer: 1 },
          { q: "Đà Lạt is a city ___ is famous for its flowers.", options: ["where", "who", "which"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. who, which, where or whose?",
        instruction: "Complete each sentence with who, which, where or whose. Sometimes that is also correct.",
        items: [
          "A tour guide is a person [[who|that]] shows visitors around a place.",
          "Is this the hotel [[where]] you stayed last year?",
          "The train [[which|that]] leaves at 8 p.m. arrives in Huế the next morning.",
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
    context: "You will hear two friends, Holly and Ben, planning a weekend trip from Hà Nội to Ninh Bình.",
    speakers: {
      "Holly": "female, Vietnamese, office worker in her twenties, organised and cheerful",
      Ben: "male, Australian, English teacher in Hà Nội, relaxed",
    },
    script: [
      ["Holly", "So, Ben, are we still going away next weekend?"],
      ["Ben", "Definitely. I really need to get out of the city. Where were you thinking?"],
      ["Holly", "What about Ninh Bình? It's only about two hours by bus, and there's lots to do."],
      ["Ben", "Sounds good. But isn't it really crowded at weekends?"],
      ["Holly", "Some parts are. The boat trips get busy, especially in the afternoon. So I think we should take the first boat on Saturday, at seven o'clock."],
      ["Ben", "Seven? That's early!"],
      ["Holly", "I know, but the river's beautiful in the morning, and it's cooler. Trust me."],
      ["Ben", "OK, OK. And where are we going to stay?"],
      ["Holly", "I found a homestay that has free bikes for guests. It's run by a family who also grows rice, so the rooms look out over the fields. It's four hundred thousand a night for a room with two beds."],
      ["Ben", "That's not bad at all. Should we book it now?"],
      ["Holly", "Yeah, I'll do it tonight. They've only got three rooms."],
      ["Ben", "And what about sightseeing? I don't want to spend the whole weekend in a boat."],
      ["Holly", "Ha! No. On Saturday afternoon, we could cycle to a cave which my cousin told me about. It isn't in the guidebooks, so it's really quiet."],
      ["Ben", "Perfect. Is there a viewpoint somewhere? I'd love to take some photos."],
      ["Holly", "There's a hill with about five hundred steps. From the top, you can see the whole valley."],
      ["Ben", "Five hundred steps! I'd better start training."],
      ["Holly", "You'll be fine. Oh, and we have to try the goat. It's the dish that Ninh Bình is famous for."],
      ["Ben", "Goat? Hmm, I'll try anything once. So, how are we getting there?"],
      ["Holly", "There's a bus at half past five on Friday evening. We can go straight after work and sleep at the homestay."],
      ["Ben", "Great. Then we'll be ready for that seven o'clock boat."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why does Holly want to take the first boat?", options: ["It is cheaper.", "It is quieter and cooler.", "The later boats are full."], answer: 1 },
          { q: "Why is the cave a good place to visit?", options: ["It isn't in the guidebooks, so it's quiet.", "Ben has seen photos of it.", "It is next to the homestay."], answer: 0 },
          { q: "When will they travel to Ninh Bình?", options: ["early on Saturday morning", "on Sunday", "on Friday after work"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Listen again. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Journey by bus: about [[2|two]] hours",
          "Homestay: run by a family who also grows [[rice]]",
          "Price: [[400,000|four hundred thousand]] đồng a night for a room with two beds",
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
      "We hired_a motorbike_and rode_along the coast.",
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
    part1: [
      "Do you like travelling? Why or why not?",
      "How often do you go on holiday?",
      "Do you prefer to travel alone or with other people?",
      "What is a popular place for tourists in your city?",
    ],
    card: {
      cue: "Describe a place you visited that you would like to visit again.",
      points: ["where it is", "when you went there and who you went with", "what you did there"],
      explain: "and explain why you would like to go back.",
    },
    notes: [
      "Mộc Châu, Sơn La: 4 or 5 hours by car",
      "last December, with my family, 3 days",
      "homestay run by a Thái family; owner's cooking amazing",
      "tea hills, fields of white flowers, fresh milk",
      "go back: peaceful, relaxed; next time in spring",
    ],
    model: {
      band: "around Band 6",
      text:
        "I'd like to talk about Mộc Châu, a highland area in Sơn La province. It's about four or five hours by car from Hà Nội, so it's a popular place for a weekend trip.\n\nI went there last December with my parents and my younger sister, and we stayed for three days. We stayed in a homestay that was run by a Thái family. The owner was a man whose cooking was amazing, and every evening we ate dinner together around a fire.\n\nDuring the day, we walked through the tea hills, which were really green, even in winter. We also visited some fields where white flowers grow, and I took hundreds of photos. My sister's favourite thing was the fresh milk that you can buy everywhere.\n\nI'd really like to go back because it was so peaceful. In Hà Nội, I'm always busy, but in Mộc Châu, I felt really relaxed. Next time, I'd like to go in spring, when the plum trees are in flower.",
    },
    part3: [
      "Why do people enjoy visiting new places?",
      "What are the good and bad effects of tourism on a small town?",
      "Do you think people will travel more or less in the future? Why?",
    ],
    phrases: [
      "I'd like to talk about …, a … in …",
      "It's about … hours by car from …",
      "We stayed in a … that was run by …",
      "My favourite thing was …",
      "I'd really like to go back because …",
      "Next time, I'd like to …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Email",
        task: 2,
        prompt:
          "You and your friend Kevin want to take a two-day trip together in the next school holiday. Write an email to Kevin. In your email, suggest a place to go, say how you will get there and where you will stay, and describe two things you can do there.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Suggest the place", develop: ["How about…? It's a … which is…"] },
          { role: "Travel and stay", idea: "Transport and a place to stay", develop: ["We could take…", "a family who has a homestay"] },
          { role: "Activities", idea: "Two things to do", develop: ["villages where people make…", "a market that opens on…"] },
          { role: "Close", idea: "Ask for an answer; sign off", develop: ["What do you think? Let me know by…", "See you,"] },
        ],
        model:
          "Hi Kevin,\n\nI've got an idea for our trip in June. How about Mai Châu? It's a green valley which is only about three and a half hours from Hà Nội by bus.\n\nWe could take the early bus on Saturday morning. My aunt knows a family who has a homestay in a traditional stilt house, so we could stay there. It's cheap, and dinner is included.\n\nThere are two things I really want to do. First, we can hire bikes and ride through the rice fields to the villages where people make colourful scarves. Second, there's a small market that opens on Sunday morning, so we could buy presents for our families.\n\nWhat do you think? Let me know by Friday.\n\nSee you,\nFinn",
      },
      {
        label: "Writing 2 · IELTS Task 2 (short version)",
        task: 2,
        prompt:
          "Write about the following topic: Many small towns and villages are now popular with tourists. Do you think tourism is a good thing for these places? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
        target: "130–160 words at B1 (the real test asks for at least 250 words)",
        plan: [
          { role: "Introduction", idea: "Say the topic in your own words; give your opinion", develop: ["In my opinion, tourism is mostly good…, but only if…"] },
          { role: "Body 1", idea: "The main benefit, with an example", develop: ["jobs: guides and cooks in villages where homestays are popular", "money stays with families who live there"] },
          { role: "Body 2", idea: "The problems", develop: ["places that were quiet become crowded", "more rubbish; prices rise"] },
          { role: "Conclusion", idea: "Repeat your opinion in new words", develop: ["more benefits than problems", "if local people are involved…"] },
        ],
        model:
          "These days, tourists are visiting more and more small towns and villages. In my opinion, tourism is mostly good for these places, but only if it is managed carefully.\n\nThe main advantage is that tourism creates jobs. For example, in villages where homestays are popular, young people can work as guides or cooks instead of moving to big cities. Visitors also buy local products, so the money stays with the families who live there.\n\nHowever, tourism can also cause problems. Some places that were quiet before become crowded and noisy, and there is more rubbish in the streets. Prices can rise too, and this makes life harder for local people.\n\nIn conclusion, I believe tourism brings more benefits than problems. If local people are involved in the plans, a small town can welcome tourists and still keep its character.",
        trap: "This question asks for your opinion, so give it clearly in the introduction AND in the conclusion, and make sure the two match. Do not repeat the pronoun in a relative clause: write \"the families who live there\", not \"the families who they live there\".",
      },
    ],
  },

  study: {
    grammar: [
      ["who for people", "A friend who grew up nearby told me about Quy Nhơn", "who + verb: tells us which person"],
      ["which for things", "a beach which has the clearest water I have ever seen", "which / that + verb: tells us which thing"],
      ["where for places", "a street restaurant where you choose your fish", "where + subject + verb: what happens in that place"],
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
      "hired a motorbike",
      "the views were amazing",
      "the clearest water I have ever seen",
      "run by local families",
      "in front of you",
      "the dish that Ninh Bình is famous for",
    ],
    sentences: [
      "Visit soon, travel slowly, and choose places that are run by local families.",
      "My room cost 350,000 đồng a night, and breakfast was included.",
      "The main advantage is that tourism creates jobs.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "The man [[who|that]] owns this café is my uncle.",
        "Sa Pa is a town [[where]] you can see mountains from every street.",
        "We [[hired|rented]] a boat for two hours and explored the bay.",
        "Is this the bag [[which|that]] you bought in Hội An?",
        "I have a friend [[whose]] parents run a guesthouse in Huế.",
        "The beach was so [[crowded]] that we couldn't find a place to sit.",
      ],
    },
  ],

  vnTip: "Khi tả một nơi trong Speaking Part 2, hãy dùng ít nhất 3 mệnh đề quan hệ: a place where…, a person who…, something that… Ghi âm phần nói 2 phút, rồi nghe lại xem bạn có nối âm và giữ âm cuối không.",
};
