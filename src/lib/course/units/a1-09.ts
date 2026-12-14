/** A1 Unit 9, "Shopping". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A1_09: CourseUnit = {
  level: "A1",
  no: 9,
  code: "A1-09",
  title: "Shopping",
  theme: "Clothes and money",
  topic: "society",
  ielts: "Speaking Part 1 starter: short answers about shopping and clothes",
  goals: [
    "read a short text about a market and find prices and facts",
    "ask about prices with How much and about numbers with How many",
    "ask for things politely with I'd like",
    "understand a short conversation in a clothes shop",
    "make your voice go up at the end of yes / no questions",
    "write a short message about something you want to buy",
  ],

  warmup: {
    intro: "Work with a partner. Think about the last time you went to a shop.",
    questions: [
      "Where do you buy your clothes?",
      "What colour are your favourite clothes?",
      "Do you like shopping at a market or in a shopping centre?",
    ],
  },

  reading: {
    title: "Saturday at the market",
    lead: "Linh and her mum go shopping at a big market in Hà Nội. What do they buy, and how much do they pay?",
    paras: [
      "Linh is sixteen, and she lives in Hà Nội. Every month, she goes to Sao Mai Market with her mum. The market is big and busy. It has hundreds of small shops, and they sell clothes, shoes, bags and food.",
      "Today Linh needs a new jacket for school. \"I'd like a jacket, please,\" she says to a shop assistant. The assistant shows her a blue jacket. Linh likes it. \"How much is it?\" she asks. \"It's 250,000 đồng.\"",
      "\"That's expensive,\" says Linh's mum. The assistant smiles. \"OK. 200,000 đồng.\" \"Can I try it on?\" Linh asks. The jacket is the right size, so she pays for it.",
      "Next, they go to a sock shop. \"How many pairs would you like?\" the man asks. \"Three pairs, please,\" says Linh's mum. The socks are cheap: three pairs are only 45,000 đồng. Linh is happy with her new jacket.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "Where do Linh and her mum go every month?", options: ["to a shopping centre", "to a market", "to Linh's school"], answer: 1 },
          { q: "What does Linh need today?", options: ["a jacket for school", "a new bag", "some shoes"], answer: 0 },
          { q: "How much does Linh pay for the jacket?", options: ["250,000 đồng", "45,000 đồng", "200,000 đồng"], answer: 2 },
          { q: "Who asks for three pairs of socks?", options: ["Linh", "Linh's mum", "the man in the sock shop"], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the text again. Write TRUE or FALSE.",
        items: [
          { q: "Linh goes to the market every month.", answer: "TRUE" },
          { q: "The market is small and quiet.", answer: "FALSE" },
          { q: "The jacket is black.", answer: "FALSE" },
          { q: "Linh's mum thinks the jacket is expensive.", answer: "TRUE" },
          { q: "The socks are expensive.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete the sentences. Write ONE WORD OR A NUMBER from the text.",
        items: [
          "Linh is [[sixteen|16]] years old.",
          "The market has hundreds of small [[shops]].",
          "Linh tries on the jacket, and it is the right [[size]].",
          "Linh's mum asks for three [[pairs]] of socks.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["market", "noun", "a place with a lot of small shops, often outside", "We buy fruit at the market on Sunday."],
      ["sell", "verb", "give something to a person and get money for it", "This shop sells shoes and bags."],
      ["shop assistant", "noun", "a person who works in a shop and helps customers", "The shop assistant is very friendly."],
      ["jacket", "noun", "a short coat", "It's cold, so wear your jacket."],
      ["expensive", "adj", "costs a lot of money", "This phone is very expensive."],
      ["cheap", "adj", "does not cost a lot of money", "Bananas are cheap at the market."],
      ["try on", "phrasal verb", "put on clothes to see if they are right for you", "Can I try on these shoes, please?"],
      ["size", "noun", "how big or small something is", "What size are your shoes?"],
      ["pair", "noun", "two things of the same kind that go together", "I need a new pair of trainers."],
      ["cash", "noun", "money in notes and coins", "I don't have any cash. Can I pay by card?"],
    ],
    vn: "\"cheap\" là \"rẻ\", \"expensive\" là \"đắt\". \"try on\" là \"mặc thử\", khác với \"try\" (cố gắng). Các từ như socks, shoes, jeans luôn ở số nhiều: nói \"a pair of socks\", không nói \"a sock\" khi bạn muốn mua một đôi.",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above.",
        items: [
          "These shoes are only 100,000 đồng. They're very [[cheap]].",
          "Can I [[try on]] this dress, please?",
          "The [[shop assistant]] helps me find a jacket in my size.",
          "I need a new [[pair]] of socks.",
          "This watch is 5,000,000 đồng. It's too [[expensive]] for me!",
          "Do you want to pay by card or in [[cash]]?",
        ],
      },
    ],
  },

  grammar: {
    title: "How much? How many? I'd like…",
    notice: "Find these sentences in the text. Which question asks about a price? Which question asks about a number of things? \"How much is it?\" / \"How many pairs would you like?\" / \"I'd like a jacket, please.\"",
    rules: [
      ["How much is / are …? (price)", "How much is it?", "Ask about the price of one thing (is) or two or more things (are): How much are the socks?"],
      ["How many + plural noun", "How many pairs would you like?", "Ask about a number of things you can count: How many T-shirts? How many shops?"],
      ["How much + noun with no plural", "How much money do you have?", "For things you can't count, like money, water and rice."],
      ["I'd like + a / an + noun", "I'd like a jacket, please.", "A polite way to say what you want in a shop or café. I'd like = I would like."],
      ["Would you like …? (offer)", "Would you like a bag?", "The shop assistant offers something. Answer: Yes, please. / No, thank you."],
    ],
    signals: {
      head: ["How many …? (you can count it)", "How much …? (you can't count it)"],
      rows: [
        ["How many shirts?", "How much money?"],
        ["How many pairs of socks?", "How much water?"],
        ["How many shops?", "How much rice?"],
      ],
    },
    vn: "Người Việt hay nói \"I want a jacket\" với người bán hàng. Câu này đúng ngữ pháp nhưng nghe hơi thiếu lịch sự; hãy nói \"I'd like a jacket, please.\" Hỏi giá một món: \"How much is it?\", nhiều món: \"How much are they?\" Đừng dùng \"How many\" để hỏi giá.",
    trap: [
      { wrong: "How many is this bag?", right: "How much is this bag?", why: "Ask about a price with How much, not How many." },
      { wrong: "How many shirt do you want?", right: "How many shirts do you want?", why: "After How many, the noun is plural: add -s." },
      { wrong: "I like a coffee, please.", right: "I'd like a coffee, please.", why: "I like = I enjoy it. I'd like = I want it now. Don't drop the 'd." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. How much or How many?",
        instruction: "Choose the correct answer.",
        items: [
          { q: "___ is this T-shirt?", options: ["How much", "How many"], answer: 0 },
          { q: "___ brothers do you have?", options: ["How much", "How many"], answer: 1 },
          { q: "___ are these shoes?", options: ["How many", "How much"], answer: 1 },
          { q: "___ students are there in your class?", options: ["How many", "How much"], answer: 0 },
          { q: "___ money do you need?", options: ["How many", "How much"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. is or are?",
        instruction: "Write is or are.",
        items: [
          "How much [[is]] this cap?",
          "How much [[are]] these socks?",
          "How much [[are]] the jeans?",
          "How much [[is]] a bowl of phở here?",
        ],
      },
      {
        kind: "gaps",
        title: "C. I'd like or Would you like?",
        instruction: "Write I'd like or Would you like.",
        items: [
          "A: [[Would you like]] a bag? B: Yes, please.",
          "[[I'd like|I would like]] a glass of water, please.",
          "A: Can I help you? B: Yes. [[I'd like|I would like]] these shoes in size 38.",
          "A: [[Would you like]] the red one or the blue one? B: The blue one, please.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "How many is this jacket?", answer: "How much is this jacket?" },
          { q: "I like a black T-shirt, please.", answer: "I'd like a black T-shirt, please." },
          { q: "How many pair of socks do you want?", answer: "How many pairs of socks do you want?" },
        ],
      },
    ],
  },

  listening: {
    title: "In a clothes shop",
    context: "You will hear a conversation in a clothes shop. Minh wants to buy a present for his brother.",
    speakers: {
      Assistant: "shop assistant, woman, British accent, friendly and clear",
      Minh: "customer, young man, Vietnamese accent, polite",
    },
    script: [
      ["Assistant", "Hello. Can I help you?"],
      ["Minh", "Yes, please. I'd like a T-shirt for my brother. It's his birthday on Sunday."],
      ["Assistant", "OK. What size is he?"],
      ["Minh", "Medium, I think."],
      ["Assistant", "We have these T-shirts in white, green and red. Do you like the green one?"],
      ["Minh", "Yes, it's nice. How much is it?"],
      ["Assistant", "It's 180,000 đồng."],
      ["Minh", "Hmm. Do you have a cheaper one?"],
      ["Assistant", "Yes. This white T-shirt is 120,000 đồng."],
      ["Minh", "Great. I'd like the white one, please. Oh, and how much are those caps?"],
      ["Assistant", "They're 90,000 đồng each."],
      ["Minh", "How many colours do you have?"],
      ["Assistant", "Four: black, blue, grey and yellow."],
      ["Minh", "I'd like a black cap, too."],
      ["Assistant", "OK. That's 210,000 đồng, please. Cash or card?"],
      ["Minh", "Card, please. And can I have a bag?"],
      ["Assistant", "Of course. Here you are. Have a nice day!"],
      ["Minh", "Thanks. You too!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Who is the T-shirt for?", options: ["Minh's father", "Minh's brother", "Minh's friend"], answer: 1 },
          { q: "Why does Minh buy the white T-shirt?", options: ["It's the right size.", "It's his brother's favourite colour.", "It's cheaper."], answer: 2 },
          { q: "How does Minh pay?", options: ["by card", "in cash", "with his phone"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the notes",
        instruction: "Listen again. Complete the notes. Write ONE WORD OR A NUMBER for each answer.",
        items: [
          "Brother's birthday: on [[Sunday]]",
          "T-shirt size: [[medium]]",
          "Green T-shirt: [[180,000|180000]] đồng",
          "Caps: [[90,000|90000]] đồng each",
          "Colour of Minh's cap: [[black]]",
          "Total: [[210,000|210000]] đồng",
        ],
      },
    ],
  },

  pron: {
    title: "Questions that go up",
    explain: [
      "In a yes / no question, your voice goes up ↗ at the end: Is it cheap? ↗ Do you have a bag? ↗",
      "In a question with a question word (What, Where, How much, How many), your voice usually goes down ↘ at the end: How much is it? ↘",
      "A voice that goes up also sounds friendly and polite: Can I help you? ↗",
    ],
    drill: [
      "Can I help you? ↗",
      "Is it cheap? ↗",
      "Do you have a cheaper one? ↗",
      "Can I try it on? ↗",
      "Would you like a bag? ↗",
      "How much is it? ↘",
      "How many pairs would you like? ↘",
    ],
    vn: "Tiếng Việt có dấu thanh cho từng chữ, nên người học hay nói câu hỏi tiếng Anh với giọng đều đều. Câu hỏi Yes / No cần lên giọng ở cuối câu; nếu không, người nghe dễ nghĩ bạn đang nói một câu khẳng định.",
    practice: [
      {
        kind: "choice",
        title: "Up or down?",
        instruction: "Say each question aloud. Does your voice go up or down at the end?",
        items: [
          { q: "Do you like this dress?", options: ["up ↗", "down ↘"], answer: 0 },
          { q: "How much are the shoes?", options: ["up ↗", "down ↘"], answer: 1 },
          { q: "Can I pay by card?", options: ["up ↗", "down ↘"], answer: 0 },
          { q: "Where is the shop assistant?", options: ["up ↗", "down ↘"], answer: 1 },
          { q: "Is it your size?", options: ["up ↗", "down ↘"], answer: 0 },
          { q: "What colour would you like?", options: ["up ↗", "down ↘"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you like shopping?",
      "Where do you usually buy clothes?",
      "What do you usually wear at the weekend?",
      "Do you like markets? Why / why not?",
    ],
    card: {
      cue: "Describe something you like to wear.",
      points: ["what it is", "what colour it is", "when you wear it"],
      explain: "and say why you like it.",
    },
    notes: ["white trainers, favourite shoes", "size 41, very comfortable", "wear: school, weekend, park", "shop near my house, not expensive", "like: light, good with all my clothes"],
    model: {
      band: "A1 model",
      text:
        "I'd like to talk about my white trainers. They are my favourite shoes. They are size 41, and they are very comfortable. I wear them every day. I wear them to school, at the weekend and in the park. The shop is near my house, and the trainers are not expensive. I like them because they are light. I have a lot of T-shirts and jeans, and white is good with every colour.",
    },
    part3: [
      "Do young people in Vietnam like shopping online?",
      "Is it better to shop at a market or in a shopping centre?",
      "Do you like cheap clothes or expensive clothes? Why?",
    ],
    phrases: [
      "Can I help you?",
      "I'd like …, please.",
      "How much is it? / How much are they?",
      "Do you have a cheaper one?",
      "Cash or card?",
      "Here you are.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing · A message",
        task: 2,
        prompt:
          "You are at a shopping centre. You want to buy a present for your friend Hà, but you need help. Write a message to your sister. Say what you would like to buy and how much it is, and ask her one or two questions.",
        target: "25–40 words",
        plan: [
          { role: "Hello", idea: "Start the message", develop: ["Hi Mai,"] },
          { role: "What and how much", idea: "Say what you'd like to buy and the price", develop: ["I'd like to buy … for …", "It's … đồng."] },
          { role: "Questions", idea: "Ask one or two questions", develop: ["Is it too expensive?", "Does … like …?"] },
          { role: "End", idea: "Sign off", develop: ["Thanks!", "your name"] },
        ],
        model:
          "Hi Mai,\n\nI'm at the shopping centre. I'd like to buy a bag for Hà. It's her birthday on Friday. The bag is pink, and it's 300,000 đồng. Is it too expensive? Does Hà like pink?\n\nThanks!\nAn",
        trap: "Write the number first and then đồng: 300,000 đồng. In English, big numbers have a comma, not a dot: 300,000 (not 300.000).",
      },
    ],
  },

  study: {
    grammar: [
      ["How much + is …?", "How much is it?", "ask about a price"],
      ["How many + plural noun", "How many pairs would you like?", "ask about a number of things"],
      ["I'd like + noun, please", "I'd like a jacket, please", "ask for something politely"],
      ["Do you have …?", "Do you have a cheaper one?", "ask if the shop has something"],
    ],
    vocab: [
      ["expensive", "costs a lot of money"],
      ["cheap", "does not cost a lot of money"],
      ["try on", "put on clothes to see if they are right for you"],
      ["size", "how big or small something is"],
      ["shop assistant", "a person who helps you in a shop"],
      ["cash", "money in notes and coins"],
    ],
    phrases: ["the right size", "three pairs of socks", "pay for it", "Can I help you?", "Cash or card?", "Here you are.", "Have a nice day!"],
    sentences: ["How much is it?", "The jacket is the right size, so she pays for it.", "Do you have a cheaper one?"],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Write one word in each gap.",
      items: [
        "How [[much]] are these jeans?",
        "How [[many]] T-shirts would you like?",
        "[[I'd]] like a green cap, please.",
        "This bag is 2,000,000 đồng. It's very [[expensive]].",
        "Can I [[try]] on these shoes, please?",
        "I'd like two [[pairs]] of socks, please.",
      ],
    },
  ],

  vnTip: "Khi đi chợ hay đi siêu thị, hãy tập hỏi giá bằng tiếng Anh trong đầu: \"How much is it?\", \"How much are they?\". Viết số tiền theo kiểu tiếng Anh, dùng dấu phẩy cho hàng nghìn (150,000), rồi đọc to: one hundred and fifty thousand.",
};
