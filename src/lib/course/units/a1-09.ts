/** A1 Unit 9, "Shopping". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A1_09: CourseUnit = {
  level: "A1",
  no: 9,
  code: "A1-09",
  title: "Shopping",
  theme: "Clothes and money",
  topic: "society",
  ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message",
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
    lead: "Lily and her mum go shopping at a big market in London. What do they buy, and how much do they pay?",
    paras: [
      "Lily is sixteen, and she lives in London. Every month, she goes to Morningside Market with her mum. The market is big and busy. It has hundreds of small shops, and they sell clothes, shoes, bags and food.",
      "Today Lily needs a new jacket for school. \"I'd like a jacket, please,\" she says to a shop assistant. The assistant shows her a blue jacket. Lily likes it. \"How much is it?\" she asks. \"It's £25.\"",
      "\"That's expensive,\" says Lily's mum. The assistant smiles. \"OK. £20.\" \"Can I try it on?\" Lily asks. The jacket is the right size, so she pays for it.",
      "Next, they go to a sock shop. \"How many pairs would you like?\" the man asks. \"Three pairs, please,\" says Lily's mum. The socks are cheap: three pairs are only £4.50. Lily is happy with her new jacket.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "A2 Key style: Reading Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Where do Lily and her mum go every month?", options: ["to a shopping centre", "to a market", "to Lily's school"], answer: 1 },
          { q: "What does Lily need today?", options: ["a jacket for school", "a new bag", "some shoes"], answer: 0 },
          { q: "How much does Lily pay for the jacket?", options: ["£25", "£4.50", "£20"], answer: 2 },
          { q: "Who asks for three pairs of socks?", options: ["Lily", "Lily's mum", "the man in the sock shop"], answer: 1 },
          { q: "How much are three pairs of socks?", options: ["£4.50", "£20", "£25"], answer: 0 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the text again. Write TRUE or FALSE.",
        items: [
          { q: "Lily goes to the market every month.", answer: "TRUE" },
          { q: "The market is small and quiet.", answer: "FALSE" },
          { q: "The jacket is black.", answer: "FALSE" },
          { q: "Lily's mum thinks the jacket is expensive.", answer: "TRUE" },
          { q: "The socks are expensive.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete the sentences. Write ONE WORD OR A NUMBER from the text.",
        items: [
          "Lily is [[sixteen|16]] years old.",
          "The market has hundreds of small [[shops]].",
          "Lily tries on the jacket, and it is the right [[size]].",
          "Lily's mum asks for three [[pairs]] of socks.",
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
          "These shoes are only £10. They're very [[cheap]].",
          "Can I [[try on]] this dress, please?",
          "The [[shop assistant]] helps me find a jacket in my size.",
          "I need a new [[pair]] of socks.",
          "This watch is £500. It's too [[expensive]] for me!",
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
          "How much [[is]] a cup of tea here?",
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
    context: "You will hear a conversation in a clothes shop. Max wants to buy a present for his brother.",
    speakers: {
      Assistant: "shop assistant, woman, British accent, friendly and clear",
      Max: "customer, young man, polite",
    },
    script: [
      ["Assistant", "Hello. Can I help you?"],
      ["Max", "Yes, please. I'd like a T-shirt for my brother. It's his birthday on Sunday."],
      ["Assistant", "OK. What size is he?"],
      ["Max", "Medium, I think."],
      ["Assistant", "We have these T-shirts in white, green and red. Do you like the green one?"],
      ["Max", "Yes, it's nice. How much is it?"],
      ["Assistant", "It's £18."],
      ["Max", "Hmm. Do you have a cheaper one?"],
      ["Assistant", "Yes. This white T-shirt is £12."],
      ["Max", "Great. I'd like the white one, please. Oh, and how much are those caps?"],
      ["Assistant", "They're £9 each."],
      ["Max", "How many colours do you have?"],
      ["Assistant", "Four: black, blue, grey and yellow."],
      ["Max", "I'd like a black cap, too."],
      ["Assistant", "OK. That's £21, please. Cash or card?"],
      ["Max", "Card, please. And can I have a bag?"],
      ["Assistant", "Of course. Here you are. Have a nice day!"],
      ["Max", "Thanks. You too!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "A2 Key style: Listening Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Who is the T-shirt for?", options: ["Max's father", "Max's brother", "Max's friend"], answer: 1 },
          { q: "Why does Max buy the white T-shirt?", options: ["It's the right size.", "It's his brother's favourite colour.", "It's cheaper."], answer: 2 },
          { q: "How does Max pay?", options: ["by card", "in cash", "with his phone"], answer: 0 },
          { q: "What colours are the T-shirts?", options: ["white, green and red", "black, blue and grey", "white, black and yellow"], answer: 0 },
          { q: "What does Max ask for at the end?", options: ["a bag", "a cap", "a T-shirt"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "A2 Key style: Listening Part 2 (gap fill)",
        instruction: "You will hear the recording again. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        items: [
          "Brother's birthday: on [[Sunday]]",
          "T-shirt size: [[medium]]",
          "Green T-shirt: £[[18|eighteen]]",
          "Caps: £[[9|nine]] each",
          "Total: £[[21|twenty-one]]",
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
    exam: "A2 Key",
    practice: "Practice in the format of the Cambridge A2 Key Speaking test, at A1 level",
    part1: [
      "What's your name?",
      "Do you like shopping?",
      "Where do you usually buy clothes?",
      "What do you usually wear at the weekend?",
    ],
    pictures: ["A: a T-shirt", "B: a book", "C: a cap", "D: a birthday cake", "E: a phone case"],
    collab: {
      task: "Here are some presents for a friend.",
      question: "Are these good presents? Say why or why not.",
      prompts: ["a T-shirt", "a book", "a cap", "a cake", "a phone case"],
      decide: "Which is the best present for a friend?",
    },
    model: {
      band: "A1: a strong answer",
      text: "A: Is a T-shirt a good present?\nB: Yes, it is, but you need the right size. What about a book?\nA: I like books, but my friends don't read a lot.\nB: Ha! A cap is cheap, and it's nice in summer.\nA: Yes. A birthday cake is great. Everyone likes cake!\nB: That's true. And a phone case?\nA: It's OK. Everyone has a phone.\nB: I think a cake is the best present.\nA: Me too!",
    },
    part4: ["Where do people in your town buy clothes?", "Do you like giving presents? Why?"],
    phrases: [
      "Is a … a good present?",
      "…, but you need the right size.",
      "… is cheap.",
      "Everyone likes …!",
      "That's true.",
      "I think … is the best present.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing · A2 Key style Part 6 (message)",
        task: 2,
        prompt:
          "You are at a shopping centre. You want to buy a present for your friend Hannah, but you need help. Write a message to your sister.\n\nIn your message:\n• say what you would like to buy\n• say how much it is\n• ask your sister one or two questions",
        notes: ["what to buy", "how much", "questions"],
        target: "Write 25 words or more.",
        plan: [
          { role: "Hello", idea: "Start the message", develop: ["Hi Mia,"] },
          { role: "What and how much", idea: "Say what you'd like to buy and the price", develop: ["I'd like to buy … for …", "It's £…."] },
          { role: "Questions", idea: "Ask one or two questions", develop: ["Is it too expensive?", "Does … like …?"] },
          { role: "End", idea: "Sign off", develop: ["Thanks!", "your name"] },
        ],
        model:
          "Hi Mia,\n\nI'm at the shopping centre. I'd like to buy a bag for Hannah. It's her birthday on Friday. The bag is pink, and it's £30. Is it too expensive? Does Hannah like pink?\n\nThanks!\nAva",
        trap: "Write £ first and then the number: £30, not 30£. In English, big numbers have a comma, not a dot: £1,500 (not £1.500).",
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
        "This bag is £200. It's very [[expensive]].",
        "Can I [[try]] on these shoes, please?",
        "I'd like two [[pairs]] of socks, please.",
      ],
    },
  ],

  vnTip: "Khi đi chợ hay đi siêu thị, hãy tập hỏi giá bằng tiếng Anh trong đầu: \"How much is it?\", \"How much are they?\". Viết số tiền theo kiểu tiếng Anh, dùng dấu phẩy cho hàng nghìn (150,000), rồi đọc to: one hundred and fifty thousand.",
};
