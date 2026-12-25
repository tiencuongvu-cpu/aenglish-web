/** Grade 10 Entrance English, Unit 2, "City life". Original material for the Hà Nội Grade 10 entrance exam course. */
import type { CourseUnit } from "../types";

export const G9_02: CourseUnit = {
  level: "G9",
  no: 2,
  code: "G9-02",
  title: "City life",
  theme: "City life and transport",
  topic: "places",
  ielts: "Closest meaning: comparison · Sentence completion: double comparatives · Pronunciation",
  goals: [
    "read a then-and-now article about a growing city and answer exam-style questions on it",
    "compare places with comparatives, superlatives, (not) as … as, twice as … as, less and fewer",
    "use double comparatives: the more … the more, and more and more / busier and busier",
    "talk about city life and transport with words such as bustling, congested, rush hour, commute and liveable",
    "say the letters ou and ow as /aʊ/, /əʊ/ or /ʌ/, and spot the odd one out in exam questions",
    "compare two places for one minute, and write an email and a paragraph about city or country life",
  ],

  warmup: {
    intro: "Work with a partner. Think about the biggest city you know and the place where you live.",
    questions: [
      "How do you usually get to school, and how long does the journey take?",
      "What is the best thing about living in a big city? What is the worst thing?",
      "Would you rather live in a city centre, in the suburbs or in the countryside? Why?",
    ],
  },

  reading: {
    title: "Northgate: from fishing port to busy city",
    lead: "For a school project, Mia Turner, 15, asked her grandmother how their city has changed in the last fifty years.",
    paras: [
      "When my grandmother was my age, Northgate was a small fishing port with one main street and a market by the harbour. \"It wasn't as exciting as it is now,\" she told me, \"but it was much quieter and cleaner.\" Today Northgate is the third largest city in the country, and more and more people move here every year to study and work.",
      "The city centre has changed the most. Glass skyscrapers have replaced the old wooden houses near the harbour, and the downtown area is now one of the most bustling places in the region. For young people, there is far more to do than there was fifty years ago. However, life downtown is also pricey. A small flat there costs twice as much as a house in the suburbs, so many families live further out and commute every day.",
      "Getting around has become the biggest problem. At rush hour, the main roads are so congested that a ten-kilometre journey can take an hour. The more cars there are, the worse the air becomes. Grandma remembers a time when most people walked or cycled. \"There were fewer cars, less noise and less pollution,\" she says.",
      "The council is now trying to make Northgate more liveable. Three years ago, the first metro line opened, and it carries fifty thousand passengers a day. It is faster and cheaper than driving, and it is almost as comfortable as a taxi. The council has also built new cycle lanes and wider pavements, and planted thousands of trees. The greener the streets are, the happier the residents seem to be.",
      "Is Northgate a better place to live than it used to be? Grandma isn't sure. \"It's more convenient, but people are busier and they have less time for each other,\" she says. For me, the city is the most interesting place in the world, but I can understand why she misses the quiet little port.",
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
              "why the writer's grandmother wants to leave Northgate",
              "how Northgate has grown and how life there has changed",
              "how to travel around a big city cheaply",
              "the history of fishing in Northgate",
            ],
            answer: 1,
          },
          {
            q: "The word 'it' in paragraph 4 refers to ______.",
            options: ["the city council", "Northgate", "the first metro line", "a taxi"],
            answer: 2,
          },
          {
            q: "The word 'congested' in paragraph 3 is closest in meaning to ______.",
            options: ["full of traffic", "wide and new", "dangerous", "quiet"],
            answer: 0,
          },
          {
            q: "Which of the following is TRUE according to the passage?",
            options: [
              "A flat downtown costs less than a house in the suburbs.",
              "The writer's grandmother thinks the city is better in every way.",
              "Most people in Northgate walk or cycle to work today.",
              "The metro is faster and cheaper than driving.",
            ],
            answer: 3,
          },
        ],
      },
      {
        kind: "tfng",
        title: "True or false",
        instruction: "Read the article again. Write TRUE or FALSE.",
        items: [
          { q: "When the writer's grandmother was young, Northgate had only one main street.", answer: "TRUE" },
          { q: "Many families live in the suburbs because flats downtown are expensive.", answer: "TRUE" },
          { q: "The first metro line opened ten years ago.", answer: "FALSE" },
          { q: "The writer's grandmother is sure that Northgate is a better place to live now.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete the sentences with words from the article. Use no more than two words for each gap.",
        items: [
          "Glass [[skyscrapers]] have replaced the old wooden houses near the harbour.",
          "The first metro line carries [[fifty thousand]] passengers a day.",
          "The council has built new cycle lanes and wider [[pavements]].",
          "Grandma says that people now have less [[time]] for each other.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["bustling", "adj", "full of busy, noisy people and activity", "The night market is bustling with shoppers and street musicians."],
      ["congested", "adj", "so full of traffic that it is difficult to move", "The road to the airport is always congested on Friday evenings."],
      ["rush hour", "noun", "the busy times of day when most people travel to or from school or work", "We leave home at seven to avoid the rush hour."],
      ["metro", "noun", "an underground or overground train system in a city", "You can get from the station to the museum by metro in ten minutes."],
      ["downtown", "adj, adv", "in or to the centre of a city, where the shops and offices are", "My uncle works downtown, so he takes the train every day."],
      ["pricey", "adj", "expensive (informal)", "The cafés near the harbour are nice but a bit pricey."],
      ["liveable", "adj", "pleasant and comfortable to live in", "Parks and quiet streets make a city more liveable."],
      ["skyscraper", "noun", "a very tall modern building in a city", "From the top of the skyscraper, the cars look like toys."],
      ["commute", "verb, noun", "to travel regularly between home and school or work; this journey", "My mum commutes forty kilometres to the hospital where she works."],
      ["suburb", "noun", "an area where people live, outside the centre of a city", "We moved to a quiet suburb with a big park."],
      ["cycle lane", "noun", "a part of a road that only bicycles can use", "The new cycle lane goes all the way from my house to school."],
      ["public transport", "noun", "buses, trains and metros that everyone can use", "Students can use public transport for half price."],
      ["pollution", "noun", "dirty air, water or noise that harms people and nature", "Noise pollution makes it hard to sleep near the motorway."],
      ["resident", "noun", "a person who lives in a particular place", "The residents of our street asked the council for a zebra crossing."],
    ],
    vn: "Nói \"live / work downtown\" (ở / làm việc ở khu trung tâm), không cần \"in\". \"Commute\" vừa là động từ (đi lại hằng ngày giữa nhà và nơi học, làm việc) vừa là danh từ (a long commute). \"Pricey\" là từ thân mật, nghĩa như \"expensive\".",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "We always leave home early to avoid the [[rush hour]] traffic.",
          "On Saturday mornings the market is [[bustling]] with shoppers and street musicians.",
          "My dad has a long [[commute]]: he spends an hour on the train every morning.",
          "Many families move to the [[suburbs]] because houses there are bigger and cheaper.",
          "The council wants to make the city more [[liveable]] by building parks and cycle lanes.",
          "Restaurants downtown are quite [[pricey]], so we usually eat at home.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocations and word forms",
        instruction: "Choose the word that best completes each sentence.",
        items: [
          { q: "We got stuck in a traffic ______ on the way to the station.", options: ["crowd", "jam", "group", "pile"], answer: 1 },
          { q: "The city needs better public ______ so that people leave their cars at home.", options: ["transport", "travel", "trip", "journey"], answer: 0 },
          { q: "Air ______ is a serious problem in many big cities.", options: ["pollute", "polluted", "pollution", "polluting"], answer: 2 },
          { q: "Since it built new parks, Northgate has become one of the most ______ cities in the region.", options: ["live", "lives", "life", "liveable"], answer: 3 },
          { q: "Most people in the suburbs ______ to work by train.", options: ["community", "commute", "commuter", "commuting"], answer: 1 },
          { q: "The streets downtown are always ______ at rush hour.", options: ["congested", "congest", "congestion", "congesting"], answer: 0 },
          { q: "The ______ of Harbour Road voted for a new cycle lane.", options: ["reside", "residential", "residents", "resides"], answer: 2 },
        ],
      },
    ],
  },

  grammar: {
    title: "Comparison: comparatives, superlatives, (not) as … as, double comparatives, less and fewer",
    notice:
      "Find these phrases in the article. Which one compares two things? Which one says two things are not equal? Which one shows that one change causes another? Which one shows a change that keeps growing? Which one talks about amounts of things you cannot count? faster and cheaper than driving / It wasn't as exciting as it is now / The more cars there are, the worse the air becomes / more and more people move here / less noise and less pollution",
    rules: [
      ["short adjective + -er than; more / less + long adjective + than", "It is faster and cheaper than driving", "Compare two things. One syllable: faster; -y → -ier: busier; two or more syllables: more convenient, less crowded. Irregular: good → better, bad → worse, far → further."],
      ["the + -est / the most + adjective; one of the most … + plural noun", "the downtown area is now one of the most bustling places in the region", "Compare one thing with the whole group: the biggest problem, the most interesting place. After 'one of the', use a plural noun."],
      ["(not) as + adjective + as; twice / three times as much as", "It wasn't as exciting as it is now", "as … as = the same; not as … as = less. Twice as much as compares amounts: a small flat there costs twice as much as a house in the suburbs."],
      ["the + comparative …, the + comparative …", "The more cars there are, the worse the air becomes", "When one thing changes, another thing changes with it. Both halves begin with 'the' and have their own subject and verb."],
      ["more and more / -er and -er; fewer + plural noun, less + uncountable noun", "more and more people move here every year", "A change that keeps growing: busier and busier, more and more crowded. Fewer cars (countable), less noise (uncountable)."],
    ],
    signals: {
      head: ["equal", "not equal", "changing together"],
      rows: [
        ["as … as, the same as, just as", "-er than, more … than, less … than", "the more …, the more …"],
        ["almost as, nearly as, twice as … as", "much, far, a lot + comparative", "more and more, fewer and fewer, busier and busier"],
      ],
    },
    vn: "Không dùng \"more\" cùng đuôi \"-er\" (more bigger ✗). Nhấn mạnh so sánh hơn bằng \"much / far / a lot\", không dùng \"very\". Cấu trúc \"càng … càng\": The + so sánh hơn + S + V, the + so sánh hơn + S + V. \"Fewer\" đi với danh từ đếm được số nhiều (fewer cars), \"less\" đi với danh từ không đếm được (less noise).",
    trap: [
      { wrong: "The city is very more bigger than my town.", right: "The city is much bigger than my town.", why: "Do not use more with an -er adjective, and use much, far or a lot (not very) before a comparative." },
      { wrong: "The more cars there are, the air becomes worse.", right: "The more cars there are, the worse the air becomes.", why: "In a double comparative, both halves start with the + comparative, then the subject and verb." },
      { wrong: "There are less buses in my village than in the city.", right: "There are fewer buses in my village than in the city.", why: "Buses is a plural countable noun, so use fewer. Less goes with uncountable nouns such as noise or traffic." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "The metro is ______ than the bus at rush hour.", options: ["fast", "faster", "fastest", "more fast"], answer: 1 },
          { q: "Harbour Road is ______ street in Northgate.", options: ["the most bustling", "more bustling", "most bustling", "the more bustling"], answer: 0 },
          { q: "There are ______ shops in my village than in the town.", options: ["less", "little", "fewer", "least"], answer: 2 },
          { q: "The ______ the city gets, the more expensive the flats become.", options: ["big", "biggest", "more big", "bigger"], answer: 3 },
          { q: "Our town isn't ______ crowded as the capital.", options: ["than", "as", "more", "the"], answer: 1 },
          { q: "Life in the city is getting ______.", options: ["busy and busy", "the busier", "busier and busier", "more busier"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the correct form",
        instruction: "Write the correct form of the word in brackets. Add the or more if you need to.",
        items: [
          "The new cycle lane is (wide) [[wider]] than the old one.",
          "Rush hour is (bad) [[the worst]] time to drive downtown.",
          "Flats in the city centre are (expensive) [[more expensive]] than flats in the suburbs.",
          "The (long) [[longer]] Noah stays in the city, the (much) [[more]] he likes it.",
          "There is (little) [[less]] pollution in the countryside than in the city.",
          "My commute takes twice as (long) [[long]] as my sister's.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same as the first one. Begin with the words in brackets.",
        items: [
          { q: "My village is quieter than the city. (The city isn't …)", answer: "The city isn't as quiet as my village." },
          { q: "No street in Northgate is as busy as Harbour Road. (Harbour Road is …)", answer: "Harbour Road is the busiest street in Northgate." },
          { q: "When you leave home late, you meet more traffic. (The later …)", answer: "The later you leave home, the more traffic you meet." },
          { q: "The bus is not as fast as the metro. (The metro …)", answer: "The metro is faster than the bus." },
          { q: "There were more trees here in the past than there are now. (There are fewer …)", answer: "There are fewer trees here now than there were in the past." },
        ],
      },
    ],
  },

  listening: {
    title: "City or village?",
    context: "You will hear Emma, who lives in Northgate, talking to her cousin Noah. Noah lives in Ashby, a small village in the hills, and is staying with Emma for a week.",
    speakers: {
      Emma: "female, British, Year 10 student, lively and curious",
      Noah: "male, British, Year 10 student, friendly and thoughtful",
    },
    script: [
      ["Emma", "So, Noah, you've been in Northgate for three days now. What do you think of the city?"],
      ["Noah", "It's amazing! It's much bigger and busier than I expected. Ashby feels like a toy village compared with this."],
      ["Emma", "What's the biggest difference for you?"],
      ["Noah", "The noise, definitely. In Ashby the loudest sound at night is an owl. Here I can hear cars until two in the morning."],
      ["Emma", "You get used to it. And the city has some great things too. Public transport is cheap and fast. With a student card, the metro costs almost nothing."],
      ["Noah", "That's far better than our bus. At home there are only four buses a day, and the last one leaves at six."],
      ["Emma", "Really? That must be difficult."],
      ["Noah", "It is. I have to cycle eight kilometres to school, and when it rains, it's awful. My commute is longer than yours, even without any traffic."],
      ["Emma", "Well, I'd love to have your fresh air. The pollution here gets worse in winter, and the downtown streets are really crowded at rush hour."],
      ["Noah", "True, but there are fewer things to do in Ashby. There's no cinema, and the nearest sports centre is forty minutes away."],
      ["Emma", "So which is better, the city or the countryside?"],
      ["Noah", "Hmm. The longer I stay here, the more I like it! But I think a village is a better place for small children. It's safer and more peaceful."],
      ["Emma", "And the city is better for teenagers?"],
      ["Noah", "Exactly. When I finish school, I'd like to study here. Maybe I could rent a room near your flat!"],
      ["Emma", "Rooms near us are quite pricey, but I'll help you look. It would be great to have you here."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "What does Noah find most different about the city?", options: ["the noise at night", "the price of food", "the size of the flats"], answer: 0 },
          { q: "Why is Noah's journey to school difficult?", options: ["He has to take three buses.", "He cycles a long way, even in the rain.", "The roads near his school are congested."], answer: 1 },
          { q: "Where does Noah think small children should grow up?", options: ["in a city centre", "in the suburbs", "in a village"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Note completion",
        instruction: "Listen again. Complete the notes. Write ONE WORD or a number for each answer.",
        items: [
          "The loudest sound at night in Ashby: an [[owl]]",
          "Buses in Ashby: only [[four|4]] a day",
          "The last bus leaves at [[six|6]]",
          "Noah cycles [[eight|8]] kilometres to school",
          "The nearest sports centre: [[forty|40]] minutes away",
        ],
      },
    ],
  },

  pron: {
    title: "The letters ou and ow: /aʊ/, /əʊ/ and /ʌ/",
    explain: [
      "Ou and ow often sound /aʊ/, as in town, down, crowded, house, around, loud and south.",
      "Ow can also sound /əʊ/, as in grow, slow, show, own, below and know. Ou sounds /əʊ/ in a few words such as though and shoulder.",
      "Ou sounds /ʌ/ in some common words: country, young, cousin, double, trouble, enough and touch. The spelling does not tell you the sound, so learn these words by heart.",
    ],
    drill: [
      "/aʊ/: town, down, crowded, house, around, south",
      "/əʊ/: grow, slow, show, own, below, though",
      "/ʌ/: country, young, cousin, double, trouble, enough",
      "The town is too crowded now.",
      "The city grows, but the traffic is slow.",
      "My young cousin lives in the country.",
      "How do you know the way downtown?",
    ],
    vn: "\"Ou\" và \"ow\" không có một cách đọc cố định: town đọc /aʊ/ nhưng slow đọc /əʊ/; country, young, cousin, enough đọc /ʌ/. Khi đọc /əʊ/, hãy lướt từ /ə/ sang /ʊ/, đừng đọc thành \"ô\" ngắn. Học thuộc nhóm từ /ʌ/ vì đề thi hay dùng chúng làm đáp án.",
    practice: [
      {
        kind: "choice",
        title: "A. Exam practice: ou and ow",
        instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
        items: [
          { q: "", options: ["t^^ow^^n", "cr^^ow^^ded", "d^^ow^^n", "sl^^ow^^"], answer: 3, why: "In 'slow', ow is /əʊ/. In 'town', 'crowded' and 'down', ow is /aʊ/." },
          { q: "", options: ["h^^ou^^se", "c^^ou^^ntry", "ar^^ou^^nd", "m^^ou^^th"], answer: 1, why: "In 'country', ou is /ʌ/. In the other words, ou is /aʊ/." },
          { q: "", options: ["gr^^ow^^", "kn^^ow^^", "all^^ow^^", "b^^ow^^l"], answer: 2, why: "In 'allow', ow is /aʊ/. In 'grow', 'know' and 'bowl', ow is /əʊ/." },
          { q: "", options: ["cl^^ou^^d", "y^^ou^^ng", "t^^ou^^ch", "d^^ou^^ble"], answer: 0, why: "In 'cloud', ou is /aʊ/. In 'young', 'touch' and 'double', ou is /ʌ/." },
          { q: "", options: ["p^^ow^^er", "fl^^ow^^er", "sh^^ow^^", "br^^ow^^n"], answer: 2, why: "In 'show', ow is /əʊ/. In 'power', 'flower' and 'brown', ow is /aʊ/." },
        ],
      },
      {
        kind: "choice",
        title: "B. Which sound?",
        instruction: "How do you say the underlined letters? Choose /aʊ/, /əʊ/ or /ʌ/.",
        items: [
          { q: "cr^^ow^^ded", options: ["/aʊ/", "/əʊ/", "/ʌ/"], answer: 0 },
          { q: "c^^ou^^ntry", options: ["/aʊ/", "/əʊ/", "/ʌ/"], answer: 2 },
          { q: "sl^^ow^^", options: ["/aʊ/", "/əʊ/", "/ʌ/"], answer: 1 },
          { q: "en^^ou^^gh", options: ["/aʊ/", "/əʊ/", "/ʌ/"], answer: 2 },
          { q: "bel^^ow^^", options: ["/aʊ/", "/əʊ/", "/ʌ/"], answer: 1 },
          { q: "s^^ou^^th", options: ["/aʊ/", "/əʊ/", "/ʌ/"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you live in a city, a town or a village?",
      "How do people in your area usually get to work or school?",
      "Is your area busier now than it was five years ago?",
      "What is the most interesting place in your town or city?",
    ],
    card: {
      cue: "Talk for one minute about two places you know: a city and a smaller town or village.",
      points: ["which two places they are", "how they are different (size, transport, prices, things to do)", "which one you prefer and why"],
      explain: "Use comparatives, superlatives and as … as to compare them.",
    },
    notes: [
      "Northgate (aunt's city) and Ashby (my home village)",
      "Northgate: bigger, more bustling, metro, far more to do",
      "but: more expensive, congested at rush hour",
      "Ashby: not as exciting, but cleaner, more peaceful, friendly",
      "my view: city for study; the bigger the city, the more stressful",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to compare Northgate, where my aunt lives, with Ashby, my home village. Northgate is much bigger and more bustling than Ashby. It has a metro, so getting around is faster and easier, and there are far more things to do, like cinemas, museums and concerts. However, Northgate is more expensive, and the roads are terribly congested at rush hour. Ashby is not as exciting as the city, but it is cleaner and more peaceful, and everybody knows each other. In my opinion, a city is the best place for young people who want to study. But the bigger a city gets, the more stressful life becomes. So I'd like to live in the city for a few years and then move back home.",
    },
    part3: [
      "Why do more and more young people move to big cities?",
      "What can a city do to make life less stressful for its residents?",
      "Is public transport better than cars for a growing city? Why?",
    ],
    phrases: [
      "X is much bigger / busier than Y.",
      "Y is not as … as X, but …",
      "The best / worst thing about … is …",
      "One of the most … places is …",
      "The more …, the more …",
      "On balance, I prefer … because …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email: welcome to my city",
        task: 2,
        prompt:
          "Your English friend Daniel lives in a small town and is coming to stay with you in your city next month. Write an email to Daniel. Compare your city with his town, tell him the best way to get around, and suggest one thing you can do together.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Say you are happy he is coming and what you are writing about", develop: ["Great news that you're coming …", "You asked what it's like, so …"] },
          { role: "Compare", idea: "Compare the city with his town (comparatives, superlatives)", develop: ["Riverside is much bigger and busier than …", "The downtown area is the most bustling part …"] },
          { role: "Getting around", idea: "Recommend transport and warn about rush hour", develop: ["The best way to get around is …", "It's faster than … and isn't as … as …"] },
          { role: "Close", idea: "Suggest an activity and sign off", develop: ["On Saturday we can …", "See you soon,"] },
        ],
        model:
          "Hi Daniel,\n\nGreat news that you're coming to Riverside next month! You asked what it's like, so here is a quick guide.\n\nRiverside is much bigger and busier than your town. The downtown area is the most bustling part, with shops, cafés and street music until late. It's also pricier, so let's eat at the food market, where meals are cheaper.\n\nThe best way to get around is the metro. It's faster than the bus, and a day ticket isn't as expensive as you think. Try not to travel at rush hour, though, because the trains are packed.\n\nOn Saturday we can cycle along the river. It's the most beautiful ride in the city!\n\nSee you soon,\nMia",
        trap: "Write 'much bigger' or 'far busier', not 'very bigger'. Do not add more to an -er adjective: 'cheaper', not 'more cheaper'.",
      },
      {
        label: "Writing B · Opinion paragraph: city or countryside?",
        task: 2,
        prompt: "Is it better for teenagers to grow up in a city or in the countryside? Write a paragraph for your school magazine giving your opinion and your reasons.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Give your opinion clearly", develop: ["In my opinion, a city is a better place …", "although the countryside has some advantages"] },
          { role: "Reasons", idea: "Two reasons with comparatives", develop: ["First, cities offer far more …", "Second, public transport makes it easier …"] },
          { role: "The other side", idea: "Admit one disadvantage, then answer it", develop: ["Of course, city life is not as healthy as …", "However, the more parks …, the more liveable …"] },
          { role: "Conclusion", idea: "Repeat your opinion in new words", develop: ["For these reasons, I would choose …"] },
        ],
        model:
          "In my opinion, a city is a better place for teenagers to grow up, although the countryside has some advantages. First, cities offer far more opportunities. There are more clubs, bigger libraries and a wider choice of schools, so young people can find out what they are good at. Second, public transport makes it easier for teenagers to go out without asking their parents for a lift. Of course, city life is not as healthy as life in the countryside. The air is dirtier, and the streets are noisier and more crowded. However, the more parks and cycle lanes a city builds, the more liveable it becomes for young people. For these reasons, I would choose the city, but I would visit the countryside as often as I could.",
        trap: "In a double comparative, keep 'the' in both halves and put the subject and verb after the comparative: 'the more parks a city builds, the more liveable it becomes'.",
      },
    ],
  },

  study: {
    grammar: [
      ["not as … as: less than", "It wasn't as exciting as it is now", "the first thing has less of the quality than the second"],
      ["the + comparative, the + comparative", "The more cars there are, the worse the air becomes", "one change causes another change"],
      ["one of the most + plural noun", "the downtown area is now one of the most bustling places in the region", "compare one thing with the whole group"],
      ["fewer + plural noun, less + uncountable noun", "There were fewer cars, less noise and less pollution", "fewer cars (countable), less noise (uncountable)"],
    ],
    vocab: [
      ["bustling", "full of busy, noisy people and activity"],
      ["congested", "so full of traffic that it is difficult to move"],
      ["commute", "travel regularly between home and school or work"],
      ["pricey", "expensive (informal)"],
      ["liveable", "pleasant and comfortable to live in"],
      ["public transport", "buses, trains and metros that everyone can use"],
    ],
    phrases: ["at rush hour", "live downtown", "commute every day", "be stuck in a traffic jam", "more and more people", "twice as much as", "far more to do", "get around the city"],
    sentences: [
      "A small flat there costs twice as much as a house in the suburbs.",
      "The longer I stay here, the more I like it!",
      "The greener the streets are, the happier the residents seem to be.",
    ],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        {
          q: "",
          options: ["c^^ou^^sin", "tr^^ou^^ble", "en^^ou^^gh", "s^^ou^^nd"],
          answer: 3,
          why: "In 'sound', ou is /aʊ/. In 'cousin', 'trouble' and 'enough', ou is /ʌ/.",
        },
        {
          q: "",
          options: ["thr^^ow^^", "h^^ow^^", "bel^^ow^^", "^^ow^^n"],
          answer: 1,
          why: "In 'how', ow is /aʊ/. In 'throw', 'below' and 'own', ow is /əʊ/.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "As more people move to Northgate, the city is getting ______.",
          options: ["more and more crowded", "the more crowded", "most and most crowded", "crowded and crowded"],
          answer: 0,
          why: "A change that keeps growing is 'more and more + long adjective' (or '-er and -er' with a short one).",
        },
        {
          q: "Since the metro opened, there have been ______ cars on the main road at rush hour.",
          options: ["less", "little", "fewer", "least"],
          answer: 2,
          why: "'Cars' is a plural countable noun, so we use 'fewer'. 'Less' goes with uncountable nouns such as traffic or noise.",
        },
        {
          q: "The ______ you leave home, the less traffic you will meet on the way to school.",
          options: ["early", "earlier", "earliest", "more early"],
          answer: 1,
          why: "A double comparative needs 'the + comparative' in both halves. The comparative of 'early' is 'earlier'.",
        },
        {
          q: "At rush hour, the roads downtown are so ______ that buses move at walking speed.",
          options: ["liveable", "spacious", "peaceful", "congested"],
          answer: 3,
          why: "'Congested' means so full of traffic that it is hard to move, which explains why the buses are slow.",
        },
        {
          q: "Leo: \"I think the metro is much faster than the bus.\" – Mia: \"______\"",
          options: [
            "I couldn't agree more. It never gets stuck in traffic.",
            "You're welcome. It was nothing.",
            "Yes, please. I'd love a ticket.",
            "Never mind. Maybe next time.",
          ],
          answer: 0,
          why: "Leo gives an opinion, so Mia agrees and adds a reason. The other replies answer thanks, an offer or bad news.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "The village is not as noisy as the city.",
          options: [
            "The village is noisier than the city.",
            "The city is noisier than the village.",
            "The city is as noisy as the village.",
            "The village is the noisiest place of all.",
          ],
          answer: 1,
          why: "'A is not as noisy as B' means B is noisier than A. Change the order of the places and use the comparative.",
        },
        {
          q: "No other building in Northgate is as tall as the Harbour Tower.",
          options: [
            "The Harbour Tower is not as tall as other buildings in Northgate.",
            "Some buildings in Northgate are taller than the Harbour Tower.",
            "The Harbour Tower is as tall as the other buildings in Northgate.",
            "The Harbour Tower is the tallest building in Northgate.",
          ],
          answer: 3,
          why: "'No other … is as tall as X' means X is taller than all the others, so X is the tallest.",
        },
        {
          q: "As the traffic gets heavier, the air gets dirtier.",
          options: [
            "The more heavy the traffic gets, the more dirty the air gets.",
            "The air gets dirtier, so there is less traffic.",
            "The heavier the traffic gets, the dirtier the air gets.",
            "The traffic is heaviest when the air is cleanest.",
          ],
          answer: 2,
          why: "Two changes that happen together become 'the + comparative …, the + comparative …'. Heavy and dirty take -ier, not more.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Why I cycle to school",
        paras: [
          "Two years ago, my dad used to drive me to school. The journey was only four kilometres, but at rush hour it was (11) ______ slower than walking! Then the city opened a new cycle lane (12) ______ the river, and I decided to try it.",
          "Now I cycle every day, and I arrive much (13) ______ than before. Cycling is cheaper than taking the bus, and it is good for my health. The more I cycle, the (14) ______ I feel.",
          "Of course, there are some problems. When it rains, I get wet, and in winter it is cold and dark. (15) ______, I would never go back to the car. Our city now has fewer cars in the centre than five years ago, and there is less air (16) ______. If more students cycled, our streets would be quieter and safer for everyone.",
        ],
      },
      items: [
        { q: "", options: ["much", "very", "too", "most"], answer: 0, why: "Use 'much', 'far' or 'a lot' before a comparative such as 'slower'. 'Very' and 'too' cannot go before a comparative." },
        { q: "", options: ["on", "in", "along", "at"], answer: 2, why: "'Along the river' means following the side of the river. A cycle lane cannot be on or in the water." },
        { q: "", options: ["quick", "quickest", "more quick", "more quickly"], answer: 3, why: "We compare how I arrive, so we need a comparative adverb: 'more quickly'. 'More quick' is wrong because 'quick' takes -er." },
        { q: "", options: ["good", "better", "best", "more good"], answer: 1, why: "A double comparative: 'the more …, the better …'. The comparative of 'good' is 'better'." },
        { q: "", options: ["However", "Because", "Although", "So that"], answer: 0, why: "'However,' links two contrasting sentences. 'Because', 'Although' and 'So that' must join two clauses in one sentence." },
        { q: "", options: ["pollute", "polluted", "pollution", "polluting"], answer: 2, why: "After 'less air' we need an uncountable noun: 'air pollution'. 'Pollute' is a verb and 'polluted' is an adjective." },
      ],
    },
  ],

  vnTip:
    "Câu \"Closest meaning\" về so sánh: \"A is not as … as B\" = \"B is + so sánh hơn + than A\" (nhớ đảo hai vế); \"No other … is as … as X\" = \"X is the + so sánh nhất\"; \"As … gets …, … gets …\" = \"The + so sánh hơn …, the + so sánh hơn …\". Đọc lại đáp án đã chọn và hỏi: cái gì hơn cái gì? Nếu nghĩa bị đảo ngược thì loại ngay.",
};
