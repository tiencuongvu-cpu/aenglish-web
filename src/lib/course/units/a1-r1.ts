/** A1 Review 1: Units 1–6. Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const A1_R1: CourseCheck = {
  level: "A1",
  kind: "review",
  code: "A1-R1",
  title: "Review 1: Units 1–6",
  covers: "Units 1–6",
  intro:
    "This review checks the grammar and words from Units 1–6: you, your family, your things, your home, your day and your food. Do it on your own first, then check your answers with a partner.",

  reading: {
    title: "Hi, I'm Linh!",
    paras: [
      "Hi! I'm Linh. I'm fourteen and I'm from Việt Nam. This is my family. My dad's name is Minh. He is forty-five. My mum is a teacher. Her name is Thu. I have one brother, Nam. He is ten.",
      "We live in a small flat in Hà Nội. There are two bedrooms and a kitchen. My desk is next to the window.",
      "I get up at six o'clock and I go to school at seven. Nam likes rice and fish. I like noodles, and I love making cakes with my mum.",
    ],
    tasks: [
      {
        kind: "choice",
        title: "A. Read and choose",
        instruction: "Choose the correct answer.",
        items: [
          { q: "How old is Linh?", options: ["ten", "fourteen", "forty-five"], answer: 1 },
          { q: "What is Linh's mum's job?", options: ["She is a teacher.", "She is a cook.", "She is a doctor."], answer: 0 },
          { q: "Where is Linh's desk?", options: ["next to the bed", "in the kitchen", "next to the window"], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "B. True or false?",
        instruction: "Write TRUE or FALSE.",
        items: [
          { q: "Linh's dad is called Minh.", answer: "TRUE" },
          { q: "There are three bedrooms in the flat.", answer: "FALSE" },
          { q: "Linh goes to school at six o'clock.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "C. Complete the sentences",
        instruction: "Write ONE WORD from the text in each gap.",
        items: ["Linh's family lives in a small [[flat]] in Hà Nội.", "Linh likes [[noodles]], and Nam likes rice and fish."],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "1. Grammar: be, pronouns, possessives, a / an, this / these",
      instruction: "Choose the correct answer.",
      items: [
        { q: "I ___ from Việt Nam.", options: ["is", "am", "are"], answer: 1 },
        { q: "This is Mr Hùng. ___ is my teacher.", options: ["She", "He", "They"], answer: 1 },
        { q: "Lan and Mai ___ sisters.", options: ["are", "is", "am"], answer: 0 },
        { q: "Hi! What's ___ name?", options: ["you", "your", "you're"], answer: 1 },
        { q: "This is my sister. ___ name is Hoa.", options: ["His", "Their", "Her"], answer: 2 },
        { q: "My grandparents live in Huế. ___ house is very old.", options: ["Their", "They", "His"], answer: 0 },
        { q: "This bag is Nam's. It's ___ bag.", options: ["my", "Nam", "Nam's"], answer: 2 },
        { q: "I have ___ orange in my bag.", options: ["a", "an", "two"], answer: 1 },
        { q: "Look at ___ birds over there!", options: ["this", "those", "that"], answer: 1 },
        { q: "___ book in my hand is new.", options: ["These", "Those", "This"], answer: 2 },
      ],
    },
    {
      kind: "gaps",
      title: "2. Grammar: there is / there are, prepositions, present simple",
      instruction: "Complete the sentences. Write one to three words in each gap. Use the verb in brackets if there is one.",
      items: [
        "There [[is]] a sofa in the living room.",
        "There [[are]] three chairs in the kitchen.",
        "The milk is [[in]] the fridge, so it is cold.",
        "The shoes are [[under]] the bed, not on it.",
        "I [[get|wake]] up at six o'clock every day.",
        "We have lunch [[at]] twelve o'clock.",
        "My dad (watch) [[watches]] TV in the evening.",
        "Linh (not / like) [[doesn't like|does not like]] coffee.",
        "[[Do]] you go to school on Saturday?",
        "My brother likes (play) [[playing|to play]] football after school.",
      ],
    },
    {
      kind: "choice",
      title: "3. Vocabulary",
      instruction: "Choose the correct answer.",
      items: [
        { q: "It's eight o'clock in the morning. You meet your teacher. You say: \"___!\"", options: ["Good night", "Good morning", "Good evening"], answer: 1 },
        { q: "Which letter comes after G?", options: ["F", "J", "H"], answer: 2 },
        { q: "Twelve + eight = ___", options: ["twenty", "eighteen", "thirty"], answer: 0 },
        { q: "Tokyo is in ___.", options: ["China", "Korea", "Japan"], answer: 2 },
        { q: "My mother's mother is my ___.", options: ["grandmother", "aunt", "sister"], answer: 0 },
        { q: "Fifty + forty = ___", options: ["nineteen", "ninety", "nine"], answer: 1 },
        { q: "Bananas are ___.", options: ["blue", "yellow", "purple"], answer: 1 },
        { q: "You cook in the ___.", options: ["bathroom", "bedroom", "kitchen"], answer: 2 },
        { q: "It's 7.30. It's half past ___.", options: ["seven", "six", "eight"], answer: 0 },
        { q: "Which one is a drink?", options: ["rice", "juice", "bread"], answer: 1 },
      ],
    },
    {
      kind: "gaps",
      title: "4. Words in context",
      instruction: "Complete the sentences. Write one word in each gap.",
      items: [
        "I sit on a [[chair|stool]] at my desk.",
        "We eat [[dinner|supper]] at seven o'clock in the evening.",
        "My father's brother is my [[uncle]].",
        "I [[brush|clean]] my teeth after breakfast.",
      ],
    },
    {
      kind: "open",
      title: "5. Find and correct the mistake",
      instruction: "Each sentence has one mistake. Write the correct sentence.",
      items: [
        { q: "She are my best friend.", answer: "She is my best friend." },
        { q: "I have two book.", answer: "I have two books." },
        { q: "There is four chairs in the room.", answer: "There are four chairs in the room." },
        { q: "My brother like ice cream.", answer: "My brother likes ice cream." },
        { q: "This is a apple.", answer: "This is an apple." },
        { q: "He name is Tuấn.", answer: "His name is Tuấn." },
      ],
    },
  ],

  speaking: [
    "What's your name? How do you spell it?",
    "Where are you from, and how old are you?",
    "Who is in your family?",
    "What is in your bedroom?",
    "What time do you get up, and what do you like for breakfast?",
  ],

  writing: {
    prompt:
      "Write a short profile for your class website. Write your name, your age and where you live, who is in your family, and what you do and eat on a normal day.",
    target: "30–50 words",
    model:
      "Hi! My name is Bảo Anh. I'm twelve and I live in Hà Nội. There are four people in my family: my mum, my dad, my sister and me. I get up at half past six. I like rice and chicken, and my sister likes cooking.",
  },

  vnTip:
    "Đừng quên chữ -s: động từ sau he / she / it thêm -s (he likes, she watches), và danh từ số nhiều thêm -s (two books). Khi đọc to, hãy phát âm rõ âm cuối /s/ hoặc /z/.",
};
