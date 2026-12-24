/** A2 Unit 3, "Eating well". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A2_03: CourseUnit = {
  level: "A2",
  no: 3,
  code: "A2-03",
  title: "Eating well",
  theme: "Food and health",
  topic: "health",
  ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story",
  goals: [
    "read a health tips article and decide if sentences are true or false",
    "use countable and uncountable nouns with some, any, much, many and a lot of",
    "talk about food and healthy habits with quantity words: a bowl of, a slice of, a bottle of",
    "understand a conversation about a food diary",
    "say the sounds /s/ and /ʃ/ clearly: sea, she, fish",
    "talk with a partner about food you like (A2 Key Speaking), and write a message and a picture story",
  ],

  warmup: {
    intro: "Work with a partner. Think about what you ate and drank yesterday.",
    questions: [
      "What did you have for breakfast yesterday?",
      "How many glasses of water do you drink a day?",
      "What is one healthy thing and one unhealthy thing that you often eat?",
    ],
  },

  reading: {
    title: "Eat well, feel better: five easy tips",
    lead: "Ms Thornton, our school nurse, gives five simple tips for students who want to eat well.",
    paras: [
      "1. Don't skip breakfast. Many students go to school without any breakfast, and they feel tired by ten o'clock. You don't need a big meal. A bowl of porridge, some yoghurt or a slice of bread with an egg gives you enough energy for the morning.",
      "2. Drink a lot of water. Our bodies need water all day, but a lot of young people drink sweet drinks instead. A large cup of bubble tea often has a lot of sugar in it. Try to drink six to eight glasses of water a day, and keep a bottle of water in your school bag.",
      "3. Eat more fruit and vegetables. British meals usually have some vegetables, but many teenagers leave them on the plate. Try to eat vegetables with every meal, and have a piece of fruit, like a banana or an orange, as a snack. Fruit is sweet, but it is much better for you than sweets.",
      "4. Don't eat too much salt or fried food. Ketchup, instant noodles and crisps have a lot of salt. How much fried food do you eat in a week? If the answer is \"a lot\", choose boiled or steamed dishes more often.",
      "5. Eat slowly, and eat with other people. How many times a week do you eat in front of a screen? When we watch videos, we don't notice how much we eat. Put your phone away and enjoy your meal with your family or friends. Eating well isn't only about food. It's about good habits, too.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "A2 Key Reading Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Who is the article for?", options: ["parents", "students", "doctors"], answer: 1 },
          { q: "What happens when students don't have breakfast?", options: ["They feel tired by ten o'clock.", "They eat a lot of sweets.", "They drink more water."], answer: 0 },
          { q: "What does the writer say about bubble tea?", options: ["It is good for you.", "It often has a lot of sugar.", "It is better than water."], answer: 1 },
          { q: "What should you have as a snack?", options: ["a piece of fruit", "some crisps", "a sweet drink"], answer: 0 },
          { q: "What is the writer's advice in tip 5?", options: ["Eat quickly before school.", "Watch videos while you eat.", "Eat with your family or friends."], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "Reading skills: True / False",
        instruction: "Read the text again. Write TRUE if the sentence agrees with the text, or FALSE if the sentence says the opposite of the text.",
        items: [
          { q: "Ms Thornton says that students need a big breakfast.", answer: "FALSE" },
          { q: "Some sweet drinks have a lot of sugar in them.", answer: "TRUE" },
          { q: "Ms Thornton says that fruit is better for you than sweets.", answer: "TRUE" },
          { q: "Ketchup has very little salt in it.", answer: "FALSE" },
          { q: "Ms Thornton thinks it is a good idea to watch videos while you eat.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Write ONE WORD from the text in each gap.",
        items: [
          "A [[slice]] of bread with an egg is a good breakfast.",
          "Keep a [[bottle]] of water in your school bag.",
          "Have a [[piece]] of fruit as a snack.",
          "Put your [[phone]] away when you eat.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["skip", "verb", "not have or not do something that you usually have or do", "I was late, so I skipped lunch."],
      ["energy", "noun", "the power to be active and not tired", "A good night's sleep gives you energy for the next day."],
      ["a bowl of", "phrase", "the amount that a bowl holds", "I usually have a bowl of rice soup when I'm ill."],
      ["a slice of", "phrase", "a thin, flat piece cut from bread, cake or meat", "Would you like a slice of cake?"],
      ["a bottle of", "phrase", "the amount that a bottle holds", "We bought a bottle of orange juice for the picnic."],
      ["a piece of", "phrase", "one part of something; we often use it with uncountable nouns", "Can I have a piece of paper, please?"],
      ["snack", "noun", "a small amount of food that you eat between meals", "My favourite snack is a mango."],
      ["fried", "adj", "cooked in hot oil", "Fried chicken is tasty, but don't eat it every day."],
      ["steamed", "adj", "cooked over boiling water", "We often have steamed fish with ginger."],
      ["habit", "noun", "something that you do often, usually without thinking", "Going to bed late is a bad habit."],
    ],
    vn: "Danh từ không đếm được (water, bread, rice, sugar) cần từ chỉ lượng: a glass of water, a slice of bread, a bowl of rice. Không nói \"a bread\" hay \"two breads\". \"skip breakfast\" là \"bỏ bữa sáng\", không phải \"nhảy\".",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above.",
        items: [
          "I'm hungry. Can I have a small [[snack]] before dinner?",
          "Eating late at night is a bad [[habit]].",
          "Don't [[skip]] lunch. You need food in the afternoon.",
          "My mum cooks [[steamed]] fish because it doesn't need any oil.",
          "After a long walk, I have no [[energy]] left.",
          "Can you buy [[a bottle of]] water on your way home?",
        ],
      },
    ],
  },

  grammar: {
    title: "Countable and uncountable nouns: some, any, much, many, a lot of",
    notice: "Look at the text. Find three plural nouns with -s (for example, students) and three nouns that you cannot count (for example, water). Which words come before them: some, any, much, many or a lot of?",
    rules: [
      ["Countable and uncountable nouns", "Our bodies need water all day", "Countable nouns: an egg, two eggs. Uncountable nouns: water, salt, sugar, bread, rice (no a / an, no -s)."],
      ["some: positive sentences", "British meals usually have some vegetables", "some + plural nouns or uncountable nouns: some eggs, some rice."],
      ["any: negatives and questions", "Many students go to school without any breakfast", "Use any after not and without, and in questions: Do you have any fruit?"],
      ["many / much: questions and negatives", "How many times a week do you eat in front of a screen?", "many + plural nouns; much + uncountable nouns: How much fried food do you eat?"],
      ["a lot of: positive sentences", "Ketchup, instant noodles and crisps have a lot of salt", "a lot of goes with both kinds: a lot of salt, a lot of young people."],
    ],
    signals: {
      head: ["", "Countable (eggs)", "Uncountable (rice)"],
      rows: [
        ["+", "some eggs, a lot of eggs", "some rice, a lot of rice"],
        ["−", "not any eggs, not many eggs", "not any rice, not much rice"],
        ["?", "any eggs? How many eggs?", "any rice? How much rice?"],
      ],
    },
    vn: "Người Việt hay thêm -s cho danh từ không đếm được: \"foods\", \"breads\", \"advices\", \"informations\". Hãy nhớ: water, rice, bread, sugar, salt, advice, information không có -s. \"How much\" dùng cho danh từ không đếm được, \"How many\" cho danh từ đếm được.",
    trap: [
      { wrong: "I eat a lot of breads.", right: "I eat a lot of bread.", why: "bread is uncountable, so it has no -s." },
      { wrong: "How much vegetables do you eat?", right: "How many vegetables do you eat?", why: "vegetables is a plural countable noun, so use many." },
      { wrong: "There isn't some milk in the fridge.", right: "There isn't any milk in the fridge.", why: "Use any, not some, in negative sentences." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Countable or uncountable?",
        instruction: "Choose countable or uncountable for each noun.",
        items: [
          { q: "sugar", options: ["countable", "uncountable"], answer: 1 },
          { q: "apple", options: ["countable", "uncountable"], answer: 0 },
          { q: "rice", options: ["countable", "uncountable"], answer: 1 },
          { q: "egg", options: ["countable", "uncountable"], answer: 0 },
          { q: "water", options: ["countable", "uncountable"], answer: 1 },
        ],
      },
      {
        kind: "choice",
        title: "B. Choose the correct word",
        instruction: "Choose the best answer.",
        items: [
          { q: "Is there ___ milk in the fridge?", options: ["any", "many", "a"], answer: 0 },
          { q: "We need ___ eggs for the cake.", options: ["much", "some", "any"], answer: 1 },
          { q: "How ___ sugar do you put in your coffee?", options: ["many", "much"], answer: 1 },
          { q: "There aren't ___ bananas left.", options: ["any", "some"], answer: 0 },
          { q: "I don't drink ___ coffee. Just one cup in the morning.", options: ["many", "much"], answer: 1 },
          { q: "She eats ___ vegetables, so she is very healthy.", options: ["much", "any", "a lot of"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "C. Quantity words",
        instruction: "Complete with a bowl of, a glass of, a slice of or a bottle of.",
        items: [
          "Can I have [[a glass of]] water, please?",
          "For breakfast, I had [[a bowl of]] porridge.",
          "Would you like [[a slice of]] cake?",
          "I always take [[a bottle of]] water to the gym.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "I need some informations about the course.", answer: "I need some information about the course." },
          { q: "How many money do you have?", answer: "How much money do you have?" },
          { q: "We don't have some rice at home.", answer: "We don't have any rice at home." },
        ],
      },
    ],
  },

  listening: {
    title: "My food diary",
    context: "You will hear Liam, a student, talking to his badminton coach about his food diary for one day.",
    speakers: {
      Coach: "female, badminton coach, calm and kind",
      Liam: "male, teenage student, a little shy",
    },
    script: [
      ["Coach", "Hi, Liam. Did you bring your food diary?"],
      ["Liam", "Yes, here it is. I wrote down everything I ate and drank yesterday."],
      ["Coach", "Great. Let's start with breakfast. What did you have?"],
      ["Liam", "Um, nothing. I got up late, so I didn't have any breakfast."],
      ["Coach", "Oh dear. And how did you feel at training?"],
      ["Liam", "Tired, to be honest. At ten o'clock, I bought a packet of crisps from the shop near school."],
      ["Coach", "OK. What about lunch?"],
      ["Liam", "I had a big plate of fried rice and a can of cola."],
      ["Coach", "Hmm. That's a lot of oil and a lot of sugar. Did you eat any vegetables?"],
      ["Liam", "Not many. There were some green beans in the rice."],
      ["Coach", "And how much water did you drink?"],
      ["Liam", "Not much. Maybe two glasses."],
      ["Coach", "That isn't enough for a sportsman. You need at least six. What did you have for dinner?"],
      ["Liam", "Dinner was good! My mum made steamed fish, rice and a big bowl of vegetable soup."],
      ["Coach", "That sounds perfect. So, here's my advice. First, eat something in the morning, even just a banana. Second, carry a bottle of water to school. And third, have fruit or yoghurt as a snack, not crisps."],
      ["Liam", "OK. Can I still drink cola sometimes?"],
      ["Coach", "Sometimes, yes. Just not every day!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "A2 Key Listening Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Why didn't Liam have breakfast?", options: ["He wasn't hungry.", "He got up late.", "He doesn't like breakfast."], answer: 1 },
          { q: "How did Liam feel at training?", options: ["tired", "hungry", "happy"], answer: 0 },
          { q: "What does the coach say about Liam's lunch?", options: ["It had too much oil and sugar.", "It was too small.", "It was perfect."], answer: 0 },
          { q: "What does the coach think of Liam's dinner?", options: ["It was perfect.", "It had too much oil.", "It was too small."], answer: 0 },
          { q: "What does the coach say about cola?", options: ["Never drink it.", "Drink it after training.", "Don't drink it every day."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "A2 Key Listening Part 2: Gap fill",
        instruction: "You will hear the recording again. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        items: [
          "10 a.m. snack: a packet of [[crisps]]",
          "Lunch: fried rice and a can of [[cola]]",
          "Water: about [[2|two]] glasses",
          "Dinner: steamed [[fish]], rice and vegetable soup",
          "Coach's advice: carry a [[bottle]] of water to school",
        ],
      },
    ],
  },

  pron: {
    title: "The sounds /s/ and /ʃ/",
    explain: [
      "/s/ is the sound in sea, salt, soup and rice. Put your tongue near the top of your mouth, just behind your top teeth, and smile a little.",
      "/ʃ/ is the sound in she, fish, fresh and shop. Move your tongue a little further back, and push your lips forward and round, as if you say \"Shh!\" to a baby.",
      "The letters sh usually say /ʃ/, but other spellings can say /ʃ/ too: sugar, sure, delicious, station.",
    ],
    drill: [
      "sea / she, sip / ship, seat / sheet",
      "sort / short, same / shame, sell / shell",
      "fresh fish, a short shopping list",
      "some sugar and a little salt",
      "She sells fresh fish at the market.",
      "Wash the rice and the spinach.",
      "Is this soup sweet or salty?",
      "I'm sure this dish is delicious.",
    ],
    vn: "Ở miền Bắc, \"s\" và \"x\" thường đọc giống nhau, nên người học hay đọc \"she\" thành \"see\". Khi nói /ʃ/, hãy chu môi tròn ra phía trước như khi nói \"suỵt\". Với âm cuối /ʃ/ trong fish, fresh, wash, nhớ giữ hơi đến hết, đừng bỏ âm.",
    practice: [
      {
        kind: "choice",
        title: "/s/ or /ʃ/?",
        instruction: "Say each word aloud. Which sound do the letters in brackets make?",
        items: [
          { q: "sugar (s)", options: ["/s/", "/ʃ/"], answer: 1 },
          { q: "salt (s)", options: ["/s/", "/ʃ/"], answer: 0 },
          { q: "fresh (sh)", options: ["/s/", "/ʃ/"], answer: 1 },
          { q: "rice (c)", options: ["/s/", "/ʃ/"], answer: 0 },
          { q: "delicious (ci)", options: ["/s/", "/ʃ/"], answer: 1 },
          { q: "soup (s)", options: ["/s/", "/ʃ/"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    exam: "A2 Key",
    part1: [
      "What's your name? Where do you live?",
      "What do you usually eat for breakfast?",
      "How much water do you drink every day?",
      "Do you like cooking? Why or why not?",
      "Tell me about a food that you don't like.",
    ],
    pictures: ["A: fruit and vegetables", "B: pizza", "C: chocolate cake", "D: fish and chips", "E: salad"],
    collab: {
      task: "Here are some different kinds of food.",
      question: "Do you like eating these foods? Say why or why not.",
      prompts: ["fruit and vegetables", "pizza", "chocolate cake", "fish and chips", "salad"],
      decide: "Which of these foods is the healthiest? Why?",
    },
    model: {
      band: "A2 Key: a strong answer (Grade A)",
      text: "A: Do you like eating fruit and vegetables?\nB: Yes, I do. I eat an apple every day. What about you?\nA: I like fruit, but I don't like vegetables very much. I love pizza!\nB: Me too, but there's a lot of cheese in it. Do you like chocolate cake?\nA: Yes, it's delicious, but it has a lot of sugar. I like fish and chips too.\nB: I don't. There's too much oil. I think salad is the healthiest food.\nA: Maybe, but it's boring!",
    },
    part4: ["Do young people eat more fast food now? Why?", "Should schools sell sweet drinks? Why or why not?"],
    phrases: [
      "Do you like eating …?",
      "I eat … every day.",
      "There's a lot of … in it.",
      "There's too much …",
      "I think … is the healthiest.",
      "Maybe, but …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · A2 Key Part 6 (message)",
        task: 2,
        prompt: "Your friend Danny says he always feels tired at school. Write a message to Danny.\n\nIn your message:\n• say what you eat for breakfast\n• say what you drink every day\n• give Danny one tip",
        notes: ["breakfast", "drink", "tip"],
        target: "Write 25 words or more.",
        plan: [
          {
            role: "Point 1",
            idea: "Breakfast, with a bowl of / some",
            develop: ["I usually have a bowl of … for breakfast."],
          },
          {
            role: "Point 2",
            idea: "a lot of / not much",
            develop: ["I drink a lot of water, and I don't drink much cola."],
          },
          {
            role: "Point 3",
            idea: "A tip",
            develop: ["Don't …, because …"],
          },
        ],
        model: "Hi Danny,\n\nI usually have a bowl of porridge and some fruit for breakfast. I drink a lot of water, but I don't drink much cola. My tip: don't eat instant noodles every day, because they have a lot of salt!\n\nLily",
        trap: "Check the nouns: a lot of water, some fruit, not much cola (no -s on uncountable nouns).",
      },
      {
        label: "Writing 2 · A2 Key Part 7 (picture story)",
        task: 2,
        prompt: "Look at the three pictures. Write the story shown in the pictures.\n\nPicture 1: A boy is running to school. He is eating a packet of crisps.\n\nPicture 2: In class, the boy is yawning, and his teacher looks worried.\n\nPicture 3: The next morning, the boy is eating porridge and fruit at the table with his mum.",
        target: "Write 35 words or more.",
        plan: [
          {
            role: "Picture 1",
            idea: "Who, what he did",
            develop: ["Ben got up late, so he …"],
          },
          {
            role: "Picture 2",
            idea: "What happened at school",
            develop: ["In class, he felt …"],
          },
          {
            role: "Picture 3",
            idea: "The change",
            develop: ["The next morning, …"],
          },
        ],
        model: "Ben got up late, so he didn't have any breakfast. He ate a packet of crisps on the way to school. In class, he felt very tired, and he couldn't listen to his teacher. The next morning, he got up early and had porridge and some fruit with his mum.",
      },
    ],
  },

  study: {
    grammar: [
      ["some + plural noun", "British meals usually have some vegetables", "some in positive sentences"],
      ["any in negatives", "I didn't have any breakfast", "any after not and without"],
      ["How much + uncountable noun", "how much water did you drink", "How many + plural noun; How much + uncountable noun"],
      ["a lot of", "That's a lot of oil and a lot of sugar.", "a lot of with both kinds of noun"],
    ],
    vocab: [
      ["skip", "not have something that you usually have"],
      ["energy", "the power to be active and not tired"],
      ["snack", "a small amount of food between meals"],
      ["fried", "cooked in hot oil"],
      ["steamed", "cooked over boiling water"],
      ["habit", "something that you do often"],
    ],
    phrases: ["a bowl of porridge", "a slice of bread", "a bottle of water", "a piece of fruit", "a packet of crisps", "a can of cola", "boiled or steamed dishes", "good habits"],
    sentences: ["You don't need a big meal.", "Fruit is sweet, but it is much better for you than sweets.", "Eating well isn't only about food."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "How [[much]] water do you drink every day?",
        "There aren't [[any]] eggs in the fridge, so I can't make an omelette.",
        "I'd like a [[slice|piece]] of bread with butter, please.",
        "Try not to [[skip]] breakfast. It gives you energy for the morning.",
        "How [[many]] apples did you buy at the market?",
        "A banana is a healthy [[snack]] between meals.",
      ],
    },
  ],

  vnTip: "Viết nhật ký ăn uống bằng tiếng Anh trong 3 ngày: mỗi bữa một câu, dùng từ chỉ lượng (a bowl of, a glass of, some, a lot of). Ví dụ: \"For lunch, I had a bowl of rice and some fish.\" Đọc to và chú ý chu môi khi nói /ʃ/ trong fish.",
};
