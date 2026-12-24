/** A2 Unit 3, "Eating well". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A2_03: CourseUnit = {
  level: "A2",
  no: 3,
  code: "A2-03",
  title: "Eating well",
  theme: "Food and health",
  topic: "health",
  ielts: "Reading starter: True / False",
  goals: [
    "read a health tips article and decide if sentences are true or false",
    "use countable and uncountable nouns with some, any, much, many and a lot of",
    "talk about food and healthy habits with quantity words: a bowl of, a slice of, a bottle of",
    "understand a conversation about a food diary",
    "say the sounds /s/ and /ʃ/ clearly: sea, she, fish",
    "describe a healthy meal, and write an email with tips and a short description of a dish",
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
      "1. Don't skip breakfast. Many students go to school without any breakfast, and they feel tired by ten o'clock. You don't need a big meal. A bowl of phở, some sticky rice or a slice of bread with an egg gives you enough energy for the morning.",
      "2. Drink a lot of water. Our bodies need water all day, but a lot of young people drink sweet drinks instead. A large cup of bubble tea often has a lot of sugar in it. Try to drink six to eight glasses of water a day, and keep a bottle of water in your school bag.",
      "3. Eat more fruit and vegetables. Vietnamese meals usually have some vegetables, but many teenagers leave them on the plate. Try to eat vegetables with every meal, and have a piece of fruit, like a banana or an orange, as a snack. Fruit is sweet, but it is much better for you than sweets.",
      "4. Don't eat too much salt or fried food. Fish sauce, instant noodles and crisps have a lot of salt. How much fried food do you eat in a week? If the answer is \"a lot\", choose boiled or steamed dishes more often.",
      "5. Eat slowly, and eat with other people. How many times a week do you eat in front of a screen? When we watch videos, we don't notice how much we eat. Put your phone away and enjoy your meal with your family or friends. Eating well isn't only about food. It's about good habits, too.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "Who is the article for?", options: ["parents", "students", "doctors"], answer: 1 },
          { q: "What happens when students don't have breakfast?", options: ["They feel tired by ten o'clock.", "They eat a lot of sweets.", "They drink more water."], answer: 0 },
          { q: "What does Ms Thornton suggest instead of fried food?", options: ["instant noodles", "crisps", "boiled or steamed dishes"], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading starter: True / False",
        instruction: "Read the text again. Write TRUE if the sentence agrees with the text, or FALSE if the sentence says the opposite of the text.",
        items: [
          { q: "Ms Thornton says that students need a big breakfast.", answer: "FALSE" },
          { q: "Some sweet drinks have a lot of sugar in them.", answer: "TRUE" },
          { q: "Ms Thornton says that fruit is better for you than sweets.", answer: "TRUE" },
          { q: "Fish sauce has very little salt in it.", answer: "FALSE" },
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
      ["some: positive sentences", "Vietnamese meals usually have some vegetables", "some + plural nouns or uncountable nouns: some eggs, some rice."],
      ["any: negatives and questions", "Many students go to school without any breakfast", "Use any after not and without, and in questions: Do you have any fruit?"],
      ["many / much: questions and negatives", "How many times a week do you eat in front of a screen?", "many + plural nouns; much + uncountable nouns: How much fried food do you eat?"],
      ["a lot of: positive sentences", "Fish sauce, instant noodles and crisps have a lot of salt", "a lot of goes with both kinds: a lot of salt, a lot of young people."],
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
          "For breakfast, I had [[a bowl of]] phở.",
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
      Coach: "female, Vietnamese, badminton coach, calm and kind",
      Liam: "male, Vietnamese, teenage student, a little shy",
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
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why didn't Liam have breakfast?", options: ["He wasn't hungry.", "He got up late.", "He doesn't like breakfast."], answer: 1 },
          { q: "What does the coach think of Liam's dinner?", options: ["It was perfect.", "It had too much oil.", "It was too small."], answer: 0 },
          { q: "What does the coach say about cola?", options: ["Never drink it.", "Drink it after training.", "Don't drink it every day."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Note completion",
        instruction: "Listen again. Complete Liam's food diary. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Breakfast: [[nothing]]",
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
    part1: [
      "What do you usually eat for breakfast?",
      "How much water do you drink every day?",
      "Do you like cooking? Why or why not?",
      "Is there any food that you don't like? Why?",
    ],
    card: {
      cue: "Describe a healthy meal that you often eat.",
      points: ["what the meal is", "what is in it", "when and where you eat it"],
      explain: "and explain why you like it.",
    },
    notes: ["canh chua: sour fish soup from the south", "fish, tomatoes, pineapple, bean sprouts, herbs, a little sugar", "Sunday lunch at Grandma's house, with a bowl of rice", "healthy: not much oil, a lot of vegetables", "like it: fresh, sour, a little sweet; family time"],
    model: {
      band: "around Band 4",
      text:
        "I want to talk about canh chua. It's a sour fish soup from the south of Vietnam, but my family often makes it in Hà Nội.\n\nThere is a lot of fish in it, and there are some tomatoes, some pineapple and some bean sprouts. My grandmother also puts in some fresh herbs and a little sugar.\n\nWe usually eat it for lunch on Sundays at my grandmother's house. We have it with a bowl of rice.\n\nI think it is a healthy meal because there isn't much oil and there are a lot of vegetables. I like it because it is fresh, sour and a little sweet. Also, I eat it with my family, so it makes me happy.",
    },
    part3: [
      "Do young people in Vietnam eat more fast food now? Why?",
      "Should schools sell sweet drinks? Why or why not?",
      "Is it easy to eat healthy food in a big city?",
    ],
    phrases: [
      "I usually have … for breakfast.",
      "There is a lot of … in it.",
      "There isn't much … and there aren't many …",
      "I think it is healthy because …",
      "I try to eat …",
      "I don't eat much …, because …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Email",
        task: 2,
        prompt:
          "Your friend Danny writes: \"I always feel tired at school, and I eat a lot of instant noodles. What do you eat on a normal day? Have you got any tips for me?\" Write an email to Danny. Tell him what you eat on a normal day and give him two tips.",
        target: "60–90 words",
        plan: [
          { role: "Opening", idea: "Thank Danny; say you are sorry he is tired", develop: ["Thanks for your email."] },
          { role: "My day", idea: "Breakfast, lunch, drinks", develop: ["I have a bowl of … / some …", "I don't drink much …, but I drink a lot of …"] },
          { role: "Tips", idea: "Two tips with a reason", develop: ["First, don't …, because …", "Second, always …"] },
          { role: "Close", idea: "A friendly ending", develop: ["Take care,"] },
        ],
        model:
          "Hi Danny,\n\nThanks for your email. Sorry you're tired!\n\nOn a normal day, I have a bowl of phở or some sticky rice for breakfast. For lunch, I eat rice, some fish or meat and a lot of vegetables. I don't drink much cola, but I drink a lot of water.\n\nHere are two tips. First, don't eat instant noodles every day, because they have a lot of salt. Second, always have breakfast. It gives you energy.\n\nTake care,\nLily",
      },
      {
        label: "Writing 2 · Description",
        task: 2,
        prompt:
          "Your class is making a recipe book of healthy dishes. Describe your favourite healthy dish. Say what it is, what is in it and why it is good for you.",
        target: "60–90 words",
        plan: [
          { role: "Introduce", idea: "Name of the dish and where it is from", develop: ["My favourite healthy dish is …"] },
          { role: "What is in it", idea: "The food you need", develop: ["some …, a few …, a lot of …"] },
          { role: "How", idea: "One or two simple steps", develop: ["You roll / boil / steam …"] },
          { role: "Why it is healthy", idea: "One or two reasons", develop: ["… because there are a lot of … and not much …"] },
        ],
        model:
          "My favourite healthy dish is gỏi cuốn. They are fresh spring rolls from the south of Vietnam.\n\nTo make them, you need some rice paper, some rice noodles, a few prawns and a lot of fresh vegetables, like lettuce and herbs. You roll everything in the rice paper. You don't cook them in oil.\n\nGỏi cuốn are good for you because there are a lot of vegetables in them and not much fat. I eat them with a little peanut sauce. They're delicious!",
        trap: "Check the nouns: \"a lot of vegetables\" and \"some rice\", not \"a lot of vegetable\" or \"some rices\".",
      },
    ],
  },

  study: {
    grammar: [
      ["some + plural noun", "Vietnamese meals usually have some vegetables", "some in positive sentences"],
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
    phrases: ["a bowl of phở", "a slice of bread", "a bottle of water", "a piece of fruit", "a packet of crisps", "a can of cola", "boiled or steamed dishes", "good habits"],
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
