/** A1 Unit 6, "Food I like". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A1_06: CourseUnit = {
  level: "A1",
  no: 6,
  code: "A1-06",
  title: "Food I like",
  theme: "Food and drink",
  topic: "food",
  ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message",
  goals: [
    "read about a family and the food each person likes",
    "use the present simple with he, she and it, and doesn't",
    "use like, love and don't like + a noun or verb + -ing",
    "understand people ordering food and drinks in a café",
    "say the -s ending /s/, /z/ and /ɪz/ clearly",
    "talk about food you like and write a food profile and a message",
  ],

  warmup: {
    intro: "Work with a partner. Think about the food you eat every day.",
    questions: [
      "What do you eat for breakfast?",
      "What is your favourite drink?",
      "Name three British dishes you like.",
    ],
  },

  reading: {
    title: "Food in our family",
    lead: "Kate is fourteen. Read about her family and the food they like.",
    paras: [
      "Hi! I'm Kate. I live in Liverpool with my parents and my brother. We all love food, but we like different things!",
      "My dad is a taxi driver. He gets up very early, so he has breakfast at a small café near our house. He likes noodle soup, and he drinks black coffee with no sugar.",
      "My mum doesn't eat meat. She likes vegetables, tofu and fruit. Her favourite drink is green tea. She works at a hospital, and she has lunch there with her friends.",
      "My brother, Nick, is nineteen. He likes cooking, and on Saturday he makes dinner for the family. He cooks fish with rice and vegetables. It's delicious! But he doesn't like washing the dishes.",
      "And me? I like eating ice cream, and I love mangoes. I don't like coffee. Dinner on Saturday is my favourite meal!",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "A2 Key style: Reading Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "What is Kate's dad's job?", options: ["He's a cook.", "He's a taxi driver.", "He works at a hospital."], answer: 1 },
          { q: "What does Kate's mum drink?", options: ["green tea", "black coffee", "orange juice"], answer: 0 },
          { q: "Who makes dinner on Saturday?", options: ["Kate", "Kate's mum", "Nick"], answer: 2 },
          { q: "What does Kate like eating?", options: ["noodle soup", "ice cream", "fish"], answer: 1 },
          { q: "What doesn't Kate's mum eat?", options: ["meat", "vegetables", "fruit"], answer: 0 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the text again. Write TRUE or FALSE.",
        items: [
          { q: "Kate's dad has breakfast at home.", answer: "FALSE" },
          { q: "Kate's dad doesn't put sugar in his coffee.", answer: "TRUE" },
          { q: "Kate's mum eats meat.", answer: "FALSE" },
          { q: "Nick likes washing the dishes.", answer: "FALSE" },
          { q: "Kate doesn't like coffee.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Find the word",
        instruction: "Complete the sentences. Write ONE WORD from the text for each answer.",
        items: [
          "Kate's dad likes noodle [[soup]].",
          "Kate's mum has lunch with her [[friends]] at the hospital.",
          "Nick cooks [[fish]] with rice and vegetables.",
          "Kate loves [[mangoes]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["meal", "noun", "breakfast, lunch or dinner", "Sunday lunch is a big meal in Britain."],
      ["meat", "noun (uncountable)", "food from an animal, like beef or chicken", "My uncle eats a lot of meat."],
      ["vegetables", "noun", "plants we eat, like carrots or cabbage", "We buy vegetables at the market."],
      ["fruit", "noun (uncountable)", "food like apples, bananas and mangoes", "I eat fruit after dinner."],
      ["rice", "noun (uncountable)", "small white grains; we eat it with many meals", "We have rice with fish and soup."],
      ["noodle soup", "noun", "a hot soup with long, thin noodles in it", "Ramen is a famous Japanese noodle soup."],
      ["sugar", "noun (uncountable)", "a sweet white food; we put it in drinks and cakes", "Do you have sugar in your tea?"],
      ["favourite", "adj", "the one you like best", "My favourite drink is orange juice."],
      ["delicious", "adj", "very, very good to eat or drink", "This mango is delicious!"],
      ["menu", "noun", "a list of the food and drinks in a café or restaurant", "The menu has ten drinks and five cakes."],
    ],
    vn: "\"fruit\", \"rice\", \"meat\" và \"sugar\" là danh từ không đếm được: nói \"I like fruit\", không nói \"I like fruits\" hay \"a rice\". \"favourite\" viết theo kiểu Anh, có chữ u.",
    practice: [
      {
        kind: "choice",
        title: "Use the new words",
        instruction: "Choose the right word.",
        items: [
          { q: "Breakfast, lunch and dinner are ___.", options: ["meals", "menus", "vegetables"], answer: 0 },
          { q: "I don't eat ___. I don't eat beef or chicken.", options: ["fruit", "meat", "rice"], answer: 1 },
          { q: "This cake is ___! Can I have more?", options: ["favourite", "sugar", "delicious"], answer: 2 },
          { q: "Ramen is a Japanese ___ with pork or chicken.", options: ["fruit", "noodle soup", "sugar"], answer: 1 },
          { q: "Mangoes and bananas are ___.", options: ["fruit", "meat", "vegetables"], answer: 0 },
          { q: "Look at the ___ and choose a drink.", options: ["meal", "menu", "sugar"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Present simple: he, she, it; like + noun / -ing",
    notice: "Find these sentences in the text. Look at the verbs after He and She. What letter is at the end? He likes noodle soup. / She works at a hospital. / My mum doesn't eat meat. / He likes cooking.",
    rules: [
      ["he / she / it + verb + -s", "He likes noodle soup.", "Add -s to the verb after he, she, it or one person: My dad drinks coffee."],
      ["-es and has", "She has lunch there with her friends.", "Add -es after -o, -sh, -ch, -s and -x: goes, washes, watches. have → has."],
      ["doesn't (does not) + verb", "My mum doesn't eat meat.", "The negative. No -s on the verb after doesn't."],
      ["Does + he / she + verb?", "Does she like iced coffee too?", "Questions. Short answers: Yes, she does. / No, she doesn't."],
      ["like / love / don't like + noun or verb + -ing", "He likes cooking.", "I like fruit. I like eating ice cream. She doesn't like washing the dishes."],
    ],
    signals: {
      head: ["I / you / we / they", "he / she / it"],
      rows: [
        ["like", "likes"],
        ["drink", "drinks"],
        ["watch", "watches"],
        ["go", "goes"],
        ["have", "has"],
        ["study", "studies"],
      ],
    },
    vn: "Đây là lỗi rất phổ biến của người Việt: quên -s sau he/she (\"She like coffee\"). Mẹo: thấy he, she, it hoặc tên một người thì kiểm tra đuôi động từ. Nhưng sau \"doesn't\" thì không thêm -s.",
    trap: [
      { wrong: "My dad drink black coffee.", right: "My dad drinks black coffee.", why: "After he, she or one person, the verb needs -s." },
      { wrong: "She doesn't likes meat.", right: "She doesn't like meat.", why: "After doesn't, use the verb with no -s." },
      { wrong: "I like cook.", right: "I like cooking.", why: "After like, use a noun or verb + -ing." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "My sister ___ fish.", options: ["love", "loves"], answer: 1 },
          { q: "He ___ coffee in the evening.", options: ["doesn't drink", "doesn't drinks"], answer: 0 },
          { q: "___ your brother like noodles?", options: ["Do", "Does"], answer: 1 },
          { q: "We like ___ in the kitchen.", options: ["cooking", "cook"], answer: 0 },
          { q: "Laura ___ lunch at school.", options: ["have", "has"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the verb in the correct form",
        instruction: "Use the verb in brackets.",
        items: [
          "My grandma (cook) [[cooks]] fish soup on Sunday.",
          "Nick (watch) [[watches]] TV after dinner.",
          "She (not / like) [[doesn't like|does not like]] bananas.",
          "My teacher (go) [[goes]] to a café every morning.",
          "(he / eat) [[Does he eat]] meat?",
        ],
      },
      {
        kind: "gaps",
        title: "C. like + -ing",
        instruction: "Write the -ing form of the verb in brackets.",
        items: [
          "I like (eat) [[eating]] fruit after dinner.",
          "My dad loves (drink) [[drinking]] green tea.",
          "She doesn't like (cook) [[cooking]].",
          "We love (make) [[making]] cakes at the weekend.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "He work in a restaurant.", answer: "He works in a restaurant." },
          { q: "My mum don't drink coffee.", answer: "My mum doesn't drink coffee." },
          { q: "Do she like ice cream?", answer: "Does she like ice cream?" },
        ],
      },
    ],
  },

  listening: {
    title: "At a café in London",
    context: "You will hear Lily and her friend Jack, from Australia, ordering from the menu at a café.",
    speakers: {
      Waiter: "male, young café waiter, polite",
      Lily: "female, student, friendly",
      Jack: "male, Australian, young visitor, relaxed",
    },
    script: [
      ["Waiter", "Good morning! Here's the menu."],
      ["Lily", "Thank you. Jack, do you like coffee? The iced coffee here is very good."],
      ["Jack", "No, I don't drink coffee. Can I have a lemon tea, please?"],
      ["Waiter", "Hot or cold?"],
      ["Jack", "Cold, please. It's very hot today!"],
      ["Waiter", "And for you?"],
      ["Lily", "An iced coffee, please. And we're hungry. What food do you have?"],
      ["Waiter", "We have sandwiches, banana cake and toasties."],
      ["Jack", "A toastie for me, please. But no meat. I don't eat meat."],
      ["Waiter", "No problem. We have toasties with egg or with tofu."],
      ["Jack", "Tofu, please."],
      ["Lily", "And can I have a piece of banana cake?"],
      ["Waiter", "Of course. So, one cold lemon tea, one iced coffee, a tofu toastie and a banana cake."],
      ["Lily", "That's right. Thank you."],
      ["Jack", "This café is great. My sister loves toasties. She makes them at home in Sydney!"],
      ["Lily", "Really? Does she like iced coffee too?"],
      ["Jack", "Yes, she does. She loves sweet drinks!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "A2 Key style: Listening Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Why doesn't Jack order coffee?", options: ["It's very hot today.", "He doesn't drink coffee.", "The café has no coffee."], answer: 1 },
          { q: "What food does the café have?", options: ["sandwiches, banana cake and toasties", "noodle soup and rice", "ice cream and fruit"], answer: 0 },
          { q: "What does Jack's sister make at home?", options: ["iced coffee", "banana cake", "toasties"], answer: 2 },
          { q: "What does Lily drink?", options: ["a cold lemon tea", "an iced coffee", "an orange juice"], answer: 1 },
          { q: "Does Jack's sister like iced coffee?", options: ["Yes, she does.", "No, she doesn't.", "She doesn't drink coffee."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "A2 Key style: Listening Part 2 (gap fill)",
        instruction: "You will hear the recording again. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        items: [
          "Jack's drink: a cold [[lemon]] tea",
          "Jack doesn't eat: [[meat]]",
          "Jack's toastie: with [[tofu]]",
          "Lily's food: a piece of [[banana]] cake",
          "Jack's sister lives in: [[Sydney]]",
        ],
      },
    ],
  },

  pron: {
    title: "Third person -s: /s/, /z/, /ɪz/",
    explain: [
      "After he, she and it, the -s ending has three sounds, like the plural -s in Unit 3.",
      "/s/ after p, t, k and f: eats, drinks, cooks, works. /z/ after vowels and most other sounds: loves, plays, goes. /ɪz/ after s, z, sh and ch: watches, washes, finishes. Only /ɪz/ adds a syllable.",
    ],
    drill: [
      "She eats fruit.",
      "He drinks black coffee.",
      "My mum loves green tea.",
      "Nick cooks fish on Saturday.",
      "He goes to work by taxi.",
      "My dad watches TV after dinner.",
      "She washes the dishes.",
    ],
    vn: "Người Việt hay nuốt âm -s cuối, nên \"he drinks\" nghe thành \"he drink\" và người nghe tưởng bạn nói sai ngữ pháp. Hãy nói rõ âm /s/ hoặc /z/ ở cuối, kể cả khi nói nhanh.",
    practice: [
      {
        kind: "choice",
        title: "Which sound is the -s ending?",
        instruction: "Say each verb aloud. Choose the sound of the ending.",
        items: [
          { q: "drinks", options: ["/s/", "/z/", "/ɪz/"], answer: 0 },
          { q: "loves", options: ["/s/", "/z/", "/ɪz/"], answer: 1 },
          { q: "watches", options: ["/s/", "/z/", "/ɪz/"], answer: 2 },
          { q: "cooks", options: ["/s/", "/z/", "/ɪz/"], answer: 0 },
          { q: "plays", options: ["/s/", "/z/", "/ɪz/"], answer: 1 },
          { q: "finishes", options: ["/s/", "/z/", "/ɪz/"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    exam: "A2 Key",
    practice: "Practice in the format of the Cambridge A2 Key Speaking test, at A1 level",
    part1: ["What's your name?", "What do you have for breakfast?", "Do you like cooking?", "What do you drink every day?"],
    pictures: ["A: dinner at home", "B: a café", "C: a restaurant", "D: a school canteen", "E: a picnic in the park"],
    collab: {
      task: "Here are some places to eat.",
      question: "Do you like eating in these places? Say why or why not.",
      prompts: ["at home", "at a café", "at a restaurant", "at school", "in the park"],
      decide: "Which is the best place for lunch with friends?",
    },
    model: {
      band: "A1: a strong answer",
      text: "A: Do you like eating at home?\nB: Yes, I do. My dad is a good cook! What about you?\nA: Me too. I like cafés. The cakes are delicious.\nB: Restaurants are nice, but they're expensive.\nA: Yes. I don't like lunch at school. It's very noisy.\nB: Really? I like it. My friends are there.\nA: A picnic in the park is fun when it's sunny.\nB: I think a café is the best place for lunch with friends.\nA: Yes, I agree.",
    },
    part4: ["What do people in your country have for breakfast?", "What's your favourite food? Why?"],
    phrases: [
      "Do you like eating …?",
      "… is a good cook!",
      "The … are delicious.",
      "…, but they're expensive.",
      "Really? I like it.",
      "Yes, I agree.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · A food profile",
        task: 2,
        prompt:
          "Your class has a food wall. Write a short profile about you and food. Write about your favourite meal, food you like, food you don't like and your favourite drink.",
        target: "25–40 words",
        plan: [
          { role: "Favourite meal", idea: "Which meal and why", develop: ["My favourite meal is … because …"] },
          { role: "Likes", idea: "Two or three foods", develop: ["I love …", "I like eating …"] },
          { role: "Dislikes", idea: "One food", develop: ["I don't like …"] },
          { role: "Drink", idea: "Your favourite drink", develop: ["My favourite drink is …"] },
        ],
        model:
          "My name is Hannah. My favourite meal is dinner, because I eat with my family. I love fish and vegetables, and I like eating mangoes. I don't like meat. My favourite drink is orange juice.",
      },
      {
        label: "Writing 2 · A2 Key style Part 6 (message)",
        task: 2,
        prompt:
          "Your friend Peter is coming to your house for dinner on Saturday. Write a message to your mum.\n\nIn your message:\n• say what food Peter likes\n• say what food he doesn't eat\n• say what he drinks",
        notes: ["likes", "doesn't eat", "drinks"],
        target: "Write 25 words or more.",
        plan: [
          { role: "Greeting", idea: "Say hello to your mum", develop: ["Hi Mum,"] },
          { role: "Likes", idea: "Two or three things he likes", develop: ["He likes …", "he loves …"] },
          { role: "Dislikes", idea: "One or two things he doesn't eat or drink", develop: ["He doesn't eat …", "he doesn't drink …"] },
          { role: "Close", idea: "Say thank you; write your name", develop: ["Thank you!"] },
        ],
        model:
          "Hi Mum,\n\nHere is some information about Peter. He likes fish and rice, and he loves vegetables. He doesn't eat beef. He drinks water or juice, but he doesn't drink tea. Thank you!\n\nJade",
        trap: "Check every verb after He: he likes, he drinks, he doesn't eat. Don't write \"he like\" or \"he doesn't eats\".",
      },
    ],
  },

  study: {
    grammar: [
      ["he / she + verb + -s", "He likes noodle soup", "after he, she or one person, add -s"],
      ["doesn't + verb", "My mum doesn't eat meat.", "the negative: no -s after doesn't"],
      ["like + verb + -ing", "He likes cooking", "like, love, don't like + verb-ing"],
      ["Does she …?", "Does she like iced coffee too?", "a question about one person"],
    ],
    vocab: [
      ["meal", "breakfast, lunch or dinner"],
      ["vegetables", "plants we eat"],
      ["noodle soup", "a hot soup with noodles"],
      ["favourite", "the one you like best"],
      ["delicious", "very, very good to eat"],
      ["menu", "a list of food and drinks in a café"],
    ],
    phrases: ["have breakfast", "black coffee with no sugar", "green tea", "make dinner for the family", "wash the dishes", "a piece of banana cake", "Can I have …, please?", "Here's the menu."],
    sentences: ["We all love food, but we like different things!", "My mum doesn't eat meat.", "Can I have a lemon tea, please?"],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "My brother [[likes]] cooking fish.",
        "She [[doesn't]] eat meat.",
        "[[Does]] your dad drink coffee?",
        "I love [[eating]] mangoes.",
        "Breakfast is my favourite [[meal]].",
        "This soup is [[delicious]]! Can I have more?",
      ],
    },
  ],

  vnTip: "Dán một tờ giấy lên tủ lạnh và viết 5 câu về món ăn mà mỗi người trong nhà thích: \"My dad likes…\", \"My mum doesn't like…\". Gạch chân đuôi -s và đọc to thật rõ.",
};
