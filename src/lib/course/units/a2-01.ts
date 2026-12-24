/** A2 Unit 1, "People I know". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A2_01: CourseUnit = {
  level: "A2",
  no: 1,
  code: "A2-01",
  title: "People I know",
  theme: "Personality",
  topic: "society",
  ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story",
  goals: [
    "read a profile page about a person and find key information",
    "use the present simple and the present continuous correctly",
    "describe what people look like and what they are like",
    "understand a conversation about family photos",
    "say adjectives with the correct word stress",
    "talk with a partner about things friends do together (A2 Key Speaking), and write a message and a picture story",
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
    lead: "Every month, the Sunflower English Club in Camden introduces one of its members. This month, Max writes about his friend Hannah.",
    paras: [
      "Hannah is nineteen, and she studies medicine at a university in London. She comes from Liverpool, but she lives with her aunt in Camden now. Hannah is tall and slim, with long straight hair, and she usually wears big round glasses. People sometimes think she is serious, but she is actually very funny.",
      "I met Hannah at this club two years ago, and we became friends quickly. She is kind and patient. When I make a mistake in English, she never laughs at me. She just says the right word with a smile. She is also very hard-working. She gets up at half past five every morning and reads her notes on the bus.",
      "This month, Hannah is doing something new. She is teaching English to children at a small library near her home. She goes there every Saturday morning, and the children love her lessons. \"Some of them are shy at first,\" she says, \"but they're getting more confident every week.\"",
      "At the moment, Hannah is very busy. Her exams are in June, so she is studying late most evenings, and she isn't coming to the club on Fridays. We miss her loud laugh and her friendly face!",
      "When her exams finish, Hannah wants to join our summer trip to Bakewell. If you see a tall girl with round glasses and a big smile at the club in July, say hello. That's Hannah, and she always has time for a chat.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "A2 Key Reading Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "What does Hannah study?", options: ["medicine", "English", "teaching"], answer: 0 },
          { q: "What do people sometimes think about Hannah?", options: ["She is shy.", "She is funny.", "She is serious."], answer: 2 },
          { q: "What does Hannah do when the writer makes a mistake?", options: ["She laughs.", "She says the right word.", "She writes it down."], answer: 1 },
          { q: "What is Hannah doing this month?", options: ["teaching children at a library", "working in a hospital", "going on a trip"], answer: 0 },
          { q: "Why isn't Hannah coming to the club on Fridays?", options: ["She is teaching at a library.", "She is studying for her exams.", "She is on a trip to Bakewell."], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the text again. Write TRUE if the sentence agrees with the text, or FALSE if it does not.",
        items: [
          { q: "Hannah comes from London.", answer: "FALSE" },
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
          "Hannah lives with her [[aunt]] in Camden.",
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
      ["Present simple: facts and states", "She comes from Liverpool", "Things that are true for a long time. State verbs (like, love, know, want) usually stay in the present simple."],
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
    context: "You will hear Mia, a student in London, showing her classmate Tom some photos on her phone.",
    speakers: {
      Mia: "female, university student, cheerful",
      Tom: "male, British, exchange student, friendly",
    },
    script: [
      ["Tom", "Hi, Mia. What are you looking at?"],
      ["Mia", "Photos from my grandmother's birthday party last weekend. Do you want to see?"],
      ["Tom", "Sure. Who's this man with the curly hair?"],
      ["Mia", "That's my uncle Frank. He lives in Brighton, and he works as a chef. He's really outgoing. He talks to everyone!"],
      ["Tom", "And the girl next to him? She's wearing a yellow dress."],
      ["Mia", "That's my cousin Jade. She's fifteen. She's quite shy, but she's very clever. She plays the piano every evening."],
      ["Tom", "Is she playing the piano in this photo?"],
      ["Mia", "Yes! She's playing a song for my grandmother. Grandma loves music."],
      ["Tom", "Your grandmother looks very happy."],
      ["Mia", "She is. She's eighty this year, but she still walks to the market every morning."],
      ["Tom", "Wow. And who's this? He's holding a camera."],
      ["Mia", "That's my brother Adam. He usually works in an office, but this month he's taking photos for a travel magazine. He's in Snowdonia at the moment."],
      ["Tom", "Lucky him! Is he like you?"],
      ["Mia", "Not really. I'm very talkative, but he's calm and quiet. He's a great listener, though."],
      ["Tom", "Your family sounds lovely."],
      ["Mia", "Thanks. Next year, you can come to the party with us!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "A2 Key Listening Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "What are the photos from?", options: ["a school trip", "a birthday party", "a wedding"], answer: 1 },
          { q: "What is Uncle Frank like?", options: ["shy", "outgoing", "quiet"], answer: 1 },
          { q: "Who is wearing a yellow dress?", options: ["Jade", "Mia's grandmother", "Mia"], answer: 0 },
          { q: "Where is Adam at the moment?", options: ["in his office", "in Brighton", "in Snowdonia"], answer: 2 },
          { q: "How is Adam different from Mia?", options: ["He talks more than her.", "He is shy and clever.", "He is calm and quiet."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "A2 Key Listening Part 2: Gap fill",
        instruction: "You will hear the recording again. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        items: [
          "Uncle Frank's job: [[chef]]",
          "Jade's age: [[15|fifteen]]",
          "Jade plays the [[piano]] every evening.",
          "Grandmother's age this year: [[80|eighty]]",
          "Adam this month: taking photos for a travel [[magazine]]",
        ],
      },
    ],
  },

  pron: {
    title: "Word stress in adjectives",
    explain: [
      "In a word with two or more syllables, one syllable is strong: it is longer and louder. The other syllables are short and quiet.",
      "Many adjectives have the stress on the first syllable: FUN-ny, PA-tient, CLE-ver, QUI-et, FRIEND-ly, CON-fi-dent, TALK-a-tive.",
      "Some have the stress later: po-LITE, out-GO-ing, hard-WORK-ing. Nationality adjectives with -ese are stressed on -ese: Chi-NESE, Ja-pa-NESE.",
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
          { q: "Japanese", options: ["JA-pa-nese", "ja-PA-nese", "ja-pa-NESE"], answer: 2 },
          { q: "hard-working", options: ["HARD-work-ing", "hard-WORK-ing", "hard-work-ING"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    exam: "A2 Key",
    part1: [
      "What's your name? How old are you?",
      "Where do you live?",
      "Who is your best friend?",
      "What does your best friend look like?",
      "Tell me about something you do with your best friend.",
    ],
    pictures: [
      "A: two friends playing football in a park",
      "B: two friends watching a film at home",
      "C: two friends cooking together in a kitchen",
      "D: two friends going shopping in town",
      "E: two friends studying together in a library",
    ],
    collab: {
      task: "Here are some things that friends often do together.",
      question: "Do you like doing these things with your friends? Say why or why not.",
      prompts: ["playing football", "watching films", "cooking", "shopping", "studying"],
      decide: "Which of these things do you like doing best with your friends? Why?",
    },
    model: {
      band: "A2 Key: a strong answer (Grade A)",
      text: "A: Do you like playing football with your friends?\nB: Yes, I do. It's fun, and it's good exercise. What about you?\nA: Not really. I'm not very good at sport. I prefer watching films at home, because we can talk and eat popcorn.\nB: Me too! And I love cooking with my friends. Do you?\nA: Yes, but my food isn't very good! I like shopping in town, though.\nB: I don't like shopping. It's boring. Studying together is useful, because we help each other.\nA: That's true.",
    },
    part4: ["Do you prefer to have a lot of friends or a few close friends? Why?", "What makes a good friend?"],
    phrases: [
      "Do you like …?",
      "Yes, I do. It's …",
      "Not really. I prefer …, because …",
      "Me too! / Me neither.",
      "What about you?",
      "That's true.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · A2 Key Part 6 (message)",
        task: 2,
        prompt: "You have a new English-speaking friend at your club, Sam. Write a message to Sam.\n\nIn your message:\n• say what you look like\n• say what you usually do after school or work\n• say what you are doing these days",
        notes: ["looks", "after school", "these days"],
        target: "Write 25 words or more.",
        plan: [
          {
            role: "Point 1",
            idea: "Your looks",
            develop: ["I'm quite short, and I have …"],
          },
          {
            role: "Point 2",
            idea: "Present simple for habits",
            develop: ["After school, I usually …"],
          },
          {
            role: "Point 3",
            idea: "Present continuous for now",
            develop: ["These days, I'm learning …"],
          },
        ],
        model: "Hi Sam,\n\nI'm quite short, and I have long straight hair. After school, I usually help my mum in her shop. These days, I'm learning the guitar, and I'm practising every evening.\n\nNora",
        trap: "Write about all three points. Use the present simple for habits and the present continuous for now.",
      },
      {
        label: "Writing 2 · A2 Key Part 7 (picture story)",
        task: 2,
        prompt: "Look at the three pictures. Write the story shown in the pictures.\n\nPicture 1: A girl is sitting alone in a new classroom. She looks shy.\n\nPicture 2: A boy with curly hair says hello and shows her his book.\n\nPicture 3: The two of them are laughing together in the playground.",
        target: "Write 35 words or more.",
        plan: [
          {
            role: "Picture 1",
            idea: "Who, where, how she feels",
            develop: ["It was Emma's first day at a new school. She was …"],
          },
          {
            role: "Picture 2",
            idea: "What happened",
            develop: ["Then a boy with … said hello."],
          },
          {
            role: "Picture 3",
            idea: "How it ended",
            develop: ["At lunchtime, they …"],
          },
        ],
        model: "It was Emma's first day at a new school. She sat alone, and she felt shy. Then a boy with curly hair said hello and showed her his book. At lunchtime, they played together in the playground and laughed a lot. Now they are best friends.",
      },
    ],
  },

  study: {
    grammar: [
      ["present simple + every …", "She gets up at half past five every morning", "a habit or routine"],
      ["present simple: a state", "She comes from Liverpool", "a fact that is true for a long time"],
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

  vnTip: "Khi trả lời câu hỏi Speaking Part 1 (A2 Key), đừng chỉ nói \"Yes\" hay \"No\". Hãy thêm một lý do với \"because\": \"Yes, I do, because …\". Mỗi ngày tập trả lời 3 câu hỏi như vậy về bạn bè và gia đình.",
};
