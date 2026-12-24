/** B1 End-of-level test: Units 1–12. Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const B1_TEST: CourseCheck = {
  level: "B1",
  kind: "test",
  code: "B1-T",
  title: "End-of-level test",
  covers: "Units 1–12",
  intro:
    "This test checks the language and exam skills from Units 1–12. It takes about 90 minutes: reading (20 minutes), language exercises (35 minutes) and writing (35 minutes), followed by a speaking test of about 12 minutes with a partner and your teacher. The reading, speaking and writing follow the Cambridge B1 Preliminary format. Work without a dictionary or your notes. The pass mark is 60%. The language exercises start easy and get harder.",

  reading: {
    title: "The bus that teaches",
    paras: [
      "Five years ago, an old city bus was sitting in a car park in London, waiting to be sold for scrap. Today, the same bus travels to villages in the mountains of the Highlands, carrying more than 3,000 books, ten laptops and a small team of volunteer teachers. The project, called Book Bus, was started by Maya Smith, a former English teacher who wanted to give children in remote areas the chances that she had.",
      "\"When I was a child, I used to walk two kilometres to the nearest library,\" Maya explains. \"It was a long way, but at least there was a library. In some villages here, the nearest one is more than fifty kilometres away, and the roads are often closed after heavy rain.\"",
      "The bus was bought with money that was raised online. More than 1,500 people donated, and a local garage repaired the engine for free. The seats were taken out, and shelves and tables were put in. Solar panels were added to the roof, so the laptops can be charged even in villages with no electricity.",
      "Each visit lasts two days. In the mornings, children borrow books and join reading groups. In the afternoons, older students learn basic computer skills, while adults can take free classes in English or farming. \"Before the bus came, I had never used a computer,\" says Mia Thompson, a fourteen-year-old student. \"Now I've been learning to type, and I want to become a nurse.\"",
      "Not everything has been easy. Since the project began, the number of villages on the route has risen from three to eleven, but the number of volunteers has stayed almost the same. Fuel prices have also increased sharply, and the bus needs regular repairs. However, Maya is not planning to give up. \"If we find more volunteers, we'll be able to visit every village twice a month,\" she says.",
      "Next year, the team is going to start a second bus in Fort William. Maya also hopes to train local young people as teachers, so that the project does not always depend on volunteers from the city. \"A bus can bring books,\" she says, \"but people are the real teachers.\"",
    ],
    tasks: [
      {
        kind: "choice",
        title: "Questions 1–5: B1 Preliminary Reading Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Why did Maya Smith start Book Bus?", options: ["She wanted to sell her old bus.", "She wanted children in remote areas to have the chances she had.", "She wanted to find work as a teacher again.", "She wanted to travel round the Highlands."], answer: 1 },
          { q: "What does Maya say about the library she went to as a child?", options: ["It was closed after heavy rain.", "It was more than fifty kilometres away.", "It was far, but at least it was there.", "It had no books for children."], answer: 2 },
          { q: "How was the bus changed?", options: ["A local garage paid for new seats.", "The seats were replaced with shelves and tables.", "A new engine was bought online.", "Computers were built into the roof."], answer: 1 },
          { q: "What has been the biggest problem for the project?", options: ["Children do not want to borrow books.", "The number of volunteers has not grown with the route.", "The villages do not want the bus to visit.", "The laptops often stop working."], answer: 1 },
          { q: "What does Maya hope to do in the future?", options: ["sell the bus and buy a newer one", "train local young people as teachers", "visit every village every week", "stop using volunteers from the city"], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "Reading skills: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Maya used to work as an English teacher.", answer: "TRUE" },
          { q: "The laptops can be used in villages that have no electricity.", answer: "TRUE" },
          { q: "The number of volunteers has grown as fast as the number of villages.", answer: "FALSE" },
          { q: "Mia Thompson's parents also take classes on the bus.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "The bus carries more than [[3,000|3000]] books.",
          "In some villages, the roads are often closed after [[heavy rain]].",
          "Next year, the team is going to start a second bus in [[Fort William]].",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "Part 1. Vocabulary",
      instruction: "Choose the best answer.",
      items: [
        { q: "I need to ___ my notes before the test tomorrow.", options: ["remind", "revise", "remember"], answer: 1 },
        { q: "My grandmother still ___ the same recipe for Christmas pudding that her mother used.", options: ["follows", "makes up", "takes"], answer: 0 },
        { q: "The streets in the old quarter are very ___, so cars can't use them.", options: ["wide", "modern", "narrow"], answer: 2 },
        { q: "Doctors advise people to ___ down on sugar and salt.", options: ["take", "cut", "go"], answer: 1 },
        { q: "To work in a hotel, you need good ___ skills, because you talk to guests all day.", options: ["communication", "communicate", "communicative"], answer: 0 },
        { q: "I ___ photos of my trip on social media every evening.", options: ["deliver", "press", "post"], answer: 2 },
        { q: "Old clothes can be ___ instead of being thrown away.", options: ["reused", "wasted", "polluted"], answer: 0 },
        { q: "Cardigan Bay is a very popular tourist ___.", options: ["journey", "destination", "travel"], answer: 1 },
        { q: "The ___ on the front page said: \"Heavy rain closes mountain roads\".", options: ["advert", "channel", "headline"], answer: 2 },
        { q: "I'm ___ money for a new laptop, so I don't eat out much.", options: ["saving", "spending", "wasting"], answer: 0 },
        { q: "The ending of the film was so ___ that many people in the cinema cried.", options: ["predictable", "moving", "boring"], answer: 1 },
        { q: "Sales fell ___ from 10,000 to 9,800.", options: ["sharply", "dramatically", "slightly"], answer: 2 },
      ],
    },
    {
      kind: "choice",
      title: "Part 2. Grammar",
      instruction: "Choose the best answer.",
      items: [
        { q: "This cake ___ really good. Can I have a piece?", options: ["smells", "is smelling", "smell"], answer: 0 },
        { q: "We ___ live in Liverpool, but we moved to London in 2015.", options: ["would", "were used to", "used to"], answer: 2 },
        { q: "She hasn't seen her cousins ___ last summer.", options: ["for", "since", "ago"], answer: 1 },
        { q: "You ___ wear a helmet on a motorbike. It's the law.", options: ["have to", "don't have to", "ought"], answer: 0 },
        { q: "\"This bag is so heavy.\" \"Don't worry, I ___ carry it for you.\"", options: ["am", "'ll", "am going"], answer: 1 },
        { q: "If I ___ rich, I would travel around the world.", options: ["am", "will be", "were"], answer: 2 },
        { q: "The Eiffel Tower ___ in 1889.", options: ["was built", "built", "has built"], answer: 0 },
        { q: "This is the app ___ helps me learn new words.", options: ["who", "which", "where"], answer: 1 },
        { q: "He told me that he ___ to Harrogate the week before.", options: ["has been", "goes", "had been"], answer: 2 },
        { q: "He promised ___ me with my homework.", options: ["to help", "helping", "help"], answer: 0 },
      ],
    },
    {
      kind: "gaps",
      title: "Part 3. Verb forms",
      instruction: "Complete the sentences with the correct form of the verb in brackets. Write one to four words in each gap.",
      items: [
        "Shh! I (talk) [[am talking|'m talking]] on the phone.",
        "My brother (work) [[has worked|'s worked|has been working|'s been working]] at the bank since 2020.",
        "We (go) [[went]] to the Isle of Wight last December.",
        "I'm tired because I (study) [[have been studying|'ve been studying]] all afternoon.",
        "If you (not / sleep) [[don't sleep|do not sleep]] enough tonight, you'll feel tired tomorrow.",
        "If I (have) [[had]] a car, I would drive to work.",
        "This bridge (build) [[was built]] by French engineers more than 100 years ago.",
        "Rice (grow) [[is grown]] in many parts of Asia.",
        "I'd love (visit) [[to visit]] York one day.",
        "Would you mind (open) [[opening]] the window? It's hot in here.",
      ],
    },
    {
      kind: "gaps",
      title: "Part 4. Say it another way",
      instruction: "Complete the second sentence so that it means the same as the first. Write one to three words in each gap.",
      items: [
        "\"I am hungry,\" said Nick. → Nick said that he [[was]] hungry.",
        "\"Where do you work?\" she asked me. → She asked me where I [[worked]].",
        "People speak English all over the world. → English [[is spoken]] all over the world.",
        "Someone stole my bike last night. → My bike [[was stolen]] last night.",
        "I don't have time, so I can't help you. → If I [[had]] time, I would help you.",
        "I started learning Chinese two years ago, and I'm still learning it. → I [[have been learning|'ve been learning]] Chinese for two years.",
        "The café is near my school. It sells great coffee. → The café [[that|which]] is near my school sells great coffee.",
        "It was raining, but we went out. → [[Although|Though|Even though]] it was raining, we went out.",
        "When I was a child, I often played in the street, but I don't now. → I [[used to|would]] play in the street when I was a child.",
      ],
    },
    {
      kind: "open",
      title: "Part 5. Find and correct the mistake",
      instruction: "Each sentence has one mistake. Write the correct sentence.",
      items: [
        { q: "I am understanding the lesson now.", answer: "I understand the lesson now." },
        { q: "I am living here since 2015.", answer: "I have lived here since 2015. (or: I have been living here since 2015.)" },
        { q: "You don't need wear a suit to the interview.", answer: "You don't need to wear a suit to the interview." },
        { q: "If I will have time, I will call you.", answer: "If I have time, I will call you." },
        { q: "The letter was wrote by my grandfather.", answer: "The letter was written by my grandfather." },
        { q: "She told that she was tired.", answer: "She said that she was tired. (or: She told me that she was tired.)" },
        { q: "I'm looking forward to see you next week.", answer: "I'm looking forward to seeing you next week." },
        { q: "The number of tourists increased slight in 2023.", answer: "The number of tourists increased slightly in 2023." },
      ],
    },
  ],

  speaking: [
    "Part 1 (interview): Where do you live? What do you like about it?",
    "Part 1 (interview): How has your neighbourhood changed in recent years?",
    "Part 1 (interview): How often do you use social media? What do you use it for?",
    "Part 2 (photograph, described in words): Candidate A: your photograph shows a young woman teaching an older man to use a laptop in a library. Candidate B: your photograph shows some teenagers cooking together in a school kitchen. Talk about your photograph for about one minute.",
    "Part 3 (collaborative task): A school wants students to learn more practical skills. Here are some ideas: cooking, managing money, first aid, repairing a bike and growing vegetables. Talk together for 2–3 minutes about how useful each skill would be, and then decide which skill students should learn first.",
    "Part 4 (discussion): Should schools teach more practical skills, such as cooking or managing money? Why?",
    "Part 4 (discussion): Who taught you the most useful thing you know?",
    "Part 4 (discussion): How will technology change the way people learn in the future?",
  ],

  writing: {
    prompt:
      "B1 Preliminary Part 1 (email). Read this email from your English-speaking friend Alex and the notes you have made.\n\nFrom: Alex\n\nHi! Guess what? I've decided to do some volunteering in the summer holidays. (1: Great!)\n\nI'd like to help children or old people, but I'm not sure which. (2: Advise him)\n\nHave you ever done anything like this? (3: Tell him)\n\nWould you like to join me? (4: Yes, because …)\n\nAlex\n\nWrite your email to Alex using all the notes. Write about 100 words.",
    target: "about 100 words in about 20 minutes (B1 Preliminary Part 1: the model has about 110 words)",
    model:
      "Hi Alex,\n\nThat's great news! I think volunteering is a brilliant way to spend the holidays.\n\nIf I were you, I'd help children. You're really good at sports, so you could help at a holiday football club. Old people's homes need help too, but you'd probably have more fun with kids.\n\nLast summer, I helped at a reading club in our local library. I read stories to young children twice a week, and I loved it.\n\nI'd love to join you, because I've been looking for something useful to do this summer. Let's talk about it on Saturday!\n\nSee you soon,\nSam",
  },

  vnTip:
    "Phân bổ thời gian: đọc lướt cả bài trước, rồi đọc kỹ từng câu hỏi trắc nghiệm, vì ba phương án sai thường có từ giống trong bài nhưng sai ý. Với Sentence completion, chép đúng từ trong bài và kiểm tra giới hạn số từ. Ở phần viết, dành 3 phút cuối để soát lỗi: -s của động từ, thì quá khứ, và mạo từ a / an / the.",
};
