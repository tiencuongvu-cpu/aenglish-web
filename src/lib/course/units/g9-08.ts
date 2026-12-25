/** Grade 10 Entrance English, Unit 8, "Tourism". Original material. */
import type { CourseUnit } from "../types";

export const G9_08: CourseUnit = {
  level: "G9",
  no: 8,
  code: "G9-08",
  title: "Tourism",
  theme: "Travel and tourism",
  topic: "places",
  ielts: "Sentences from cues: relative pronouns · Notice completion: articles and prepositions · Signs and notices",
  goals: [
    "read a travel agency's guide to holidays and answer exam-style questions on words in context, reference, details and the main idea",
    "use the relative pronouns who, whom, whose, which and that to say exactly which person or thing you mean",
    "choose a, an, the or no article, and the right preposition, in travel notices and sentences from cues",
    "understand a conversation at a travel agency and note prices, times and plans",
    "say plural and third-person -s endings as /s/, /z/ or /ɪz/ and find the different one in an exam question",
    "plan a trip, talk about it for one minute and write an email to a travel agency",
  ],

  warmup: {
    intro: "Work with a partner. Think about the last trip you took with your family or your class.",
    questions: [
      "Who planned the trip, and how did they find the transport and the accommodation?",
      "Would you rather follow a guide or explore a new place on your own? Why?",
      "What is the best time of year to visit a popular place? Why?",
    ],
  },

  reading: {
    title: "Westfield Travel: which holiday is right for you?",
    lead: "A travel agency in the town of Westfield wrote this guide for families and students who are planning their next holiday.",
    paras: [
      "Every year, thousands of customers walk into our office with the same question: what kind of holiday should we choose? The answer depends on your budget, your interests and the people who are travelling with you. Here are four popular choices, with an honest look at each one.",
      "A package holiday is the easiest option. You pay one price, and it includes your flights, your hotel and often your meals. It suits busy parents who do not have time to plan every detail. The only problem is that the itinerary is fixed, so you cannot change it if you fall in love with a place and want to stay longer.",
      "Travellers who like freedom often prefer a self-guided trip. We book the trains and the accommodation, and you decide what to do each day. Last spring, a teacher whose students had studied the history of Kyoto took her class there in this way. They used an app that suggested walking routes, and they visited the temples and gardens at their own speed.",
      "For a real taste of local life, try a homestay. You live with a family who cooks for you and shows you their town. One student whom we sent to Edinburgh last summer told us that her host family had taught her more about Scotland than any guidebook. A homestay is also cheaper than a hotel, so it is a sensible choice for young travellers.",
      "Finally, don't forget domestic holidays. You do not need a passport to enjoy the lakes and mountains of your own country, and the journey is shorter. If you travel in the low season, from October to March, prices are much lower and the famous landmarks are far less crowded. Pick up a free brochure at our office, and book at least six weeks in advance. A good holiday starts with a good plan!",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Exam-style reading questions",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          { q: "The word 'fixed' in paragraph 2 is OPPOSITE in meaning to ______.", options: ["flexible", "expensive", "planned", "short"], answer: 0, why: "A fixed itinerary cannot be changed; a flexible one can. 'Planned' is close in meaning, not opposite." },
          { q: "The word 'They' in paragraph 3 refers to ______.", options: ["the trains", "the teacher and her students", "the temples and gardens", "the walking routes"], answer: 1, why: "The sentence before talks about a teacher who took her class to Kyoto, so 'they' are the teacher and her students, who used the app." },
          { q: "Which of the following is TRUE according to the passage?", options: ["On a package holiday, it is easy to change your plans.", "A homestay usually costs more than a hotel.", "You need a passport for a domestic holiday.", "Holidays in your own country are cheaper from October to March."], answer: 3, why: "Paragraph 5 says that in the low season, from October to March, prices are much lower." },
          { q: "What is the passage mainly about?", options: ["the history of a travel agency in Westfield", "why package holidays are always the best choice", "four kinds of holiday and the people each one suits", "how to plan a school trip to Kyoto"], answer: 2, why: "The text describes four choices (package, self-guided, homestay, domestic) and says who each one is good for. Kyoto is only one example." },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the guide again. Write TRUE if the statement agrees with the text or FALSE if it does not.",
        items: [
          { q: "A package holiday often includes meals.", answer: "TRUE" },
          { q: "On a self-guided trip, the travel agency decides what you do each day.", answer: "FALSE" },
          { q: "The student who went to Edinburgh learned a lot from her host family.", answer: "TRUE" },
          { q: "The agency says you should book two weeks before you travel.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete each sentence with words from the guide. Copy them exactly.",
        items: [
          "On the Kyoto trip, the class used an app that suggested [[walking routes]].",
          "The student in Edinburgh said that her [[host family]] taught her more than any guidebook.",
          "The low season lasts from [[October to March]].",
          "Customers can pick up a [[free brochure]] at the agency's office.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["itinerary", "noun", "a plan of a journey, with the places you will visit and the times", "Our itinerary includes two museums and a boat trip on the river."],
      ["homestay", "noun", "a time when a traveller or student lives with a local family in their home", "During her homestay in Dublin, Grace shared dinner with her host family every evening."],
      ["package holiday", "noun", "a holiday sold at one price that includes the travel, the hotel and often the meals", "A week's package holiday on the coast costs about £600 per person."],
      ["brochure", "noun", "a thin magazine with pictures and information about holidays, a hotel or a product", "The hotel brochure shows a huge pool, but the real one is quite small."],
      ["self-guided", "adjective", "done on your own, with a map or an app, not led by a guide", "The castle offers a self-guided tour with an audio guide in six languages."],
      ["low season", "noun", "the time of year when few people travel and prices are lower (opposite: high season)", "Hotels by the sea are half price in the low season."],
      ["domestic", "adjective", "inside one country, not international", "Domestic flights leave from the smaller terminal."],
      ["accommodation", "noun (uncountable)", "a place to stay, such as a hotel, a hostel or a campsite", "Book your accommodation early if you travel in August."],
      ["sightseeing", "noun", "visiting famous or interesting places as a tourist", "We spent the whole morning sightseeing in the old town."],
      ["landmark", "noun", "a famous building or place that is easy to recognise", "The clock tower is the city's best-known landmark."],
      ["budget", "noun", "the amount of money you have to spend on something", "We have a budget of £40 a day for food and transport."],
      ["souvenir", "noun", "a small thing you buy to remember a place", "I bought a fridge magnet as a souvenir of Lisbon."],
      ["luggage", "noun (uncountable)", "the bags and cases you take on a journey", "How much luggage can I take on the plane?"],
      ["in advance", "phrase", "before the time when something happens", "You can save money if you buy train tickets in advance."],
    ],
    vn: "\"Luggage\" và \"accommodation\" là danh từ không đếm được: nói \"a lot of luggage\", không nói \"luggages\". \"Package holiday\" là tour trọn gói, \"domestic flight\" là chuyến bay nội địa, \"low season\" là mùa thấp điểm. Nói \"go sightseeing\", không nói \"go to sightseeing\".",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list.",
        items: [
          "We couldn't afford a hotel, so we stayed in a [[homestay]] with a local family.",
          "The travel agent gave us a [[brochure]] full of photos of the islands.",
          "Flights are much cheaper in the [[low season]], when fewer people travel.",
          "Our [[itinerary]] includes a boat trip on the second day.",
          "We didn't need our passports, because it was a [[domestic]] flight.",
          "Remember to book your tickets in [[advance]]: the trains are always full in summer.",
        ],
      },
      {
        kind: "choice",
        title: "B. Travel collocations",
        instruction: "Choose the word that goes best with the words in the sentence.",
        items: [
          { q: "We were travelling on a tight ______, so we cooked our own meals.", options: ["budget", "price", "cost", "payment"], answer: 0 },
          { q: "Let's go ______ in the old town this afternoon.", options: ["sightsee", "to sightseeing", "sightseeing", "sightseers"], answer: 2 },
          { q: "How much ______ can I take on the coach?", options: ["luggages", "luggage", "suitcase", "bag"], answer: 1 },
          { q: "The hostel is close to all the main ______, such as the castle and the old bridge.", options: ["landmarks", "landscapes", "souvenirs", "brochures"], answer: 0 },
          { q: "A ______ holiday includes the flight, the hotel and most meals.", options: ["domestic", "package", "self-guided", "low"], answer: 1 },
          { q: "On a ______ tour, you follow a map or an app instead of a guide.", options: ["package", "guided", "self-guided", "group"], answer: 2 },
        ],
      },
    ],
  },

  grammar: {
    title: "Relative pronouns (who, whom, whose, which, that) and articles (a, an, the)",
    notice:
      "Find these phrases in the guide. Is the word in capitals about a person, a thing or a possession? Which one is the object of the verb after it? busy parents WHO do not have time … / a teacher WHOSE students had studied … / an app THAT suggested walking routes / one student WHOM we sent to Edinburgh … Then find a, an and the in paragraph 5: why do we say 'the low season' but 'a free brochure'?",
    rules: [
      ["who / that: for people, as the subject of the clause", "It suits busy parents who do not have time to plan every detail.", "Who (or that) is followed by a verb. It tells us which person or people we mean."],
      ["whom: for people, as the object of the clause (formal)", "One student whom we sent to Edinburgh last summer told us that her host family had taught her more about Scotland than any guidebook.", "Whom is followed by a subject + verb (we sent). In everyday English we use who, that or nothing. After a preposition, only whom is correct: the family with whom I stayed."],
      ["which / that: for things and animals", "They used an app that suggested walking routes.", "Which (or that) tells us which thing we mean. It replaces the noun, so do not repeat it or add it."],
      ["whose + noun: for possession", "Last spring, a teacher whose students had studied the history of Kyoto took her class there in this way.", "Whose + noun means his, her, its or their + noun. It is used for people and for places or companies."],
      ["Articles: a / an, the, or no article", "Pick up a free brochure at our office.", "a / an: one of many, or the first time you mention it (go by sound: an hour, a university). the: something already known, the only one, superlatives. No article: general plurals and uncountable nouns (prices, accommodation), most countries and cities (Scotland, Kyoto)."],
    ],
    signals: {
      head: ["a / an", "the", "no article"],
      rows: [
        ["one of many; first mention", "already known; the only one", "plural or uncountable nouns in general"],
        ["a homestay, a university, an hour, an app", "the castle in our town, the sun, the best hotel", "Prices are lower. Accommodation is expensive."],
        ["a job: She is a tour guide.", "seas, rivers, mountain ranges: the Andes, the Thames", "most countries and cities: Japan, Edinburgh"],
        ["a trip, an old temple", "the low season, the station (in our town)", "by train, on foot, at home, go to school"],
      ],
    },
    vn: "Lỗi hay gặp: dùng \"which\" cho người, lặp lại tân ngữ (\"the hotel which we stayed in it\"), và viết \"whose his\". \"Whom\" là tân ngữ, luôn có chủ ngữ theo sau (whom we met), không đứng ngay trước động từ. Với mạo từ, chọn a/an theo âm đầu chứ không theo chữ cái: \"a university\", \"an hour\"; dùng \"the\" với dãy núi, sông, biển (the Andes) nhưng không dùng với tên hầu hết các nước và thành phố.",
    trap: [
      { wrong: "The guide which met us at the airport spoke four languages.", right: "The guide who met us at the airport spoke four languages.", why: "Use who (or that) for people, not which." },
      { wrong: "This is the hotel which we stayed in it last year.", right: "This is the hotel which we stayed in last year.", why: "Which already stands for 'the hotel', so do not add it again." },
      { wrong: "Daniel is an university student who loves travelling.", right: "Daniel is a university student who loves travelling.", why: "Choose a or an by the first sound, not the first letter: university starts with /j/, a consonant sound." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the word or words that best complete each sentence.",
        items: [
          { q: "The girl ______ sits next to me on the coach is from Edinburgh.", options: ["who", "which", "whose", "whom"], answer: 0 },
          { q: "We need a hotel ______ allows pets.", options: ["who", "whom", "that", "whose"], answer: 2 },
          { q: "The family with ______ I stayed in Dublin still send me birthday cards.", options: ["who", "whom", "that", "whose"], answer: 1 },
          { q: "That's the travel agent ______ office is next to the bank.", options: ["who", "whose", "which", "that"], answer: 1 },
          { q: "My aunt works as ______ tour guide in ______ Andes.", options: ["a / the", "an / –", "the / a", "a / –"], answer: 0 },
          { q: "We spent ______ hour in ______ biggest museum in the city.", options: ["a / the", "an / a", "an / the", "the / a"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the sentences",
        instruction: "Complete each sentence with who, whom, whose, which, that, a, an or the.",
        items: [
          "Ms Harper is the teacher [[who|that]] organised our class trip.",
          "This is the brochure [[which|that]] I told you about.",
          "I met a boy [[whose]] father works as a pilot.",
          "Our flight was late, so we waited for [[an]] hour at the airport.",
          "Daniel studies tourism at [[a]] university in Edinburgh.",
          "[[The]] Thames flows through the centre of London.",
        ],
      },
      {
        kind: "open",
        title: "C. Join the sentences",
        instruction: "Join the two sentences with who, whom, whose, which or that.",
        items: [
          { q: "I know a woman. She works for a travel agency.", answer: "I know a woman who / that works for a travel agency." },
          { q: "This is the homestay. We stayed in it last summer.", answer: "This is the homestay (which / that) we stayed in last summer." },
          { q: "That's the guide. His jokes made everyone laugh.", answer: "That's the guide whose jokes made everyone laugh." },
          { q: "The man was very helpful. We asked him for directions.", answer: "The man (whom / who / that) we asked for directions was very helpful." },
          { q: "The app is free. It shows walking routes around the city.", answer: "The app which / that shows walking routes around the city is free." },
        ],
      },
    ],
  },

  listening: {
    title: "At the travel agency",
    context: "You will hear Olivia and her younger brother Jack at Westfield Travel. They are planning a short family holiday with a travel agent, Ms Harper.",
    speakers: {
      "Ms Harper": "female, British, travel agent, friendly and helpful",
      Olivia: "female, British, Year 10 student, organised",
      Jack: "male, British, Olivia's younger brother, Year 8 student, cheerful",
    },
    script: [
      ["Ms Harper", "Good morning, and welcome to Westfield Travel. How can I help?"],
      ["Olivia", "Hi. My brother and I are planning a short family holiday for the October half-term. Our parents asked us to find something that isn't too expensive."],
      ["Ms Harper", "Lovely. Have you thought about a domestic trip? October is the low season, so prices drop a lot. Lake Arden is very popular with families who enjoy walking."],
      ["Jack", "We looked at it in your brochure. Is there anywhere to stay near the lake?"],
      ["Ms Harper", "There's a hotel, but I'd recommend a homestay. The family we work with there, the Morrisons, have a farm right by the water. Mrs Morrison is the woman whose cooking everyone writes about in our reviews."],
      ["Jack", "How much does it cost?"],
      ["Ms Harper", "Forty-five pounds a night for each adult, and half price for children under sixteen. Breakfast and dinner are included."],
      ["Olivia", "That's within our budget. What could we do there?"],
      ["Ms Harper", "I'll give you an itinerary for a self-guided trip. On day one, you could hire bikes and ride around the lake. It takes about three hours. On day two, there's a boat which takes visitors to the old lighthouse, and in the afternoon you can go sightseeing in Ashby, the market town."],
      ["Jack", "Is there a good place to buy souvenirs? Our grandmother collects little teapots!"],
      ["Ms Harper", "Then she'll love the pottery shop in Ashby. The man who runs it makes everything by hand."],
      ["Olivia", "And how do we get there?"],
      ["Ms Harper", "The train is easiest. It leaves Westfield at eight fifteen and takes two hours. But the farm is a twenty-minute walk from the station, so pack light. Don't take more luggage than you can carry."],
      ["Jack", "Should we book now?"],
      ["Ms Harper", "Yes, book at least a month in advance. The Morrisons only have three guest rooms."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why does Ms Harper suggest a trip in October?", options: ["It is the low season, so it is cheaper.", "The weather at the lake is best then.", "The homestay is only open in October."], answer: 0 },
          { q: "What do people say about Mrs Morrison?", options: ["She is an excellent guide.", "Her cooking is very good.", "She runs the pottery shop."], answer: 1 },
          { q: "What does Ms Harper advise about luggage?", options: ["Send it to the farm before the trip.", "Leave it at the station.", "Take only what you can carry."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the notes",
        instruction: "Listen again. Complete the notes with words from the conversation.",
        items: [
          "Homestay: [[forty-five|45]] pounds a night for each adult",
          "Bike ride around the lake: about [[three hours|3 hours]]",
          "Day 2: a boat to the old [[lighthouse]]",
          "Train leaves Westfield at [[eight fifteen|8.15|8:15]]",
          "Book at least a [[month]] in advance",
        ],
      },
    ],
  },

  pron: {
    title: "Plural and third-person -s endings: /s/, /z/ and /ɪz/",
    explain: [
      "Plural nouns (maps, hotels) and verbs after he, she and it (she visits, he travels) follow the same three rules. After the voiceless sounds /p/, /t/, /k/, /f/ and /θ/, the ending is /s/: maps, trips, tickets, she books.",
      "After vowel sounds and the voiced sounds /b/, /d/, /g/, /v/, /l/, /m/, /n/, /ŋ/ and /r/, it is /z/: guides, hotels, rooms, journeys, he travels, it stays.",
      "After /s/, /z/, /ʃ/, /tʃ/ and /dʒ/ (and x, which sounds /ks/), the ending is /ɪz/ and adds a syllable: buses, beaches, bridges, it closes, she watches. Listen to the last sound, not the last letter: laughs ends in /f/, so it is /s/; takes ends in /k/, so it is /s/.",
    ],
    drill: [
      "/s/: maps, trips, tickets, landmarks, she books",
      "/z/: guides, hotels, rooms, journeys, he travels",
      "/ɪz/: buses, beaches, bridges, prices, it closes",
      "The bus leaves at eight and crosses three bridges.",
      "Olivia books the trains, and Jack chooses the hotels.",
      "The guide takes groups to the beaches and changes the route when it rains.",
    ],
    vn: "Học sinh hay bỏ âm cuối -s, nên \"hotels\" nghe như \"hotel\" và \"she visits\" nghe như \"she visit\". Chỉ có /ɪz/ là thêm một âm tiết (bus-es, clos-es); /s/ và /z/ không thêm âm tiết. Đề thi hay gài từ có -es nhưng đọc /s/ như \"takes\", \"lakes\" (chữ e câm), hoặc \"laughs\" (/f/ → /s/): hãy nhìn âm cuối, không nhìn chữ cái.",
    practice: [
      {
        kind: "choice",
        title: "A. Exam practice: -s endings",
        instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
        items: [
          { q: "", options: ["map^^s^^", "trip^^s^^", "guide^^s^^", "ticket^^s^^"], answer: 2 },
          { q: "", options: ["bus^^es^^", "beach^^es^^", "bridg^^es^^", "hotel^^s^^"], answer: 3 },
          { q: "", options: ["cliff^^s^^", "travel^^s^^", "plan^^s^^", "arrive^^s^^"], answer: 0 },
          { q: "", options: ["laugh^^s^^", "visit^^s^^", "stay^^s^^", "book^^s^^"], answer: 2 },
          { q: "", options: ["clos^^es^^", "watch^^es^^", "pass^^es^^", "tak^^es^^"], answer: 3 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Which sound?",
        instruction: "Write /s/, /z/ or /ɪz/ for the ending of each word. Then say the words aloud.",
        items: [
          "souvenirs → [[/z/|z]]",
          "landmarks → [[/s/|s]]",
          "coaches → [[/ɪz/|ɪz|iz]]",
          "she hopes → [[/s/|s]]",
          "he plans → [[/z/|z]]",
          "she organises → [[/ɪz/|ɪz|iz]]",
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you prefer holidays in your own country or abroad? Why?",
      "Who usually plans the holidays in your family?",
      "Have you ever stayed with a host family or in a hostel?",
      "What kind of souvenirs do you like to buy?",
    ],
    card: {
      cue: "Talk for one minute about a trip you would like to plan for your family.",
      points: ["where you would go and what the place is like", "what kind of holiday and accommodation you would choose", "what you would do there"],
      explain: "and explain why you would choose this place.",
    },
    notes: [
      "where: Edinburgh, three days; a castle on a hill, narrow old streets",
      "type: not a package holiday; a homestay with a local family",
      "day 1: the castle; day 2: sightseeing, souvenirs for grandparents",
      "also: climb Arthur's Seat, amazing view of the sea",
      "why: Mum studied there; 'the most beautiful city in the world'",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to plan a three-day trip to Edinburgh for my family. It's a city that has a famous castle on a hill and lots of narrow old streets. I wouldn't choose a package holiday, because my parents like to decide things for themselves. Instead, I'd book a homestay with a family who could show us the city like locals. On the first day, we'd visit the castle, and on the second day, we'd go sightseeing in the old town and buy souvenirs for my grandparents. I'd also love to climb Arthur's Seat, a hill which has an amazing view of the sea. The main reason I'd choose Edinburgh is that my mum studied there, and she always says it's the most beautiful city in the world.",
    },
    part3: [
      "Why do some people prefer package holidays to planning a trip themselves?",
      "How can tourism help a small town or village?",
      "What problems can too many tourists cause?",
    ],
    phrases: [
      "It's a city that has …",
      "I'd book a homestay with a family who …",
      "I wouldn't choose a package holiday, because …",
      "On the first day, we'd …, and on the second day, we'd …",
      "a place whose … is famous",
      "The main reason I'd choose … is that …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email to a travel agency",
        task: 2,
        prompt:
          "You have read a brochure from Lakeside Holidays about homestays at Lake Arden. Write an email to the travel agency. Say who will travel and when, and ask about the price, what is included and activities for teenagers.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Formal greeting; why you are writing", develop: ["Dear Sir or Madam,", "I am writing to ask for information about … which I saw in your brochure."] },
          { role: "Your trip", idea: "Dates and who is travelling", develop: ["My family would like to travel in the low season, from … to …", "There are four of us: …"] },
          { role: "Questions", idea: "Price, meals, activities, transport", develop: ["Could you tell me how much … costs?", "Are there any activities for teenagers who enjoy …?", "Is there a bus that goes …?"] },
          { role: "Closing", idea: "Formal ending", develop: ["I look forward to hearing from you.", "Yours faithfully,"] },
        ],
        model:
          "Dear Sir or Madam,\n\nI am writing to ask for information about the homestay holidays at Lake Arden which I saw in your brochure.\n\nMy family would like to travel in the low season, from 20 to 24 October. There are four of us: my parents, my younger brother and me.\n\nCould you tell me how much a homestay costs per night for a family of four? I would also like to know if breakfast and dinner are included in the price.\n\nMy brother and I love outdoor sports, so are there any activities for teenagers who enjoy cycling or kayaking? Finally, is there a bus that goes from the station to the lake?\n\nI look forward to hearing from you.\n\nYours faithfully,\nChloe Bennett",
        trap: "Do not write \"activities for teenagers who they enjoy cycling\". Who replaces the subject, so do not add they. If you begin with \"Dear Sir or Madam\", end with \"Yours faithfully\".",
      },
      {
        label: "Writing B · Paragraph: homestay or hotel?",
        task: 2,
        prompt:
          "Is a homestay better than a hotel for young travellers? Write a paragraph giving your opinion, with two reasons and an example.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Give your opinion", develop: ["In my opinion, a homestay is a better choice than a hotel for …"] },
          { role: "Reason 1", idea: "Cost", develop: ["Firstly, it is usually cheaper, so students who …"] },
          { role: "Reason 2 and example", idea: "Learning about local life", develop: ["Secondly, you live with a family that …", "For example, my cousin had a host family who …"] },
          { role: "Other side and conclusion", idea: "One point for hotels; restate your view", develop: ["Of course, a hotel is …", "However, I believe that …"] },
        ],
        model:
          "In my opinion, a homestay is a better choice than a hotel for young travellers. Firstly, it is usually cheaper, so students who travel on a small budget can stay longer. Secondly, you live with a family that can teach you about local life. They can show you the best markets and the places that most tourists never see. For example, my cousin Sam had a host family who lived near Kyoto, and he learned to cook three Japanese dishes during his stay. Of course, a hotel is more private, and some people prefer to have a room of their own. However, I believe that a homestay gives you an experience that no hotel can offer.",
        trap: "Choose a or an by the first sound: a homestay, a university, a hotel; but an hour, an experience, an honest answer.",
      },
    ],
  },

  study: {
    grammar: [
      ["who: people, as the subject", "It suits busy parents who do not have time to plan every detail", "who + verb"],
      ["whom: people, as the object (formal)", "One student whom we sent to Edinburgh last summer told us", "whom + subject + verb"],
      ["whose + noun: possession", "a teacher whose students had studied the history of Kyoto took her class there", "whose = his / her / their + noun"],
      ["which / that: things", "there's a boat which takes visitors to the old lighthouse", "no extra 'it' after which or that"],
    ],
    vocab: [
      ["package holiday", "one price for travel, hotel and often meals"],
      ["self-guided", "done on your own, not led by a guide"],
      ["homestay", "living with a local family while you travel"],
      ["itinerary", "a plan of a journey"],
      ["low season", "the time of year when few people travel"],
      ["in advance", "before the time"],
    ],
    phrases: ["a package holiday", "a self-guided trip", "travel in the low season", "book at least six weeks in advance", "within our budget", "go sightseeing", "buy souvenirs", "pack light"],
    sentences: [
      "The answer depends on your budget, your interests and the people who are travelling with you.",
      "A good holiday starts with a good plan!",
      "Don't take more luggage than you can carry.",
    ],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        { q: "", options: ["brochure^^s^^", "landmark^^s^^", "souvenir^^s^^", "journey^^s^^"], answer: 1, why: "'Landmarks' ends in the voiceless sound /k/, so -s is /s/. The other words end in a vowel or voiced sound, so -s is /z/." },
        { q: "", options: ["pack^^s^^", "pric^^es^^", "badg^^es^^", "push^^es^^"], answer: 0, why: "In 'packs', -s comes after /k/, so it is /s/. In the others, -es comes after /s/, /dʒ/ and /ʃ/, so it is /ɪz/." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        { q: "The tour guide ______ showed us round the castle spoke four languages.", options: ["which", "whom", "who", "whose"], answer: 2, why: "The noun before the gap is a person, and the gap is the subject of 'showed', so use who. Whom is an object, and which is for things." },
        { q: "Is this the hotel ______ swimming pool was in the brochure?", options: ["who", "which", "that", "whose"], answer: 3, why: "The gap is followed by a noun (swimming pool) and shows possession: the hotel's pool, so use whose." },
        { q: "We stayed with a family ______ we had met on our last holiday.", options: ["whom", "whose", "what", "who's"], answer: 0, why: "A family is people, and the gap is the object of 'had met' (we had met them), so use whom. Whose needs a noun after it, and who's means who is or who has." },
        { q: "Kyoto is ______ city that has more than a thousand temples, and ______ oldest one is over 1,200 years old.", options: ["an / the", "a / the", "the / an", "a / an"], answer: 1, why: "'City' starts with a consonant sound, so use a; a superlative (oldest) always takes the." },
        { q: "Hotels are much cheaper in the ______ season, when fewer people travel.", options: ["high", "peak", "busy", "low"], answer: 3, why: "The low season is the quiet time of year, when there are fewer travellers and prices go down." },
        { q: "Travel agent: \"Would you like a brochure about our summer tours?\" – Leo: \"______\"", options: ["You're welcome.", "No, I don't.", "Yes, please. That would be really helpful.", "Never mind."], answer: 2, why: "The agent offers something, so Leo accepts politely with 'Yes, please'. 'You're welcome' answers thanks, and 'No, I don't' does not fit 'Would you like …?'." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "The woman / whose / son / run / the homestay / be / very kind / to us / last summer.",
          options: [
            "The woman whose son runs the homestay was very kind to us last summer.",
            "The woman whose her son runs the homestay was very kind to us last summer.",
            "The woman who son runs the homestay was very kind to us last summer.",
            "The woman whose son runs the homestay is very kind to us last summer.",
          ],
          answer: 0,
          why: "Whose + noun (son) with no extra 'her'; 'last summer' needs the past simple (was), and the son still runs the homestay (runs).",
        },
        {
          q: "This / be / the brochure / which / my aunt / give / me / before / our trip / Kyoto.",
          options: [
            "This is the brochure which my aunt gave it to me before our trip to Kyoto.",
            "This is the brochure which my aunt gave me before our trip to Kyoto.",
            "This is the brochure who my aunt gave me before our trip to Kyoto.",
            "This is the brochure which my aunt gave me before our trip at Kyoto.",
          ],
          answer: 1,
          why: "Which stands for the brochure, so do not add 'it'; use which (not who) for a thing; we say 'a trip to' a place.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "SELF-GUIDED TOURS: COLLECT YOUR AUDIO GUIDE AT THE DESK. PHOTO ID REQUIRED.",
          options: [
            "A guide will meet you at the desk and lead your tour.",
            "Audio guides are only for visitors who have lost their ID.",
            "You can start your tour without going to the desk.",
            "You must show an ID card with your photo to get an audio guide.",
          ],
          answer: 3,
          why: "'Self-guided' means no person leads the tour, and 'ID required' means you must show an identity card to collect the audio guide.",
        },
        {
          q: "NOTICE: \"Low-season offer: book any domestic package holiday before 30 November and children travel free.\"",
          options: [
            "Children can travel free on any holiday at any time of year.",
            "Only children are allowed to book holidays before 30 November.",
            "If you book a package holiday in this country before 30 November, children don't pay.",
            "Holidays abroad are free for children in November.",
          ],
          answer: 2,
          why: "'Domestic' means inside the country, and the offer depends on booking before 30 November. The other answers change who, when or where.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice E: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Riverside High School: Year 9 trip to Edinburgh",
        paras: [
          "The coach will leave from the school gate (13) ______ Monday 14 April at 7 a.m. Please arrive fifteen minutes early and label all your luggage with your name.",
          "It often rains in Edinburgh in spring, so every student must bring (14) ______ umbrella and a warm coat.",
          "Please pay the £50 deposit (15) ______ advance at the school office. Places are limited, and they will go to the first forty students who pay.",
          "On the second day, we will explore the old town (16) ______ foot with our guide, so comfortable shoes are essential.",
        ],
      },
      items: [
        { q: "", options: ["in", "on", "at", "during"], answer: 1, why: "Use on with days and dates: on Monday 14 April." },
        { q: "", options: ["a", "the", "some", "an"], answer: 3, why: "'Umbrella' starts with a vowel sound, so use an. 'The' would mean one umbrella we already know about, and 'some' is not used with a singular countable noun." },
        { q: "", options: ["in", "on", "at", "by"], answer: 0, why: "The fixed phrase is 'in advance', which means before the time." },
        { q: "", options: ["by", "in", "on", "at"], answer: 2, why: "We say 'on foot' (walking), but 'by bus' or 'by train'." },
      ],
    },
  ],

  vnTip: "Với câu dựng từ gợi ý có đại từ quan hệ, hãy kiểm tra theo thứ tự: (1) danh từ đứng trước là người (who/whom), vật (which/that) hay chỉ sở hữu (whose + danh từ); (2) không lặp lại đại từ (loại ngay phương án có \"whose her\" hay \"which … it\"); (3) thì của động từ khớp với trạng từ thời gian (last summer → quá khứ); (4) mạo từ và giới từ (a trip to, on foot, in advance). Thường chỉ một phương án đúng cả bốn điều.",
};
