/** A1 End-of-level test: Units 1–12. Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const A1_TEST: CourseCheck = {
  level: "A1",
  kind: "test",
  code: "A1-T",
  title: "End-of-level test",
  covers: "Units 1–12",
  intro:
    "This test checks what you learnt in Units 1–12. It takes about 90 minutes: reading, language exercises and writing, followed by a short speaking test with a partner and your teacher. The reading, speaking and writing follow the Cambridge A2 Key format, at A1 level. The pass mark is 60%. The language exercises start easy and get harder.",

  reading: {
    title: "Holly's life",
    paras: [
      "My name is Holly, and I'm fifteen. I live with my parents and my little brother, Toby, in a flat in Liverpool. Our flat is on the fourth floor. There are three bedrooms, and there is a big window in the living room.",
      "On weekdays, I get up at a quarter past six. I have breakfast with my family, and then I go to school by bike. My brother goes by bus. After school, I usually play volleyball. I can play well, but I can't swim.",
      "Last Sunday was my mum's birthday. It was sunny and warm, so we had a picnic in the park. My dad cooked chicken and rice, and I made a cake.",
      "Next month, we're going to visit my aunt in Brighton. I'd like to see the beach and the bridges there.",
    ],
    tasks: [
      {
        kind: "choice",
        title: "Questions 1–5: A2 Key style Reading Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Where does Holly live?", options: ["in a house in Liverpool", "in a flat in Liverpool", "in a flat in Brighton"], answer: 1 },
          { q: "How does Holly go to school?", options: ["by bus", "on foot", "by bike"], answer: 2 },
          { q: "What can't Holly do?", options: ["play volleyball", "swim", "ride a bike"], answer: 1 },
          { q: "Why did the family have a picnic last Sunday?", options: ["It was her mum's birthday.", "It was Christmas.", "It was Toby's birthday."], answer: 0 },
          { q: "What is the family going to do next month?", options: ["visit Holly's aunt", "have a picnic", "move to a new flat"], answer: 0 },
        ],
      },
      {
        kind: "tfng",
        title: "B. True or false?",
        instruction: "Write TRUE or FALSE.",
        items: [
          { q: "Holly has a little brother.", answer: "TRUE" },
          { q: "The flat is on the third floor.", answer: "FALSE" },
          { q: "Holly can swim.", answer: "FALSE" },
          { q: "Holly's dad cooked chicken and rice.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "C. Complete the sentences",
        instruction: "Write ONE WORD from the text in each gap.",
        items: [
          "On weekdays, Holly gets up at a quarter past [[six]].",
          "After school, Holly usually plays [[volleyball]].",
          "Next month, the family is going to visit Holly's [[aunt]] in Brighton.",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "Part 1. Words",
      instruction: "Choose the correct answer.",
      items: [
        { q: "Nine + six = ___", options: ["fifteen", "sixteen", "fifty"], answer: 0 },
        { q: "Strawberries are ___.", options: ["blue", "red", "black"], answer: 1 },
        { q: "My father's sister is my ___.", options: ["uncle", "cousin", "aunt"], answer: 2 },
        { q: "You have a shower in the ___.", options: ["bathroom", "kitchen", "garden"], answer: 0 },
        { q: "It's 9.15. It's a quarter ___ nine.", options: ["to", "past", "half"], answer: 1 },
        { q: "You can borrow books at the ___.", options: ["bank", "chemist's", "library"], answer: 2 },
        { q: "It's very cold today. Wear your ___.", options: ["coat", "shorts", "sandals"], answer: 0 },
        { q: "You need a ball to play ___.", options: ["chess", "football", "the guitar"], answer: 1 },
        { q: "December, January and February are ___ months in London.", options: ["summer", "spring", "winter"], answer: 2 },
        { q: "The first day of the school year is on 2 September. That's the ___ of September.", options: ["two", "second", "twelfth"], answer: 1 },
      ],
    },
    {
      kind: "choice",
      title: "Part 2. be, possessives, a / an, there is / are, prepositions",
      instruction: "Choose the correct answer.",
      items: [
        { q: "They ___ my friends.", options: ["is", "am", "are"], answer: 2 },
        { q: "This is my brother. ___ name is Liam.", options: ["His", "Her", "He"], answer: 0 },
        { q: "That is ___ car. It belongs to my father.", options: ["my father", "my father's", "my fathers"], answer: 1 },
        { q: "I'd like ___ egg, please.", options: ["a", "an", "two"], answer: 1 },
        { q: "___ shoes over there are very nice.", options: ["This", "That", "Those"], answer: 2 },
        { q: "There ___ two parks near my school.", options: ["is", "are", "am"], answer: 1 },
        { q: "Where is my phone? Oh, it's ___ the table.", options: ["on", "into", "to"], answer: 0 },
        { q: "The bank is ___ the café and the cinema.", options: ["next", "between", "under"], answer: 1 },
      ],
    },
    {
      kind: "gaps",
      title: "Part 3. Present simple, can and present continuous",
      instruction: "Complete the sentences. Write one to three words in each gap. Use the words in brackets.",
      items: [
        "My mother (work) [[works]] in a hospital.",
        "We (not / have) [[don't have|do not have]] classes on Sunday.",
        "(do) [[Does]] your brother like fish?",
        "I (often / go) [[often go]] to the park after school.",
        "My grandfather likes (read) [[reading|to read]] the newspaper.",
        "My little sister (can / not) [[can't|cannot]] read. She is only three.",
        "Be quiet! The baby (sleep) [[is sleeping|'s sleeping]].",
        "Look! Tom and Laura (dance) [[are dancing|'re dancing]] in the rain.",
      ],
    },
    {
      kind: "gaps",
      title: "Part 4. Shopping, directions and plans",
      instruction: "Complete the sentences. Write one to four words in each gap. Use the words in brackets if there are any.",
      items: [
        "How [[much]] are these shoes?",
        "How [[many]] students are there in your class?",
        "\"What would you like?\" \"I'd [[like]] a cup of tea, please.\"",
        "[[Turn|Go]] left at the traffic lights, and the museum is on your right.",
        "Please [[don't|do not]] eat in the library.",
        "Next year, I (be going to / learn) [[am going to learn|'m going to learn]] Chinese.",
        "My parents (be going to / buy) [[are going to buy|'re going to buy]] a new car.",
        "Would you like [[to]] come to my party on Friday?",
      ],
    },
    {
      kind: "gaps",
      title: "Part 5. The past",
      instruction: "Complete the sentences. Write one or two words in each gap. Use the verb in brackets if there is one.",
      items: [
        "I (be) [[was]] at home yesterday evening.",
        "My friends (be) [[were]] at the cinema last night.",
        "We (watch) [[watched]] a football match on TV last night.",
        "She (study) [[studied]] English for two hours yesterday.",
        "They (stop) [[stopped]] at a café on the way home.",
        "The weather (not / be) [[wasn't|was not]] good last weekend, so we stayed at home.",
        "I visited York two years [[ago]].",
        "[[Last]] summer, my family travelled to the Isle of Wight. This summer, we're going to Harrogate.",
      ],
    },
    {
      kind: "open",
      title: "Part 6. Find and correct the mistake",
      instruction: "Each sentence has one mistake. Write the correct sentence.",
      items: [
        { q: "My sister have two cats.", answer: "My sister has two cats." },
        { q: "There are a lamp next to my bed.", answer: "There is a lamp next to my bed." },
        { q: "He cans play the piano.", answer: "He can play the piano." },
        { q: "Every day I am getting up at six o'clock.", answer: "Every day I get up at six o'clock." },
        { q: "We are going to visiting our grandparents at Christmas.", answer: "We are going to visit our grandparents at Christmas." },
        { q: "Yesterday I play football with my friends.", answer: "Yesterday I played football with my friends." },
      ],
    },
  ],

  speaking: [
    "Part 1 (interview): What's your name, and where are you from?",
    "Part 1 (interview): Tell me about your family.",
    "Part 1 (interview): What did you do last weekend?",
    "Part 2 (discussion, the five pictures are described in words): Here are some things to do on a free day: going to the beach, playing volleyball, visiting family, going shopping and watching a film. Do you like these things? Say why or why not. Which is the best thing to do on a sunny day?",
    "Part 2 (the examiner's questions): What can you do well? What can't you do?",
    "Part 2 (the examiner's questions): What are you going to do in your next holiday?",
  ],

  writing: {
    prompt:
      "A2 Key style Part 6 (postcard). You are on holiday. Write a postcard to a friend. Say where you are, what the weather is like, what you did yesterday and what you are going to do tomorrow. Write 25 words or more.",
    target: "25 words or more (the model has about 45 words)",
    model:
      "Dear Finn,\nI'm in Snowdonia with my family. It's cold and windy, but it's beautiful. Yesterday we walked to a village and visited a market. I bought a warm hat! Tomorrow we're going to climb a mountain. See you next week!\nBest wishes,\nJade",
  },

  vnTip:
    "Trước khi chọn đáp án, hãy tìm từ chỉ thời gian trong câu: every day, usually → hiện tại đơn; now, Look! → hiện tại tiếp diễn; yesterday, last…, … ago → quá khứ đơn; tomorrow, next… → be going to. Làm phần dễ trước, rồi quay lại câu khó.",
};
