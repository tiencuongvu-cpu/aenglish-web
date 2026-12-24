/** A1 Review 2: Units 7–12. Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const A1_R2: CourseCheck = {
  level: "A1",
  kind: "review",
  code: "A1-R2",
  title: "Review 2: Units 7–12",
  covers: "Units 7–12",
  intro:
    "This review checks the grammar and words from Units 7–12: free time, town, shopping, the weather, last weekend and celebrations. Do it on your own first, then check your answers with a partner.",

  reading: {
    title: "A message from Adam",
    paras: [
      "Hi Emma! It's the eighteenth of December, and it's raining in London today. I'm sitting in a café near the lake.",
      "Last weekend was great. On Saturday, I played badminton with my cousins. I can't play very well, but I always have fun. On Sunday, we walked to the market and I looked at the clothes. I wanted a new jacket, and I liked a blue one. It was cheap, and I loved it!",
      "Christmas is next week. We're going to visit my grandparents in Leicester. Would you like to come to London in the summer? Write soon! Adam",
    ],
    tasks: [
      {
        kind: "choice",
        title: "A. Read and choose",
        instruction: "Choose the correct answer.",
        items: [
          { q: "What is the weather like in London today?", options: ["It's sunny.", "It's raining.", "It's snowing."], answer: 1 },
          { q: "On Saturday, Adam …", options: ["played badminton.", "walked to the market.", "visited his grandparents."], answer: 0 },
          { q: "Where is Adam going to go for Christmas?", options: ["to Emma's home", "to a café", "to Leicester"], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "B. True or false?",
        instruction: "Write TRUE or FALSE.",
        items: [
          { q: "Adam is sitting in a café now.", answer: "TRUE" },
          { q: "Adam can play badminton very well.", answer: "FALSE" },
          { q: "The blue jacket was expensive.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "C. Complete the sentences",
        instruction: "Write ONE or TWO WORDS from the text in each gap.",
        items: ["Adam's grandparents live in [[Leicester]].", "On Sunday, Adam liked a blue [[jacket]] at the market."],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "1. Grammar: can, frequency, imperatives, shopping, the present continuous and the past",
      instruction: "Choose the correct answer.",
      items: [
        { q: "My sister ___ swim. She is only two.", options: ["can", "can't", "is"], answer: 1 },
        { q: "I ___ late for school. I get up very early.", options: ["am never", "never am", "never"], answer: 0 },
        { q: "___ left at the bank, and the school is on your right.", options: ["Turns", "Turning", "Turn"], answer: 2 },
        { q: "How ___ is this T-shirt? Is it £10?", options: ["much", "many", "more"], answer: 0 },
        { q: "\"Can I help you?\" \"Yes, ___ a black T-shirt, please.\"", options: ["I like", "I'd like", "I liking"], answer: 1 },
        { q: "Look outside! It ___ now.", options: ["snows", "snowed", "is raining"], answer: 2 },
        { q: "We ___ at home last Sunday.", options: ["was", "were", "are"], answer: 1 },
        { q: "I ___ my grandmother yesterday.", options: ["visited", "visit", "am visiting"], answer: 0 },
        { q: "Next Saturday, we ___ have a party.", options: ["going to", "go to", "are going to"], answer: 2 },
        { q: "Would you like ___ to the cinema with us?", options: ["come", "to come", "coming"], answer: 1 },
      ],
    },
    {
      kind: "gaps",
      title: "2. Grammar in sentences",
      instruction: "Complete the sentences. Write one to three words in each gap. Use the words in brackets if there are any.",
      items: [
        "She (play) [[is playing|'s playing]] tennis at the moment.",
        "[[Don't|Do not]] park here. It's a hospital!",
        "How [[many]] people are there in your class?",
        "I [['d|would]] like a glass of water, please.",
        "It was cold, so we (stay) [[stayed]] at home.",
        "[[Were]] you at school yesterday?",
        "My dad (always / drink) [[always drinks]] tea in the morning.",
        "The cinema is [[between]] the bank and the café.",
        "My cousins [[are]] going to visit us at Christmas.",
        "I [[can't|cannot]] ride a horse, but I can ride a bike.",
      ],
    },
    {
      kind: "choice",
      title: "3. Vocabulary",
      instruction: "Choose the correct answer.",
      items: [
        { q: "You play ___ with a racket and a shuttlecock.", options: ["football", "badminton", "basketball"], answer: 1 },
        { q: "You buy medicine at a ___.", options: ["chemist's", "bakery", "library"], answer: 0 },
        { q: "Go ___ on, then turn left at the traffic lights.", options: ["right", "straight", "between"], answer: 1 },
        { q: "You wear ___ on your feet.", options: ["shoes", "a hat", "a shirt"], answer: 0 },
        { q: "It's 38°C today. It's very ___.", options: ["cold", "cool", "hot"], answer: 2 },
        { q: "Which month comes after March?", options: ["May", "April", "February"], answer: 1 },
        { q: "In London, the leaves fall from the trees in ___.", options: ["autumn", "spring", "summer"], answer: 0 },
        { q: "I watched that film three days ___.", options: ["last", "yesterday", "ago"], answer: 2 },
        { q: "My birthday is on the 3rd of May. That's the ___ of May.", options: ["three", "third", "thirtieth"], answer: 1 },
        { q: "At Christmas, children often get ___ in their stockings.", options: ["small presents", "a ticket", "a receipt"], answer: 0 },
      ],
    },
    {
      kind: "gaps",
      title: "4. Words in context",
      instruction: "Complete the sentences. Write one word in each gap.",
      items: [
        "I like music. I can [[play]] the guitar.",
        "Take your umbrella. It's [[raining|rainy|wet]] outside.",
        "\"How much is this dress?\" \"It's £20.\" \"OK, I'll [[take|buy]] it.\"",
        "Last [[weekend|Saturday|Sunday|night|week]], I cleaned my room and watched a film.",
      ],
    },
    {
      kind: "open",
      title: "5. Find and correct the mistake",
      instruction: "Each sentence has one mistake. Write the correct sentence.",
      items: [
        { q: "She can sings very well.", answer: "She can sing very well." },
        { q: "I go always to the park on Sunday.", answer: "I always go to the park on Sunday." },
        { q: "How much apples do you want?", answer: "How many apples do you want?" },
        { q: "We was at the beach last weekend.", answer: "We were at the beach last weekend." },
        { q: "I am going visit my aunt tomorrow.", answer: "I am going to visit my aunt tomorrow." },
        { q: "Would you like going to my party?", answer: "Would you like to go to my party?" },
      ],
    },
  ],

  speaking: [
    "Part 1 (interview): What sports can you play? What can't you do?",
    "Part 1 (interview): What do you usually do at the weekend?",
    "Part 1 (interview): Tell me about last weekend. Where were you? Who was with you?",
    "Part 2 (discussion, the five pictures are described in words): Here are some places in a town: a market, a park, a cinema, a sports centre and a café. Do you like going to these places? Say why or why not. Which place is the best for a rainy day?",
    "Part 2 (the examiner's questions): What are you going to do at Christmas this year?",
  ],

  writing: {
    prompt:
      "A2 Key style Part 6 (message). Write a message to a friend. Invite your friend to a party. Say when and where it is, what you are going to do, and how to get to your house. Write 25 words or more.",
    target: "25 words or more (the model has about 50 words)",
    model:
      "Hi Mia,\nI'm going to have a birthday party on Saturday the 14th of May at 4 p.m. We're going to eat cake and play games. Take bus 32 and get off at the park. My house is next to the bank. Would you like to come?\nHannah",
  },

  vnTip:
    "Khi kể chuyện quá khứ, nhớ đổi động từ: play → played, walk → walked, is → was, are → were. Người Việt hay nói \"Yesterday I play...\" vì tiếng Việt không đổi động từ. Hãy đọc to và nói rõ âm cuối -ed.",
};
