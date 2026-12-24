/** A2 Unit 11, "Reduce, reuse". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A2_11: CourseUnit = {
  level: "A2",
  no: 11,
  code: "A2-11",
  title: "Reduce, reuse",
  theme: "The environment",
  topic: "environment",
  ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story",
  goals: [
    "read a school notice about less plastic and find key details",
    "use the first conditional (If + present simple, will + verb) for real future situations",
    "understand a radio interview about a refill shop",
    "link a final consonant to a vowel so your speech is smooth",
    "talk with a partner about ways to help the environment (A2 Key Speaking)",
    "write a message with advice and a picture story",
  ],

  warmup: {
    intro: "Work with a partner. Think about the rubbish your family makes in one day.",
    questions: [
      "What plastic things did you use yesterday?",
      "What do you do with empty bottles and old paper at home?",
      "Is there anything you use again and again instead of throwing it away?",
    ],
  },

  reading: {
    title: "Green Week: less plastic, please!",
    lead: "A notice from the student council of Morningside Secondary School, London.",
    paras: [
      "Every day, our school throws away about 600 plastic bottles and 400 plastic bags. Most of them go to a rubbish tip outside the city, and some end up in rivers. From Monday 10th to Friday 14th March, we are having our first Green Week. We need everyone's help!",
      "Bring your own bottle. If you bring a bottle from home, you can refill it for free at the new water station next to the canteen. If every student does this, we will save more than 3,000 bottles in one week!",
      "Say no to plastic bags and boxes. This week, the canteen will sell lunch in metal containers. You will get 20p back if you return your container. If you forget, someone will have to find it and wash it for you, so please be kind!",
      "Separate your waste. There will be three new bins in every corridor: blue for paper, yellow for plastic and metal, and green for food waste. A local company will recycle the paper and plastic. If we don't separate our waste, the company won't take it. The food waste will go to the school garden.",
      "Reuse and swap. On Friday, there will be a swap market in the school hall. Bring old books, clothes or toys that you don't need any more. If you bring one thing, you can take one thing home. The class that reduces its waste the most will win a trip to the Peak District National Park.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "A2 Key Reading Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Who wrote the notice?", options: ["the head teacher", "the student council", "a local company"], answer: 1 },
          { q: "Where is the new water station?", options: ["next to the canteen", "in the school hall", "in every corridor"], answer: 0 },
          { q: "What happens if you return your lunch container?", options: ["You get some money back.", "You get a free lunch.", "You win a trip."], answer: 0 },
          { q: "Which bin is for food waste?", options: ["blue", "yellow", "green"], answer: 2 },
          { q: "What can you do at the swap market?", options: ["buy new clothes", "take one thing home for each thing you bring", "sell old books"], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "True / False / Not Given",
        instruction:
          "Do these sentences agree with the notice? Write TRUE if the sentence agrees with the text, FALSE if the text says the opposite, or NOT GIVEN if the text does not say.",
        items: [
          { q: "The school throws away about 600 plastic bottles every day.", answer: "TRUE" },
          { q: "Green Week lasts for two weeks.", answer: "FALSE" },
          { q: "Students have to pay to refill their bottles.", answer: "FALSE" },
          { q: "The metal containers were made in Britain.", answer: "NOT GIVEN" },
          { q: "The school garden will get the food waste.", answer: "TRUE" },
          { q: "Teachers will also bring things to the swap market.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "gaps",
        title: "Find the facts",
        instruction: "Complete the sentences. Use NO MORE THAN TWO WORDS AND/OR A NUMBER from the text.",
        items: [
          "The new water station is next to the [[canteen]].",
          "If every student brings a bottle, the school will save more than [[3,000|3000]] bottles in a week.",
          "Paper goes in the [[blue]] bin.",
          "The swap market will be in the [[school hall]] on Friday.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["reduce", "verb", "make something smaller or less", "We want to reduce the number of plastic bags we use."],
      ["reuse", "verb", "use something again", "My mum reuses old jam jars for spices."],
      ["recycle", "verb", "make old things (paper, glass, plastic) into new things", "These notebooks are made from recycled paper."],
      ["waste", "noun", "things people throw away because they don't need them", "Our family makes a lot of waste at Christmas."],
      ["throw away", "phrasal verb", "put something in the bin because you don't want it", "Don't throw away that box. I can use it."],
      ["refill", "verb", "fill something again", "You can refill your pen with new ink."],
      ["container", "noun", "a box, bottle or jar that you keep things in", "Keep the rice in a container with a lid."],
      ["separate", "verb", "put things into different groups", "Please separate the glass from the paper."],
      ["swap", "verb / noun", "give something and get something else back", "I swapped my old comic for my friend's book."],
      ["packaging", "noun (uncountable)", "the paper, plastic or box around a thing you buy", "The new phone came with too much packaging."],
    ],
    vn: "Phân biệt: reduce (giảm bớt), reuse (dùng lại), recycle (tái chế). \"waste\" vừa là danh từ (rác thải) vừa là động từ (lãng phí): \"Don't waste water.\" \"packaging\" là danh từ không đếm được, không thêm -s.",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "Don't [[throw]] away your old clothes. Give them to someone who needs them.",
          "This biscuit box has too much plastic [[packaging]].",
          "I always [[refill]] my water bottle before I leave home.",
          "Glass bottles can be [[recycled|reused]] many times.",
          "Let's [[swap]] books. You read mine, and I'll read yours.",
          "Please [[separate]] the food waste from the paper.",
        ],
      },
    ],
  },

  grammar: {
    title: "The first conditional",
    notice: "Find the sentences with if in the notice. What tense comes after if? What verb form comes in the other part of the sentence? Look at the comma: when do we need it?",
    rules: [
      ["If + present simple, will + verb", "If every student does this, we will save more than 3,000 bottles in one week", "A real possible situation in the future, and its result. Use a comma when if comes first."],
      ["will + verb + if + present simple", "You will get 20p back if you return your container", "The result can come first. Then there is no comma."],
      ["If + don't / doesn't …, won't + verb", "If we don't separate our waste, the company won't take it", "The negative: don't / doesn't after if, won't in the result."],
      ["If + present simple, can + verb", "If you bring one thing, you can take one thing home", "Use can (instead of will) for something that is possible or allowed."],
    ],
    vn: "Người Việt hay dùng \"will\" ở cả hai vế vì tiếng Việt nói \"Nếu bạn sẽ…\". Sau \"if\" dùng hiện tại đơn: \"If it rains\", không nói \"If it will rain\". Nhớ thêm -s với he / she / it: \"If she forgets…\".",
    trap: [
      { wrong: "If you will bring a bottle, you will save money.", right: "If you bring a bottle, you will save money.", why: "After if, use the present simple, not will." },
      { wrong: "If he forget his bag, he will buy a new one.", right: "If he forgets his bag, he will buy a new one.", why: "With he / she / it, the present simple needs -s, also after if." },
      { wrong: "If it rains we stay at home tomorrow.", right: "If it rains, we will stay at home tomorrow.", why: "The future result needs will, and a comma comes after the if part." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "If you ___ your own bottle, you won't need to buy water.", options: ["bring", "will bring", "brought"], answer: 0 },
          { q: "If we recycle this paper, it ___ into new notebooks.", options: ["turns", "will turn", "turned"], answer: 1 },
          { q: "She ___ the bus if she doesn't leave now.", options: ["misses", "missed", "will miss"], answer: 2 },
          { q: "If it ___ on Friday, we'll have the swap market indoors.", options: ["rains", "will rain", "rain"], answer: 0 },
          { q: "What will you do if the shop ___ any glass bottles?", options: ["won't have", "doesn't have", "don't have"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Put the verbs in the correct form",
        instruction: "Use the present simple or will + verb.",
        items: [
          "If you (put) [[put]] food waste in the green bin, it (go) [[will go|'ll go]] to the garden.",
          "We (save) [[will save|'ll save]] a lot of paper if we (use) [[use]] both sides.",
          "If Nick (forget) [[forgets]] his container, he (pay) [[will pay|'ll pay]] for a new one.",
          "If you (not / turn off) [[don't turn off|do not turn off]] the lights, you (waste) [[will waste|'ll waste]] electricity.",
        ],
      },
      {
        kind: "gaps",
        title: "C. will or won't?",
        instruction: "Write will or won't.",
        items: [
          "If we plant more trees, the air [[will]] be cleaner.",
          "If you leave the tap on, there [[won't|will not]] be any water left in the tank.",
          "I [[won't|will not]] buy a new phone if my old one still works.",
          "If the weather is nice tomorrow, we [[will]] walk to school.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "If you will recycle the cans, we will get some money.", answer: "If you recycle the cans, we will get some money." },
          { q: "If she don't bring a bag, she will buy one.", answer: "If she doesn't bring a bag, she will buy one." },
          { q: "I call you if I find your bottle.", answer: "I will call you if I find your bottle." },
        ],
      },
    ],
  },

  listening: {
    title: "School radio: the refill shop",
    context: "You will hear a school radio programme. Zoe, a student reporter, visits a refill shop in London and talks to the owner, Mr Hudson.",
    speakers: {
      Zoe: "female teenager, school radio reporter, lively",
      "Mr Hudson": "male, shop owner, about forty, calm and friendly",
    },
    script: [
      ["Zoe", "Hello, everyone, and welcome to Morningside School Radio. Today I'm at Green Jar, a new refill shop in Camden Market. The owner, Mr Hudson, is here with me. Hello, Mr Hudson!"],
      ["Mr Hudson", "Hello, Zoe. Welcome to my shop."],
      ["Zoe", "So, what's a refill shop?"],
      ["Mr Hudson", "It's a shop with no packaging. We sell rice, beans, cooking oil, soap and shampoo, but we don't put them in plastic bags or bottles. Customers bring their own containers and fill them up."],
      ["Zoe", "What happens if a customer forgets their container?"],
      ["Mr Hudson", "No problem. If you forget it, you can borrow a glass jar from us. You'll pay one pound for the jar, and you'll get the money back when you return it."],
      ["Zoe", "That's a good idea. Is shopping here more expensive?"],
      ["Mr Hudson", "Not really. Some things are cheaper, because you don't pay for the packaging. And if you buy only what you need, you'll waste less food, too."],
      ["Zoe", "When did you open the shop?"],
      ["Mr Hudson", "Two years ago, in May. At first, we only had about ten customers a day. Now we have more than eighty."],
      ["Zoe", "Wow! What's the most popular thing in the shop?"],
      ["Mr Hudson", "Washing-up liquid, I think. People fill up the same bottle every month. One customer has used her bottle for two years!"],
      ["Zoe", "Amazing. Do you have any advice for our listeners?"],
      ["Mr Hudson", "Start small. If every family reuses one bottle, the city will save thousands of bottles every year."],
      ["Zoe", "Thank you, Mr Hudson."],
      ["Mr Hudson", "Thank you, Zoe."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "A2 Key Listening Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "What is special about Green Jar?", options: ["It sells things with no packaging.", "It only sells food.", "It is the oldest shop in the street."], answer: 0 },
          { q: "What can you do if you forget your container?", options: ["buy a plastic bag", "borrow a glass jar", "go home and get it"], answer: 1 },
          { q: "Is shopping at Green Jar expensive?", options: ["Yes, everything costs more.", "No, some things are cheaper.", "Mr Hudson doesn't say."], answer: 1 },
          { q: "How many customers did the shop have at first?", options: ["about ten a day", "about eighty a day", "about a hundred a day"], answer: 0 },
          { q: "What is Mr Hudson's advice?", options: ["Open a refill shop.", "Buy a new glass jar.", "Start small."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "A2 Key Listening Part 2: Gap fill",
        instruction: "You will hear the recording again. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        items: [
          "Things they sell: rice, beans, cooking oil, soap and [[shampoo]]",
          "No container? Borrow a glass [[jar]]",
          "The shop opened: two years ago, in [[May]]",
          "Customers now: more than [[eighty|80]] a day",
          "Most popular product: washing-up [[liquid]]",
        ],
      },
    ],
  },

  pron: {
    title: "Linking a consonant to a vowel",
    explain: [
      "When a word ends in a consonant sound and the next word starts with a vowel sound, we join them. turn off sounds like \"tur-noff\", and pick it up sounds like \"pi-ki-tup\".",
      "Linking makes your English smooth, and it helps you to keep the final consonant. Don't stop between the words.",
    ],
    drill: [
      "Turn‿off the lights.",
      "Pick‿it‿up, please.",
      "Fill‿it‿up at the water station.",
      "Put‿it‿in the green bin.",
      "an‿old bag, an‿empty bottle",
      "Bring‿it back‿on Friday.",
      "If‿everyone helps, we'll save‿a lot.",
    ],
    vn: "Tiếng Việt đọc tách từng tiếng, nên người học hay ngắt sau mỗi từ và mất âm cuối. Hãy nối phụ âm cuối sang nguyên âm đầu của từ sau (\"turn off\" → \"tơ-noff\") để giữ được âm cuối và nói trôi chảy hơn.",
    practice: [
      {
        kind: "choice",
        title: "Where do the words join?",
        instruction: "Which phrase has a consonant sound + a vowel sound, so the words join? Say both phrases aloud.",
        items: [
          { q: "Which phrase links?", options: ["turn off", "turn right"], answer: 0 },
          { q: "Which phrase links?", options: ["green bin", "clean up"], answer: 1 },
          { q: "Which phrase links?", options: ["pick it up", "pick them"], answer: 0 },
          { q: "Which phrase links?", options: ["glass jar", "glass of water"], answer: 1 },
          { q: "Which phrase links?", options: ["food and drink", "food waste"], answer: 0 },
          { q: "Which phrase links?", options: ["six bottles", "six apples"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    exam: "A2 Key",
    part1: [
      "What's your name? Where do you live?",
      "Do you recycle at home? What do you recycle?",
      "Do you often use plastic bags? Why or why not?",
      "What do you do with your old clothes?",
      "Tell me about a clean and beautiful place in your town.",
    ],
    pictures: [
      "A: taking a cloth bag to the shops",
      "B: cycling instead of driving",
      "C: recycling bottles",
      "D: picking up rubbish in the park",
      "E: giving old clothes to a charity shop",
    ],
    collab: {
      task: "Here are some things people can do to help the environment.",
      question: "Do you think these things are easy to do? Say why or why not.",
      prompts: ["using a cloth bag", "cycling", "recycling", "picking up rubbish", "giving away old clothes"],
      decide: "Which of these things is the most important? Why?",
    },
    model: {
      band: "A2 Key: a strong answer (Grade A)",
      text: "A: Do you think using a cloth bag is easy?\nB: Yes, it is. If you keep one in your school bag, you won't forget it. What do you think?\nA: I agree. Cycling is harder. If it rains, you'll get wet!\nB: That's true. Recycling is easy, because there are bins everywhere.\nA: Yes. Picking up rubbish isn't difficult, but it isn't nice!\nB: Ha! And giving old clothes to a charity shop is easy too. I do it every year.\nA: Me too.",
    },
    part4: ["What can schools do to reduce waste?", "What will happen if people don't recycle?"],
    phrases: [
      "Do you think … is easy?",
      "If you …, you won't …",
      "If it rains, you'll …",
      "I agree. / That's true.",
      "… isn't difficult, but …",
      "I do it every …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · A2 Key Part 6 (message)",
        task: 2,
        prompt: "Your friend Leo wants to make less rubbish at home. Write a message to Leo.\n\nIn your message:\n• say what you do\n• give Leo one idea\n• say what will happen if he does it",
        notes: ["what you do", "idea", "result"],
        target: "Write 25 words or more.",
        plan: [
          {
            role: "Point 1",
            idea: "Your habit",
            develop: ["I always take …"],
          },
          {
            role: "Point 2",
            idea: "An idea",
            develop: ["You could …"],
          },
          {
            role: "Point 3",
            idea: "First conditional",
            develop: ["If you …, you'll …"],
          },
        ],
        model: "Hi Leo,\n\nI always take a cloth bag when I go shopping. You could separate your paper and bottles at home. If you do this, someone can recycle them, and you'll make much less rubbish!\n\nJade",
        trap: "First conditional: If + present simple, will + verb. Not If you will do this.",
      },
      {
        label: "Writing 2 · A2 Key Part 7 (picture story)",
        task: 2,
        prompt: "Look at the three pictures. Write the story shown in the pictures.\n\nPicture 1: A group of children is looking at a beach full of plastic bottles and bags.\n\nPicture 2: The children are picking up the rubbish and putting it in big bags.\n\nPicture 3: The beach is clean, and the children are swimming and playing.",
        target: "Write 35 words or more.",
        plan: [
          {
            role: "Picture 1",
            idea: "Who, where, the problem",
            develop: ["One Saturday, some friends went to …"],
          },
          {
            role: "Picture 2",
            idea: "What they did",
            develop: ["They decided to …"],
          },
          {
            role: "Picture 3",
            idea: "How it ended",
            develop: ["In the afternoon, …"],
          },
        ],
        model: "One Saturday, Amy and her friends went to the beach, but it was full of plastic bottles and bags. They were very sad. They decided to clean it, so they picked up all the rubbish and put it in big bags. In the afternoon, the beach was clean, and they swam and played happily.",
      },
    ],
  },

  study: {
    grammar: [
      ["If + present simple, will + verb", "If every student does this, we will save more than 3,000 bottles in one week", "a real possible situation in the future and its result"],
      ["will + verb + if (no comma)", "You will get 20p back if you return your container", "the result can come first"],
      ["negative first conditional", "If we don't separate our waste, the company won't take it", "don't / doesn't after if; won't in the result"],
      ["If + present simple, can + verb", "If you bring one thing, you can take one thing home", "can for something that is possible or allowed"],
    ],
    vocab: [
      ["reduce", "make smaller or less"],
      ["reuse", "use again"],
      ["recycle", "make old things into new things"],
      ["waste", "things people throw away"],
      ["separate", "put into different groups"],
      ["packaging", "the paper or plastic around a thing you buy"],
    ],
    phrases: ["throw away", "end up in rivers", "say no to plastic bags", "refill a bottle", "food waste", "a swap market", "bring your own bottle", "start small"],
    sentences: [
      "If you forget it, you can borrow a glass jar from us.",
      "Customers bring their own containers and fill them up.",
      "Say no to plastic bags and boxes.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "If it [[rains]] tomorrow, we will stay inside.",
        "We [[will]] save paper if we use both sides.",
        "Please don't [[throw]] away old clothes. Give them to someone.",
        "This supermarket uses too much plastic [[packaging]].",
        "You can [[refill]] your bottle at the water station.",
        "Put paper and plastic in different bins. Please [[separate]] your waste.",
      ],
    },
  ],

  vnTip: "Câu điều kiện loại 1: \"If + hiện tại đơn, will + động từ\". Mỗi ngày đặt 3 câu về kế hoạch thật của bạn (If I finish my homework early, I'll…). Khi đọc to, nhớ nối âm cuối sang nguyên âm của từ sau để nói trôi chảy.",
};
