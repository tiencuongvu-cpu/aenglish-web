/** A1 Unit 2, "My family". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A1_02: CourseUnit = {
  level: "A1",
  no: 2,
  code: "A1-02",
  title: "My family",
  theme: "Family",
  topic: "society",
  ielts: "Foundation: short answers about your family (a common Speaking Part 1 topic) and listening for names, ages and numbers in note completion",
  goals: [
    "talk about the people in your family and their ages",
    "use he is, she is and they are correctly",
    "use 's, his, her and their to show who has something",
    "say the numbers from 20 to 100",
    "say the /ð/ sound in this, that and mother",
    "write about a family photo and send a short message",
  ],

  warmup: {
    intro: "Think of a photo of your family. Tell a partner about it.",
    questions: [
      "Is your family big or small?",
      "What are your parents' names?",
      "How old is the oldest person in your family?",
    ],
  },

  reading: {
    title: "Our family photo",
    lead: "This is Annie Wilson's text about a photo of her family. She is fourteen.",
    paras: [
      "This is a photo of my family. We're in my grandparents' garden in Coventry. Seven people are in the photo, and one dog! I'm the girl in the middle.",
      "My father's name is Nick Wilson. He's forty-five, and he's a doctor. My mother is Holly Taylor. She's forty-two. She's a maths teacher, and her students are very nice.",
      "The tall boy is my brother, Dylan. He's seventeen, and his phone is always in his hand! The small girl is my sister, Mia. She's six. Her favourite toy is a pink rabbit.",
      "The old man and woman are my grandparents. My grandfather is eighty-one, and my grandmother is seventy-eight. They're very kind. Their house is small, but their garden is beautiful.",
      "And the dog? That's Biscuit. It's my grandmother's dog, and it's nine years old.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "Where is the family in the photo?", options: ["at home in London", "in a garden in Coventry", "at a school"], answer: 1 },
          { q: "Annie's father is a ___.", options: ["teacher", "student", "doctor"], answer: 2 },
          { q: "Mia is ___.", options: ["Annie's sister", "Annie's mother", "Annie's grandmother"], answer: 0 },
          { q: "Biscuit is ___.", options: ["a girl", "a dog", "a boy"], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the text again. Write TRUE or FALSE.",
        items: [
          { q: "Annie is in the middle of the photo.", answer: "TRUE" },
          { q: "Annie's mother is forty-five.", answer: "FALSE" },
          { q: "Dylan is Annie's brother.", answer: "TRUE" },
          { q: "The grandparents' house is big.", answer: "FALSE" },
          { q: "Biscuit is nine years old.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete the sentences. Write ONE OR TWO WORDS OR A NUMBER from the text for each answer.",
        items: [
          "Annie's mother is a [[maths teacher]].",
          "Dylan is [[seventeen|17]] years old.",
          "Mia's favourite toy is a pink [[rabbit]].",
          "Annie's grandfather is [[eighty-one|81]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["father / dad", "noun", "your male parent (dad is informal)", "My dad is a taxi driver."],
      ["mother / mum", "noun", "your female parent (mum is informal)", "My mum is at work today."],
      ["parents", "noun (plural)", "your mother and father", "My parents are both fifty."],
      ["brother", "noun", "a boy or man with the same parents as you", "My brother is a student in York."],
      ["sister", "noun", "a girl or woman with the same parents as you", "Her sister is twenty-three."],
      ["grandparents", "noun (plural)", "the parents of your mother or father", "My grandparents are in Leicester."],
      ["uncle", "noun", "the brother of your mother or father", "My uncle is a farmer."],
      ["aunt", "noun", "the sister of your mother or father, or your uncle's wife", "Aunt Rosie is a cook."],
      ["cousin", "noun", "the child of your aunt or uncle", "My cousin Felix is ten."],
      ["twins", "noun (plural)", "two children with the same mother, born on the same day", "Laura and Lily are twins."],
    ],
    vn: "Tiếng Việt có \"anh trai\", \"em trai\", \"chị gái\", \"em gái\", nhưng tiếng Anh chỉ có brother và sister (anh trai = older brother, em gái = younger sister). \"Cousin\" là anh chị em họ, dùng cho cả trai và gái.",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete the sentences. Use a word from the list above or a number in words.",
        items: [
          "My mother's sister is my [[aunt]].",
          "My father's brother is my [[uncle]].",
          "My aunt's children are my [[cousins]].",
          "My mother and father are my [[parents]].",
          "Thirty plus forty is [[seventy|70]].",
          "Fifty plus fifty is [[a hundred|one hundred|100]].",
        ],
      },
    ],
  },

  grammar: {
    title: "be: he, she, they; 's; his, her, their",
    notice: "Find these in the text: He's forty-five. / She's six. / They're very kind. / my father's name / their garden. Who is he? Who is she? Who are they?",
    rules: [
      ["he is ('s) / she is ('s)", "He's forty-five, and he's a doctor.", "he = one man or boy; she = one woman or girl. it = an animal or a thing."],
      ["they are ('re)", "They're very kind.", "they = two or more people or things."],
      ["Questions and short answers", "Is he your father? No, he isn't.", "Put is / are first. Short answers: Yes, she is. / No, they aren't."],
      ["name + 's", "my grandmother's dog", "'s shows who has something. The person comes first: my father's name. With a plural in -s, add ' only: my parents' house."],
      ["his / her / their + noun", "Their house is small, but their garden is beautiful.", "his = of a man or boy; her = of a woman or girl; their = of two or more people."],
    ],
    signals: {
      head: ["Subject", "be", "Possessive"],
      rows: [
        ["I", "am", "my"],
        ["you", "are", "your"],
        ["he", "is", "his"],
        ["she", "is", "her"],
        ["it", "is", "its"],
        ["we", "are", "our"],
        ["they", "are", "their"],
      ],
    },
    vn: "Khi nói nhanh, người học hay nhầm he và she. Nhớ: he / his cho nam, she / her cho nữ. Cách nói sở hữu cũng ngược với tiếng Việt: \"con chó của bà tôi\" = my grandmother's dog (người sở hữu đứng trước, thêm 's).",
    trap: [
      { wrong: "My mother is a teacher. He is forty-two.", right: "My mother is a teacher. She is forty-two.", why: "A woman or a girl is she. A man or a boy is he." },
      { wrong: "the dog of my grandmother", right: "my grandmother's dog", why: "For people, English puts the owner first and adds 's." },
      { wrong: "She name is Mia.", right: "Her name is Mia.", why: "Before a noun (name, book, house), use his, her or their, not he, she or they." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct word",
        instruction: "Choose the best answer.",
        items: [
          { q: "My brother ___ seventeen.", options: ["is", "are"], answer: 0 },
          { q: "My grandparents ___ very kind.", options: ["is", "are"], answer: 1 },
          { q: "This is my mother. ___ is a nurse.", options: ["He", "She", "They"], answer: 1 },
          { q: "Leo and Zoe are nine. ___ are twins.", options: ["They", "She", "He"], answer: 0 },
          { q: "Is your uncle a doctor? – No, he ___.", options: ["isn't", "aren't"], answer: 0 },
          { q: "___ your parents teachers?", options: ["Is", "Are"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Use 's",
        instruction: "Write the words with 's.",
        items: [
          "the dog of my grandmother = my [[grandmother's]] dog",
          "the name of my brother = my [[brother's]] name",
          "the phone of Nick = [[Nick's]] phone",
          "the house of my uncle = my [[uncle's]] house",
        ],
      },
      {
        kind: "gaps",
        title: "C. his, her or their?",
        instruction: "Write his, her or their.",
        items: [
          "This is my aunt. [[Her]] name is Lily.",
          "My cousins are nine. [[Their]] school is near my house.",
          "My father is a doctor. [[His]] hospital is in London.",
          "That's Mr Fraser. [[His]] students are very nice.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "My sister is a nurse. He is twenty-five.", answer: "My sister is a nurse. She is twenty-five." },
          { q: "She name is Jade.", answer: "Her name is Jade." },
          { q: "My parents is doctors.", answer: "My parents are doctors." },
        ],
      },
    ],
  },

  listening: {
    title: "Who's that?",
    context: "You will hear two classmates, Emma and Nick. Nick shows Emma a photo of his family on his phone.",
    speakers: {
      Emma: "female, British, teenage student, friendly",
      Nick: "male, teenage student, cheerful",
    },
    script: [
      ["Emma", "Is that a photo of your family, Nick?"],
      ["Nick", "Yes, it is. We're at my uncle's house in Brighton."],
      ["Emma", "Who's this man? Is he your father?"],
      ["Nick", "No, he isn't. That's my uncle Tony. He's my mother's brother."],
      ["Emma", "How old is he?"],
      ["Nick", "He's thirty-eight."],
      ["Emma", "And who's this woman? Is she his wife?"],
      ["Nick", "Yes, she is. That's my aunt, Lily. She's a nurse."],
      ["Emma", "And these two children?"],
      ["Nick", "They're my cousins, Leo and Zoe. They're twins, and they're nine."],
      ["Emma", "Twins! That's cool. Where are your parents?"],
      ["Nick", "Here. My dad is the man in the blue shirt. He's fifty-two. And my mum is next to him. She's forty-nine."],
      ["Emma", "And who's this old woman?"],
      ["Nick", "That's my grandmother. She's ninety!"],
      ["Emma", "Ninety? Wow! What's her name?"],
      ["Nick", "Her name is Rosie."],
      ["Emma", "Your family is really big. My family is small. It's just my parents, my brother and me."],
      ["Nick", "How old is your brother?"],
      ["Emma", "He's twenty-three. He's a student in London."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Tony is Nick's ___.", options: ["father", "uncle", "cousin"], answer: 1 },
          { q: "Nick's mum is ___.", options: ["forty-nine", "fifty-two", "ninety"], answer: 0 },
          { q: "Emma's family is ___.", options: ["in Brighton", "big", "small"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the notes",
        instruction: "Listen again. Complete the notes. Write ONE WORD OR A NUMBER for each answer.",
        items: [
          "Uncle Tony: [[38|thirty-eight]] years old",
          "Aunt Lily: a [[nurse]]",
          "Cousins Leo and Zoe: twins, [[9|nine]] years old",
          "Nick's dad: [[52|fifty-two]] years old",
          "Nick's grandmother: her name is [[Rosie]]",
          "Emma's brother: a student in [[London]]",
        ],
      },
    ],
  },

  pron: {
    title: "/ð/ in this, that and mother",
    explain: [
      "The sound /ð/ is in this, that, these, the, they, their, mother, father and brother.",
      "Put the end of your tongue between your teeth and push the air out gently. Your voice is on: put your hand on your throat and feel it move.",
      "Don't say /d/ or /z/: they is not day, and this is not zis.",
    ],
    drill: [
      "this, that, these, those",
      "the, they, their",
      "mother, father, brother",
      "This is my mother.",
      "That's my father.",
      "They're my brothers.",
      "Their grandmother is ninety.",
      "This is their father's house.",
    ],
    vn: "Tiếng Việt không có âm /ð/, nên người Việt hay đọc \"they\" thành \"đây\" và \"mother\" thành \"mớ-đơ\". Hãy đặt đầu lưỡi giữa hai hàm răng, đẩy hơi ra nhẹ và để cổ họng rung.",
    practice: [
      {
        kind: "choice",
        title: "Which word has /ð/?",
        instruction: "Say the words aloud. Choose the word with the /ð/ sound.",
        items: [
          { q: "Which word has /ð/?", options: ["they", "day", "say"], answer: 0 },
          { q: "Which word has /ð/?", options: ["door", "dog", "brother"], answer: 2 },
          { q: "Which word has /ð/?", options: ["dad", "that", "date"], answer: 1 },
          { q: "Which word has /ð/?", options: ["mother", "Monday", "money"], answer: 0 },
          { q: "Which word has /ð/?", options: ["dear", "dinner", "their"], answer: 2 },
          { q: "Which word has /ð/?", options: ["desk", "these", "dish"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Is your family big or small?",
      "Who is in your family?",
      "How old are your parents?",
      "What's your mother's name?",
    ],
    card: {
      cue: "Talk about a photo of your family.",
      points: ["where you are in the photo", "the names and ages of the people", "their jobs"],
      explain: "and say one nice thing about your family.",
    },
    notes: ["photo: at home in Croydon", "father: Peter, 50, engineer", "mother: Sarah, 47, nurse", "sister: Jade, 21, student", "me: 16; small but happy family"],
    model: {
      band: "A1 model",
      text:
        "This is a photo of my family. We are at home in Croydon. My father is Peter. He's fifty, and he's an engineer. My mother is Sarah. She's forty-seven, and she's a nurse. The girl in the photo is my sister, Jade. She's twenty-one. She's a student, and her university is in London. And this is me! I'm sixteen. My family is small, but we are very happy.",
    },
    part3: [
      "Are families in your country big or small?",
      "Who is your favourite person in your family? Why?",
      "Are your friends' families big or small?",
    ],
    phrases: [
      "This is a photo of my family.",
      "My father is … He's …",
      "My mother's name is …",
      "She's … years old.",
      "And this is me!",
      "My family is small, but …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · A family photo",
        task: 2,
        prompt:
          "Choose a photo of your family. Write about the people in it: who they are, their names and ages, and their jobs.",
        target: "30–50 words",
        plan: [
          { role: "Start", idea: "Say what the photo is and where you are", develop: ["This is a photo of my family.", "We're at home in …"] },
          { role: "People", idea: "Two or three people: name, age, job", develop: ["My father is … He's forty-eight.", "His / Her name is …"] },
          { role: "End", idea: "Find yourself in the photo", develop: ["And the girl / boy in … is me!"] },
        ],
        model:
          "This is a photo of my family at home in Hackney. My father is Tim. He's forty-eight, and he's a driver. My mother is Laura. She's forty-five, and she's a nurse. My brother's name is Kevin. He's twenty-two. And the girl in the white T-shirt is me!",
        trap: "Use he for a man or a boy and she for a woman or a girl. Check every he and she in your text before you finish.",
      },
      {
        label: "Writing 2 · A message to a new friend",
        task: 2,
        prompt:
          "Your new online friend, Sophie, from England, writes: \"Tell me about your family!\" Write a short message to Sophie.",
        target: "25–40 words",
        plan: [
          { role: "Hello", idea: "Start the message", develop: ["Hi Sophie,"] },
          { role: "Family", idea: "Who is in your family; names, ages or jobs", develop: ["My parents are … They're …", "My sister is … Her name is …"] },
          { role: "End", idea: "Ask a question and sign off", develop: ["What about your family?", "Best wishes, + your name"] },
        ],
        model:
          "Hi Sophie,\n\nMy family is small. My parents are Mark and Nancy. They're teachers. My sister is ten, and her name is Sarah. My grandmother is seventy-five, and her house is next to our house. What about your family?\n\nBest wishes,\nZoe",
        trap: "They're = they are; their = of them. They're teachers. Their house is small.",
      },
    ],
  },

  study: {
    grammar: [
      ["he + is ('s)", "He's forty-five, and he's a doctor.", "he = one man or boy"],
      ["they + are ('re)", "They're very kind.", "they = two or more people"],
      ["name + 's", "my grandmother's dog", "the owner comes first, then 's"],
      ["their + noun", "Their house is small", "their = of two or more people"],
    ],
    vocab: [
      ["parents", "your mother and father"],
      ["grandparents", "the parents of your mother or father"],
      ["uncle", "your mother's or father's brother"],
      ["aunt", "your mother's or father's sister"],
      ["cousin", "the child of your aunt or uncle"],
      ["twins", "two children born on the same day"],
    ],
    phrases: [
      "a photo of my family",
      "the girl in the middle",
      "my mother's brother",
      "nine years old",
      "Who's this man?",
      "Is she his wife?",
      "the man in the blue shirt",
    ],
    sentences: ["This is a photo of my family.", "They're very kind.", "Your family is really big."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word or a number in each gap.",
      items: [
        "My mother's brother is my [[uncle]].",
        "Laura and Harry are my cousins. [[They're|They are]] twelve.",
        "This is my sister. [[Her]] name is Jade.",
        "This is the car of my father. It's my [[father's]] car.",
        "Is your grandfather eighty? – Yes, he [[is]].",
        "Twenty plus sixty is [[eighty|80]].",
      ],
    },
  ],

  vnTip: "Vẽ cây gia đình của bạn. Ghi tên, tuổi (viết bằng chữ: forty-two, seventy-eight) và nghề của từng người. Sau đó nói to: \"This is my uncle. His name is … He's …\" và nhớ đặt lưỡi giữa răng khi nói this, that, mother.",
};
