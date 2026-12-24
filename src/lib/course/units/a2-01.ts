/** A2 Unit 1, "People I know". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A2_01: CourseUnit = {
  level: "A2",
  no: 1,
  code: "A2-01",
  title: "People I know",
  theme: "Personality",
  topic: "society",
  ielts: "Speaking Part 1 starter: answer + one reason",
  goals: [
    "read a profile page about a person and find key information",
    "use the present simple and the present continuous correctly",
    "describe what people look like and what they are like",
    "understand a conversation about family photos",
    "say adjectives with the correct word stress",
    "answer simple questions about a friend with one reason, and write a short profile and an email",
  ],

  warmup: {
    intro: "Work with a partner. Think of a friend or a person in your family.",
    questions: [
      "What does this person look like?",
      "Which three words describe this person's personality?",
      "What is this person doing these days?",
    ],
  },

  reading: {
    title: "Meet the team: Hannah",
    lead: "Every month, the Sunflower English Club in Cầu Giấy introduces one of its members. This month, Max writes about his friend Hannah.",
    paras: [
      "Hannah is nineteen, and she studies medicine at a university in Hà Nội. She comes from Hải Phòng, but she lives with her aunt in Cầu Giấy now. Hannah is tall and slim, with long straight hair, and she usually wears big round glasses. People sometimes think she is serious, but she is actually very funny.",
      "I met Hannah at this club two years ago, and we became friends quickly. She is kind and patient. When I make a mistake in English, she never laughs at me. She just says the right word with a smile. She is also very hard-working. She gets up at half past five every morning and reads her notes on the bus.",
      "This month, Hannah is doing something new. She is teaching English to children at a small library near her home. She goes there every Saturday morning, and the children love her lessons. \"Some of them are shy at first,\" she says, \"but they're getting more confident every week.\"",
      "At the moment, Hannah is very busy. Her exams are in June, so she is studying late most evenings, and she isn't coming to the club on Fridays. We miss her loud laugh and her friendly face!",
      "When her exams finish, Hannah wants to join our summer trip to Ba Vì. If you see a tall girl with round glasses and a big smile at the club in July, say hello. That's Hannah, and she always has time for a chat.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "What does Hannah study?", options: ["medicine", "English", "teaching"], answer: 0 },
          { q: "What do people sometimes think about Hannah?", options: ["She is shy.", "She is funny.", "She is serious."], answer: 2 },
          { q: "Why isn't Hannah coming to the club on Fridays?", options: ["She is teaching at a library.", "She is studying for her exams.", "She is on a trip to Ba Vì."], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the text again. Write TRUE if the sentence agrees with the text, or FALSE if it does not.",
        items: [
          { q: "Hannah comes from Hà Nội.", answer: "FALSE" },
          { q: "Hannah and Max met at the English club.", answer: "TRUE" },
          { q: "Hannah laughs when Max makes a mistake in English.", answer: "FALSE" },
          { q: "Hannah teaches children every Saturday morning.", answer: "TRUE" },
          { q: "At the moment, Hannah comes to the club every Friday.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Write ONE WORD from the text in each gap.",
        items: [
          "Hannah lives with her [[aunt]] in Cầu Giấy.",
          "Hannah has long [[straight]] hair and wears round glasses.",
          "Every morning, Hannah reads her notes on the [[bus]].",
          "Hannah teaches English at a small [[library]] near her home.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["slim", "adj", "thin in a nice way", "My brother is tall and slim."],
      ["straight", "adj (hair)", "with no curls", "Laura has short straight hair."],
      ["curly", "adj (hair)", "with a lot of curls", "The baby has curly brown hair."],
      ["serious", "adj", "quiet and thoughtful; not laughing much", "Our maths teacher looks serious, but she is very kind."],
      ["funny", "adj", "making people laugh", "My uncle tells funny stories at dinner."],
      ["patient", "adj", "able to wait calmly without getting angry", "Be patient. The bus is coming."],
      ["hard-working", "adj", "working hard and doing a lot", "The hard-working farmers start work at sunrise."],
      ["shy", "adj", "nervous and quiet with new people", "I was shy on my first day at school."],
      ["confident", "adj", "sure that you can do something well", "She feels confident when she speaks English now."],
      ["outgoing", "adj", "friendly and happy to meet new people", "Nick is outgoing, so he has a lot of friends."],
    ],
    vn: "\"funny\" là \"hài hước, buồn cười\", không phải \"vui\" (vui là happy hoặc fun). Khi tả tóc, nói độ dài trước, rồi kiểu tóc, rồi màu: \"long straight black hair\", không nói \"black long hair\".",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above.",
        items: [
          "Finn is very [[shy]]. He goes red when people talk to him.",
          "Our teacher is very [[patient]]. She explains things again and again.",
          "Beth tells great jokes. She is really [[funny]].",
          "After three months of practice, Danny feels more [[confident]] when he speaks English.",
          "My cousin is [[outgoing]]. She loves parties and meeting new people.",
          "His hair isn't curly. It's short and [[straight]].",
        ],
      },
    ],
  },

  grammar: {
    title: "Present simple or present continuous?",
    notice: "Find these sentences in the text. Which ones are about habits or things that are true for a long time? Which ones are about now or this month? She usually wears big round glasses. / This month, Hannah is doing something new. / She goes there every Saturday morning. / She is studying late most evenings.",
    rules: [
      ["Present simple: habits and routines", "She gets up at half past five every morning", "Things we do again and again. Often with always, usually, never, every day, on Saturdays."],
      ["Present simple: facts and states", "She comes from Hải Phòng", "Things that are true for a long time. State verbs (like, love, know, want) usually stay in the present simple."],
      ["Present continuous: now", "What are you looking at?", "Something happening at the moment of speaking. Form: am / is / are + verb-ing."],
      ["Present continuous: around now", "This month, Hannah is doing something new.", "Something temporary, for a short time: this week, this month, at the moment."],
      ["Present continuous: change", "they're getting more confident every week", "Something that is changing little by little."],
    ],
    signals: {
      head: ["Present simple", "Present continuous"],
      rows: [
        ["always, usually, often, never", "now, right now, Look! Listen!"],
        ["every day, every Saturday", "at the moment, today"],
        ["on Mondays, in the evening", "this week, this month, these days"],
      ],
    },
    vn: "Tiếng Việt có \"đang\" nên thì tiếp diễn khá dễ hiểu, nhưng người học hay quên \"be\": viết \"She teaching\" thay vì \"She is teaching\". Ngược lại, đừng thêm \"is\" vào thì hiện tại đơn: \"She is lives\" là sai. Động từ chỉ trạng thái như like, love, know, want thường không thêm -ing.",
    trap: [
      { wrong: "She is usually wear glasses.", right: "She usually wears glasses.", why: "A habit takes the present simple: no is, and add -s after he / she / it." },
      { wrong: "Look! Jade plays the piano.", right: "Look! Jade is playing the piano.", why: "Look! tells us it is happening now, so use the present continuous." },
      { wrong: "I am knowing her very well.", right: "I know her very well.", why: "know is a state verb, so it does not usually take -ing." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "My father ___ in a bank. He goes there every weekday.", options: ["works", "is working"], answer: 0 },
          { q: "Please be quiet! The baby ___.", options: ["sleeps", "is sleeping"], answer: 1 },
          { q: "Lily ___ her grandparents every Sunday.", options: ["visits", "is visiting"], answer: 0 },
          { q: "This week, I ___ at my aunt's house because my parents are away.", options: ["stay", "am staying"], answer: 1 },
          { q: "I ___ spicy food. I eat it every day.", options: ["love", "am loving"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the verb in the correct form",
        instruction: "Use the present simple or the present continuous of the verb in brackets.",
        items: [
          "Tony usually (wear) [[wears]] a uniform, but today he (wear) [[is wearing|'s wearing]] jeans.",
          "Listen! Somebody (sing) [[is singing|'s singing]] in the next room.",
          "My mum (not drink) [[doesn't drink|does not drink]] coffee. She prefers tea.",
          "We (learn) [[are learning|'re learning]] about the planets in science this month.",
          "What time (your sister / get up) [[does your sister get up]] on school days?",
        ],
      },
      {
        kind: "open",
        title: "C. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "My brother is play football now.", answer: "My brother is playing football now." },
          { q: "Kim don't like noisy places.", answer: "Kim doesn't like noisy places." },
          { q: "At the moment, I study for a test, so I can't go out.", answer: "At the moment, I am studying for a test, so I can't go out." },
          { q: "She is having long curly hair.", answer: "She has long curly hair." },
        ],
      },
    ],
  },

  listening: {
    title: "Family photos",
    context: "You will hear Mia, a student in Hà Nội, showing her classmate Tom some photos on her phone.",
    speakers: {
      Mia: "female, Vietnamese, university student, cheerful",
      Tom: "male, British, exchange student, friendly",
    },
    script: [
      ["Tom", "Hi, Mia. What are you looking at?"],
      ["Mia", "Photos from my grandmother's birthday party last weekend. Do you want to see?"],
      ["Tom", "Sure. Who's this man with the curly hair?"],
      ["Mia", "That's my uncle Frank. He lives in Đà Nẵng, and he works as a chef. He's really outgoing. He talks to everyone!"],
      ["Tom", "And the girl next to him? She's wearing a yellow dress."],
      ["Mia", "That's my cousin Jade. She's fifteen. She's quite shy, but she's very clever. She plays the piano every evening."],
      ["Tom", "Is she playing the piano in this photo?"],
      ["Mia", "Yes! She's playing a song for my grandmother. Grandma loves music."],
      ["Tom", "Your grandmother looks very happy."],
      ["Mia", "She is. She's eighty this year, but she still walks to the market every morning."],
      ["Tom", "Wow. And who's this? He's holding a camera."],
      ["Mia", "That's my brother Adam. He usually works in an office, but this month he's taking photos for a travel magazine. He's in Sa Pa at the moment."],
      ["Tom", "Lucky him! Is he like you?"],
      ["Mia", "Not really. I'm very talkative, but he's calm and quiet. He's a great listener, though."],
      ["Tom", "Your family sounds lovely."],
      ["Mia", "Thanks. Next year, you can come to the party with us!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "What are the photos from?", options: ["a school trip", "a birthday party", "a wedding"], answer: 1 },
          { q: "Who is wearing a yellow dress?", options: ["Jade", "Mia's grandmother", "Mia"], answer: 0 },
          { q: "How is Adam different from Mia?", options: ["He talks more than her.", "He is shy and clever.", "He is calm and quiet."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Note completion",
        instruction: "Listen again. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Uncle Frank's job: [[chef]]",
          "Jade's age: [[15|fifteen]]",
          "Jade plays the [[piano]] every evening.",
          "Grandmother's age this year: [[80|eighty]]",
          "Adam this month: taking photos for a travel [[magazine]]",
          "Adam's personality: calm and [[quiet]]",
        ],
      },
    ],
  },

  pron: {
    title: "Word stress in adjectives",
    explain: [
      "In a word with two or more syllables, one syllable is strong: it is longer and louder. The other syllables are short and quiet.",
      "Many adjectives have the stress on the first syllable: FUN-ny, PA-tient, CLE-ver, QUI-et, FRIEND-ly, CON-fi-dent, TALK-a-tive.",
      "Some have the stress later: po-LITE, out-GO-ing, hard-WORK-ing. Nationality adjectives with -ese are stressed on -ese: Viet-na-MESE, Ja-pa-NESE.",
    ],
    drill: [
      "funny, clever, quiet, friendly",
      "patient, confident, talkative",
      "polite, outgoing, hard-working",
      "My sister is funny and clever.",
      "Hannah is patient and hard-working.",
      "My uncle is outgoing and talkative.",
      "Our new teacher is polite and confident.",
    ],
    vn: "Tiếng Việt đọc mỗi tiếng rõ và đều nhau, nên người học hay đọc \"pa-tient\" như hai tiếng ngang nhau. Hãy kéo dài và nói to âm tiết được nhấn, đọc nhẹ và nhanh các âm còn lại.",
    practice: [
      {
        kind: "choice",
        title: "Where is the stress?",
        instruction: "Say each word aloud. Choose the strong syllable.",
        items: [
          { q: "patient", options: ["PA-tient", "pa-TIENT"], answer: 0 },
          { q: "polite", options: ["PO-lite", "po-LITE"], answer: 1 },
          { q: "confident", options: ["CON-fi-dent", "con-FI-dent", "con-fi-DENT"], answer: 0 },
          { q: "outgoing", options: ["OUT-go-ing", "out-GO-ing", "out-go-ING"], answer: 1 },
          { q: "Vietnamese", options: ["VIET-na-mese", "viet-NA-mese", "viet-na-MESE"], answer: 2 },
          { q: "hard-working", options: ["HARD-work-ing", "hard-WORK-ing", "hard-work-ING"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Who is your best friend?",
      "What does your best friend look like?",
      "What do you usually do together?",
      "Are you more like your mother or your father? Why?",
    ],
    card: {
      cue: "Describe a friend you know well.",
      points: ["who this person is", "what this person looks like", "what you usually do together"],
      explain: "and explain why you like this person.",
    },
    notes: ["Tara, same class, sit together", "short, curly hair, white jacket", "funny, always smiling", "Sundays: bubble tea; now: English contest", "why I like her: kind, patient, listens"],
    model: {
      band: "around Band 4",
      text:
        "I want to talk about my friend Tara. We are in the same class at high school, and we sit together. Tara is short and she has curly hair. She usually wears a white jacket. She is very funny, and she is always smiling.\n\nEvery Sunday, we go to a bubble tea shop near my house and we talk about school and music. At the moment, we are practising for an English contest together, so we meet after school too.\n\nI like Tara because she is kind and patient. When I am sad, she listens to me. I think she is a really good friend.",
    },
    part3: [
      "Is it easy to make new friends at school? Why?",
      "Do you prefer to have a lot of friends or a few close friends?",
      "What makes a good friend?",
    ],
    phrases: [
      "I want to talk about …",
      "She has … hair, and she usually wears …",
      "Every Sunday, we …",
      "At the moment, we're …",
      "I like her because …",
      "Yes, I do, because …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Profile page",
        task: 2,
        prompt:
          "Your English club wants a short profile of one member for its website. Write about a friend. Say what your friend looks like and what he or she is like, what your friend usually does in free time, and what your friend is doing these days.",
        target: "60–80 words",
        plan: [
          { role: "Introduce", idea: "Name, age, where your friend studies or works", develop: ["… is twenty, and he studies …"] },
          { role: "Looks and personality", idea: "Two words for looks, two for personality", develop: ["tall, short black hair", "outgoing, funny"] },
          { role: "Usually and now", idea: "One habit and one thing happening these days", develop: ["Present simple: Every weekend, he plays …", "Present continuous: This month, he is learning …"] },
          { role: "Close", idea: "Tell readers to say hello", develop: ["If you see …, say hello to …!"] },
        ],
        model:
          "Meet Joe!\n\nJoe is twenty, and he studies business at a college in Hà Đông. He is tall, and he has short black hair. He is outgoing and very funny, so everyone at the club likes him.\n\nJoe loves football. Every weekend, he plays with his friends in the park near his house. This month, he is learning to cook, and he is making dinner for his family every Friday.\n\nIf you see a tall boy with a big laugh, say hello to Joe!",
      },
      {
        label: "Writing 2 · Email",
        task: 2,
        prompt:
          "You have a new e-pal, Sam, from New Zealand. Write an email to Sam. Describe yourself (your looks and your personality), say what you usually do after school or work, and say what you are doing these days.",
        target: "60–80 words",
        plan: [
          { role: "Opening", idea: "Say hello; name, age, city", develop: ["Hi Sam, My name is …"] },
          { role: "About me", idea: "Looks and personality", develop: ["I'm quite short, and I have …", "My friends say I'm …"] },
          { role: "My days", idea: "A habit and something new", develop: ["After school, I usually …", "These days, I'm learning …"] },
          { role: "Close", idea: "Ask Sam to write back", develop: ["Write back soon and tell me about you."] },
        ],
        model:
          "Hi Sam,\n\nMy name is Nora, and I live in Hà Nội. I'm sixteen. I'm quite short, and I have long straight hair. My friends say I'm friendly, but a bit shy at first.\n\nAfter school, I usually help my mum in her small shop, and then I do my homework. These days, I'm learning the guitar, and I'm practising every evening. It's hard, but I love it!\n\nWrite back soon and tell me about you.\n\nNora",
        trap: "For a habit, do not add am / is / are. Write \"I usually help my mum\", not \"I am usually help my mum\".",
      },
    ],
  },

  study: {
    grammar: [
      ["present simple + every …", "She gets up at half past five every morning", "a habit or routine"],
      ["present simple: a state", "She comes from Hải Phòng", "a fact that is true for a long time"],
      ["present continuous: around now", "This month, Hannah is doing something new.", "something temporary, for a short time"],
      ["present continuous: negative", "she isn't coming to the club on Fridays", "isn't / aren't + verb-ing"],
    ],
    vocab: [
      ["slim", "thin in a nice way"],
      ["patient", "able to wait calmly without getting angry"],
      ["hard-working", "working hard and doing a lot"],
      ["shy", "nervous and quiet with new people"],
      ["confident", "sure that you can do something well"],
      ["outgoing", "friendly and happy to meet new people"],
    ],
    phrases: ["long straight hair", "curly hair", "make a mistake", "with a smile", "at first", "at the moment", "has time for a chat"],
    sentences: ["She is kind and patient.", "This month, Hannah is doing something new.", "People sometimes think she is serious, but she is actually very funny."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "Beth is very [[shy]]. She doesn't like speaking in front of the class.",
        "My grandfather [[gets]] up at five o'clock every morning.",
        "Take an umbrella. It [[is raining|'s raining]] again.",
        "Max's hair isn't curly. It's short and [[straight]].",
        "At the [[moment]], I'm reading a great book about space.",
        "[[Does]] your brother play football at the weekend?",
      ],
    },
  ],

  vnTip: "Khi trả lời câu hỏi IELTS Speaking Part 1, đừng chỉ nói \"Yes\" hay \"No\". Hãy thêm một lý do với \"because\": \"Yes, I do, because …\". Mỗi ngày tập trả lời 3 câu hỏi như vậy về bạn bè và gia đình.",
};
