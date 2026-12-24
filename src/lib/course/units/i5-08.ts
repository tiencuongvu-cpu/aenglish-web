/** Academic IELTS Band 5–7, Unit 8, "Travel and its costs". Original material. Đảo Sen, the people quoted, the tour and all data are invented. */
import type { CourseUnit } from "../types";

export const I5_08: CourseUnit = {
  level: "I5",
  no: 8,
  code: "I5-08",
  title: "Travel and its costs",
  theme: "Tourism",
  topic: "places",
  ielts: "Reading matching features · Listening Part 2 talk · Task 2 discuss both views · Speaking Part 2",
  goals: [
    "match opinions and statements to the people in a passage (Reading matching features)",
    "use first and second conditionals to talk about real plans and imagined situations",
    "follow a Listening Part 2 talk with practical information and complete notes",
    "use the contractions I'd, you'll, it'd and won't naturally and recognise them when you listen",
    "give a Part 2 talk about a place you would like to visit, using conditionals",
    "write a Task 2 essay that discusses both views and gives your opinion, and a Task 1 line graph report",
  ],

  warmup: {
    intro: "Work in pairs. Share your answers, then agree on one piece of advice for tourists visiting your city.",
    questions: [
      "What is the most crowded place you have ever visited? How did you feel there?",
      "When you travel, do you prefer hotels, homestays or staying with friends? Why?",
      "Should tourists pay more than local people to visit famous places?",
    ],
  },

  reading: {
    title: "The price of paradise",
    lead: "In ten years, a small fishing island has become one of the most popular places on Vietnam's central coast. Five people describe what tourism has given, and what it has taken away.",
    paras: [
      "Ten years ago, Đảo Sen was a quiet fishing island of about 3,000 people, two hours by slow boat from the mainland. Visitors were rare, and the few who came slept in fishermen's houses and ate whatever had been caught that morning. Then two things happened almost at once. A fast ferry service cut the journey to forty minutes, and photographs of the island's white beaches began to spread on social media. Last year, the island received more than 400,000 visitors, and it is now one of the most talked-about destinations on the central coast.",
      "For many residents, the change has been a blessing. Trịnh Mai Anh turned three rooms of her family home into a guesthouse in 2017 and has since added a second building. \"In a good month, I earn more than my father earned from fishing in a whole year,\" she says. Just as important, in her view, is that young people no longer have to leave the island to find work: her own son manages the guesthouse's bookings, and her niece runs a small café next door. \"If the tourists stopped coming tomorrow,\" she adds, \"half the island would have no income.\"",
      "Others are less enthusiastic. Đinh Văn Sáu has fished the waters around the island for forty years. He complains that restaurants now buy the best of the catch at prices that local families cannot match, so his neighbours eat frozen fish from the mainland. Land has become expensive, too, and much of the coast has been sold to investors from Hà Nội and Hồ Chí Minh City, who have built hotels where fishing boats once landed. In summer, the island's infrastructure, designed for a few thousand residents, struggles to cope: fresh water runs short, and rubbish piles up faster than it can be shipped away.",
      "Dr Hugo Lindqvist, a Swedish researcher who has studied island tourism across Southeast Asia, believes that the debate about overtourism often focuses on the wrong number. \"The problem is rarely the total number of visitors,\" he argues. \"It is when and where they arrive.\" On Đảo Sen, around 70% of visitors come between June and August or at weekends, and most of them crowd onto the same three beaches. Dr Lindqvist also points to what economists call leakage: the money that tourists spend but that never reaches the local economy. When hotels are owned by outside companies and the food in their restaurants is imported, a large share of every holiday budget leaves the island on the next ferry.",
      "The local authorities have begun to respond. Võ Quang Hải, who heads the island's tourism office, has introduced a daily cap of 6,000 visitors during the peak season and an environmental fee of 50,000 dong per person, which is collected at the ferry terminal. The money will be used to build a water treatment plant and to improve waste collection. Single-use plastic bags and bottles have also been banned. Mr Hải admits that the fee is unpopular with tour companies, which fear losing customers, but he is firm. \"Unless we control numbers now, there will be nothing left for anyone to see.\"",
      "Not everyone agrees that charging visitors is the answer. Rosa Mendes, a travel writer who has visited the island several times, worries that fees and caps could turn travel into a privilege of the wealthy. She would prefer to see better information for visitors and cheaper accommodation in the off-season, so that people are encouraged to come at quieter times. \"Most visitors would behave differently if they understood the effect of their choices,\" she says. \"People want an authentic experience. They don't want to be part of the problem.\"",
      "There is no simple formula for getting the balance right. Tourism has given Đảo Sen jobs, a new school and a reason for its young people to stay, but it has also put pressure on its water, its land and its way of life. The real question is not whether people should travel, but who pays the costs of their travel, and whether the people who live in the places that tourists love will still be able to afford to live there in twenty years' time.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "IELTS Reading: Matching features",
        instruction:
          "Match each statement with the correct person, A–E. You may use any letter more than once. First, find and underline every person's name in the passage, because their ideas may appear in more than one place. The statements paraphrase what each person says or believes, so match the meaning, not the words.",
        items: [
          { q: "Tourism allows young people to find work without leaving home.", options: ["Trịnh Mai Anh", "Hugo Lindqvist", "Võ Quang Hải", "Rosa Mendes", "Đinh Văn Sáu"], answer: 0 },
          { q: "Much of the money that tourists spend does not stay in the local area.", options: ["Trịnh Mai Anh", "Hugo Lindqvist", "Võ Quang Hải", "Rosa Mendes", "Đinh Văn Sáu"], answer: 1 },
          { q: "Charging visitors extra may mean that only rich people can travel.", options: ["Trịnh Mai Anh", "Hugo Lindqvist", "Võ Quang Hải", "Rosa Mendes", "Đinh Văn Sáu"], answer: 3 },
          { q: "Local families can no longer afford the best fish caught near the island.", options: ["Trịnh Mai Anh", "Hugo Lindqvist", "Võ Quang Hải", "Rosa Mendes", "Đinh Văn Sáu"], answer: 4 },
          { q: "Money paid by visitors will be spent on water and rubbish services.", options: ["Trịnh Mai Anh", "Hugo Lindqvist", "Võ Quang Hải", "Rosa Mendes", "Đinh Văn Sáu"], answer: 2 },
          { q: "When visitors arrive matters more than how many of them there are in total.", options: ["Trịnh Mai Anh", "Hugo Lindqvist", "Võ Quang Hải", "Rosa Mendes", "Đinh Văn Sáu"], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction: "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "The island's population has doubled over the last ten years.", answer: "NOT GIVEN" },
          { q: "Most visitors arrive during the summer months or at weekends.", answer: "TRUE" },
          { q: "Tour companies support the new environmental fee.", answer: "FALSE" },
          { q: "Single-use plastic bottles are no longer allowed on the island.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
        items: [
          "During the peak season, the island accepts no more than [[6,000]] visitors a day.",
          "Economists use the word [[leakage]] for tourist money that never reaches the local economy.",
          "Visitors pay the environmental fee at the [[ferry terminal]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["destination", "noun", "a place that people travel to", "Đà Lạt is a popular destination for families and students from the south."],
      ["infrastructure", "noun", "the basic systems a place needs, such as roads, water supply and power", "The town's infrastructure was not built for so many visitors."],
      ["investor", "noun", "a person or company that puts money into a business to make a profit", "Foreign investors have built three new resorts on the coast."],
      ["overtourism", "noun", "a situation in which too many tourists visit a place and damage it", "Overtourism has made some old streets almost impossible to walk along."],
      ["leakage", "noun", "(in tourism) money spent by tourists that leaves the local area", "Leakage is high when most hotels are owned by companies from outside."],
      ["cap", "noun", "an upper limit on an amount or a number", "The park has a cap of 2,000 visitors a day."],
      ["fee", "noun", "an amount of money that you pay to do or use something", "Children under six do not have to pay the entrance fee."],
      ["peak season", "noun", "the busiest time of year for tourism", "Hotel prices double during the peak season."],
      ["off-season", "noun / adj", "the quiet time of year when few tourists visit", "We travelled in the off-season, so the beaches were empty."],
      ["accommodation", "noun", "a place to stay, such as a hotel, guesthouse or homestay", "Accommodation on the island is cheaper during the week."],
      ["authentic", "adj", "real and true to local traditions, not made for tourists", "We wanted an authentic meal, so we ate where the fishermen ate."],
      ["homestay", "noun", "a stay in a local family's home as a paying guest", "Our homestay in Mai Châu served the best breakfast of the trip."],
      ["handicrafts", "noun", "things such as baskets or cloth made by hand with traditional skills", "The village sells handicrafts made from bamboo and silk."],
      ["itinerary", "noun", "a plan of a journey, with the places you will visit and when", "Our itinerary includes two days in Huế and one in Hội An."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Hạ Long Bay is one of the most popular [[destinations]] in Vietnam.",
          "Prices are much lower in the [[off-season]], and the beaches are quieter.",
          "The guide emailed us the [[itinerary]] for all five days of the tour.",
          "We stayed in a [[homestay]] with a family who grew their own rice.",
          "The city has introduced a [[cap]] on the number of tour buses in the old quarter.",
          "Roads, water and power supply are all part of a town's [[infrastructure]].",
          "Many visitors want an [[authentic]] experience, not a copy made for tourists.",
          "Buying [[handicrafts]] directly from the makers keeps money in the village.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "Visitors must pay an entrance ___ of 40,000 dong.", options: ["fare", "fee", "price tag"], answer: 1 },
          { q: "It is very hard to find ___ in Sa Pa during the holidays.", options: ["accommodations", "an accommodation", "accommodation"], answer: 2 },
          { q: "Hotel prices are highest during the ___ season.", options: ["peak", "top", "high point"], answer: 0 },
          { q: "Several ___ have bought land along the coast.", options: ["investments", "invest", "investors"], answer: 2 },
          { q: "Some cities now suffer from ___, with streets too crowded to walk along.", options: ["overtourism", "overtourist", "overtravel"], answer: 0 },
        ],
      },
    ],
  },

  grammar: {
    title: "First and second conditionals",
    notice:
      "Find these sentences in the passage. Which one describes a real possibility that the speaker expects? Which ones describe an imagined situation? If the tourists stopped coming tomorrow, half the island would have no income. / Most visitors would behave differently if they understood the effect of their choices. / Unless we control numbers now, there will be nothing left for anyone to see.",
    rules: [
      ["first conditional: If + present simple, will / won't + infinitive", "if it rains heavily on the second day, we won't climb to the waterfall", "A real possibility in the future. Use it for plans, warnings and realistic results of a policy in Task 2."],
      ["unless = if … not", "Unless we control numbers now, there will be nothing left for anyone to see.", "unless + a positive verb. Do not write unless we don't control."],
      ["second conditional: If + past simple, would + infinitive", "If the tourists stopped coming tomorrow, half the island would have no income.", "An imagined or unlikely situation now or in the future. The past form does not mean past time."],
      ["second conditional with the if-clause second (no comma)", "Most visitors would behave differently if they understood the effect of their choices.", "Put the result first to make it the focus. No comma when if comes in the middle."],
      ["were, could and might in the second conditional", "If every famous site charged an entrance fee, families on low incomes might be unable to visit them at all.", "might / could = a less certain result. If I were you, … gives advice. Useful in Task 2 to show possible effects."],
    ],
    vn: "Tiếng Việt dùng \"nếu\" cho mọi loại điều kiện, nên người học hay viết \"will\" trong cả hai mệnh đề: \"If tourists will pay, …\" là sai. Sau if dùng hiện tại đơn (điều kiện có thật) hoặc quá khứ đơn (điều kiện giả định). Đừng trộn: \"If I have money, I would travel\" phải sửa thành \"If I had money, I would travel\" hoặc \"If I have money, I will travel\".",
    trap: [
      { wrong: "If tourists will pay a small fee, the beaches will be cleaner.", right: "If tourists pay a small fee, the beaches will be cleaner.", why: "Use the present simple, not will, in the if-clause of a first conditional." },
      { wrong: "If I would have more money, I would travel to Japan.", right: "If I had more money, I would travel to Japan.", why: "In a second conditional, would goes in the result clause only. The if-clause takes the past simple." },
      { wrong: "If the government bans plastic bags, the island would be cleaner.", right: "If the government banned plastic bags, the island would be cleaner. (or: If the government bans plastic bags, the island will be cleaner.)", why: "Do not mix the two conditionals. Choose first (real) or second (imagined) and keep both clauses in that pattern." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "If it ___ tomorrow, we'll visit the museum instead.", options: ["will rain", "rains", "rained"], answer: 1 },
          { q: "If I ___ a lot of money, I would travel around the world.", options: ["had", "have", "would have"], answer: 0 },
          { q: "We won't get a room ___ we book early.", options: ["if", "when", "unless"], answer: 2 },
          { q: "If tourists understood the problem, they ___ more carefully.", options: ["will behave", "would behave", "behaved"], answer: 1 },
          { q: "If I ___ you, I'd travel in the off-season.", options: ["am", "would be", "were"], answer: 2 },
          { q: "If the island ___ a daily cap, the beaches will be less crowded.", options: ["introduces", "introduced", "would introduce"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. First or second conditional?",
        instruction: "Complete each sentence with the correct form of the verb in brackets. Decide whether the situation is real (first conditional) or imagined (second conditional).",
        items: [
          "If we leave at seven, we [[will avoid|'ll avoid]] the heat. (avoid)",
          "If I [[won]] a free ticket, I would go to Iceland. (win)",
          "Unless you [[bring]] waterproof shoes, you won't be able to walk to the waterfall. (bring)",
          "If tourism stopped tomorrow, many families [[would lose]] their income. (lose)",
          "If the fee [[is]] too high, fewer students will visit the island. (be)",
          "Most visitors would behave differently if they [[knew]] the effects of their choices. (know)",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from students' essays and Speaking answers. Each has one mistake with a conditional. Write the correct sentence.",
        items: [
          { q: "If the government will invest in public transport, there will be less traffic.", answer: "If the government invests in public transport, there will be less traffic." },
          { q: "If I have enough money, I would visit New Zealand.", answer: "If I had enough money, I would visit New Zealand. (or: If I have enough money, I will visit New Zealand.)" },
          { q: "Unless tourists don't respect local customs, they will cause problems.", answer: "Unless tourists respect local customs, they will cause problems. (or: If tourists don't respect local customs, they will cause problems.)" },
          { q: "If tourism disappeared, many people will lose their jobs.", answer: "If tourism disappeared, many people would lose their jobs." },
          { q: "If I was a minister, I will make museums free for students.", answer: "If I were (or was) a minister, I would make museums free for students." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 2: before a mountain walk",
    context: "You will hear a group leader talking to a group of travellers the evening before a three-day walk to a mountain village. First, read the notes and the questions.",
    speakers: {
      Claire: "female, British, experienced trekking group leader, warm and practical",
    },
    script: [
      ["Claire", "Good evening, everyone, and welcome to the start of our three-day walk. I'm Claire, and I'll be your group leader, together with Sùng, who grew up in the village we're walking to and will be our local guide. Before we set off tomorrow, I'd like to go through the itinerary and a few practical things."],
      ["Claire", "Please stop me if anything isn't clear as I go along. And while we're walking, do ask Sùng about life in the village. He knows every family there, and he's much better at answering those questions than I am."],
      ["Claire", "First, the timetable. Breakfast is at half past six, and we'll leave the hotel at seven sharp. I know that sounds early, but if we leave any later, we'll be walking in the hottest part of the day. The first day is the longest: about fourteen kilometres. Oh, sorry, I've just been told that the lower path is closed because of a landslide, so we'll take the upper route, which makes it sixteen kilometres. Don't worry, most of it's downhill."],
      ["Claire", "We'll be staying in two homestays, both run by families in the village. The rooms are simple, with mattresses on the floor and mosquito nets, but they're clean, and the food is wonderful. One thing to remember: the families don't serve the evening meal before half past seven, so if you tend to get hungry, bring some snacks with you. There's a small shop in the village, but it doesn't always open."],
      ["Claire", "There's hot water in both homestays, but only for a couple of hours in the evening, so it's worth having your shower soon after we arrive. And the mobile signal is weak in the village, so tell your families tonight that you may not be in touch for a day or two."],
      ["Claire", "Now, money. The price of your trip covers all meals, the homestays and Sùng's fee. What it doesn't include is the village contribution of 100,000 dong per person. That goes into a fund that the village council manages, and last year it paid for solar lights along the main path and a new roof for the school. We'll collect it in cash on the first evening."],
      ["Claire", "A few rules. Please don't give sweets or money to children. I know it feels kind, but if children learn that tourists give them things, they'll start missing school to wait by the path. If you'd like to help, the best thing you can do is buy handicrafts directly from the women's cooperative, which has a small shop next to the school. And please ask before you photograph anyone. Most people will say yes, but some older people prefer not to be photographed, and we respect that."],
      ["Claire", "The weather. It's the rainy season, so if it rains heavily on the second day, we won't climb to the waterfall. We'll visit the rice terraces instead, which are much closer. Either way, you'll need waterproof shoes. Trainers are fine on the first day, but they'd be dangerous on the wet rocks near the waterfall."],
      ["Claire", "You won't have to carry your main bag. Horses will take the big bags from one homestay to the next, so you'll only need a small day bag with water, a hat and sun cream."],
      ["Claire", "Finally, rubbish. There's no collection service in the village, so everything we carry in, we carry out. Each of you will get a small cloth bag tomorrow morning for your own rubbish. If everyone does that, we'll leave the village exactly as we found it."],
      ["Claire", "Right, any questions? No? Then I'll see you at breakfast. And if you can't sleep tonight because you're excited, it'd be a good idea to pack your bag now rather than at six in the morning."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Part 2: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "Why does the group leave at seven o'clock?", options: ["to avoid walking in the greatest heat", "to catch a bus to the village", "because the path closes later in the day"], answer: 0 },
          { q: "Why is the first day's walk longer than planned?", options: ["The group will visit the waterfall first.", "The lower path is closed.", "The homestay has moved."], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening Part 2: Note completion",
        instruction:
          "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. In Part 2, the speaker sometimes gives one figure and then changes it, so keep listening after the first number.",
        items: [
          "Distance on day 1: [[16|sixteen]] kilometres",
          "Evening meal in the homestays: not before half past [[seven]]",
          "Village contribution: [[100,000]] dong per person, paid in cash",
          "Last year the fund paid for solar lights and a new roof for the [[school]]",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 2: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "According to Claire, what is the best way to help the village?", options: ["give money to the children", "donate clothes to the school", "buy goods from the women's cooperative"], answer: 2 },
          { q: "What will the group do if it rains heavily on the second day?", options: ["stay in the homestay", "go to the rice terraces", "walk to the waterfall in the afternoon"], answer: 1 },
          { q: "What kind of shoes does Claire say walkers will need?", options: ["waterproof shoes", "trainers for the whole trip", "light sandals"], answer: 0 },
          { q: "What will each walker be given tomorrow morning?", options: ["a map of the route", "a bag for their own rubbish", "a raincoat"], answer: 1 },
        ],
      },
    ],
    pause: 6,
  },

  pron: {
    title: "Contractions: I'd, you'll, it'd",
    explain: [
      "In conditionals, would and will are almost always contracted in speech: I'd /aɪd/, you'd /juːd/, it'd /ˈɪtəd/, I'll /aɪl/, you'll /jʊəl/ or /jɔːl/, we'll /wɪl/. Full forms (I would, you will) sound slow and stiff, unless you want to stress them.",
      "I'd can mean I would or I had. Listen to the next word: I'd go (would + infinitive) / I'd never seen (had + past participle).",
      "won't /wəʊnt/ and want /wɒnt/ sound different: we won't climb / we want to climb. In Listening, a missed won't changes the answer, so train your ear as well as your mouth.",
    ],
    drill: [
      "I'd · you'd · it'd · we'd · they'd",
      "I'll · you'll · it'll · we'll · they'll",
      "If I had more time, I'd go to Hà Giang.",
      "If it rains, we'll visit the rice terraces.",
      "If it rains, we won't climb to the waterfall.",
      "Trainers? They'd be dangerous on the wet rocks.",
      "It'd be a good idea to pack your bag tonight.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Contractions in conditionals",
        instruction: "Say each sentence aloud. Choose the correct answer.",
        items: [
          { q: "\"I'd go if I had the time.\" What does I'd mean here?", options: ["I would", "I had"], answer: 0 },
          { q: "\"I'd never seen the sea before that trip.\" What does I'd mean here?", options: ["I would", "I had"], answer: 1 },
          { q: "How do you say it'd?", options: ["/ˈɪtəd/ (two syllables)", "/ɪtd/ (one syllable)", "/aɪd/"], answer: 0 },
          { q: "\"We ___ climb if it's raining.\" Which word sounds like /wəʊnt/?", options: ["want", "won't", "went"], answer: 1 },
          { q: "\"If it rains, ___ go to the terraces.\" Which contraction is correct?", options: ["we'd", "we've", "we'll"], answer: 2 },
          { q: "\"If I won a trip, ___ take my parents.\" Which contraction is correct?", options: ["I'd", "I'll", "I've"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you like travelling? Why or why not?",
      "Where did you go on your last holiday?",
      "Do you prefer to travel alone or with other people?",
      "Are there many tourists in your home town? What do they usually do there?",
    ],
    card: {
      cue: "Describe a place you would like to visit in the future.",
      points: ["where it is", "how you know about it", "what you would do there"],
      explain:
        "and explain why you would like to go there. In your minute, write two or three key words for each point. The cue is about an imagined trip, so plan with the second conditional (If I went, I'd …); switch to the first conditional (If I go next year, I'll …) only for a real plan. Keep your strongest reason for the end, and finish with a short comment so the examiner knows you have finished.",
    },
    notes: [
      "Hà Giang: mountains, far north, border",
      "colleague's photos; travel videos",
      "5 days; local driver (not a confident rider)",
      "homestays; October–November, buckwheat flowers",
      "different landscape; responsible tourist",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'd like to talk about Hà Giang, a mountainous province in the far north of Vietnam, right on the border with China. I've never been there, but it's been at the top of my list for a few years now.\n\nI first heard about it from a colleague who went there with some friends. She showed me photos of the limestone mountains and the narrow roads that wind along the edge of deep valleys, and I honestly couldn't believe they were taken in Vietnam. Since then, I've watched quite a lot of travel videos about it.\n\nIf I went, I'd probably spend about five days there. A lot of young people ride motorbikes around the province themselves, but I'm not a very confident rider, so I'd hire a local driver instead. I'd stay in homestays run by local families rather than in hotels, because I'd like to try their food and learn a bit about their way of life. And if I manage to go next year, I'll try to go in October or November, when the buckwheat flowers cover the hills.\n\nI think the main reason I want to go is that I've lived in cities all my life, and I'd love to see a landscape that's completely different. But I've also read that some villages are getting very crowded, so if I visited, I'd try to be a responsible tourist: travel outside the busiest weekends, buy things from local people and take all my rubbish home with me. I think it'd be a really memorable trip.",
    },
    part3: [
      "What are the main benefits of tourism for a country like Vietnam?",
      "How can tourism damage the places that people visit?",
      "Should the number of tourists at famous places be limited? Why or why not?",
      "How do you think people will travel in twenty years' time?",
    ],
    phrases: [
      "It's been at the top of my list for …",
      "I first heard about it from …",
      "If I went, I'd probably …",
      "I'd … rather than …, because …",
      "And if I manage to go next year, I'll …",
      "I think the main reason I want to go is that …",
      "If I visited, I'd try to …",
      "I think it'd be a really memorable trip.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Discuss both views",
        task: 2,
        prompt:
          "Some people think that popular tourist destinations should charge visitors a fee to protect the local environment. Others believe that travel should remain affordable for everyone. Discuss both these views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–290 words",
        plan: [
          { role: "Intro", idea: "Paraphrase both views and give your opinion briefly", develop: ["crowded places struggle to protect beaches, forests, buildings", "opinion: a modest fee is justified"] },
          { role: "Body 1", idea: "View 1: travel should stay affordable", develop: ["travel helps people understand other cultures", "fees could keep low-income families away", "tourists already pay taxes on hotels and food"] },
          { role: "Body 2", idea: "View 2: visitors should pay for the damage", develop: ["water, rubbish, worn paths: costs fall on residents", "money for waste collection, clean water, repairs", "fewer crowds at the busiest times"] },
          { role: "Body 3", idea: "Your opinion, with conditions", develop: ["low fees, money spent openly on the place", "discounts for students and local residents"] },
          { role: "Conclusion", idea: "Restate the opinion", develop: ["affordable travel matters, but a fair and transparent fee is reasonable"] },
        ],
        model:
          "Tourism has made many beautiful places very crowded, and some now struggle to protect their beaches, forests and historic buildings. One view is that popular destinations should charge visitors a fee, while another is that travel should remain affordable for everyone. Both views have merit, but I believe that a modest fee is justified.\n\nThose who oppose fees argue that travel should not be a privilege of the rich. Seeing new places helps people, especially the young, to understand other cultures and their own country better. If every famous site charged an entrance fee, families on low incomes might be unable to visit them at all. Opponents also point out that tourists already pay taxes on hotels and food, so an extra charge may seem unfair.\n\nOn the other hand, supporters of fees argue that visitors should help to pay for the damage they cause. Large numbers of tourists use water, produce rubbish and wear down paths, and these costs usually fall on local residents. If each visitor paid a small charge, the money could be used for waste collection, clean water and repairs. A fee may also reduce crowds at the busiest times, which would improve the experience for everyone.\n\nIn my opinion, the second argument is stronger, provided that fees are kept low and the money is spent openly on the place itself. A charge of a few dollars would not stop most people from travelling, but it would make a real difference to a small island or a mountain village. Discounts for students and local residents would keep such places open to all.\n\nIn conclusion, although affordable travel is important, I believe that a fair and transparent fee is a reasonable way to protect popular destinations.",
        trap:
          "Discuss both views AND give your opinion has three parts, and many Band 5–6 essays forget the third. Give each view its own paragraph, written as other people's views (Those who … argue that …), then state your own view clearly in the introduction and develop it in its own paragraph. Use the second conditional (If every site charged …, families might …) for imagined policies.",
      },
      {
        label: "Writing Task 1 · Line graph",
        task: 1,
        prompt:
          "The line graph shows the number of visitors to three tourist destinations in one country between 2010 and 2025 (practice data). The figures are given in the table below. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Visitors per year (thousands)",
          head: ["Year", "Coastal town", "Mountain town", "Historic city"],
          rows: [
            ["2010", "120", "40", "300"],
            ["2015", "260", "70", "340"],
            ["2020", "150", "90", "210"],
            ["2025", "410", "180", "360"],
          ],
        },
        target: "170–190 words",
        plan: [
          { role: "Intro + overview", idea: "Paraphrase; all three higher in 2025; coastal town fastest and top by 2025; mountain town the only steady rise", develop: ["no figures in the overview", "mention the fall in 2020 for two places"] },
          { role: "Body 1", idea: "2010 to 2015", develop: ["historic city 300,000, coastal 120,000, mountain 40,000", "coastal more than doubled to 260,000; historic city 340,000"] },
          { role: "Body 2", idea: "2020 fall, recovery and the mountain town", develop: ["150,000 and 210,000 in 2020 → 410,000 and 360,000", "coastal town overtook the historic city", "mountain town 70,000 → 90,000 → 180,000"] },
        ],
        model:
          "The line graph shows how many visitors three tourist destinations received between 2010 and 2025.\n\nOverall, all three places attracted more visitors in 2025 than in 2010, although two of them saw a temporary fall in 2020. The coastal town grew the fastest and became the most visited destination by the end of the period, while the mountain town was the only one to grow without interruption.\n\nIn 2010, the historic city was by far the most popular destination, with 300,000 visitors, compared with 120,000 for the coastal town and just 40,000 for the mountain town. Over the next five years, the coastal town more than doubled its numbers to 260,000, while the historic city rose more slowly to 340,000.\n\nIn 2020, visitor numbers dropped to 150,000 in the coastal town and 210,000 in the historic city. However, both recovered strongly, reaching 410,000 and 360,000 respectively in 2025, which meant that the coastal town overtook the historic city. Meanwhile, the mountain town grew steadily throughout, from 70,000 in 2015 to 90,000 in 2020, before doubling to 180,000.",
      },
    ],
  },

  study: {
    grammar: [
      ["first conditional for a real possibility", "if it rains heavily on the second day, we won't climb to the waterfall", "If + present simple, will / won't + infinitive"],
      ["unless = if … not", "Unless we control numbers now, there will be nothing left for anyone to see.", "no not after unless"],
      ["second conditional for an imagined situation", "If I went, I'd probably spend about five days there.", "If + past simple, would + infinitive"],
      ["second conditional with might for a possible effect", "If every famous site charged an entrance fee, families on low incomes might be unable to visit them at all.", "might = a less certain result"],
    ],
    vocab: [
      ["destinations", "places that people travel to"],
      ["infrastructure", "basic systems such as roads, water and power"],
      ["overtourism", "too many tourists damaging a place"],
      ["leakage", "tourist money that leaves the local area"],
      ["peak season", "the busiest time of year for tourism"],
      ["off-season", "the quiet time of year"],
      ["authentic", "real and true to local traditions"],
      ["itinerary", "a plan of a journey"],
    ],
    phrases: [
      "one of the most talked-about destinations",
      "a privilege of the wealthy",
      "struggles to cope",
      "a daily cap of 6,000 visitors",
      "an authentic experience",
      "getting the balance right",
      "Both views have merit",
      "a fair and transparent fee",
    ],
    sentences: [
      "The real question is not whether people should travel, but who pays the costs of their travel",
      "Most visitors would behave differently if they understood the effect of their choices.",
      "A charge of a few dollars would not stop most people from travelling, but it would make a real difference to a small island or a mountain village.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "If it [[rains]] tomorrow, we'll visit the rice terraces. (rain)",
        "If I had more money, I [[would|'d]] travel around Asia.",
        "We won't find a room [[unless]] we book early.",
        "If I [[were|was]] you, I'd travel in the off-season.",
        "Hotel prices double during the [[peak]] season.",
        "Most hotels on the island are owned by [[investors]] from the mainland.",
        "Visitors pay an environmental [[fee]] of 50,000 dong.",
        "We stayed in a [[homestay]] with a family of rice farmers.",
        "Our guide sent us the [[itinerary]] a week before the trip.",
      ],
    },
  ],

  vnTip:
    "Với dạng Matching features (nối ý với người), hãy gạch chân tên mọi người trong bài trước, vì ý kiến của một người có thể nằm ở nhiều đoạn. Câu hỏi thường diễn đạt lại lời của họ bằng từ khác, nên hãy so nghĩa, không so từ. Khi viết Task 2 dạng Discuss both views, đừng quên phần thứ ba của đề: nêu rõ quan điểm của bạn ngay ở mở bài và nhắc lại ở kết bài.",
};
