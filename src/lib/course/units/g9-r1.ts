/** Grade 10 Entrance English: Review 1 (Units 1–6). Original material. */
import type { CourseCheck } from "../types";

export const G9_R1: CourseCheck = {
  level: "G9",
  kind: "review",
  code: "G9-R1",
  title: "Review 1: Units 1–6",
  covers: "Units 1–6",
  intro:
    "This review brings together the grammar, vocabulary and exam question types of Units 1–6: local community, city life, healthy living for teens, remembering the past, our experiences and lifestyles then and now. Read the passage and do the three language exercises. Then try the exam section in about 25 minutes: it has questions from all 12 parts of the paper, in the same order, so check your answers with the explanations.",

  reading: {
    title: "Keeping the Clay Turning",
    paras: [
      "Fifty years ago, Potters' Lane was the busiest street in the old part of Millbrook. Almost every family there made bowls, cups and vases, and the skills were passed down from parents to children. Visitors would walk along the lane on Sunday mornings, watching the artisans at work and buying handicrafts for their homes.",
      "As Millbrook grew into a bustling city, life on the lane changed. Rents became higher and higher, and young people preferred office jobs downtown, which paid better and were less tiring. One by one, the workshops closed down. By 2020, only one was left: a tiny studio run by Mr Reed, who has worked with clay for more than sixty years.",
      "\"I used to have twelve people working here,\" he remembers. \"When I was a boy, I was making pots while my friends were playing football. I wish more young people knew how satisfying it is to make something with your own hands.\" Two years ago, he was planning to sell the studio, but then his granddaughter Grace offered to help.",
      "Grace, who was sixteen at the time, decided to take over the studio's online pages. She started posting short videos of her grandfather at work, and she set up weekend classes for teenagers. \"A lot of students my age are stressed out because of exams,\" she explains. \"Working with clay is calmer than scrolling on your phone, and you don't have to be good at art to enjoy it.\" Since the classes began, more than 400 people have taken part, and the studio has never been busier.",
      "Grace has learnt a lot from the experience. \"At first, I didn't know what to say to customers or how to price our work,\" she admits. \"Now I feel much more confident.\" Making a pot, she says, teaches patience: \"If you hurry, the clay breaks. Slow down, and it becomes something beautiful.\"",
    ],
    tasks: [
      {
        kind: "choice",
        title: "A. Reading comprehension",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          {
            q: "The word \"tiny\" in paragraph 2 is OPPOSITE in meaning to ______.",
            options: ["small", "modern", "huge", "quiet"],
            answer: 2,
            why: "'Tiny' means very small, so its opposite is 'huge'. 'Small' is close in meaning, not opposite.",
          },
          {
            q: "The word \"which\" in paragraph 2 refers to ______.",
            options: ["office jobs", "rents", "the workshops", "young people"],
            answer: 0,
            why: "'Office jobs downtown, which paid better': 'which' refers to the noun just before it, the office jobs.",
          },
          {
            q: "Which of the following is TRUE according to the passage?",
            options: [
              "Mr Reed sold his studio two years ago.",
              "Grace's classes are only for students who are good at art.",
              "Mr Reed spent his free time playing football when he was a boy.",
              "More than 400 people have joined the weekend classes.",
            ],
            answer: 3,
            why: "Paragraph 4: 'more than 400 people have taken part'. Mr Reed only planned to sell, you don't have to be good at art, and he made pots while his friends played football.",
          },
          {
            q: "What is the passage mainly about?",
            options: [
              "why office jobs pay better than craft jobs",
              "how a teenager helped to save her grandfather's pottery studio",
              "how to make a bowl from clay",
              "the history of Millbrook's busiest streets",
            ],
            answer: 1,
            why: "The passage tells how the last studio on Potters' Lane nearly closed and how Grace brought it back to life. The other options are only details or are not in the text.",
          },
        ],
      },
      {
        kind: "tfng",
        title: "B. True or false?",
        instruction: "Read the passage again. Are these sentences TRUE or FALSE?",
        items: [
          { q: "Fifty years ago, the pottery skills on Potters' Lane were passed from parents to children.", answer: "TRUE" },
          { q: "The workshops closed because the rents went down.", answer: "FALSE" },
          { q: "Grace posts videos of her grandfather working.", answer: "TRUE" },
          { q: "Grace felt confident with customers from the very beginning.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "C. Complete the sentences",
        instruction: "Complete the sentences with ONE word from the passage.",
        items: [
          "Visitors used to buy [[handicrafts]] for their homes on Potters' Lane.",
          "Mr Reed used to have [[twelve]] people working in his studio.",
          "Grace set up weekend classes for [[teenagers]].",
          "According to Grace, making a pot teaches [[patience]].",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "1. Question words, phrasal verbs, comparison and modals (Units 1–3)",
      instruction: "Choose the best answer.",
      items: [
        {
          q: "I'm new in town and I don't know ______ to get to the craft market.",
          options: ["what", "how", "whom", "which"],
          answer: 1,
          why: "'How to get to' asks about the way: question word + to-infinitive. 'What', 'whom' and 'which' do not fit 'get to a place'.",
        },
        {
          q: "The bakery on our street ______ last month because the rent became too high.",
          options: ["closed down", "set up", "took over", "passed down"],
          answer: 0,
          why: "'Close down' means stop doing business for ever, which is what happens when the rent is too high.",
        },
        {
          q: "The traffic in our city is getting ______ every year.",
          options: ["bad and bad", "more and more bad", "the worse", "worse and worse"],
          answer: 3,
          why: "'Comparative and comparative' shows something changing all the time. The comparative of 'bad' is 'worse'.",
        },
        {
          q: "The more you practise, ______ you will feel.",
          options: ["more confident", "the most confident", "the more confident", "most confident"],
          answer: 2,
          why: "Double comparative: 'the + comparative …, the + comparative …'. Both halves need 'the'.",
        },
        {
          q: "There are ______ cars in the old town now that the new metro line is open.",
          options: ["fewer", "less", "little", "much"],
          answer: 0,
          why: "'Cars' is a plural countable noun, so we use 'fewer'. 'Less', 'little' and 'much' go with uncountable nouns.",
        },
        {
          q: "You ______ ride your bike on this path. It's for people on foot only.",
          options: ["don't have to", "mustn't", "should", "needn't"],
          answer: 1,
          why: "'Mustn't' means it is not allowed. 'Don't have to' and 'needn't' only mean it is not necessary.",
        },
        {
          q: "If you feel stressed before an exam, ______ a short walk and breathe slowly.",
          options: ["taking", "you took", "will take", "take"],
          answer: 3,
          why: "A first conditional can have an imperative in the main clause to give advice: If you feel …, take ….",
        },
        {
          q: "At our school, you ______ wear a uniform on Fridays. You can wear your own clothes if you like.",
          options: ["mustn't", "have to", "don't have to", "must"],
          answer: 2,
          why: "'You can wear your own clothes if you like' shows there is a choice, so the uniform is not necessary: don't have to.",
        },
      ],
    },
    {
      kind: "gaps",
      title: "2. Past forms, wish, experiences and verb patterns (Units 4–6)",
      instruction: "Complete the sentences with the correct form of the verb in brackets. Write one to three words in each gap.",
      items: [
        "When I was small, my grandmother (tell) [[used to tell|would tell]] me a story every night.",
        "I (walk) [[was walking]] past the museum when I saw my old teacher.",
        "I wish I (live) [[lived]] closer to my school. It takes me an hour to get there.",
        "Have you ever (try) [[tried]] snorkelling over a coral reef?",
        "We (visit) [[visited]] the eco-tour centre last summer.",
        "(Explore) [[Exploring]] a new city on foot is the best way to get to know it.",
        "My parents don't allow me (stay) [[to stay]] out after nine o'clock.",
        "Many families have stopped (eat) [[eating]] dinner together every evening.",
      ],
    },
    {
      kind: "open",
      title: "3. Say it another way (Units 1–6)",
      instruction: "Rewrite the sentence so it means the same. Use the word or words in brackets.",
      items: [
        { q: "I don't know what I should say to the customers. (what to)", answer: "I don't know what to say to the customers." },
        { q: "The city centre is noisier than my village. (as)", answer: "My village is not as noisy as the city centre." },
        { q: "My grandfather often went fishing on Sundays when he was young, but he doesn't now. (used)", answer: "My grandfather used to go fishing on Sundays when he was young." },
        { q: "I'm sorry I can't speak French. (wish)", answer: "I wish I could speak French." },
        { q: "I started volunteering at the library two years ago. (for)", answer: "I have volunteered at the library for two years." },
        { q: "It is relaxing to make things from clay. (Making)", answer: "Making things from clay is relaxing." },
      ],
    },
    {
      kind: "choice",
      title: "Exam section A: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "The Green Lunch Break",
        paras: [
          "Last year, teachers at Westfield High School noticed that many students spent their whole lunch break looking at their phones. They were worried, because students seemed more tired and less focused in afternoon lessons. So the school introduced a new rule: from 12.30 to 1.15, phones must stay in lockers, and everyone has to spend at least twenty minutes outdoors.",
          "At first, many students complained. \"I didn't know what to do without my phone,\" admits Mia, a Year 9 student. But the school also opened its garden, set up table-tennis tables and started a walking club. Within a month, the playground was full of activity.",
          "The results have been encouraging. According to a survey, eight out of ten students say they feel more energetic in the afternoon, and fewer students visit the school nurse with headaches. \"If you give teenagers a real choice,\" says Mr Collins, the head teacher, \"most of them will choose to move.\"",
        ],
      },
      items: [
        {
          q: "The word \"encouraging\" in paragraph 3 is CLOSEST in meaning to ______.",
          options: ["worrying", "surprising", "promising", "boring"],
          answer: 2,
          why: "Encouraging results make you feel hopeful because they are good, so 'promising' is closest. 'Worrying' is the opposite.",
        },
        {
          q: "Why were the teachers worried?",
          options: [
            "Students seemed more tired and less focused in afternoon lessons.",
            "Students were spending too much money on phones.",
            "The playground was too crowded at lunchtime.",
            "Students did not want to eat lunch at school.",
          ],
          answer: 0,
          why: "Paragraph 1 gives the reason: 'students seemed more tired and less focused in afternoon lessons'.",
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "Students can use their phones for the first twenty minutes of lunch.",
            "Mia liked the new rule from the very first day.",
            "The school closed its garden to make space for table tennis.",
            "Fewer students now visit the school nurse with headaches.",
          ],
          answer: 3,
          why: "Paragraph 3 says 'fewer students visit the school nurse with headaches'. Phones stay in lockers, Mia complained at first and the garden was opened, not closed.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section B: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "CITY CENTRE: CAR-FREE ZONE 8 A.M.–8 P.M. DELIVERY VANS BEFORE 8 A.M. ONLY",
          options: [
            "Cars can enter the city centre only in the morning.",
            "During the day no cars may enter, but delivery vans can come in early in the morning.",
            "Delivery vans can enter the city centre at any time of day.",
            "People on foot cannot enter the city centre between 8 a.m. and 8 p.m.",
          ],
          answer: 1,
          why: "No cars are allowed from 8 a.m. to 8 p.m., and delivery vans may come in only before 8 a.m. The sign says nothing against people on foot.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section C: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "No building in Millbrook is taller than the clock tower.",
          options: [
            "The clock tower is taller than some buildings in Millbrook.",
            "Millbrook has many buildings that are taller than the clock tower.",
            "The clock tower is not as tall as other buildings in Millbrook.",
            "The clock tower is the tallest building in Millbrook.",
          ],
          answer: 3,
          why: "If no building is taller than the tower, the tower is the tallest. 'Taller than some buildings' is true but weaker, so it does not mean the same.",
        },
        {
          q: "It's a pity I don't have time to visit the history museum.",
          options: [
            "I wish I had time to visit the history museum.",
            "I wish I have time to visit the history museum.",
            "I wish I didn't have time to visit the history museum.",
            "I wish I had had time to visit the history museum.",
          ],
          answer: 0,
          why: "A wish about the present uses wish + past simple: I wish I had. 'Had had' is about the past, and 'didn't have' changes the meaning.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section D: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "MILLBROOK CRAFT FAIR",
        paras: [
          "The Millbrook Craft Fair will be held in the old market hall (29) ______ Saturday 12 April. Local artisans will show visitors how to make baskets, lanterns and pottery, and you are welcome to look (30) ______ the stalls and try a craft yourself. Entry is free for students.",
        ],
      },
      items: [
        {
          q: "",
          options: ["in", "at", "on", "by"],
          answer: 2,
          why: "We use 'on' with days and dates: on Saturday 12 April.",
        },
        {
          q: "",
          options: ["up", "around", "out", "down"],
          answer: 1,
          why: "'Look around' a place means walk round it and see what is there.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section E: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "Last summer, I went on my first eco-tour with my cousin Sam. ______ We spent three days snorkelling over a coral reef, learning about the fish and helping scientists to count them. It was the most unforgettable trip I have ever had, and now I want to become a marine biologist.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "I have never been interested in the sea or in animals.",
            "We stayed at home and watched films about the ocean.",
            "Unfortunately, the tour was cancelled because of bad weather.",
            "I had never seen the sea before, so I was both nervous and excited.",
          ],
          answer: 3,
          why: "The text goes on to describe the trip with excitement, so a sentence about feeling nervous and excited fits. The others contradict the rest of the text.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section F: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "Family life in Riverside has changed a lot over the last sixty years.",
          "a. Today, by contrast, most homes are smaller, and many young couples prefer to live on their own.",
          "b. In the past, three generations often lived together under one roof, sharing meals and housework.",
          "c. As a result, grandparents and grandchildren now meet mainly at weekends or during the holidays.",
        ],
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: ["a – b – c", "c – a – b", "b – a – c", "b – c – a"],
          answer: 2,
          why: "First the past (b), then 'Today, by contrast' (a), and 'As a result' gives the effect of that change (c).",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section G: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Sunday lunch",
        paras: [
          "When my mother was a child, her whole family (33) ______ have lunch together every Sunday. Nowadays, we are all so busy that we often forget (34) ______ in touch with each other, so last month my parents decided to bring back the old tradition.",
        ],
      },
      items: [
        {
          q: "",
          options: ["would", "was", "use to", "is"],
          answer: 0,
          why: "'Would + verb' describes a repeated action in the past. 'Use to' needs 'used to' here, and 'was' or 'is' cannot go before 'have'.",
        },
        {
          q: "",
          options: ["keeping", "to keep", "keep", "kept"],
          answer: 1,
          why: "'Forget to do' means not remember to do something you should do. 'Forget doing' is about a memory of the past.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section H: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "Have you ______ been to a craft village?",
          options: ["yet", "ever", "since", "for"],
          answer: 1,
          why: "'Ever' goes before the past participle in present perfect questions about experiences. 'Yet' goes at the end, and 'since' and 'for' need a time.",
        },
        {
          q: "______ in a big city can be exciting, but it is also tiring.",
          options: ["Live", "Lived", "To living", "Living"],
          answer: 3,
          why: "An -ing form can be the subject of a sentence: Living in a big city can be exciting.",
        },
        {
          q: "Jack: \"I've just won the school speaking contest!\" – Emma: \"______\"",
          options: [
            "Congratulations! You really deserve it.",
            "Never mind. Better luck next time.",
            "Thank you. It's very kind of you.",
            "Don't worry. I'll help you.",
          ],
          answer: 0,
          why: "Good news needs congratulations. 'Never mind' answers bad news, 'Thank you' answers a kind act and 'Don't worry' answers a problem.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section I: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "My grandparents / used / live / small village / where / everyone / know / each other.",
          options: [
            "My grandparents used to living in a small village where everyone knew each other.",
            "My grandparents use to live in a small village where everyone knows each other.",
            "My grandparents used to live in a small village where everyone knew each other.",
            "My grandparents used to live in small village where everyone knew each other.",
          ],
          answer: 2,
          why: "'Used to + verb' for a past situation, 'a small village' needs an article, and 'knew' keeps the past time.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section J: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        {
          q: "",
          options: ["^^h^^onest", "^^h^^our", "^^h^^ealthy", "^^h^^onour"],
          answer: 2,
          why: "The h in 'healthy' is pronounced /h/. In 'honest', 'hour' and 'honour' the h is silent.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section K: Word stress",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        {
          q: "",
          options: ["village", "preserve", "market", "workshop"],
          answer: 1,
          why: "'Preserve' is stressed on the second syllable (pre-SERVE). 'Village', 'market' and 'workshop' are stressed on the first.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section L: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "A new life for the old station",
        paras: [
          "For years, the old railway station in Westfield stood empty, and many people wanted it to be pulled down. However, (41) ______, a group of residents set up a plan to turn it into a community centre. Today the building has a café, a small library and rooms for art classes. (42) ______, it has brought new life to the streets around it: three new shops have opened nearby since last spring.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "because the building was too old to save",
            "the station was closed to the public",
            "and the council decided to knock it down",
            "instead of letting it fall down",
          ],
          answer: 3,
          why: "'However' shows a contrast with 'pulled down', and a phrase fits before the main clause: instead of letting it fall down. The others contradict the plan or are not grammatical after 'However,'.",
        },
        {
          q: "",
          options: [
            "As well as serving local people",
            "Although nobody uses the building",
            "Because the shops have closed down",
            "Instead of opening a café",
          ],
          answer: 0,
          why: "The centre serves local people and also helps the streets around it, so 'As well as serving local people' adds a second benefit. The other options contradict the text.",
        },
      ],
    },
  ],

  speaking: [
    "What is your favourite place in your neighbourhood? What do people do there?",
    "Is life better in a city or in the countryside? Why?",
    "What should teenagers do when they feel stressed about exams?",
    "How was your grandparents' life different from yours when they were your age?",
    "Talk for one minute about an experience you will never forget: what happened, who you were with and why it was special.",
  ],

  writing: {
    prompt:
      "Your English friend Leo is going to visit your town next month. He has written: \"What should I see, and what's the best way to get around?\" Write an email to Leo. Suggest two or three places to visit and give him some advice about getting around.",
    target: "100–130 words",
    model:
      "Hi Leo,\n\nI'm so glad you're coming! Here's what to do while you're here.\n\nFirst, you must visit the old craft street near the river. The artisans there have made pottery for generations, and you can even try a class. Second, the night market is the liveliest place in town, and the food is cheaper than in restaurants.\n\nAs for getting around, the metro is faster and more comfortable than the bus, especially in the rush hour. If you want to see the old town, rent a bike, because the streets are too narrow for cars. You don't have to buy a ticket for each trip: a day pass is better value.\n\nI can't wait to show you around!\nSam",
  },

  vnTip:
    "Ôn Unit 1–6, nhớ các dấu hiệu: từ để hỏi + to V (how to get, what to say); the + so sánh hơn, the + so sánh hơn; fewer + danh từ đếm được, less + danh từ không đếm được; mustn't là cấm, don't have to là không cần. Ever, never, since, for → hiện tại hoàn thành; used to, would → thói quen trong quá khứ; wish + quá khứ đơn cho điều ước ở hiện tại. Remember, forget, stop + to V và + V-ing khác nghĩa nhau, nên đọc kỹ ngữ cảnh trước khi chọn.",
};
