/** B1 Review 1: Units 1–6. Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const B1_R1: CourseCheck = {
  level: "B1",
  kind: "review",
  code: "B1-R1",
  title: "Review 1: Units 1–6",
  covers: "Units 1–6",
  intro:
    "This review brings together the grammar, vocabulary and exam skills from Units 1–6: learning, food and memory, changing cities, health, careers and life online. Try it under time (about 60 minutes), then check your answers and note the points you need to revise.",

  reading: {
    title: "From the bank to the kitchen",
    paras: [
      "When Laura Turner was a child in Leicester, her grandmother used to get up at four o'clock every morning to make fresh bread for the family. Laura would sit on a small stool and watch every move. \"I didn't know it then,\" she says, \"but I was learning my future job.\"",
      "Laura has lived in London since 2010. For eight years she worked in a bank, but in 2018 she decided to change careers. She took a cooking course, and a year later she started posting short videos of traditional recipes on social media.",
      "Today, more than 200,000 people follow her channel. \"I'm still surprised,\" she admits. \"Most of my followers are young people who live far from home. They miss their family's food, and they want to learn to cook it themselves.\"",
      "Laura believes that cooking is good for both body and mind. \"People ought to eat less fast food,\" she says. \"But you don't need to spend hours in the kitchen. Even a simple soup is healthier than instant noodles.\"",
      "What are her plans? Next month, she is opening a small cooking school in her neighbourhood. \"If the school is successful, I'll open another one in Brighton,\" she says. \"And if I had more time, I would write a cookbook too.\"",
    ],
    tasks: [
      {
        kind: "choice",
        title: "A. Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "What did Laura do as a child?", options: ["She sold food at the market.", "She watched her grandmother cook.", "She took cooking lessons."], answer: 1 },
          { q: "Who are most of Laura's followers?", options: ["young people who live away from home", "older people in Leicester", "professional cooks"], answer: 0 },
        ],
      },
      {
        kind: "tfng",
        title: "B. Reading skills: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Laura worked in a bank before she became a cook.", answer: "TRUE" },
          { q: "Laura's grandmother sold bread at the market.", answer: "NOT GIVEN" },
          { q: "Laura thinks healthy food always takes a long time to cook.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "C. Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "When Laura was a child, her grandmother used to get up at [[four o'clock|4 o'clock]] every morning.",
          "In 2018, Laura decided to change [[careers]].",
          "Laura's cooking school will open [[next month]].",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "1. Present tenses, past habits and the present perfect",
      instruction: "Choose the best answer.",
      items: [
        { q: "I ___ what you mean, but I don't agree with you.", options: ["understand", "am understanding", "understood"], answer: 0 },
        { q: "This soup ___ delicious. What's in it?", options: ["is tasting", "tastes", "taste"], answer: 1 },
        { q: "At the moment, my brother ___ for his final exams.", options: ["studies", "study", "is studying"], answer: 2 },
        { q: "When I was little, we ___ live in a village near York.", options: ["used to", "would", "use to"], answer: 0 },
        { q: "Every Christmas when I was a child, my grandfather ___ make mince pies with us.", options: ["will", "would", "is used to"], answer: 1 },
        { q: "Did you ___ eat vegetables when you were a child?", options: ["used to", "using to", "use to"], answer: 2 },
        { q: "I ___ in this flat since 2019.", options: ["live", "have lived", "lived"], answer: 1 },
        { q: "She ___ her first job in 2015.", options: ["started", "has started", "has been start"], answer: 0 },
        { q: "___ you ever cooked a meal for your whole family?", options: ["Did", "Were", "Have"], answer: 2 },
        { q: "My grandparents ___ married fifty years ago.", options: ["have got", "got", "get"], answer: 1 },
      ],
    },
    {
      kind: "gaps",
      title: "2. for / since, advice and obligation, the future",
      instruction: "Complete the sentences. Write one to four words in each gap. Use the verb in brackets if there is one.",
      items: [
        "I have known my best friend [[since]] primary school.",
        "They have worked at the hospital [[for]] six months.",
        "You look exhausted. You [[should|ought to]] take a break.",
        "In our school, students [[have to|must]] wear a uniform on Mondays. It's a rule.",
        "You don't [[need|have]] to bring any food. Lunch is free.",
        "Doctors say we [[ought]] to sleep for at least seven hours a night.",
        "Our teacher says we [[don't have to|do not have to|don't need to|do not need to]] hand in the essay until Friday, so there's no hurry.",
        "\"It's very hot in here.\" \"I [['ll|will]] open the window.\"",
        "Next year we (study) [[are going to study|'re going to study|are studying|'re studying]] in Singapore. We've already got places at a college.",
        "My cousin (get) [[is getting|'s getting|is going to get|'s going to get]] married on Saturday. The wedding starts at 11 a.m.",
      ],
    },
    {
      kind: "gaps",
      title: "3. First and second conditional",
      instruction: "Complete the sentences with the correct form of the verb in brackets.",
      items: [
        "If you (practise) [[practise]] every day, you'll improve quickly.",
        "If it rains tomorrow, we (cook) [[will cook|'ll cook]] at home instead of eating out.",
        "I (buy) [[would buy|'d buy]] a bigger flat if I had more money.",
        "If I (be) [[were|was]] you, I would post fewer photos online.",
        "What would you do if your phone suddenly (stop) [[stopped]] working?",
        "If you (not / turn off) [[don't turn off|do not turn off]] your notifications, you won't sleep well.",
      ],
    },
    {
      kind: "choice",
      title: "4. Vocabulary and collocations",
      instruction: "Choose the best answer.",
      items: [
        { q: "I didn't do well in the test, but I hope I'll ___ progress next term.", options: ["do", "make", "take"], answer: 1 },
        { q: "All students must ___ an exam at the end of the year.", options: ["take", "make", "pass on"], answer: 0 },
        { q: "Christmas pudding is a ___ dish that many families make for Christmas.", options: ["fast", "modern", "traditional"], answer: 2 },
        { q: "First, ___ the onions into small pieces.", options: ["boil", "chop", "fry"], answer: 1 },
        { q: "The old cinema was ___ down to make space for a shopping centre.", options: ["knocked", "taken", "run"], answer: 0 },
        { q: "I'm trying to ___ fit, so I go swimming three times a week.", options: ["make", "do", "get"], answer: 2 },
        { q: "She ___ for a job at a big hotel last week. She has an interview tomorrow.", options: ["worked", "applied", "earned"], answer: 1 },
        { q: "My brother has a lot of ___ on social media because his videos are so funny.", options: ["followers", "screens", "passwords"], answer: 0 },
      ],
    },
    {
      kind: "open",
      title: "5. Find and correct the mistake",
      instruction: "Each sentence has one mistake. Write the correct sentence.",
      items: [
        { q: "I am knowing her for three years.", answer: "I have known her for three years." },
        { q: "When I was young, I would have long hair.", answer: "When I was young, I used to have long hair." },
        { q: "We have visited Harrogate last summer.", answer: "We visited Harrogate last summer." },
        { q: "You ought drink more water.", answer: "You ought to drink more water." },
        { q: "If I will see him, I'll tell him the news.", answer: "If I see him, I'll tell him the news." },
        { q: "If I would have more free time, I would learn the piano.", answer: "If I had more free time, I would learn the piano." },
      ],
    },
  ],

  speaking: [
    "Part 1 (interview): Do you prefer studying alone or with other people? Why?",
    "Part 1 (interview): What food did you use to eat a lot when you were a child?",
    "Part 2 (photograph, described in words): Candidate A: your photograph shows a young chef cooking in a busy restaurant kitchen. Candidate B: your photograph shows two students studying together in a library. Talk about your photograph for about one minute.",
    "Part 3 (collaborative task): A student wants to have a healthier lifestyle. Here are some ideas: cooking at home, walking to school, sleeping eight hours, less time online and joining a sports club. Talk together for 2–3 minutes about how easy each idea would be, and then decide which idea would help the most.",
    "Part 4 (discussion): Is it easy for young people to have a healthy lifestyle today? Why or why not?",
    "Part 4 (discussion): Do you think social media helps or harms students? Give an example.",
  ],

  writing: {
    prompt:
      "B1 Preliminary Part 1 style (email). Your English friend Sam is coming to stay in your city for a few months. Write an email to Sam. In your email, tell Sam how the city has changed since their last visit, give some advice about staying healthy there, and say what you are going to do together on the first weekend. Write about 100 words.",
    target: "about 100 words (B1 Preliminary Part 1: the model has about 110 words)",
    model:
      "Hi Sam,\n\nGreat news that you're coming to London in September! You haven't been here since 2019, so you'll notice a lot of changes. There's a new Tube line, and there are more parks by the river.\n\nYou should buy a good umbrella, because it rains a lot in autumn. You also ought to try the street food, but you don't need to eat it every day!\n\nOn your first weekend, we're going to visit my grandparents in Coventry. They used to run a small restaurant, and my grandmother still makes the best fish pie I know. If you like it, she'll teach you the recipe.\n\nBest wishes,\nMax",
  },

  vnTip:
    "Ôn thì bằng mốc thời gian: since / for → hiện tại hoàn thành; ago / last… / in 2015 → quá khứ đơn; used to → thói quen hoặc trạng thái trong quá khứ (would chỉ dùng cho hành động lặp lại, không dùng cho trạng thái). Với câu điều kiện, không dùng will sau if: If it rains, we'll stay at home.",
};
