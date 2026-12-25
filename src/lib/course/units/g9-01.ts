/** Grade 10 Entrance English, Unit 1, "Local community". Original material for the Hà Nội Grade 10 entrance exam course. */
import type { CourseUnit } from "../types";

export const G9_01: CourseUnit = {
  level: "G9",
  no: 1,
  code: "G9-01",
  title: "Local community",
  theme: "Local community and crafts",
  topic: "society",
  ielts: "Reading comprehension: main idea and reference · Notice completion: phrasal verbs · Word stress",
  goals: [
    "read an article about a craft workshop and find its main idea and what words such as it and they refer to",
    "use a question word + to-infinitive (what to do, where to go, how to make) to ask for and give advice",
    "use the phrasal verbs set up, take over, pass down, close down and look around in a notice or a story",
    "talk about the services, places and crafts in your area with words such as artisan, handicraft and speciality",
    "hear and say the stress in two-syllable nouns and verbs (a RECord, to reCORD)",
    "give directions and advice about your area, and write an email recommending a local place",
  ],

  warmup: {
    intro: "Work with a partner. Think about the area where you live and the people who work there.",
    questions: [
      "Which local services do you and your family use most: the library, the health centre, the market or the sports centre?",
      "Is your area famous for a food, a craft or a product? Who makes it?",
      "If a new student moved to your area, where would you tell them to go first?",
    ],
  },

  reading: {
    title: "The basket workshop that refused to close",
    lead: "For the school magazine's 'Local heroes' series, Grace Walker, 15, visited a craft workshop in the old part of Millbrook.",
    paras: [
      "Walk along Mill Lane in Millbrook and you will find a small red door with a hand-painted sign: Arden Baskets. Behind it is one of the last craft workshops in a town that was once known as a craft village. Fifty years ago, more than thirty families here made baskets from willow that grew along the River Arden. Today, only one workshop is left, and it almost closed down three years ago.",
      "The workshop was set up in 1962 by Arthur Collins, a skilled artisan who sold his baskets at the Saturday market. His daughter, Ruth, took over the business in the 1990s. 'My father passed down every trick he knew,' she told me. 'He showed me how to choose the best willow, when to cut it and how to weave a basket that lasts for forty years.' However, as cheap plastic goods filled the shops, fewer people wanted handmade baskets, and Ruth began to think about closing.",
      "Then the local community stepped in. A group of residents and volunteers asked the town council for help, and the workshop became part of the programme at the new community centre. Now Ruth runs weekend classes for beginners, and teenagers help her sell baskets online. 'Young people often don't know where to start,' Ruth explained, 'so I teach them what to look for in good willow and how to hold the strips.'",
      "Visitors are welcome to look around the workshop on Saturdays. Many of them buy a small round basket, the town's speciality, as a souvenir. Last year the workshop sold more handicrafts than ever before, and the money paid for a second teacher.",
      "Why does this matter? For Ruth, a handmade basket is more than an object. 'It carries the story of this place,' she said. 'If we don't preserve skills like this, our children will never know who we were.'",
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
              "how to make a willow basket in five easy steps",
              "why plastic goods are cheaper than handmade ones",
              "how a town helped an old craft workshop to survive",
              "the life of Arthur Collins when he was a young man",
            ],
            answer: 2,
            why: "Every paragraph is about the workshop: its history, its problems and how the community saved it. The other options are small details or not in the text.",
          },
          {
            q: "The word 'It' in paragraph 5 refers to ______.",
            options: ["the workshop", "a handmade basket", "the community centre", "the town council"],
            answer: 1,
            why: "Ruth has just said that a handmade basket is more than an object; 'It carries the story' continues that idea.",
          },
          {
            q: "The phrase 'stepped in' in paragraph 3 is CLOSEST in meaning to ______.",
            options: ["walked inside", "complained", "waited", "got involved to help"],
            answer: 3,
            why: "The residents and volunteers asked the council for help, so they got involved to help the workshop.",
          },
          {
            q: "Which of the following is TRUE according to the passage?",
            options: [
              "Ruth learned her skills from her father.",
              "Ruth set up the workshop in the 1990s.",
              "Visitors can look around the workshop only on weekdays.",
              "There are still thirty basket workshops in Millbrook.",
            ],
            answer: 0,
            why: "Ruth says her father 'passed down every trick he knew'. Arthur set up the workshop, visitors come on Saturdays, and only one workshop is left.",
          },
        ],
      },
      {
        kind: "tfng",
        title: "True or false",
        instruction: "Read the article again. Write TRUE or FALSE.",
        items: [
          { q: "Fifty years ago, many families in Millbrook made baskets.", answer: "TRUE" },
          { q: "Arthur Collins sold his baskets in a large shop in the city.", answer: "FALSE" },
          { q: "Teenagers help Ruth to sell baskets online.", answer: "TRUE" },
          { q: "Last year the workshop sold fewer handicrafts than before.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete the sentences with words from the article. Use no more than two words for each gap.",
        items: [
          "The baskets were made from [[willow]] that grew along the River Arden.",
          "Ruth's father showed her when to [[cut]] the willow.",
          "Ruth runs weekend classes for [[beginners]].",
          "The money from last year paid for a [[second teacher]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["artisan", "noun", "a skilled person who makes things by hand", "The artisans in the old town make leather bags and shoes."],
      ["craft village", "noun", "a village where many families make the same traditional handmade product", "We visited a craft village where almost every house had a pottery wheel."],
      ["handicraft", "noun", "a traditional object made by hand; the skill of making it", "The museum shop sells handicrafts from local artisans."],
      ["preserve", "verb", "keep something safe so that it does not disappear or get damaged", "The town wants to preserve its old wooden bridge."],
      ["speciality", "noun", "a food or product that a place is famous for", "Apple cake is the speciality of this café."],
      ["workshop", "noun", "a room or building where things are made or repaired", "My uncle repairs bikes in a small workshop behind his house."],
      ["weave", "verb", "make cloth or a basket by crossing threads or thin pieces over and under each other", "It can take a week to weave a large rug."],
      ["pottery", "noun", "pots, bowls and plates made from clay; the skill of making them", "She made a pottery bowl for her mum's birthday."],
      ["handmade", "adj", "made by a person, not by a machine", "Handmade toys usually cost more than toys from a factory."],
      ["community centre", "noun", "a building where people from an area meet for classes, events and activities", "Our community centre holds a free art class every Sunday afternoon."],
      ["resident", "noun", "a person who lives in a particular place", "The residents of our street meet once a month to talk about local problems."],
      ["volunteer", "noun, verb", "a person who does useful work without being paid; to do this work", "My sister volunteers at the animal shelter on Saturdays."],
      ["facilities", "noun (plural)", "buildings, rooms or equipment that people can use for a purpose", "The new school has excellent sports facilities."],
    ],
    vn: "\"Speciality\" (đặc sản) là cách viết Anh; Mỹ viết \"specialty\". \"Handicraft\" (đồ thủ công) đếm được khi nói về đồ vật: \"handicrafts\". \"Facilities\" (cơ sở vật chất) gần như luôn dùng số nhiều.",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "The [[artisans]] in the craft village make everything by hand.",
          "This old village is famous for its [[handicrafts]], especially baskets and pots.",
          "We must [[preserve]] the old market so that our grandchildren can enjoy it.",
          "Cheese is the [[speciality]] of this region.",
          "She learned to [[weave]] when she was only eight.",
          "The new library is one of the best [[facilities]] in our town.",
        ],
      },
      {
        kind: "choice",
        title: "B. Word forms",
        instruction: "Choose the correct form of the word.",
        items: [
          { q: "Ruth is a skilled ______ who has made baskets for thirty years.", options: ["art", "artistic", "artisan", "artistically"], answer: 2, why: "After 'a skilled' we need a noun for a person: artisan." },
          { q: "The council is paying for the ______ of the old market hall.", options: ["preserve", "preservation", "preserved", "preserving"], answer: 1, why: "After 'the' and before 'of' we need a noun: preservation." },
          { q: "Small round baskets are the town's ______.", options: ["speciality", "special", "specially", "specialise"], answer: 0, why: "After 'the town's' we need a noun: speciality." },
          { q: "Everything in this shop is made by hand: it is all ______.", options: ["handy", "handful", "handmade", "handle"], answer: 2, why: "'Handmade' means made by hand, not by a machine." },
          { q: "Our town has excellent sports ______, including two pools and a climbing wall.", options: ["factories", "facilities", "faculties", "facts"], answer: 1, why: "'Facilities' are buildings and equipment that people can use." },
          { q: "More than fifty ______ came to the meeting about the new road.", options: ["residences", "resides", "residential", "residents"], answer: 3, why: "We need a plural noun for people: residents. 'Residences' are houses." },
        ],
      },
    ],
  },

  grammar: {
    title: "Question words + to-infinitive; phrasal verbs",
    notice:
      "Find these phrases in the article: how to choose, when to cut, where to start, what to look for. What comes after the question word? Now find set up, took over, passed down, closed down and look around. What does each one mean?",
    rules: [
      ["question word + to-infinitive", "He showed me how to choose the best willow.", "After verbs such as know, decide, learn, show, teach, tell, explain, ask and wonder, use what / where / when / how / who / which + to + infinitive. It means 'what we should or can do'."],
      ["which / what / how many + noun + to-infinitive", "I'm not sure which bus to take.", "A noun can come between the question word and the to-infinitive: which bus to take, what time to arrive, how much money to bring."],
      ["the same meaning with should or can", "I don't know where to start. = I don't know where I should start.", "The to-infinitive is shorter. Do not mix the two: not 'where should I to start'. Do not use 'why' before a to-infinitive."],
      ["phrasal verbs: verb + particle with a new meaning", "His daughter, Ruth, took over the business in the 1990s.", "set up (start a business or group), take over (take control of something from someone else), pass down (give skills or things to younger people), close down (stop doing business for ever), look around (walk round a place and look at things in it)."],
      ["phrasal verbs and objects", "They set up a club. / They set a club up. / They set it up.", "With set up, take over and pass down, a noun object can go before or after the particle, but a pronoun (it, them) must go in the middle. Close down usually has no object: The shop closed down."],
    ],
    signals: {
      head: ["verb", "+ question word + to-infinitive"],
      rows: [
        ["know, not sure, decide, wonder", "what to do, where to go, which way to go"],
        ["show, teach, tell, explain, learn", "how to make it, when to start, who to ask"],
      ],
    },
    vn: "Sau từ để hỏi dùng \"to + V\": \"I don't know what to do\" (tôi không biết phải làm gì), không viết \"what should I do\" hay \"what doing\" trong câu này. Với cụm động từ có tân ngữ là đại từ, đặt đại từ ở giữa: \"set it up\", \"pass them down\", không nói \"set up it\".",
    trap: [
      { wrong: "I don't know what should I do.", right: "I don't know what to do. / I don't know what I should do.", why: "Inside a sentence, the question word is followed by to + infinitive, or by a subject + verb in normal order (no question order)." },
      { wrong: "She showed me how making a basket.", right: "She showed me how to make a basket.", why: "After how, what, where and other question words, use the to-infinitive, not the -ing form." },
      { wrong: "My grandmother passed down it to my mum.", right: "My grandmother passed it down to my mum.", why: "A pronoun object goes between the verb and the particle: pass it down, set it up, take it over." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "Can you tell me ______ the bus to the craft village?", options: ["where catching", "where to catch", "where I catch to", "where should I catch"], answer: 1 },
          { q: "My grandmother ______ her recipe for plum jam to my mother.", options: ["passed down", "closed down", "looked around", "took over"], answer: 0 },
          { q: "We spent an hour ______ the old market before lunch.", options: ["setting up", "taking over", "looking around", "passing down"], answer: 2 },
          { q: "I can't decide ______ to wear to the festival.", options: ["how", "why", "where", "what"], answer: 3 },
          { q: "When the owner retired, a large company ______ the bakery.", options: ["took off", "took over", "set off", "looked around"], answer: 1 },
          { q: "The volunteers explained ______ the clay before we started.", options: ["how preparing", "to how prepare", "how to prepare", "how prepare"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Question word + to-infinitive",
        instruction: "Complete the sentences. Use the question word and the verb in brackets with a to-infinitive.",
        items: [
          "Nobody told us (where / park) [[where to park]], so we left the car outside the station.",
          "Ruth taught me (how / weave) [[how to weave]] a small basket.",
          "Have you decided (which course / take) [[which course to take]] at the community centre?",
          "We weren't sure (when / leave) [[when to leave]], so we checked the bus times.",
          "Could you show me (what / do) [[what to do]] next?",
        ],
      },
      {
        kind: "gaps",
        title: "C. Phrasal verbs",
        instruction: "Complete the sentences with the correct form of set up, take over, pass down, close down or look around.",
        items: [
          "My uncle [[set up]] his own repair shop in 2019.",
          "The bookshop on the corner has [[closed down]], so we buy books online now.",
          "When Mr Collins retires, his son will [[take over]] the business.",
          "Our family recipes have been [[passed down]] for four generations.",
          "We have half an hour, so let's [[look around]] the museum shop.",
        ],
      },
      {
        kind: "open",
        title: "D. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same. Use the word in brackets.",
        items: [
          { q: "I don't know what I should do with my old toys. (to)", answer: "I don't know what to do with my old toys." },
          { q: "The workshop stopped doing business for ever last year. (closed)", answer: "The workshop closed down last year." },
          { q: "Can you tell me how I can get to the library? (to)", answer: "Can you tell me how to get to the library?" },
          { q: "My grandmother taught her weaving skills to my mother, and now my mother teaches me. (passed)", answer: "My grandmother passed her weaving skills down to my mother. / My grandmother passed down her weaving skills to my mother." },
        ],
      },
    ],
  },

  listening: {
    title: "New in town",
    context: "You will hear Noah, who has just moved to Millbrook, asking his classmate Chloe about places in the town.",
    speakers: {
      Noah: "male, British, Year 10 student, new in the town, polite and a little unsure",
      Chloe: "female, British, Year 10 student, cheerful and helpful",
    },
    script: [
      ["Noah", "Hi, Chloe. Can I ask you something? We only moved to Millbrook last week, and I still don't know where to go for anything."],
      ["Chloe", "Of course! What do you need?"],
      ["Noah", "Well, first I want to join the library, but I'm not sure which bus to take."],
      ["Chloe", "You don't need a bus. It's a ten-minute walk from here. Go down Mill Lane, turn right at the bakery, and the library is opposite the health centre."],
      ["Noah", "Great. Is the health centre any good? My mum asked me to find out."],
      ["Chloe", "It's fine. It opens at eight, so try to get there early. And right next to it there's the community centre. It has the best facilities in town: a sports hall, a computer room and a little café."],
      ["Noah", "Do they run any clubs for teenagers?"],
      ["Chloe", "Loads. There's a coding club on Tuesdays, and on Saturdays you can volunteer at the repair café. My cousin set it up last year."],
      ["Noah", "That sounds interesting. What else should I see?"],
      ["Chloe", "You should look around the old craft village by the river. The artisans there still make baskets and pottery by hand. Baskets are Millbrook's speciality."],
      ["Noah", "My grandma would love that. She collects handicrafts."],
      ["Chloe", "Then take her on a Saturday. The workshops are open from ten till four, and there's a market too. Oh, but the post office on Station Road has closed down, so if you need to send anything, use the counter inside the supermarket."],
      ["Noah", "Thanks, Chloe. You've been really helpful. Now I know exactly what to do this weekend."],
      ["Chloe", "No problem. Text me if you get lost!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why does Noah ask Chloe for help?", options: ["He is new in the town.", "He is lost on the way to school.", "He wants to find a weekend job."], answer: 0 },
          { q: "Where is the library?", options: ["next to the bakery", "opposite the health centre", "inside the community centre"], answer: 1 },
          { q: "What should Noah do if he needs to send something?", options: ["go to the post office on Station Road", "ask Chloe's cousin", "use the counter inside the supermarket"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Note completion",
        instruction: "Listen again. Complete the notes. Write ONE OR TWO WORDS or a number for each answer.",
        items: [
          "Library: a [[ten-minute]] walk away",
          "Health centre opens at [[eight|8]]",
          "Coding club: on [[Tuesdays]]",
          "Chloe's cousin set up the [[repair café]]",
          "Craft workshops open from ten till [[four|4]] on Saturdays",
        ],
      },
    ],
  },

  pron: {
    title: "Stress in two-syllable nouns and verbs",
    explain: [
      "Most two-syllable nouns and adjectives are stressed on the first syllable: VILlage, BASket, MARket, LOcal, HANDmade.",
      "Most two-syllable verbs are stressed on the second syllable: preSERVE, rePAIR, colLECT, deCIDE, exPLAIN.",
      "Some words are both a noun and a verb, and the stress moves: a RECord / to reCORD, a PREsent / to preSENT, an EXport / to exPORT, a PERmit / to perMIT.",
    ],
    drill: [
      "Nouns: VILlage, BASket, MARket, WORKshop, TALent",
      "Verbs: preSERVE, rePAIR, colLECT, deCIDE, inVITE",
      "a RECord / to reCORD; a PREsent / to preSENT; an EXport / to exPORT",
      "Baskets are the town's main EXport. The workshop exPORTS them to six countries.",
      "I bought a PREsent at the market. Our class will preSENT a project about it.",
      "Please reCORD the interview, and keep a RECord of the date.",
    ],
    vn: "Người Việt hay đọc mọi âm tiết mạnh như nhau. Nhớ quy tắc: danh từ hai âm tiết thường nhấn âm đầu, động từ hai âm tiết thường nhấn âm sau. Từ vừa là danh từ vừa là động từ (record, present, export) đổi trọng âm theo loại từ.",
    practice: [
      {
        kind: "choice",
        title: "A. Exam practice: word stress",
        instruction: "Choose the word that has its main stress on a different syllable from the other three.",
        items: [
          { q: "", options: ["artist", "village", "repair", "basket"], answer: 2, why: "'Repair' is a verb stressed on the second syllable; the three nouns are stressed on the first." },
          { q: "", options: ["collect", "market", "invite", "explain"], answer: 1, why: "'Market' is a noun stressed on the first syllable; the three verbs are stressed on the second." },
          { q: "", options: ["service", "workshop", "centre", "provide"], answer: 3, why: "'Provide' is a verb stressed on the second syllable; the three nouns are stressed on the first." },
          { q: "", options: ["visit", "prefer", "allow", "attend"], answer: 0, why: "'Visit' is stressed on the first syllable; prefer, allow and attend are stressed on the second." },
          { q: "", options: ["local", "begin", "people", "garden"], answer: 1, why: "'Begin' is a verb stressed on the second syllable; the others are stressed on the first." },
        ],
      },
      {
        kind: "choice",
        title: "B. Noun or verb?",
        instruction: "Which syllable of the word in capitals is stressed?",
        items: [
          { q: "Baskets are the town's main EXPORT.", options: ["the first syllable", "the second syllable"], answer: 0 },
          { q: "The workshop EXPORTS baskets to six countries.", options: ["the first syllable", "the second syllable"], answer: 1 },
          { q: "Grandma bought me a PRESENT at the craft market.", options: ["the first syllable", "the second syllable"], answer: 0 },
          { q: "Two students will PRESENT our project to the council.", options: ["the first syllable", "the second syllable"], answer: 1 },
          { q: "Did you RECORD the interview with the artisan?", options: ["the first syllable", "the second syllable"], answer: 1 },
          { q: "There is a RECORD of every basket in this old book.", options: ["the first syllable", "the second syllable"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Where do you live, and what do you like most about your area?",
      "Which local service or place do you use most often?",
      "Is there a food or craft that your area is famous for?",
      "Who would you ask if you didn't know where to go in a new town?",
    ],
    card: {
      cue: "Talk for one minute about a place in your area that you would recommend to a visitor.",
      points: ["what and where it is", "how to get there and what to do there", "why you recommend it"],
      explain: "and say who you would take there.",
    },
    notes: [
      "craft market, old square, every Sunday morning",
      "five minutes from bus station; ask anyone how to get there",
      "artisans sell pottery, baskets, toys; look around, try making a bowl",
      "set up by residents ten years ago when small shops were closing down",
      "friendly, cheap, preserves skills passed down in families",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "A place I'd recommend to any visitor is the craft market near my home. It's held every Sunday morning in the old square, just five minutes from the bus station. If you don't know how to get there, just ask anyone, because everybody knows it. At the market, local artisans sell handmade pottery, baskets and wooden toys. You can look around the stalls, watch a potter at work and even try to make a small bowl yourself. The market was set up by a group of residents about ten years ago, when many small shops were closing down. I recommend it because it's friendly and cheap, and because it helps to preserve skills that are passed down in families. I'd take my cousin there first.",
    },
    part3: [
      "Why do some traditional crafts disappear when towns grow?",
      "What can teenagers do to help their local community?",
      "Should young people learn the crafts of their grandparents? Why or why not?",
    ],
    phrases: [
      "A place I'd recommend is …",
      "It's just … minutes from …",
      "If you don't know how to get there, …",
      "You can look around … and …",
      "It was set up by … about … years ago.",
      "I recommend it because …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email recommending a local place",
        task: 2,
        prompt:
          "Your English friend Sam is coming to stay with you next month and has asked where to go on the first day. Write an email to Sam. Recommend one local place, tell Sam how to get there and what to do there, and say why you like it.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Answer Sam's question", develop: ["Great news that you're coming …", "You asked me where to go …"] },
          { role: "The place", idea: "What it is and how to get there", develop: ["You should visit …", "It's easy to find: take … and get off at …"] },
          { role: "What to do", idea: "Activities, with a phrasal verb or question word + to-infinitive", develop: ["You can look around …", "If you're not sure what to buy, …"] },
          { role: "Close", idea: "Make a plan and sign off", develop: ["Let me know which day …", "Best wishes,"] },
        ],
        model:
          "Hi Sam,\n\nGreat news that you're coming to Millbrook next month! You asked me where to go on your first day, so here's my idea.\n\nYou should visit the basket workshop in the old craft village. It's easy to find: take the number 5 bus from the station and get off at Mill Lane. The workshop was set up more than sixty years ago, and the owner's daughter runs it now. On Saturdays you can look around and watch the artisans weave baskets. If you're not sure what to buy for your family, a small basket makes a perfect souvenir.\n\nI love it because it feels like a piece of our town's history. Let me know which day suits you best, and I'll come with you.\n\nBest wishes,\nLeo",
        trap: "Write 'where to go' and 'what to buy', not 'where should I go' or 'what buying'. With a pronoun, keep the phrasal verb apart: 'set it up', not 'set up it'.",
      },
      {
        label: "Writing B · Opinion paragraph",
        task: 2,
        prompt: "Write a paragraph for your school magazine. Should schools teach students a local craft? Give your opinion and two or three reasons.",
        target: "100–130 words",
        plan: [
          { role: "Opinion", idea: "Say clearly what you think", develop: ["In my opinion, every school should …"] },
          { role: "Reason 1", idea: "Crafts are disappearing", develop: ["Firstly, …", "When a workshop closes down, …"] },
          { role: "Reason 2", idea: "Students rarely make things by hand", develop: ["Secondly, …", "they rarely learn how to …"] },
          { role: "Reason 3 and ending", idea: "Links with the community; answer the other side", develop: ["Finally, …", "Of course, …, but …"] },
        ],
        model:
          "In my opinion, every school should teach at least one local craft. Firstly, many traditional skills are disappearing because old artisans have nobody to pass them down to. When a workshop closes down, its knowledge often disappears too. Secondly, young people today spend hours on screens, and they rarely learn how to make anything with their hands. A weekly pottery or weaving lesson would help them to relax and be creative. Finally, crafts connect students with their local community. Schools could invite artisans to give lessons, and students could sell what they make at a school fair. Of course, timetables are already busy, but one hour a week would be enough to preserve skills that took centuries to develop.",
        trap: "Use linking words to show each new reason (Firstly, Secondly, Finally) and answer the other side with 'Of course, …, but …'.",
      },
    ],
  },

  study: {
    grammar: [
      ["question word + to-infinitive", "how to weave a basket that lasts for forty years", "how / what / where / when + to + infinitive = what someone should or can do"],
      ["question word + to-infinitive after not know", "I still don't know where to go for anything", "a short, natural way to say 'I don't know where I should go'"],
      ["phrasal verb: take over", "His daughter, Ruth, took over the business in the 1990s", "take control of a business or job from someone else"],
      ["phrasal verb: close down (no object)", "it almost closed down three years ago", "stop doing business for ever; it needs no object"],
    ],
    vocab: [
      ["artisan", "a skilled person who makes things by hand"],
      ["craft village", "a village where many families make the same handmade product"],
      ["handicraft", "a traditional object made by hand"],
      ["preserve", "keep something safe so that it does not disappear"],
      ["speciality", "a food or product that a place is famous for"],
      ["facilities", "buildings and equipment that people can use"],
    ],
    phrases: ["set up a business", "take over the business", "pass down skills", "look around the workshop", "the local community", "the town's speciality", "a ten-minute walk", "turn right at the bakery"],
    sentences: [
      "If we don't preserve skills like this, our children will never know who we were.",
      "Now I know exactly what to do this weekend.",
      "It carries the story of this place.",
    ],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "Ruth showed the beginners ______ the willow strips without breaking them.",
          options: ["how bend", "how to bend", "how bending", "how they bend to"],
          answer: 1,
          why: "After a question word such as 'how', use the to-infinitive: how to bend.",
        },
        {
          q: "The old cinema on Station Road ______ last year because too few people went there.",
          options: ["set up", "took over", "passed down", "closed down"],
          answer: 3,
          why: "'Close down' means stop doing business for ever, which fits a cinema with too few customers.",
        },
        {
          q: "When my grandfather retired, my aunt ______ his bakery, and she still runs it today.",
          options: ["took over", "looked around", "closed down", "set off"],
          answer: 0,
          why: "'Take over' means take control of a business from someone else; she still runs it, so it did not close.",
        },
        {
          q: "We hadn't decided ______ first, so we asked the guide for advice.",
          options: ["where we visit", "where visiting", "where to visit", "where should we visit"],
          answer: 2,
          why: "After 'decide', use a question word + to-infinitive: where to visit. Question order (should we) is wrong inside a sentence.",
        },
        {
          q: "Noah: \"Excuse me, could you tell me how to get to the community centre?\" – Chloe: \"______\"",
          options: [
            "Sure. Go straight on and turn left at the bakery.",
            "No, I don't go there very often.",
            "Yes, it was built a few years ago.",
            "It's very kind of you to say so.",
          ],
          answer: 0,
          why: "Noah asks for directions, so the best reply gives directions.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Word stress",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        {
          q: "",
          options: ["village", "basket", "preserve", "market"],
          answer: 2,
          why: "'Preserve' is a verb stressed on the second syllable; village, basket and market are nouns stressed on the first.",
        },
        {
          q: "",
          options: ["protect", "talent", "repair", "decide"],
          answer: 1,
          why: "'Talent' is a noun stressed on the first syllable; protect, repair and decide are verbs stressed on the second.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "I'm not sure what I should buy for my mum's birthday.",
          options: [
            "I'm sure what to buy for my mum's birthday.",
            "I bought my mum a present for her birthday.",
            "I'm not sure when to buy my mum's birthday present.",
            "I'm not sure what to buy for my mum's birthday.",
          ],
          answer: 3,
          why: "'What I should buy' = 'what to buy'. The other sentences change the meaning (sure, bought, when).",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Millbrook Community Centre: Craft Open Day",
        paras: [
          "Do you want to learn a traditional skill? On Saturday 12 April, Millbrook Community Centre is opening its doors for a Craft Open Day. Our volunteers (9) ______ this event five years ago to help local artisans meet new customers.",
          "Come and (10) ______ our workshops, where you can watch basket makers and potters at work. In the afternoon, Ruth Collins will tell visitors how her family's skills have been (11) ______ from parent to child for three generations.",
          "Places in the free beginners' class are limited, so please (12) ______ at the front desk by Thursday 10 April.",
        ],
      },
      items: [
        {
          q: "",
          options: ["set up", "set off", "gave up", "ran out"],
          answer: 0,
          why: "'Set up' means start or organise something new, such as an event or a club.",
        },
        {
          q: "",
          options: ["look into", "look after", "look around", "look up"],
          answer: 2,
          why: "'Look around' means walk round a place and look at the things in it.",
        },
        {
          q: "",
          options: ["taken over", "passed down", "closed down", "set up"],
          answer: 1,
          why: "Skills are 'passed down' from older people to younger people.",
        },
        {
          q: "",
          options: ["sign out", "sign off", "hand in", "sign up"],
          answer: 3,
          why: "'Sign up' means put your name on a list to take part; places are limited, so people must register first.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice E: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "The Westfield Tool Library",
        paras: [
          "Two years ago, Mia and Daniel, both fifteen, noticed that many of their neighbours in Westfield owned tools that they hardly ever used. A drill, for example, is often used for only a few minutes a year. So the friends set up a tool library in an empty room at the back of the community centre. Residents give tools they no longer need, and anyone with a library card can borrow them for a week, just like books.",
          "At first, people did not know what to borrow or how to use some of the tools. Mia and Daniel solved this by running short lessons on Saturday mornings. Retired builders now volunteer as teachers, and they pass down skills that many young people have never learned.",
          "The library has saved families money and kept old tools out of the bin. More importantly, it has brought neighbours together. 'People come in for a hammer,' Daniel says, 'and leave with a new friend.'",
        ],
      },
      items: [
        {
          q: "What is the passage mainly about?",
          options: [
            "how to use a drill safely at home",
            "a tool library that two teenagers started for their community",
            "why tools are so expensive in Westfield",
            "the history of the Westfield community centre",
          ],
          answer: 1,
          why: "The whole text describes the tool library: why Mia and Daniel set it up, how it works and how it helps people.",
        },
        {
          q: "The word 'they' in paragraph 2 refers to ______.",
          options: ["retired builders", "Mia and Daniel", "young people", "the tools"],
          answer: 0,
          why: "'Retired builders now volunteer as teachers, and they pass down skills': 'they' are the retired builders.",
        },
        {
          q: "The word 'empty' in paragraph 1 is OPPOSITE in meaning to ______.",
          options: ["clean", "quiet", "large", "full"],
          answer: 3,
          why: "'Empty' means with nothing or nobody in it; its opposite is 'full'.",
        },
        {
          q: "Why did Mia and Daniel start running Saturday lessons?",
          options: [
            "They wanted to earn money for the library.",
            "The community centre asked them to.",
            "Some people did not know how to use the tools.",
            "Retired builders needed a place to work.",
          ],
          answer: 2,
          why: "Paragraph 2 says people did not know how to use some of the tools, so the lessons solved this problem.",
        },
      ],
    },
  ],

  vnTip:
    "Với câu hỏi \"The word 'it/they' … refers to ______\", hãy đọc lại câu chứa từ đó và câu ngay trước nó, tìm danh từ phù hợp về số (it = số ít, they = số nhiều) rồi thay vào chỗ từ đó xem câu có hợp nghĩa không. Với chỗ trống là cụm động từ trong thông báo, đừng chọn theo động từ chính quen mắt: hãy xem giới từ đi kèm (set up, set off, sign up …) và nghĩa của cả câu.",
};
