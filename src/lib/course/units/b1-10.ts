/** B1 Unit 10, "Spend or save?". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B1_10: CourseUnit = {
  level: "B1",
  no: 10,
  code: "B1-10",
  title: "Spend or save?",
  theme: "Money and shopping",
  topic: "society",
  ielts: "Writing Task 2: an introduction to the discussion essay; reading a survey report",
  goals: [
    "read a survey report about how young people spend and save money",
    "use verb + -ing and verb + to-infinitive correctly (enjoy shopping, decide to save)",
    "follow a radio discussion about pocket money and complete notes",
    "say large numbers and percentages clearly",
    "talk about something you saved money to buy",
    "write an email giving advice about money and a short discussion essay",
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
      "How do young Vietnamese people manage their money? Last autumn, a student research group at a university in Hà Nội decided to find out. They asked 1,200 people aged between sixteen and twenty-four in Hà Nội and Hồ Chí Minh City to answer twenty questions about spending and saving. Here are some of the main results.",
      "First, the good news: most young people want to save. 72% of the people in the survey said they tried to put some money aside every month, and almost half had a clear goal, such as a laptop, a motorbike or a course abroad. However, only 35% managed to save regularly. \"I always plan to save, but at the end of the month there's nothing left,\" one twenty-year-old student explained.",
      "So where does the money go? Food and drink came first. On average, the people in the survey spent 38% of their money on eating out, coffee and milk tea. Clothes came second, at 21%, followed by phone bills and apps at 15%. Many people admitted that they enjoyed meeting friends in cafés more than buying things. \"A coffee is a small price for an afternoon with my friends,\" said Jane, nineteen.",
      "Online shopping is a big part of the story. Nearly two out of three people said they bought something online at least once a week, and 40% admitted buying things they did not really need during big online sales. Several people said they kept checking shopping apps late at night. \"The app sends me a message about a sale, and I can't stop looking,\" said Adam, twenty-two. \"Then I remember that I can't afford to buy anything!\"",
      "The survey also asked how people learned about money. Only 18% had studied money management at school, but most of them said they would like to know more. Many had learned from their parents. \"My mum taught me to write down everything I spend,\" said Lily, seventeen. \"It's boring, but it works. I've stopped buying snacks I don't need.\"",
      "What can young people do to save more? The research group suggests making a simple plan at the start of each month and keeping savings in a separate account. They also recommend waiting twenty-four hours before buying anything that costs more than 500,000 dong. \"If you still want it the next day, buy it,\" says the group's leader. \"If you've forgotten about it, you didn't need it.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "Who answered the survey questions?", options: ["students at one university", "young people in two cities", "parents and their children"], answer: 1 },
          { q: "What did people spend most of their money on?", options: ["food and drink", "clothes", "phone bills and apps"], answer: 0 },
          { q: "What does the research group suggest?", options: ["deleting all shopping apps", "never buying anything online", "waiting a day before buying something expensive"], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "More than 70% of the people in the survey tried to save every month.", answer: "TRUE" },
          { q: "Most of the people in the survey saved money regularly.", answer: "FALSE" },
          { q: "People in Hồ Chí Minh City spent more on clothes than people in Hà Nội.", answer: "NOT GIVEN" },
          { q: "Most of the people in the survey had studied money management at school.", answer: "FALSE" },
          { q: "Lily's mother works in a bank.", answer: "NOT GIVEN" },
          { q: "Lily has changed her spending habits.", answer: "TRUE" },
        ],
      },
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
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
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "The survey had [[twenty questions|20 questions]] about spending and saving.",
          "Almost half of the people had a clear [[goal]], such as a laptop or a motorbike.",
          "Clothes took [[21%]] of young people's money.",
          "40% of the people admitted buying things they did not need during big [[online sales]].",
          "The research group suggests keeping savings in a [[separate account]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["put (money) aside", "phrasal verb", "save money for later", "I put aside 200,000 dong every week for a new phone."],
      ["goal", "noun", "something you want to do or get in the future", "My goal is to save enough for a guitar by June."],
      ["regularly", "adv", "often, and at the same time each week or month", "She goes to the bank regularly."],
      ["on average", "phrase", "as a usual or typical amount", "On average, I spend about 50,000 dong a day on lunch."],
      ["eat out", "phrasal verb", "eat in a restaurant or café, not at home", "We eat out once a week, usually on Sunday."],
      ["afford", "verb", "have enough money to pay for something", "We can't afford a new car this year."],
      ["sale", "noun", "a time when shops sell things at lower prices", "I bought these shoes in the New Year sale."],
      ["bill", "noun", "a piece of paper or a message that shows how much you must pay", "Our electricity bill was very high in July."],
      ["account", "noun", "an arrangement to keep your money in a bank", "She opened a bank account when she was eighteen."],
      ["pocket money", "noun", "money that parents give children every week or month", "I spent all my pocket money on comics."],
      ["budget", "noun", "a plan for how much money you will spend", "Our budget for the trip is three million dong."],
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
          "My [[goal]] is to save enough money for a trip to Đà Lạt.",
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
      ["preposition + -ing", "before buying anything that costs more than 500,000 dong", "After before, after, about, of, for and without, use the -ing form."],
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
          "I'm trying (save) [[to save]] for a trip to Phú Quốc.",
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
      "Mrs Miller": "female, Vietnamese accent, mother in her forties, calm",
      "Joe": "male, Vietnamese accent, sixteen-year-old student, cheerful",
    },
    script: [
      ["Presenter", "Welcome back to Money Talk. Today's question is a big one in many homes: should teenagers get pocket money? With me are Mrs Miller and her son Joe, who's sixteen. Mrs Miller, do you give Joe pocket money?"],
      ["Mrs Miller", "Yes, I do. He gets five hundred thousand dong a month. At first, I didn't want to give him any money, but I changed my mind when he started high school."],
      ["Presenter", "Why was that?"],
      ["Mrs Miller", "Well, I wanted him to learn to make choices. If I pay for everything, he never has to think about prices."],
      ["Presenter", "Joe, what do you spend it on?"],
      ["Joe", "Mostly snacks and drinks after school, and sometimes a book or a game. Oh, and my bus card."],
      ["Presenter", "Do you manage to save any of it?"],
      ["Joe", "Erm, now I do. In the first few months, I wasted almost all of it. I kept buying bubble tea every day with my friends. Then my mum suggested making a budget."],
      ["Presenter", "How does the budget work?"],
      ["Joe", "It's really simple. I write everything in a notebook. I spend about sixty per cent on food, twenty per cent on the bus and things for school, and I try to save the other twenty per cent."],
      ["Presenter", "And what are you saving for?"],
      ["Joe", "A second-hand guitar. It costs one point two million dong, so I need about a year. I've saved six hundred and fifty thousand so far."],
      ["Presenter", "Impressive! Mrs Miller, some parents say pocket money teaches children to spend, not to save. What do you think?"],
      ["Mrs Miller", "I understand that, but I don't agree. Children are going to make mistakes with money one day. I'd prefer them to make small mistakes at sixteen, not big ones at twenty-five."],
      ["Presenter", "That's a good point. Do you ever give him extra money?"],
      ["Mrs Miller", "No, never. If he wants more, he has to help at home, for example by cleaning the kitchen. He gets fifty thousand for that."],
      ["Joe", "That's my least favourite job!"],
      ["Presenter", "Thank you both very much."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why did Mrs Miller start giving Joe pocket money?", options: ["He asked for it every day.", "She wanted him to learn to make choices.", "All his friends had pocket money."], answer: 1 },
          { q: "Who suggested making a budget?", options: ["Joe's teacher", "Joe's friends", "Joe's mum"], answer: 2 },
          { q: "What does Mrs Miller think about mistakes with money?", options: ["It is better to make small mistakes when you are young.", "Teenagers should never make mistakes with money.", "Parents should pay for their children's mistakes."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Listen again. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Pocket money: [[500,000|five hundred thousand|500000]] dong a month",
          "Joe also uses it to pay for his [[bus]] card",
          "Money he tries to save: [[20|twenty]] per cent",
          "Saving for: a second-hand [[guitar]]",
          "Saved so far: [[650,000|six hundred and fifty thousand|650000]] dong",
          "Extra money: 50,000 dong for cleaning the [[kitchen]]",
        ],
      },
    ],
  },

  pron: {
    title: "Saying large numbers and percentages",
    explain: [
      "Say large numbers in groups: 500,000 = five hundred thousand; 650,000 = six hundred and fifty thousand; 1,200 = one thousand two hundred. In British English, say and before the tens: three hundred and twenty.",
      "Hundred, thousand and million have no -s after a number: two hundred, five thousand, three million (NOT five thousands). Use -s only in phrases like hundreds of people or thousands of shops.",
      "Percentages: 35% = thirty-five per cent, with the stress on CENT. 1.2 million = one point two million. Be careful: -teen numbers are stressed at the end (thirTEEN), but -ty numbers at the start (THIRty).",
    ],
    drill: [
      "Five hundred thousand dong a month.",
      "Seventy-two per cent of the people tried to save.",
      "It costs one point two million dong.",
      "I've saved six hundred and fifty thousand so far.",
      "One thousand two hundred people answered the survey.",
      "Thirteen per cent, not thirty per cent.",
    ],
    vn: "Người Việt quen đếm theo \"nghìn\", \"triệu\" nên dễ nói nhầm 500,000 thành \"fifty thousand\". Mẹo: tách số theo dấu phẩy: 500 | 000 = five hundred | thousand. Không thêm -s: nói \"five hundred thousand dong\", không nói \"five hundred thousands\".",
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
    part1: [
      "Do you like going shopping? Why or why not?",
      "What did you spend your pocket money on when you were a child?",
      "Do you prefer paying with cash or with your phone?",
      "Is it easy for young people to save money in your country?",
    ],
    card: {
      cue: "Describe something that you saved money to buy.",
      points: ["what it was", "how long it took to save the money", "how you saved"],
      explain: "and explain how you felt when you finally bought it.",
    },
    notes: ["blue mountain bike, Year 8", "cost 3 million, parents paid half", "about 10 months", "stopped buying snacks, helped at aunt's shop", "felt proud, still use it"],
    model: {
      band: "around Band 6",
      text:
        "I'm going to talk about a bicycle that I saved up for when I was in Year 8. It was a blue mountain bike, and I wanted it because my school was quite far from my house, and I was tired of waiting for my dad to take me.\n\nThe bike cost three million dong, which was a lot of money for me. My parents agreed to pay half if I managed to save the other half.\n\nIt took me about ten months. First, I stopped buying snacks after school, which was really hard because all my friends did it. I also helped at my aunt's shop on Sunday mornings, and she paid me a hundred thousand dong each time. I wrote everything in a notebook, so I could see the number going up.\n\nWhen I finally bought the bike, I felt really proud of myself. I still use it today, and every time I ride it, I remember how hard I worked for it.",
    },
    part3: [
      "Why do some people find it difficult to save money?",
      "Should parents give children pocket money, or should children work for it?",
      "How has online shopping changed the way people spend money?",
    ],
    phrases: [
      "I'm going to talk about…",
      "It cost…, which was…",
      "It took me about… to…",
      "First, I stopped… / I also started…",
      "I decided to… / I managed to…",
      "When I finally…, I felt…",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Email",
        task: 2,
        prompt:
          "Your cousin Felix has just started university in Hà Nội. In an email, Felix tells you that he has already spent most of his money for the month. Write a reply. In your email, say that you understand the problem, give two or three pieces of advice, and tell Felix about something that helped you.",
        target: "100–140 words",
        plan: [
          { role: "Opening", idea: "Thank Felix; show you understand", develop: ["Don't worry, it happens to everyone"] },
          { role: "Advice", idea: "Two or three ideas", develop: ["try to + verb", "avoid + -ing", "I'd suggest + -ing"] },
          { role: "Your experience", idea: "Something that helped you", develop: ["I decided to…", "I managed to…"] },
          { role: "Close", idea: "Offer help; sign off", develop: ["let me know if you need help", "Best wishes,"] },
        ],
        model:
          "Hi Felix,\n\nThanks for your email. Don't worry, it happens to everyone in their first month! Hà Nội is full of cafés and shops, so it's easy to spend too much.\n\nHere's my advice. First, try to make a simple budget at the start of every month and write down everything you buy. Second, avoid eating out every day. Cooking with your roommates is much cheaper, and it's fun. I'd also suggest turning off messages from shopping apps.\n\nWhen I was a student, I decided to keep my savings in a separate bank account. I couldn't spend that money easily, so I managed to save quite a lot by the end of the year.\n\nGood luck, and let me know if you need help!\n\nBest wishes,\nSarah",
      },
      {
        label: "Writing 2 · IELTS Task 2 (short version): discussion essay",
        task: 2,
        prompt:
          "Some people think that young people should save as much money as they can. Others believe that young people should spend their money on experiences, such as travel, while they are young. Discuss both views and give your own opinion.",
        target: "120–150 words at B1 (the real test asks for at least 250 words)",
        plan: [
          { role: "Intro", idea: "Give both views in your own words; say what the essay will do", develop: ["Some people believe…, while others think…", "This essay will discuss both views before giving my own opinion."] },
          { role: "Body 1", idea: "View 1: saving", develop: ["ready for problems: losing a job, becoming ill", "plan to buy a home"] },
          { role: "Body 2", idea: "View 2: experiences", develop: ["travel teaches you to solve problems", "memories last a lifetime"] },
          { role: "Conclusion", idea: "Your opinion", develop: ["In my opinion, … both", "put aside part of their income, e.g. 20%"] },
        ],
        model:
          "Some people believe that young people should save most of their money, while others think they should spend it on experiences like travelling. This essay will discuss both views before giving my own opinion.\n\nOn the one hand, saving money has clear benefits. Young people who save regularly are ready for problems, such as losing a job or becoming ill. They can also plan to buy a home or start a business in the future.\n\nOn the other hand, experiences can be very valuable. Travelling to new places teaches young people to solve problems and understand other cultures, and these memories last a lifetime.\n\nIn my opinion, young people should do both. They should put aside part of their income every month, for example 20%, and use some of the rest to enjoy experiences while they are young.",
        trap: "In a discussion essay, the introduction should give BOTH views and say what the essay will do. Do not write only about one side, and keep your own opinion for the end (or say it briefly in the introduction).",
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
        "My brother has decided [[to]] save for a motorbike.",
        "We usually eat [[out]] on Friday evenings.",
        "Do you mind (wait) [[waiting]] for five minutes?",
        "On [[average]], students spend 40,000 dong a day on lunch.",
        "Thirty-five [[per cent|percent]] of the people managed to save regularly.",
      ],
    },
  ],

  vnTip: "Ghi chi tiêu mỗi ngày bằng tiếng Anh vào một cuốn sổ nhỏ: \"I spent 35,000 dong on lunch.\" Cuối tuần, đọc to các con số và phần trăm. Học động từ theo cặp: enjoy doing, decide to do.",
};
