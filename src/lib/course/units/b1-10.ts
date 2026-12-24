/** B1 Unit 10, "Spend or save?". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B1_10: CourseUnit = {
  level: "B1",
  no: 10,
  code: "B1-10",
  title: "Spend or save?",
  theme: "Money and shopping",
  topic: "society",
  ielts: "B1 Preliminary Reading Part 3 and Listening Parts 3–4; Speaking: interview and a photograph; Writing: a Part 1 email and a Part 2 story",
  goals: [
    "read a survey report about how young people spend and save money",
    "use verb + -ing and verb + to-infinitive correctly (enjoy shopping, decide to save)",
    "follow a radio discussion about pocket money and complete notes",
    "say large numbers and percentages clearly",
    "describe a photograph and discuss ways to save money (B1 Preliminary Speaking Parts 2–3)",
    "write a B1 Preliminary email giving advice about money and a story",
  ],

  warmup: {
    intro: "Work with a partner. Think about the last thing you bought for yourself.",
    questions: [
      "What did you buy, and how did you pay for it: cash, card or phone?",
      "Are you a spender or a saver? Give an example.",
      "Is it better to buy things online or in a shop? Why?",
    ],
  },

  reading: {
    title: "Where does the money go?",
    lead: "A student research group asked 1,200 young people how they spend and save. Some of the answers may surprise you.",
    paras: [
      "How do young British people manage their money? Last autumn, a student research group at a university in London decided to find out. They asked 1,200 people aged between sixteen and twenty-four in London and Glasgow to answer twenty questions about spending and saving. Here are some of the main results.",
      "First, the good news: most young people want to save. 72% of the people in the survey said they tried to put some money aside every month, and almost half had a clear goal, such as a laptop, a car or a course abroad. However, only 35% managed to save regularly. \"I always plan to save, but at the end of the month there's nothing left,\" one twenty-year-old student explained.",
      "So where does the money go? Food and drink came first. On average, the people in the survey spent 38% of their money on eating out, coffee and bubble tea. Clothes came second, at 21%, followed by phone bills and apps at 15%. Many people admitted that they enjoyed meeting friends in cafés more than buying things. \"A coffee is a small price for an afternoon with my friends,\" said Jane, nineteen.",
      "Online shopping is a big part of the story. Nearly two out of three people said they bought something online at least once a week, and 40% admitted buying things they did not really need during big online sales. Several people said they kept checking shopping apps late at night. \"The app sends me a message about a sale, and I can't stop looking,\" said Adam, twenty-two. \"Then I remember that I can't afford to buy anything!\"",
      "The survey also asked how people learned about money. Only 18% had studied money management at school, but most of them said they would like to know more. Many had learned from their parents. \"My mum taught me to write down everything I spend,\" said Lily, seventeen. \"It's boring, but it works. I've stopped buying snacks I don't need.\"",
      "What can young people do to save more? The research group suggests making a simple plan at the start of each month and keeping savings in a separate account. They also recommend waiting twenty-four hours before buying anything that costs more than £20. \"If you still want it the next day, buy it,\" says the group's leader. \"If you've forgotten about it, you didn't need it.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "B1 Preliminary Reading Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Who answered the survey questions?", options: ["students at one university", "young people in two cities", "parents and their children", "teachers in London"], answer: 1 },
          { q: "What does the survey show about saving?", options: ["Most young people do not want to save.", "Most want to save, but many do not manage to.", "Most save money every month.", "Only students save money."], answer: 1 },
          { q: "What did people spend most of their money on?", options: ["food and drink", "clothes", "phone bills and apps", "online courses"], answer: 0 },
          { q: "What does Adam say about shopping apps?", options: ["He has deleted them all.", "He only uses them during sales.", "Their messages make him keep looking.", "He uses them to save money."], answer: 2 },
          { q: "What does the research group suggest?", options: ["deleting all shopping apps", "never buying anything online", "waiting a day before buying something expensive", "asking parents for advice"], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "Reading skills: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "More than 70% of the people in the survey tried to save every month.", answer: "TRUE" },
          { q: "Most of the people in the survey saved money regularly.", answer: "FALSE" },
          { q: "People in Glasgow spent more on clothes than people in London.", answer: "NOT GIVEN" },
          { q: "Most of the people in the survey had studied money management at school.", answer: "FALSE" },
          { q: "Lily's mother works in a bank.", answer: "NOT GIVEN" },
          { q: "Lily has changed her spending habits.", answer: "TRUE" },
        ],
      },
      {
        kind: "headings",
        title: "Reading skills: Matching headings",
        instruction: "Choose the correct heading for paragraphs C, D and F from the list of headings. There are more headings than paragraphs.",
        headings: [
          "Where the money goes",
          "Why students should get a part-time job",
          "Shopping on the phone",
          "Banks for young people",
          "Advice from the researchers",
          "Spending more on holidays",
        ],
        items: [
          { para: "Paragraph C", answer: 0 },
          { para: "Paragraph D", answer: 2 },
          { para: "Paragraph F", answer: 4 },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "The survey had [[twenty questions|20 questions]] about spending and saving.",
          "Almost half of the people had a clear [[goal]], such as a laptop or a car.",
          "Clothes took [[21%]] of young people's money.",
          "40% of the people admitted buying things they did not need during big [[online sales]].",
          "The research group suggests keeping savings in a [[separate account]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["put (money) aside", "phrasal verb", "save money for later", "I put aside £10 every week for a new phone."],
      ["goal", "noun", "something you want to do or get in the future", "My goal is to save enough for a guitar by June."],
      ["regularly", "adv", "often, and at the same time each week or month", "She goes to the bank regularly."],
      ["on average", "phrase", "as a usual or typical amount", "On average, I spend about £5 a day on lunch."],
      ["eat out", "phrasal verb", "eat in a restaurant or café, not at home", "We eat out once a week, usually on Sunday."],
      ["afford", "verb", "have enough money to pay for something", "We can't afford a new car this year."],
      ["sale", "noun", "a time when shops sell things at lower prices", "I bought these shoes in the New Year sale."],
      ["bill", "noun", "a piece of paper or a message that shows how much you must pay", "Our electricity bill was very high in July."],
      ["account", "noun", "an arrangement to keep your money in a bank", "She opened a bank account when she was eighteen."],
      ["pocket money", "noun", "money that parents give children every week or month", "I spent all my pocket money on comics."],
      ["budget", "noun", "a plan for how much money you will spend", "Our budget for the trip is five hundred pounds."],
      ["waste", "verb", "use money or time badly, or on things you don't need", "Don't waste your money on things you never use."],
    ],
    vn: "\"afford\" thường đi với can / can't và to-infinitive: \"I can't afford to buy it\" (không nói \"I can't afford buying it\"). \"a sale\" là đợt giảm giá; \"for sale\" là \"đang được rao bán\".",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "I can't [[afford]] a new laptop, so I'm going to buy a second-hand one.",
          "Try to [[put]] a little money aside every month.",
          "My [[goal]] is to save enough money for a trip to Harrogate.",
          "Many shops have a big [[sale]] at the end of the year.",
          "My mum checks the electricity [[bill]] carefully every month.",
          "He [[wasted]] all his pocket money on sweets and games.",
        ],
      },
    ],
  },

  grammar: {
    title: "Verb + -ing or to-infinitive?",
    notice: "Find these verbs in the text. Which ones are followed by -ing? Which ones are followed by to + verb? decided (to find out) / managed (to save) / enjoyed (meeting) / admitted (buying) / kept (checking) / suggests (making)",
    rules: [
      ["verb + -ing: enjoy, avoid, keep, finish, mind, admit, suggest", "Several people said they kept checking shopping apps late at night.", "These verbs are always followed by the -ing form."],
      ["verb + to-infinitive: want, decide, plan, hope, manage, afford, refuse", "However, only 35% managed to save regularly.", "These verbs are often about wishes, plans, decisions and results."],
      ["would like / would love + to-infinitive", "most of them said they would like to know more", "Compare: I like shopping (in general). I'd like to buy it (a wish now)."],
      ["stop and remember change their meaning", "I've stopped buying snacks I don't need.", "stop doing = not do it any more. remember to do = don't forget a job; remember doing = have a memory of it."],
      ["preposition + -ing", "before buying anything that costs more than £20", "After before, after, about, of, for and without, use the -ing form."],
    ],
    signals: {
      head: ["+ -ing", "+ to-infinitive"],
      rows: [
        ["enjoy, avoid, finish", "want, need, decide"],
        ["keep, mind, suggest", "plan, hope, manage"],
        ["admit, miss, practise", "afford, refuse, promise"],
        ["can't stand, don't mind", "would like, would love"],
      ],
    },
    vn: "Tiếng Việt chỉ nói \"thích mua sắm\", \"quyết định tiết kiệm\", nên người học hay viết \"I enjoy to shop\" hoặc \"I decided saving\". Hãy học mỗi động từ cùng với mẫu của nó: enjoy doing, decide to do.",
    trap: [
      { wrong: "I enjoy to go shopping with my sister.", right: "I enjoy going shopping with my sister.", why: "enjoy is always followed by the -ing form." },
      { wrong: "We decided saving money for a holiday.", right: "We decided to save money for a holiday.", why: "decide is followed by the to-infinitive." },
      { wrong: "Thank you for help me.", right: "Thank you for helping me.", why: "After a preposition (for, about, before), use the -ing form." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "I don't mind ___ for the bus.", options: ["to wait", "waiting"], answer: 1 },
          { q: "She hopes ___ a new laptop next year.", options: ["to buy", "buying"], answer: 0 },
          { q: "Have you finished ___ your report?", options: ["to write", "writing"], answer: 1 },
          { q: "We can't afford ___ out every day.", options: ["to eat", "eating"], answer: 0 },
          { q: "He suggested ___ the prices online first.", options: ["to check", "checking"], answer: 1 },
          { q: "They refused ___ for the broken phone.", options: ["to pay", "paying"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the verb in the correct form",
        instruction: "Use the -ing form or the to-infinitive of the verb in brackets.",
        items: [
          "My brother keeps (buy) [[buying]] games he never plays.",
          "I'm trying (save) [[to save]] for a trip to the Isle of Wight.",
          "Do you remember (meet) [[meeting]] her at the party last year?",
          "Please remember (lock) [[to lock]] the door when you go out.",
          "She's good at (find) [[finding]] cheap flights.",
        ],
      },
      {
        kind: "open",
        title: "C. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "I want saving money for a new phone.", answer: "I want to save money for a new phone." },
          { q: "Do you enjoy to go to the market?", answer: "Do you enjoy going to the market?" },
          { q: "He left without say goodbye.", answer: "He left without saying goodbye." },
          { q: "We have decided not buying a car this year.", answer: "We have decided not to buy a car this year." },
        ],
      },
    ],
  },

  listening: {
    title: "Money Talk: should teenagers get pocket money?",
    context: "You will hear part of a radio programme. The presenter talks to Mrs Miller and her son Joe, who is sixteen, about pocket money.",
    speakers: {
      Presenter: "female, British, radio presenter, warm and friendly",
      "Mrs Miller": "female, mother in her forties, calm",
      "Joe": "male, sixteen-year-old student, cheerful",
    },
    script: [
      ["Presenter", "Welcome back to Money Talk. Today's question is a big one in many homes: should teenagers get pocket money? With me are Mrs Miller and her son Joe, who's sixteen. Mrs Miller, do you give Joe pocket money?"],
      ["Mrs Miller", "Yes, I do. He gets fifty pounds a month. At first, I didn't want to give him any money, but I changed my mind when he started secondary school."],
      ["Presenter", "Why was that?"],
      ["Mrs Miller", "Well, I wanted him to learn to make choices. If I pay for everything, he never has to think about prices."],
      ["Presenter", "Joe, what do you spend it on?"],
      ["Joe", "Mostly snacks and drinks after school, and sometimes a book or a game. Oh, and my bus card."],
      ["Presenter", "Do you manage to save any of it?"],
      ["Joe", "Erm, now I do. In the first few months, I wasted almost all of it. I kept buying bubble tea every day with my friends. Then my mum suggested making a budget."],
      ["Presenter", "How does the budget work?"],
      ["Joe", "It's really simple. I write everything in a notebook. I spend about sixty per cent on food, twenty per cent on the bus and things for school, and I try to save the other twenty per cent."],
      ["Presenter", "And what are you saving for?"],
      ["Joe", "A second-hand guitar. It costs two hundred and forty pounds, so I need about a year. I've saved a hundred and thirty so far."],
      ["Presenter", "Impressive! Mrs Miller, some parents say pocket money teaches children to spend, not to save. What do you think?"],
      ["Mrs Miller", "I understand that, but I don't agree. Children are going to make mistakes with money one day. I'd prefer them to make small mistakes at sixteen, not big ones at twenty-five."],
      ["Presenter", "That's a good point. Do you ever give him extra money?"],
      ["Mrs Miller", "No, never. If he wants more, he has to help at home, for example by cleaning the kitchen. He gets five pounds for that."],
      ["Joe", "That's my least favourite job!"],
      ["Presenter", "Thank you both very much."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "B1 Preliminary Listening Part 4: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Why did Mrs Miller start giving Joe pocket money?", options: ["He asked for it every day.", "She wanted him to learn to make choices.", "All his friends had pocket money."], answer: 1 },
          { q: "What did Joe do in the first few months?", options: ["He saved most of it.", "He spent almost all of it.", "He gave some to his friends."], answer: 1 },
          { q: "Who suggested making a budget?", options: ["Joe's teacher", "Joe's friends", "Joe's mum"], answer: 2 },
          { q: "How long will it take Joe to save for the guitar?", options: ["about a month", "about six months", "about a year"], answer: 2 },
          { q: "What does Mrs Miller think about mistakes with money?", options: ["It is better to make small mistakes when you are young.", "Teenagers should never make mistakes with money.", "Parents should pay for their children's mistakes."], answer: 0 },
          { q: "How can Joe get extra money?", options: ["by helping at home", "by asking his mum", "by working in a shop"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B1 Preliminary Listening Part 3: Gap fill",
        instruction: "For each question, write the correct answer in the gap. Write one or two words or a number or a date or a time.",
        items: [
          "Pocket money: £[[50|fifty]] a month",
          "Joe also uses it to pay for his [[bus]] card",
          "Money he tries to save: [[20|twenty]] per cent",
          "Saving for: a second-hand [[guitar]]",
          "Saved so far: £[[130|a hundred and thirty|one hundred and thirty]]",
          "Extra money: £5 for cleaning the [[kitchen]]",
        ],
      },
    ],
  },

  pron: {
    title: "Saying large numbers and percentages",
    explain: [
      "Say large numbers in groups: 500,000 = five hundred thousand; 650,000 = six hundred and fifty thousand; 1,200 = one thousand two hundred; £240 = two hundred and forty pounds. In British English, say and before the tens: three hundred and twenty.",
      "Hundred, thousand and million have no -s after a number: two hundred, five thousand, three million (NOT five thousands). Use -s only in phrases like hundreds of people or thousands of shops.",
      "Percentages: 35% = thirty-five per cent, with the stress on CENT. 1.2 million = one point two million. Be careful: -teen numbers are stressed at the end (thirTEEN), but -ty numbers at the start (THIRty).",
    ],
    drill: [
      "Fifty pounds a month.",
      "Seventy-two per cent of the people tried to save.",
      "It costs two hundred and forty pounds.",
      "I've saved a hundred and thirty so far.",
      "One thousand two hundred people answered the survey.",
      "Thirteen per cent, not thirty per cent.",
    ],
    vn: "Người Việt quen đếm theo \"nghìn\", \"triệu\" nên dễ nói nhầm 500,000 thành \"fifty thousand\". Mẹo: tách số theo dấu phẩy: 500 | 000 = five hundred | thousand. Không thêm -s: nói \"five hundred thousand people\", không nói \"five hundred thousands\".",
    practice: [
      {
        kind: "choice",
        title: "Say it correctly",
        instruction: "Choose the correct way to say each number. Then say it aloud.",
        items: [
          { q: "1,500,000", options: ["one point five million", "one million fifty thousand", "fifteen hundred million"], answer: 0 },
          { q: "250,000", options: ["twenty-five thousand", "two hundred and fifty thousand", "two hundred fifty thousands"], answer: 1 },
          { q: "17%", options: ["seventy per cent", "seven per cent", "seventeen per cent"], answer: 2 },
          { q: "3,000", options: ["three thousands", "three thousand", "thirty thousand"], answer: 1 },
          { q: "0.5%", options: ["nought point five per cent", "five per cent", "zero five per cents"], answer: 0 },
          { q: "40%", options: ["fourteen per cent", "forty per cent", "four per cent"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    exam: "B1 Preliminary",
    part1: [
      "What's your name? Where do you live?",
      "Do you like going shopping? Why or why not?",
      "What did you spend your pocket money on when you were a child?",
      "Do you prefer paying with cash or with your phone? Why?",
      "Is it easy for young people to save money where you live?",
    ],
    pictures: [
      "A teenage girl is standing in a clothes shop and looking at the price on a jacket. She looks surprised, and her friend is laughing.",
      "A young man is sitting at a desk at home with a notebook, a calculator and a pile of receipts. He is writing something down carefully.",
    ],
    longTurn: {
      task: "Now, I'd like each of you to talk on your own about something. I'm going to give each of you a photograph and I'd like you to talk about it.",
      question: "Tell us what you can see in your photograph.",
      partner: "",
    },
    collab: {
      task: "A young person wants to save money for a holiday. Here are some ideas that could help.",
      question: "Talk together about how much each idea would help.",
      prompts: [
        "getting a part-time job",
        "cooking at home",
        "selling old things online",
        "walking instead of taking the bus",
        "keeping a spending diary",
      ],
      decide: "Which idea would help the most?",
    },
    model: {
      band: "B1 Preliminary: a strong answer (Grade A)",
      text: "In my photograph, there's a teenage girl in a clothes shop. She's holding a jacket and looking at the price, and she looks really surprised. I think it's much more expensive than she expected.\n\nHer friend is standing next to her and laughing. Maybe she thinks the jacket is too expensive too, or maybe she's laughing at her friend's face. Behind them, I can see lots of clothes on the shelves, so it might be quite a big shop.\n\nThis happens to me a lot! I usually check prices online before I go shopping.",
    },
    part4: [
      "Why do some people find it difficult to save money?",
      "Should parents give children pocket money, or should children work for it?",
      "How has online shopping changed the way people spend money?",
      "Is it better to buy cheap things or expensive things that last longer? Why?",
    ],
    phrases: [
      "She looks really …",
      "I think it's much more … than she expected.",
      "Maybe …, or maybe …",
      "It might be …",
      "This happens to me a lot!",
      "I usually … before I …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · B1 Preliminary Part 1 (email)",
        task: 2,
        prompt: "Read this email from your English-speaking friend Felix and the notes you have made.\n\nFrom: Felix\n\nHi! University is great, but I have a problem. (1)\n\nI've already spent most of my money for this month! (2)\n\nHow can I spend less? (3)\n\nDid anything help you when you were a student? (4)\n\nFelix",
        notes: ["Ask what", "Don't worry", "Give advice", "Tell him"],
        instruction: "Write your email to Felix using all the notes.",
        target: "Write about 100 words.",
        plan: [
          {
            role: "Opening",
            idea: "Reply to notes 1 and 2",
            develop: ["Don't worry, it happens to everyone!"],
          },
          {
            role: "Note 3",
            idea: "Two pieces of advice",
            develop: ["First, try to …", "I'd also suggest …"],
          },
          {
            role: "Note 4",
            idea: "Something that helped you",
            develop: ["When I was a student, I decided to …", "I managed to …"],
          },
          {
            role: "Close",
            idea: "Offer help and sign off",
            develop: ["Good luck!", "Best wishes,"],
          },
        ],
        model: "Hi Felix,\n\nDon't worry, it happens to everyone in their first month! London is full of cafés and shops, so it's easy to spend too much.\n\nHere's my advice. First, try to make a simple budget at the start of every month. Second, avoid eating out every day. Cooking with your flatmates is much cheaper, and it's fun.\n\nWhen I was a student, I decided to keep my savings in a separate bank account. I couldn't spend that money easily, so I managed to save quite a lot.\n\nGood luck!\n\nBest wishes,\nSarah",
        trap: "Verb patterns: try to make, avoid eating, suggest turning off, decide to keep, manage to save.",
      },
      {
        label: "Writing 2 · B1 Preliminary Part 2 (story)",
        task: 2,
        prompt: "Your English teacher has asked you to write a story.\n\nYour story must begin with this sentence:\n\nI had saved for a whole year, and at last I had enough money.\n\nWrite your story.",
        target: "Write about 100 words.",
        plan: [
          {
            role: "Beginning",
            idea: "Use the first sentence; what you wanted to buy",
            develop: ["I had always wanted …"],
          },
          {
            role: "Middle",
            idea: "What happened in the shop",
            develop: ["When I got to the shop, …", "I couldn't afford …"],
          },
          {
            role: "End",
            idea: "How it ended and how you felt",
            develop: ["In the end, I decided to …", "I felt …"],
          },
        ],
        model: "I had saved for a whole year, and at last I had enough money. I had always wanted a second-hand guitar, and I knew exactly which one I wanted to buy.\n\nWhen I got to the music shop, the guitar was still there. But then I saw a sign: the price had gone up by forty pounds! I couldn't afford it, and I nearly cried.\n\nThe owner saw my face and asked me what was wrong. I told him that I had saved for a year. He smiled and said he would keep the old price for me. I walked home with the guitar, feeling like the happiest person in the world.",
      },
    ],
  },

  study: {
    grammar: [
      ["enjoy + -ing", "they enjoyed meeting friends in cafés", "enjoy, avoid, keep, suggest + -ing"],
      ["manage + to-infinitive", "only 35% managed to save regularly", "manage to = succeed in doing something difficult"],
      ["keep + -ing", "they kept checking shopping apps late at night", "keep doing = do something again and again"],
      ["can't afford + to-infinitive", "I can't afford to buy anything", "not have enough money for something"],
    ],
    vocab: [
      ["put (money) aside", "save money for later"],
      ["regularly", "often, at the same time each week or month"],
      ["on average", "as a usual or typical amount"],
      ["afford", "have enough money to pay for something"],
      ["budget", "a plan for how much money you will spend"],
      ["waste", "use money badly"],
    ],
    phrases: ["put some money aside", "a clear goal", "save regularly", "eating out", "phone bills", "big online sales", "a separate account", "a small price for"],
    sentences: ["A coffee is a small price for an afternoon with my friends.", "I always plan to save, but at the end of the month there's nothing left.", "If you still want it the next day, buy it."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "I can't [[afford]] to buy a new phone this year, so I'll keep my old one.",
        "My brother has decided [[to]] save for a car.",
        "We usually eat [[out]] on Friday evenings.",
        "Do you mind (wait) [[waiting]] for five minutes?",
        "On [[average]], students spend £4 a day on lunch.",
        "Thirty-five [[per cent|percent]] of the people managed to save regularly.",
      ],
    },
  ],

  vnTip: "Ghi chi tiêu mỗi ngày bằng tiếng Anh vào một cuốn sổ nhỏ: \"I spent £5 on lunch.\" Cuối tuần, đọc to các con số và phần trăm. Học động từ theo cặp: enjoy doing, decide to do.",
};
