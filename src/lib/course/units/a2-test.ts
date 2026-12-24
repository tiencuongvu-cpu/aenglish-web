/** A2 End-of-level test: Units 1–12. Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const A2_TEST: CourseCheck = {
  level: "A2",
  kind: "test",
  code: "A2-T",
  title: "End-of-level test",
  covers: "Units 1–12",
  intro:
    "This test checks the language and skills from Units 1–12. It takes about 90 minutes: reading, language exercises and writing, followed by a speaking test of about 10 minutes with a partner and your teacher. The reading, speaking and writing follow the Cambridge A2 Key format. Work without a dictionary or your notes. The pass mark is 60%. The language exercises start easy and get harder.",

  reading: {
    title: "From the farm to the bakery",
    paras: [
      "Fiona was born in 1995 in a small village near Norfolk. Her parents were farmers, and life was quiet. \"I didn't have much money as a child,\" she says, \"but I had a lot of time to help my grandmother in the kitchen. She taught me how to make cakes.\"",
      "In 2013, Fiona moved to London to study accounting. The city was noisier and more expensive than her village, and at first she felt lonely. One evening, while she was walking home from class, she saw a small bakery with a sign in the window: \"Weekend help wanted\". She went in and asked for the job.",
      "Fiona worked there every weekend for four years. She had to start at five in the morning, but she loved it. After she graduated, she worked in an office for two years, but she was bored. \"I wasn't interested in numbers,\" she laughs. \"I wanted to bake.\"",
      "In 2021, she opened her own bakery, Country Kitchen. It is one of the most popular bakeries in her street, and it uses no plastic bags. Customers have to bring their own bags or buy a paper one.",
      "Have her plans changed? \"Next year, I'm going to open a second shop,\" she says. \"If it goes well, I'll teach baking classes for children too.\"",
    ],
    tasks: [
      {
        kind: "choice",
        title: "Questions 1–5: A2 Key Reading Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Who taught Fiona how to make cakes?", options: ["her mother", "her grandmother", "a baker in London"], answer: 1 },
          { q: "How did Fiona feel when she first moved to London?", options: ["lonely", "excited", "bored"], answer: 0 },
          { q: "How did Fiona find the job at the bakery?", options: ["She saw a sign in the window.", "A friend told her about it.", "She read about it online."], answer: 0 },
          { q: "Why did Fiona leave her office job?", options: ["The pay was too low.", "She moved back to her village.", "She wasn't interested in the work."], answer: 2 },
          { q: "What is special about Country Kitchen?", options: ["It is open all night.", "It doesn't use plastic bags.", "It sells cakes from many countries."], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "Reading skills: True, False or Not Given?",
        instruction:
          "Write TRUE if the sentence agrees with the text, FALSE if it does not, or NOT GIVEN if the text does not say.",
        items: [
          { q: "Fiona's parents were farmers.", answer: "TRUE" },
          { q: "Fiona found the job at the bakery on the internet.", answer: "FALSE" },
          { q: "Country Kitchen sells cakes to hotels.", answer: "NOT GIVEN" },
          { q: "Customers at Country Kitchen can buy a paper bag.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "C. Complete the sentences",
        instruction: "Write ONE or TWO WORDS from the text in each gap.",
        items: [
          "In 2013, Fiona moved to London to study [[accounting]].",
          "At the first bakery, Fiona had to start work at [[five]] in the morning.",
          "Next year, Fiona is going to open a [[second shop]].",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "Part 1. Vocabulary",
      instruction: "Choose the correct answer.",
      items: [
        { q: "My brother always helps other people. He's very ___.", options: ["lazy", "kind", "rude"], answer: 1 },
        { q: "My grandparents got ___ in 1970.", options: ["married", "born", "graduated"], answer: 0 },
        { q: "I'd like a ___ of orange juice, please.", options: ["glass", "slice", "piece"], answer: 0 },
        { q: "Life in the countryside is ___. There isn't much noise.", options: ["crowded", "peaceful", "polluted"], answer: 1 },
        { q: "The train was very ___, so we had to stand all the way.", options: ["crowded", "delayed", "cancelled"], answer: 0 },
        { q: "A ___ looks after people's teeth.", options: ["nurse", "vet", "dentist"], answer: 2 },
        { q: "Please don't tell anyone your ___. Keep your account safe.", options: ["password", "screen", "charger"], answer: 0 },
        { q: "We go swimming at the sports centre. It has a big ___.", options: ["court", "pool", "track"], answer: 1 },
        { q: "Bears and deer live in the ___.", options: ["ocean", "forest", "sky"], answer: 1 },
        { q: "I felt very ___ when I won the prize.", options: ["lonely", "bored", "proud"], answer: 2 },
      ],
    },
    {
      kind: "choice",
      title: "Part 2. Grammar",
      instruction: "Choose the correct answer.",
      items: [
        { q: "Hurry up! Everyone ___ for you.", options: ["waits", "is waiting", "wait"], answer: 1 },
        { q: "I ___ my homework yesterday evening.", options: ["did", "have done", "do"], answer: 0 },
        { q: "How ___ sugar do you put in your coffee?", options: ["many", "a lot", "much"], answer: 2 },
        { q: "My village is ___ than London.", options: ["smaller", "more small", "smallest"], answer: 0 },
        { q: "I ___ TV when my friend called me, so I didn't hear the phone at first.", options: ["watched", "was watching", "am watching"], answer: 1 },
        { q: "You ___ smoke in the hospital. It isn't allowed.", options: ["mustn't", "don't have to", "should"], answer: 0 },
        { q: "Have you ___ eaten durian?", options: ["never", "yet", "ever"], answer: 2 },
        { q: "\"I'm thirsty.\" \"Wait a minute. I ___ get you some water.\"", options: ["am going", "'ll", "am"], answer: 1 },
        { q: "She is the ___ student in the class.", options: ["goodest", "better", "best"], answer: 2 },
        { q: "If you ___ hard, you'll pass the exam.", options: ["will study", "study", "studied"], answer: 1 },
      ],
    },
    {
      kind: "gaps",
      title: "Part 3. Verb forms",
      instruction: "Complete the sentences with the correct form of the verb in brackets. Write one to four words in each gap.",
      items: [
        "My sister (live) [[lives]] in Harrogate. She's a teacher there.",
        "Listen! Somebody (sing) [[is singing|'s singing]] in the next room.",
        "We (go) [[went]] to Cardigan Bay two years ago.",
        "It (rain) [[was raining]] when we left the cinema, so we took a taxi.",
        "I (never / try) [[have never tried|'ve never tried]] Indian food.",
        "(you / ever / see) [[Have you ever seen]] a panda?",
        "I (meet) [[am meeting|'m meeting|am going to meet|'m going to meet]] Tom at the café at four o'clock this afternoon. We booked a table yesterday.",
        "If you (not / hurry) [[don't hurry|do not hurry]], you'll miss the bus.",
        "If it's sunny on Sunday, we (have) [[will have|'ll have]] a picnic.",
        "Where (you / be) [[were you]] born?",
      ],
    },
    {
      kind: "gaps",
      title: "Part 4. Quantities, comparing, advice and verb patterns",
      instruction: "Complete the sentences. Write one or two words in each gap. Use the word in brackets if there is one.",
      items: [
        "How [[many]] people came to your party?",
        "Bikes are (cheap) [[cheaper]] than cars.",
        "This is the [[most]] beautiful beach in Cornwall.",
        "In my country, children [[have|need]] to wear a uniform at school.",
        "You look ill. You [[should|ought to|must]] see a doctor.",
        "I can't reach the top shelf. I'm not tall [[enough]].",
        "This coffee is [[too]] hot to drink. Wait a minute.",
        "Please speak (quiet) [[quietly]]. The baby is sleeping.",
        "I enjoy (read) [[reading]] in bed before I go to sleep.",
        "We hope (visit) [[to visit]] you next summer.",
        "The football match was very (excite) [[exciting]]. Our team won 3–2.",
      ],
    },
    {
      kind: "open",
      title: "Part 5. Find and correct the mistake",
      instruction: "Each sentence has one mistake. Write the correct sentence.",
      items: [
        { q: "I am agree with you.", answer: "I agree with you." },
        { q: "When did you moved to London?", answer: "When did you move to London?" },
        { q: "There are too much cars in the city centre.", answer: "There are too many cars in the city centre." },
        { q: "She has gone to Japan last year.", answer: "She went to Japan last year." },
        { q: "If you will come early, we can talk.", answer: "If you come early, we can talk." },
        { q: "I was very boring at the party, so I went home early.", answer: "I was very bored at the party, so I went home early." },
      ],
    },
  ],

  speaking: [
    "Part 1 (interview): Do you live in a house or a flat? Do you like it? Why?",
    "Part 1 (interview): What do you usually do at the weekend?",
    "Part 1 (interview): Have you ever tried a new sport or hobby? Tell me about it.",
    "Part 2 (discussion, the five pictures are described in words): Here are some places to live: a big city, a small village, a house by the sea, a farm and a flat in a tall building. Do you like these places? Say why or why not. Which place is the best for a family?",
    "Part 2 (the examiner's questions): Is it better to live in a city or in the countryside? Why?",
    "Part 2 (the examiner's questions): What should young people do to stay healthy?",
  ],

  writing: {
    prompt:
      "A2 Key Part 6 (message). You moved to a new town last month. Write a message to your English friend Brian.\n\nIn your message:\n• describe the town\n• compare it with your old home\n• say what you are going to do next weekend\n\nWrite 25 words or more.",
    target: "25 words or more (A2 Key Part 6: the model has about 45 words)",
    model:
      "Hi Brian,\n\nI moved to Whitby last month. It's smaller and quieter than London, but the people are very friendly, and I can cycle to school. Next weekend, my cousins are visiting, and we're going to swim in the sea.\n\nTom",
  },

  vnTip:
    "Ở phần đọc A2 Key, đọc kỹ từng câu hỏi rồi tìm đúng đoạn trong bài trước khi chọn. Khi làm bài True / False / Not Given: chọn FALSE khi bài đọc nói điều ngược lại; chọn NOT GIVEN khi bài đọc không nhắc đến. Đừng dùng hiểu biết của bản thân để đoán. Ở phần viết, hãy kiểm tra lại thì của động từ và -s ở cuối danh từ số nhiều trước khi nộp bài.",
};
