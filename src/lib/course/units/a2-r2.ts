/** A2 Review 2: Units 7–12. Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const A2_R2: CourseCheck = {
  level: "A2",
  kind: "review",
  code: "A2-R2",
  title: "Review 2: Units 7–12",
  covers: "Units 7–12",
  intro:
    "This review checks the grammar and vocabulary from Units 7–12: gadgets, plans, sport, nature, the environment, and friends and feelings. Work alone first, then compare your answers with a partner and explain any differences.",

  reading: {
    title: "A green weekend at Bakewell",
    paras: [
      "Have you ever visited the Peak District National Park? Last month, the Green Club at Croydon High School spent a weekend there. The students went hiking, and they saw squirrels, colourful birds and some of the tallest trees in the area.",
      "The trip wasn't only for fun. The students collected plastic bottles and bags along the paths to keep the park clean. \"We found too many bottles,\" says club leader Sarah. \"People shouldn't leave rubbish in such a beautiful place.\"",
      "Sarah was surprised by how quickly the younger students worked. \"They were amazing. They didn't stop until lunchtime!\"",
      "The club is meeting again next Saturday to make a poster. \"If more people see our photos, they will think before they throw rubbish away,\" Sarah says.",
    ],
    tasks: [
      {
        kind: "choice",
        title: "A. Read and choose",
        instruction: "Choose the correct answer.",
        items: [
          { q: "What did the students see in the park?", options: ["squirrels and birds", "elephants and tigers", "a river full of fish"], answer: 0 },
          { q: "Why did the students collect bottles and bags?", options: ["to sell them", "to clean the paths in the park", "to make a poster with them"], answer: 1 },
          { q: "What is the club going to do next Saturday?", options: ["go hiking again", "visit another park", "make a poster"], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "B. True, False or Not Given?",
        instruction:
          "Write TRUE if the sentence agrees with the text, FALSE if it does not, or NOT GIVEN if the text does not say.",
        items: [
          { q: "The students spent a weekend at Bakewell.", answer: "TRUE" },
          { q: "The younger students worked slowly.", answer: "FALSE" },
          { q: "Sarah has visited Bakewell many times before.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "gaps",
        title: "C. Complete the sentences",
        instruction: "Write ONE WORD from the text in each gap.",
        items: ["Along the paths, the students found too many [[bottles]].", "Sarah thinks people shouldn't leave [[rubbish]] in the park."],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "1. Grammar: experiences, the future, comparing, advice and feelings",
      instruction: "Choose the correct answer.",
      items: [
        { q: "\"The phone's ringing.\" \"OK, I ___ it.\"", options: ["answer", "'ll answer", "am answer"], answer: 1 },
        { q: "What ___ you doing on Saturday evening? Do you want to come to the cinema?", options: ["are", "do", "will"], answer: 0 },
        { q: "We've decided where to go on holiday. We ___ visit the Isle of Wight in July.", options: ["going to", "are go to", "are going to"], answer: 2 },
        { q: "Max is the ___ runner in our school.", options: ["fastest", "faster", "most fast"], answer: 0 },
        { q: "She speaks English very ___.", options: ["good", "well", "best"], answer: 1 },
        { q: "You look tired. You ___ go to bed early tonight.", options: ["shouldn't", "mustn't", "should"], answer: 2 },
        { q: "He's only fifteen. He isn't ___ to drive a car.", options: ["old enough", "enough old", "too old"], answer: 0 },
        { q: "If it ___ tomorrow, we'll stay at home.", options: ["will rain", "rains", "rained"], answer: 1 },
        { q: "I was very ___ when I heard the news.", options: ["surprising", "surprise", "surprised"], answer: 2 },
        { q: "I enjoy ___ with my friends at the weekend.", options: ["going out", "to go out", "go out"], answer: 0 },
      ],
    },
    {
      kind: "gaps",
      title: "2. Grammar in sentences",
      instruction: "Complete the sentences. Write one to three words in each gap. Use the words in brackets if there are any.",
      items: [
        "[[Have]] you ever played table tennis?",
        "I have [[never]] seen snow, but I really want to see it one day.",
        "Next year, I (study) [[am going to study|'m going to study|am studying|'m studying]] in Australia. I've already chosen a university.",
        "This is the (good) [[best]] restaurant in our town.",
        "Please drive (careful) [[carefully]]. The road is wet.",
        "You [[shouldn't|should not]] eat so many sweets. They're bad for your teeth.",
        "The water is [[too]] cold to swim in today.",
        "If we don't stop using plastic bags, the sea (be) [[will be|'ll be]] full of rubbish.",
        "The film was really (bore) [[boring]]. I fell asleep after twenty minutes.",
        "I want (learn) [[to learn]] how to make short videos.",
      ],
    },
    {
      kind: "choice",
      title: "3. Vocabulary",
      instruction: "Choose the correct answer.",
      items: [
        { q: "My phone's battery is almost empty. Where's my ___?", options: ["screen", "charger", "password"], answer: 1 },
        { q: "I ___ a new app, and now I can learn Chinese on my phone.", options: ["downloaded", "deleted", "uploaded"], answer: 0 },
        { q: "Thanks for the invitation to your party. I'm happy to ___ it.", options: ["refuse", "invite", "accept"], answer: 2 },
        { q: "You play tennis on a tennis ___.", options: ["pitch", "court", "pool"], answer: 1 },
        { q: "Elephants and tigers are ___ animals.", options: ["wild", "pet", "farm"], answer: 0 },
        { q: "Please put your empty cans in the recycling ___.", options: ["shelf", "bottle", "bin"], answer: 2 },
        { q: "Take a cloth bag to the market so you don't need a plastic one. It's good to ___ things.", options: ["waste", "reuse", "throw"], answer: 1 },
        { q: "I felt ___ before my exam. My hands were shaking.", options: ["relaxed", "proud", "nervous"], answer: 2 },
        { q: "My best friend and I ___ very well. We never argue.", options: ["get on", "fall out", "break up"], answer: 0 },
        { q: "After her best friend moved to Glasgow, Laura felt ___.", options: ["excited", "lonely", "amazing"], answer: 1 },
      ],
    },
    {
      kind: "open",
      title: "4. Find and correct the mistake",
      instruction: "Each sentence has one mistake. Write the correct sentence.",
      items: [
        { q: "Have you ever went to Snowdonia?", answer: "Have you ever been to Snowdonia?" },
        { q: "She is the most tall girl in my class.", answer: "She is the tallest girl in my class." },
        { q: "He plays the piano very beautiful.", answer: "He plays the piano very beautifully." },
        { q: "If it will rain, we will stay inside.", answer: "If it rains, we will stay inside." },
        { q: "I'm very interesting in animals.", answer: "I'm very interested in animals." },
        { q: "You should to drink more water.", answer: "You should drink more water." },
      ],
    },
  ],

  speaking: [
    "Part 1 (interview): Have you ever lost your phone? What happened?",
    "Part 1 (interview): What are you doing this weekend?",
    "Part 1 (interview): What is the most popular sport where you live? Why do people like it?",
    "Part 2 (discussion, the five pictures are described in words): Here are some things people can do to help the environment: using a cloth bag, cycling, recycling, picking up rubbish and giving away old clothes. Do you think these things are easy? Say why or why not. Which is the most important?",
    "Part 2 (the examiner's questions): What do you do to help the environment?",
  ],

  writing: {
    prompt:
      "Your friend Nick wrote to you: \"I spend too much time on my phone and I feel tired every day. What should I do?\" Write a reply. Give Nick some advice and say what will happen if Nick follows it. Write 25 words or more. (A2 Key Part 6 style, message)",
    target: "25 words or more (A2 Key Part 6: the model is longer, to show more language)",
    model:
      "Hi Nick,\nI'm sorry you feel tired. I think you should put your phone in another room at night. If you do that, you'll sleep better. You shouldn't play games after ten o'clock, either. Why don't you try going running with me on Saturday mornings? It's really relaxing, and you'll feel more energetic. Also, turn off your notifications. I did that last month, and it helped me a lot.\nGood luck!\nLily",
  },

  vnTip:
    "Phân biệt -ed và -ing: -ed nói về cảm giác của người (I'm bored, I'm interested), -ing nói về sự vật gây ra cảm giác (The film is boring, The book is interesting). Người Việt hay nói \"I'm boring\" khi muốn nói \"Tôi chán\", nhưng câu đó lại có nghĩa \"Tôi là người nhàm chán\".",
};
