/** B1 Review 2: Units 7–12. Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const B1_R2: CourseCheck = {
  level: "B1",
  kind: "review",
  code: "B1-R2",
  title: "Review 2: Units 7–12",
  covers: "Units 7–12",
  intro:
    "This review brings together the grammar, vocabulary and exam skills from Units 7–12: the environment, travel, the news, money, the arts and describing trends. Try it under time (about 60 minutes), then check your answers and note the points you need to revise.",

  reading: {
    title: "The turtle made of bottles",
    paras: [
      "Carl Taylor has been making art from rubbish for six years. The bottles and bags that he uses are collected from beaches near Bath by a team of volunteers. They are washed, sorted by colour and then cut into small pieces.",
      "Carl's best-known work is a turtle that is three metres long. It was made from more than 4,000 bottles and was shown at an art festival in Brighton last year. Many visitors who saw it said that it was both beautiful and sad. At the festival, visitors were invited to write a message about the sea on a card and hang it on the turtle's shell.",
      "When a journalist asked Carl why he chose plastic, he said that he wanted people to see their own waste. \"Most people avoid thinking about rubbish,\" he explained. \"My work makes them stop and look.\"",
      "His message seems to be working. The number of volunteers who help him has risen sharply, from 12 in 2019 to almost 300 this year. However, the amount of plastic on the beaches has fallen only slightly.",
      "Carl admits that art cannot solve the problem on its own. \"Although my sculptures are popular, we need to stop buying so much plastic in the first place,\" he says. He is now planning to open a small museum where schoolchildren can learn about recycling.",
    ],
    tasks: [
      {
        kind: "choice",
        title: "A. Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "Who collects the plastic for Carl's work?", options: ["Carl himself", "a team of volunteers", "schoolchildren from Bath"], answer: 1 },
          { q: "What does Carl think about his art?", options: ["It can solve the plastic problem.", "It is more important than recycling.", "It is not enough on its own."], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "B. Reading skills: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "The turtle was shown at a festival.", answer: "TRUE" },
          { q: "Carl sells his sculptures to hotels in Bath.", answer: "NOT GIVEN" },
          { q: "The amount of plastic on the beaches has fallen sharply.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "C. Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "Before it is cut, the plastic is washed and sorted by [[colour]].",
          "The turtle was made from more than [[4,000|4000]] bottles.",
          "Carl is planning to open a small [[museum]] for schoolchildren.",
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
        { q: "Tower Bridge ___ more than a hundred years ago.", options: ["was built", "built", "is built"], answer: 0 },
        { q: "Bath is a town ___ attracts millions of visitors every year.", options: ["who", "where", "that"], answer: 2 },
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
        "\"Do you live near the lake?\" Laura asked me. → Laura asked me [[if|whether]] I lived near the lake.",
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
        { q: "The price of a cup of coffee went up from £3.00 to £3.05. It rose ___.", options: ["sharply", "slightly", "dramatically"], answer: 1 },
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
    "Part 1 (interview): What do people in your town do to protect the environment?",
    "Part 1 (interview): How do you usually find out about the news?",
    "Part 1 (interview): Do you prefer to save money or spend it? Why?",
    "Part 2 (photograph, described in words): Candidate A: your photograph shows a family looking at a map in a busy old town. Candidate B: your photograph shows some friends watching a film at an outdoor cinema. Talk about your photograph for about one minute.",
    "Part 3 (collaborative task): A town wants more tourists to visit. Here are some ideas: a music festival, cheaper hotels, a new museum, bike tours and a food market. Talk together for 2–3 minutes about how well each idea would work, and then decide which idea would bring the most visitors.",
    "Part 4 (discussion): Why do people enjoy watching films together at the cinema instead of at home?",
    "Part 4 (discussion): What are the good and bad effects of tourism on a town?",
  ],

  writing: {
    prompt:
      "B1 Preliminary Part 2 (article). You see this announcement in an English-language magazine for teenagers.\n\nArticles wanted!\n\nIs tourism good for the place where you live? What could your town do to welcome visitors better?\n\nWrite an article answering these questions. The best articles will be published next month.\n\nWrite your article in about 100 words.",
    target: "about 100 words (B1 Preliminary Part 2: the model has about 115 words)",
    model:
      "Welcome to our town!\n\nEvery summer, thousands of tourists come to my town to see the old castle and the beach. I think tourism is mostly good for us. It creates jobs in hotels, cafés and shops, and old buildings are repaired because visitors want to see them.\n\nHowever, it isn't perfect. The beach gets crowded, and there is more plastic in the sea.\n\nSo what could we do better? First, the town could put more recycling bins near the beach. Second, local people could offer walking tours, so that visitors learn about our history and the money stays in the town.\n\nIf we're careful, tourists and local people can both be happy.",
  },

  vnTip:
    "Khi tường thuật lại lời nói, nhớ lùi thì (is → was, am working → was working) và đổi câu hỏi về trật tự câu kể: She asked me where I worked (không phải where did I work). Với \"say\" thì không có tân ngữ ngay sau: say that…, còn \"tell\" phải có người nghe: tell me that…",
};
