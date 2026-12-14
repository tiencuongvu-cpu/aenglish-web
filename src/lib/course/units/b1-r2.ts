/** B1 Review 2: Units 7–12. Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const B1_R2: CourseCheck = {
  level: "B1",
  kind: "review",
  code: "B1-R2",
  title: "Review 2: Units 7–12",
  covers: "Units 7–12",
  intro:
    "This review brings together the grammar, vocabulary and IELTS skills from Units 7–12: the environment, travel, the news, money, the arts and describing trends. Try it under time (about 60 minutes), then check your answers and note the points you need to revise.",

  reading: {
    title: "The turtle made of bottles",
    paras: [
      "Trần Minh Khang has been making art from rubbish for six years. The bottles and bags that he uses are collected from beaches near Hội An by a team of volunteers. They are washed, sorted by colour and then cut into small pieces.",
      "Khang's best-known work is a turtle that is three metres long. It was made from more than 4,000 bottles and was shown at an art festival in Đà Nẵng last year. Many visitors who saw it said that it was both beautiful and sad. At the festival, visitors were invited to write a message about the sea on a card and hang it on the turtle's shell.",
      "When a journalist asked Khang why he chose plastic, he said that he wanted people to see their own waste. \"Most people avoid thinking about rubbish,\" he explained. \"My work makes them stop and look.\"",
      "His message seems to be working. The number of volunteers who help him has risen sharply, from 12 in 2019 to almost 300 this year. However, the amount of plastic on the beaches has fallen only slightly.",
      "Khang admits that art cannot solve the problem on its own. \"Although my sculptures are popular, we need to stop buying so much plastic in the first place,\" he says. He is now planning to open a small museum where schoolchildren can learn about recycling.",
    ],
    tasks: [
      {
        kind: "choice",
        title: "A. Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "Who collects the plastic for Khang's work?", options: ["Khang himself", "a team of volunteers", "schoolchildren from Hội An"], answer: 1 },
          { q: "What does Khang think about his art?", options: ["It can solve the plastic problem.", "It is more important than recycling.", "It is not enough on its own."], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "B. IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "The turtle was shown at a festival.", answer: "TRUE" },
          { q: "Khang sells his sculptures to hotels in Hội An.", answer: "NOT GIVEN" },
          { q: "The amount of plastic on the beaches has fallen sharply.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "C. IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "Before it is cut, the plastic is washed and sorted by [[colour]].",
          "The turtle was made from more than [[4,000|4000]] bottles.",
          "Khang is planning to open a small [[museum]] for schoolchildren.",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "1. Passives, relative clauses, reported speech and verb patterns",
      instruction: "Choose the best answer.",
      items: [
        { q: "Paper ___ from wood.", options: ["makes", "is made", "is making"], answer: 1 },
        { q: "The Long Biên Bridge ___ more than a hundred years ago.", options: ["was built", "built", "is built"], answer: 0 },
        { q: "Hội An is a town ___ attracts millions of visitors every year.", options: ["who", "where", "that"], answer: 2 },
        { q: "That's the hotel ___ we stayed last summer.", options: ["which", "where", "who"], answer: 1 },
        { q: "She said that she ___ too tired to go out.", options: ["was", "is being", "has"], answer: 0 },
        { q: "He asked me where I ___.", options: ["did I live", "do I live", "lived"], answer: 2 },
        { q: "I can't afford ___ a new phone this year.", options: ["buying", "to buy", "buy"], answer: 1 },
        { q: "Have you finished ___ your essay yet?", options: ["writing", "to write", "write"], answer: 0 },
        { q: "We ___ for the bus for forty minutes! Where is it?", options: ["are waiting", "waited", "have been waiting"], answer: 2 },
        { q: "___ the film was very long, I enjoyed every minute of it.", options: ["However", "Although", "But"], answer: 1 },
      ],
    },
    {
      kind: "gaps",
      title: "2. Grammar in sentences",
      instruction: "Complete the sentences. Write one to four words in each gap. Use the verb in brackets if there is one.",
      items: [
        "Glass bottles (collect) [[are collected]] every Tuesday in our street.",
        "The new museum (open) [[was opened]] by the city mayor in 2010.",
        "Millions of plastic bags (use) [[are used]] around the world every minute.",
        "The man [[who|that]] wrote this article works for a local newspaper.",
        "I'd like to visit a city [[where|in which]] I can see old buildings and eat street food.",
        "\"I'm working on a new story,\" the journalist said. → The journalist said that she [[was working]] on a new story.",
        "\"Do you live near the lake?\" Lan asked me. → Lan asked me [[if|whether]] I lived near the lake.",
        "My parents have decided (save) [[to save]] money for a new car.",
        "She (learn) [[has been learning|'s been learning]] the piano since she was seven.",
        "I don't mind (pay) [[paying]] a little more for good quality.",
      ],
    },
    {
      kind: "choice",
      title: "3. Describing change and contrast",
      instruction: "Choose the best answer.",
      items: [
        { q: "The price of a bowl of phở went up from 50,000 to 51,000 đồng. It rose ___.", options: ["sharply", "slightly", "dramatically"], answer: 1 },
        { q: "Ticket sales jumped from 1,000 to 9,000 in one year. There was a ___ increase.", options: ["sharp", "slight", "small"], answer: 0 },
        { q: "The number of visitors ___ from 50,000 to 30,000.", options: ["rose", "increased", "fell"], answer: 2 },
        { q: "Prices stayed at the same level all year. They remained ___.", options: ["stable", "sharp", "rising"], answer: 0 },
        { q: "Cinema tickets became cheaper. ___, the number of cinema-goers fell.", options: ["Because", "However", "Although"], answer: 1 },
        { q: "Bus travel increased, ___ car travel decreased.", options: ["unless", "so that", "whereas"], answer: 2 },
      ],
    },
    {
      kind: "choice",
      title: "4. Vocabulary",
      instruction: "Choose the best answer.",
      items: [
        { q: "Plastic takes hundreds of years to ___.", options: ["break out", "break down", "break up"], answer: 1 },
        { q: "Old newspapers can be ___ to make new paper.", options: ["wasted", "thrown", "recycled"], answer: 2 },
        { q: "The old town is a popular tourist ___.", options: ["destination", "journey", "travel"], answer: 0 },
        { q: "The ___ on the front page said: \"City opens new metro line\".", options: ["advert", "headline", "channel"], answer: 1 },
        { q: "I'm trying to save money, so I only buy clothes when they are on ___.", options: ["sale", "price", "cost"], answer: 0 },
        { q: "I ___ too much money on clothes last month.", options: ["paid", "cost", "spent"], answer: 2 },
        { q: "The story was so ___ that I knew the ending after ten minutes.", options: ["moving", "predictable", "gripping"], answer: 1 },
        { q: "The graph shows a ___ in the number of tourists, from 2 million to 3 million.", options: ["rise", "fall", "decline"], answer: 0 },
      ],
    },
    {
      kind: "open",
      title: "5. Find and correct the mistake",
      instruction: "Each sentence has one mistake. Write the correct sentence.",
      items: [
        { q: "This house was build in 1990.", answer: "This house was built in 1990." },
        { q: "The girl which won the prize is my cousin.", answer: "The girl who won the prize is my cousin. (that is also correct)" },
        { q: "He said me that he was busy.", answer: "He told me that he was busy. (or: He said that he was busy.)" },
        { q: "She asked me where did I work.", answer: "She asked me where I worked." },
        { q: "I enjoy to watch films at the weekend.", answer: "I enjoy watching films at the weekend." },
        { q: "I have been knowing him for years.", answer: "I have known him for years." },
      ],
    },
  ],

  speaking: [
    "What do people in your town do to protect the environment?",
    "How do you usually find out about the news?",
    "Do you prefer to save money or spend it? Why?",
    "Describe a place for tourists that you have visited. You should say where it is, when you went there, what you did there, and explain why you would or would not recommend it to others.",
    "Why do people enjoy watching films together at the cinema instead of at home?",
  ],

  writing: {
    prompt:
      "Some people think that tourism helps local communities, while others believe it causes more problems than it solves. Discuss both views and give your own opinion. (A short version of IELTS Writing Task 2.)",
    target: "130–150 words at B1 (the real test asks for at least 250 words)",
    model:
      "Tourism has grown quickly in many parts of Vietnam in recent years. Some people think this is good for local communities, while others think it brings more problems.\n\nOn the one hand, tourism creates jobs. People who live in places like Hội An can work in hotels, restaurants and shops, and the money that visitors spend stays in the local economy. Old buildings are also repaired because visitors want to see them.\n\nOn the other hand, tourism can damage the places that people come to see. Beaches are often polluted with plastic, and prices rise, so local families find it harder to live there.\n\nIn my opinion, tourism is mostly positive, although it needs to be managed carefully. If local people are involved in the planning, they will get the benefits and the problems will be smaller.",
  },

  vnTip:
    "Khi tường thuật lại lời nói, nhớ lùi thì (is → was, am working → was working) và đổi câu hỏi về trật tự câu kể: She asked me where I worked (không phải where did I work). Với \"say\" thì không có tân ngữ ngay sau: say that…, còn \"tell\" phải có người nghe: tell me that…",
};
