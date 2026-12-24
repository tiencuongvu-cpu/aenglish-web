/** A2 Review 1: Units 1–6. Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const A2_R1: CourseCheck = {
  level: "A2",
  kind: "review",
  code: "A2-R1",
  title: "Review 1: Units 1–6",
  covers: "Units 1–6",
  intro:
    "This review checks the grammar and vocabulary from Units 1–6: people, life stories, food and health, places to live, journeys and jobs. Work alone first, then compare your answers with a partner and explain any differences.",

  reading: {
    title: "My cousin Dylan",
    paras: [
      "My cousin Dylan is twenty-six. He is tall and thin, with short black hair, and he is very friendly and hard-working. At the moment, he is living in Brighton, but he was born in a small village in Lincolnshire.",
      "Dylan moved to Brighton in 2018 and graduated from university four years later. Now he works as a nurse in a big hospital. He has to work at night twice a week, but he doesn't have to wear a suit!",
      "Last month, he came to visit us in London. While he was travelling on the train, it broke down, and he arrived three hours late. He says city life is busier than village life, but he eats more healthily now: he has a lot of vegetables and not much sugar.",
    ],
    tasks: [
      {
        kind: "choice",
        title: "A. Read and choose",
        instruction: "Choose the correct answer.",
        items: [
          { q: "What is Dylan like?", options: ["shy and lazy", "friendly and hard-working", "funny and noisy"], answer: 1 },
          { q: "What is Dylan's job?", options: ["He is a nurse.", "He is a doctor.", "He is a teacher."], answer: 0 },
          { q: "Why did Dylan arrive late in London?", options: ["He missed the train.", "There was a lot of traffic.", "The train broke down."], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "B. True or false?",
        instruction: "Write TRUE if the sentence agrees with the text or FALSE if it does not.",
        items: [
          { q: "Dylan was born in Brighton.", answer: "FALSE" },
          { q: "Dylan works at night two times a week.", answer: "TRUE" },
          { q: "Dylan eats a lot of sugar these days.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "C. Complete the sentences",
        instruction: "Write ONE WORD AND/OR A NUMBER from the text in each gap.",
        items: ["Dylan moved to Brighton in [[2018]].", "Dylan thinks city life is [[busier]] than village life."],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "1. Grammar: tenses, quantities, comparatives and rules",
      instruction: "Choose the correct answer.",
      items: [
        { q: "Look! Max ___ a red jacket today.", options: ["wears", "is wearing", "wear"], answer: 1 },
        { q: "My sister usually ___ to school by bus.", options: ["goes", "is going", "go"], answer: 0 },
        { q: "When ___ your parents get married?", options: ["were", "do", "did"], answer: 2 },
        { q: "I ___ my keys yesterday, so I couldn't get into the house.", options: ["lose", "lost", "losed"], answer: 1 },
        { q: "There isn't ___ milk in the fridge. Can you buy some?", options: ["any", "many", "a"], answer: 0 },
        { q: "London is ___ than my village.", options: ["biger", "more big", "bigger"], answer: 2 },
        { q: "Travelling by plane is ___ than travelling by train.", options: ["more expensive", "expensiver", "most expensive"], answer: 0 },
        { q: "I ___ dinner when suddenly all the lights went out.", options: ["cook", "was cooking", "am cooking"], answer: 1 },
        { q: "You ___ use your phone in the exam room. It's against the rules.", options: ["don't have to", "must", "mustn't"], answer: 2 },
        { q: "Tomorrow is Sunday, so I ___ get up early.", options: ["mustn't", "don't have to", "have to"], answer: 1 },
      ],
    },
    {
      kind: "gaps",
      title: "2. Grammar in sentences",
      instruction: "Complete the sentences. Write one to three words in each gap. Use the words in brackets if there are any.",
      items: [
        "Be quiet, please. The baby (sleep) [[is sleeping|'s sleeping]].",
        "My father (not / drink) [[doesn't drink|does not drink]] coffee. He prefers tea.",
        "Where (you / go) [[did you go]] on holiday last summer?",
        "My grandmother (be born) [[was born]] in 1950.",
        "We (buy) [[bought]] a new fridge last year.",
        "Could I have [[some|some more|more]] water, please? I'm really thirsty.",
        "I don't eat [[much|a lot of]] rice in the evening.",
        "My new phone is (good) [[better]] than my old one.",
        "While we (walk) [[were walking]] home, it started to rain.",
        "Do you [[have|need]] to wear a uniform at your school?",
      ],
    },
    {
      kind: "choice",
      title: "3. Vocabulary",
      instruction: "Choose the correct answer.",
      items: [
        { q: "Laura doesn't talk much when she meets new people. She's a bit ___.", options: ["generous", "shy", "noisy"], answer: 1 },
        { q: "His hair isn't straight. It's ___.", options: ["curly", "tall", "thin"], answer: 0 },
        { q: "My brother ___ from university last year, and now he has a job.", options: ["was born", "retired", "graduated"], answer: 2 },
        { q: "My uncle doesn't work now. He ___ last year at the age of sixty.", options: ["retired", "graduated", "moved"], answer: 0 },
        { q: "Can I have a ___ of bread with my soup?", options: ["bottle", "slice", "can"], answer: 1 },
        { q: "There are lots of fields and farms in the ___.", options: ["city centre", "traffic", "countryside"], answer: 2 },
        { q: "The air in the city is very ___ because there are too many cars.", options: ["polluted", "peaceful", "fresh"], answer: 0 },
        { q: "Our flight was ___ for two hours because of the storm.", options: ["missed", "delayed", "crowded"], answer: 1 },
        { q: "I ___ the bus, so I had to walk to school.", options: ["missed", "lost", "broke"], answer: 0 },
        { q: "A ___ cooks meals in a restaurant kitchen.", options: ["pilot", "farmer", "chef"], answer: 2 },
      ],
    },
    {
      kind: "open",
      title: "4. Find and correct the mistake",
      instruction: "Each sentence has one mistake. Write the correct sentence.",
      items: [
        { q: "She is having two brothers.", answer: "She has two brothers." },
        { q: "Did you saw the film last night?", answer: "Did you see the film last night?" },
        { q: "I need some informations about the trip.", answer: "I need some information about the trip." },
        { q: "My flat is more small than yours.", answer: "My flat is smaller than yours." },
        { q: "When I arrived, my friends were wait for me.", answer: "When I arrived, my friends were waiting for me." },
        { q: "Students mustn't to use phones in class.", answer: "Students mustn't use phones in class." },
      ],
    },
  ],

  speaking: [
    "Part 1 (interview): How would you describe your best friend? Give one reason.",
    "Part 1 (interview): Where were you born, and where do you live now?",
    "Part 1 (interview): What jobs do people in your family do? Do they like them?",
    "Part 2 (discussion, the five pictures are described in words): Here are some ways to travel: by plane, by train, by bus, by bike and by boat. Do you like travelling in these ways? Say why or why not. Which way is the best for a long journey?",
    "Part 2 (the examiner's questions): Do you prefer the city or the countryside? Why?",
  ],

  writing: {
    prompt:
      "A2 Key Part 7 style (story). Write a short story that begins: \"Last summer, I was travelling to the beach with my family when…\" Say what happened, how you felt and how the story ended. Write 35 words or more.",
    target: "35 words or more (A2 Key Part 7: the model has about 75 words)",
    model:
      "Last summer, I was travelling to Margate beach with my family when our bus broke down. It was very hot, and we were all tired and hungry. While we were waiting by the road, a farmer came out of his house. He was very kind and gave us some water and mangoes. Two hours later, another bus arrived. We got to the beach late, but it was a great day!",
  },

  vnTip:
    "Danh từ không đếm được (water, rice, information, advice, traffic) không thêm -s và đi với much, không đi với many. Khi kể chuyện, dùng quá khứ tiếp diễn (was/were + -ing) cho việc đang diễn ra, và quá khứ đơn cho việc xảy ra cắt ngang: I was cooking when the lights went out.",
};
