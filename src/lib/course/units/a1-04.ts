/** A1 Unit 4, "My home". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A1_04: CourseUnit = {
  level: "A1",
  no: 4,
  code: "A1-04",
  title: "My home",
  theme: "Home",
  topic: "places",
  ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message",
  goals: [
    "name the rooms and furniture in a home",
    "use there is and there are in sentences, negatives and questions",
    "say where things are with in, on, under and next to",
    "read a flat advert and find information",
    "say the final sounds /t/, /d/ and /k/ clearly",
    "describe your room and write a short advert",
  ],

  warmup: {
    intro: "Close your eyes and think of your home. Then answer with a partner.",
    questions: [
      "Is your home a house or a flat?",
      "What is your favourite room?",
      "What is in your bedroom?",
    ],
  },

  reading: {
    title: "Flat for rent in Camden",
    lead: "Read this advert for a small flat in London.",
    paras: [
      "Are you a student or a young worker? This bright, clean flat is on the fifth floor of a building in Camden. There's a lift, and there's a small supermarket next to the building.",
      "There are two bedrooms. In the big bedroom, there's a double bed and a big cupboard. In the small bedroom, there's a bed and a desk. The desk is under the window.",
      "The living room is next to the kitchen. There's a sofa, a TV and a small table. In the kitchen, there's a fridge and a cooker, but there isn't a microwave.",
      "There's one bathroom with a shower. There isn't a bath. There's a washing machine on the balcony, and there are some plants on the balcony, too.",
      "Please call Ms Marshall. Visits on Saturday and Sunday only.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "A2 Key style: Reading Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "The flat is on the ___ floor.", options: ["third", "fifth", "tenth"], answer: 1 },
          { q: "What is next to the building?", options: ["a supermarket", "a school", "a park"], answer: 0 },
          { q: "Where is the washing machine?", options: ["in the kitchen", "in the bathroom", "on the balcony"], answer: 2 },
          { q: "How many bedrooms are there?", options: ["one", "three", "two"], answer: 2 },
          { q: "What is there in the small bedroom?", options: ["a double bed", "a bed and a desk", "a sofa and a TV"], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the advert again. Write TRUE or FALSE.",
        items: [
          { q: "There is a lift in the building.", answer: "TRUE" },
          { q: "The living room is next to the bathroom.", answer: "FALSE" },
          { q: "In the small bedroom, the desk is under the window.", answer: "TRUE" },
          { q: "There is a microwave in the kitchen.", answer: "FALSE" },
          { q: "Visits are on Saturday and Sunday only.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete the sentences. Write ONE WORD from the text for each answer.",
        items: [
          "In the big bedroom, there's a double bed and a big [[cupboard]].",
          "The living room is next to the [[kitchen]].",
          "In the bathroom, there's a [[shower]].",
          "There are some [[plants]] on the balcony.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["bedroom", "noun", "a room for sleeping", "My bedroom is small but quiet."],
      ["living room", "noun", "a room for sitting, talking and watching TV", "We watch films in the living room."],
      ["kitchen", "noun", "a room for cooking", "My mum is in the kitchen."],
      ["bathroom", "noun", "a room with a shower or a bath and a toilet", "The bathroom is next to my bedroom."],
      ["balcony", "noun", "a small place outside a flat, with a wall or rail", "There are flowers on our balcony."],
      ["cupboard", "noun", "a piece of furniture with doors, for clothes or other things", "My clothes are in the cupboard."],
      ["sofa", "noun", "a long, soft seat for two or more people", "The cat is on the sofa."],
      ["fridge", "noun", "a cold box for food and drinks", "The milk is in the fridge."],
      ["lamp", "noun", "a small light on a table or desk", "There's a lamp next to my bed."],
      ["next to", "preposition", "very near, at the side of", "The school is next to the park."],
    ],
    vn: "\"cupboard\" đọc là /ˈkʌbəd/, chữ p không đọc. Tiếng Anh-Anh nói \"flat\" (căn hộ) và \"lift\" (thang máy); tiếng Anh-Mỹ nói \"apartment\" và \"elevator\".",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above.",
        items: [
          "We cook in the [[kitchen]].",
          "I sleep in my [[bedroom]].",
          "We watch TV in the [[living room]].",
          "The milk is in the [[fridge]].",
          "My clothes are in the [[cupboard]].",
          "There are some flowers on the [[balcony]].",
        ],
      },
    ],
  },

  grammar: {
    title: "there is / there are; in, on, under, next to",
    notice: "Find these in the text: There's a lift. / There are two bedrooms. / There isn't a bath. / The desk is under the window. Which ones are about one thing? Which one is about two or more things?",
    rules: [
      ["There is ('s) + a / an + one thing", "There's a lift, and there's a small supermarket next to the building.", "Say that something is in a place."],
      ["There are + two or more things", "There are two bedrooms.", "Use are with plurals: there are two chairs, there are some plants."],
      ["Negative: there isn't a … / there aren't any …", "There isn't a bath.", "isn't = is not; aren't = are not"],
      ["Questions: Is there a …? / Are there any …?", "Is there a desk for your books? Yes, there is.", "Short answers: Yes, there is. / No, there isn't. / Yes, there are. / No, there aren't."],
      ["in / on / under / next to", "The desk is under the window.", "in = inside; on = on top of; under = below; next to = very near, at the side"],
    ],
    signals: {
      head: ["Preposition", "Example"],
      rows: [
        ["in", "My clothes are in the cupboard."],
        ["on", "There's a lamp on the desk."],
        ["under", "The desk is under the window."],
        ["next to", "The bathroom is next to my room."],
      ],
    },
    vn: "Người Việt hay dịch \"Trong phòng có một cái giường\" thành \"In my room have a bed\". Đúng là: There's a bed in my room. Dùng there is / there are để nói cái gì CÓ ở đâu; dùng have để nói ai SỞ HỮU cái gì.",
    trap: [
      { wrong: "Have a lift in my building.", right: "There's a lift in my building.", why: "For \"có\" in a place, English uses there is / there are, not have." },
      { wrong: "There is two bedrooms.", right: "There are two bedrooms.", why: "Two or more things: there are." },
      { wrong: "The lamp is in the desk.", right: "The lamp is on the desk.", why: "on = on top of something; in = inside a box, a cupboard or a room." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct words",
        instruction: "Choose the best answer.",
        items: [
          { q: "___ a lamp on my desk.", options: ["There's", "There are"], answer: 0 },
          { q: "___ two chairs in the kitchen.", options: ["There is", "There are"], answer: 1 },
          { q: "___ a TV in your room?", options: ["Is there", "Are there"], answer: 0 },
          { q: "___ any shops near your flat?", options: ["Is there", "Are there"], answer: 1 },
          { q: "There ___ a bath, but there's a shower.", options: ["isn't", "aren't"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. in, on, under or next to?",
        instruction: "Look at the advert and the listening. Write in, on, under or next to.",
        items: [
          "In Mia's room, the bed is [[next to]] the door.",
          "Mia's desk is [[under]] the window.",
          "The lamp is [[on]] Mia's desk.",
          "Mia's clothes are [[in]] the cupboard.",
          "In the flat in Camden, the washing machine is [[on]] the balcony.",
        ],
      },
      {
        kind: "gaps",
        title: "C. Questions and short answers",
        instruction: "Complete with one word.",
        items: [
          "[[Is]] there a lift in your building? – Yes, there is.",
          "Are there any chairs in the kitchen? – No, there [[aren't]].",
          "Is there a TV in your room? – No, there [[isn't]].",
          "[[Are]] there two bathrooms? – No, there's only one.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "Have a big bed in my room.", answer: "There's a big bed in my room." },
          { q: "There is two windows in the living room.", answer: "There are two windows in the living room." },
          { q: "My books are in the table.", answer: "My books are on the table." },
        ],
      },
    ],
  },

  listening: {
    title: "My new room",
    context: "You will hear a phone call. Mia is a university student. She is in her new room in a shared house in London. She talks to her mum.",
    speakers: {
      Mum: "female, mother in her fifties, warm, a little lower voice",
      Mia: "female, university student, young and happy",
    },
    script: [
      ["Mum", "Hi, Mia! How's your new room?"],
      ["Mia", "Hi, Mum! It's great. It's small, but it's really nice."],
      ["Mum", "Is there a bed?"],
      ["Mia", "Yes, of course! The bed is next to the door, and there's a big window."],
      ["Mum", "Is there a desk for your books?"],
      ["Mia", "Yes, there is. The desk is under the window, and there's a lamp on the desk."],
      ["Mum", "Good. Are there any cupboards?"],
      ["Mia", "There's one cupboard. It's white. My clothes are in the cupboard now."],
      ["Mum", "And where's the bathroom?"],
      ["Mia", "It's next to my room. It's small, but it's clean."],
      ["Mum", "Is there a kitchen?"],
      ["Mia", "Yes, there is, but it's for six students! There are two fridges and one big table."],
      ["Mum", "Six students! Are they nice?"],
      ["Mia", "Yes, they are. They're very friendly."],
      ["Mum", "Is there a TV in your room?"],
      ["Mia", "No, there isn't. But there's wifi, so it's OK. Oh, and Mum, your photo is on my desk!"],
      ["Mum", "That's lovely. Call me tomorrow, OK?"],
      ["Mia", "OK. Bye, Mum!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "A2 Key style: Listening Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Mia's new room is ___.", options: ["big and nice", "small but nice", "small and dirty"], answer: 1 },
          { q: "Where is the bathroom?", options: ["next to Mia's room", "in the kitchen", "under the window"], answer: 0 },
          { q: "Is there a TV in Mia's room?", options: ["Yes, there is.", "Yes, it's on the desk.", "No, there isn't."], answer: 2 },
          { q: "Who is Mia talking to?", options: ["her mum", "her friend", "a student"], answer: 0 },
          { q: "What does Mia say about the other students?", options: ["They're very friendly.", "They're noisy.", "They aren't at home."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "A2 Key style: Listening Part 2 (gap fill)",
        instruction: "You will hear the recording again. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        items: [
          "Bed: next to the [[door]]",
          "Desk: under the [[window]]",
          "Cupboard: one, [[white]]",
          "Kitchen: for [[6|six]] students",
          "In the kitchen: two [[fridges]] and one big table",
        ],
      },
    ],
  },

  pron: {
    title: "Final consonants /t/, /d/ and /k/",
    explain: [
      "Many English words end in /t/, /d/ or /k/: flat, bed, desk. Say the last sound clearly. Without it, flat sounds like \"fla\" and bed sounds like \"be\".",
      "For /t/ and /k/, stop the air at the end: flat, white, desk, sink. For /d/, your voice is on, so the vowel before it is a little longer: bed, red, cupboard.",
    ],
    drill: [
      "/t/: flat, white, light, eight",
      "/d/: bed, red, good, cupboard",
      "/k/: desk, sink, book, black",
      "There's a white light in the flat.",
      "There's a red bed in my room.",
      "My book is on the black desk.",
      "The bed is next to the cupboard.",
    ],
    vn: "Tiếng Việt có âm cuối t, c nhưng không có âm cuối /d/, nên \"bed\" hay bị đọc thành \"bét\" hoặc \"be\". Với /d/, hãy giữ cổ họng rung và kéo dài nguyên âm một chút. Với /t/ và /k/, đừng bỏ âm cuối.",
    practice: [
      {
        kind: "choice",
        title: "What is the last sound?",
        instruction: "Say each word aloud. Choose the last sound.",
        items: [
          { q: "flat", options: ["/t/", "/d/", "/k/"], answer: 0 },
          { q: "desk", options: ["/t/", "/d/", "/k/"], answer: 2 },
          { q: "bed", options: ["/t/", "/d/", "/k/"], answer: 1 },
          { q: "cupboard", options: ["/t/", "/d/", "/k/"], answer: 1 },
          { q: "white", options: ["/t/", "/d/", "/k/"], answer: 0 },
          { q: "sink", options: ["/t/", "/d/", "/k/"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    exam: "A2 Key",
    practice: "Practice in the format of the Cambridge A2 Key Speaking test, at A1 level",
    part1: ["What's your name?", "Is your home a house or a flat?", "How many rooms are there in your home?", "What's in your bedroom?"],
    pictures: ["A: a bedroom", "B: a kitchen", "C: a living room", "D: a balcony", "E: a garden"],
    collab: {
      task: "Here are some places in a home.",
      question: "Do you like these places? Say why or why not.",
      prompts: ["a bedroom", "a kitchen", "a living room", "a balcony", "a garden"],
      decide: "Which is the best place for studying?",
    },
    model: {
      band: "A1: a strong answer",
      text: "A: Do you like your bedroom?\nB: Yes, I do. It's small, but it's quiet. What about you?\nA: I like my bedroom too. There's a big window. Do you like the kitchen?\nB: No, I don't. I can't cook! I like the living room. There's a big sofa.\nA: A garden is nice, but there isn't a garden in my flat.\nB: There's a balcony in my home. There are some plants on it.\nA: I think the bedroom is the best place for studying. It's quiet.\nB: Yes, I agree.",
    },
    part4: ["Is a flat or a house better for a family?", "Are homes in your town big or small?"],
    phrases: [
      "Do you like your …?",
      "It's small, but it's …",
      "There's a … in my home.",
      "There isn't a …",
      "I think … is the best place for …",
      "Yes, I agree.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · A room advert",
        task: 2,
        prompt:
          "Your family has a small room for a student. Write an advert for a student website. Say where the room is, what furniture there is and what is near the house.",
        target: "30–50 words",
        plan: [
          { role: "Title", idea: "What and where", develop: ["Room for a student in Islington"] },
          { role: "The room", idea: "Size, floor and furniture", develop: ["This is a small, quiet room on the …", "There's a bed, … and …"] },
          { role: "Near the room", idea: "Bathroom, shops, cafés", develop: ["There's a bathroom next to the room.", "There are two cafés near the house."] },
          { role: "Contact", idea: "Who to call", develop: ["Call Mrs … after 6 p.m."] },
        ],
        model:
          "Room for a student in Islington\n\nThis is a small, quiet room on the third floor. There's a bed, a desk and a big cupboard. There's a bathroom next to the room, and there are two cafés near the house. Call Mrs Hazel after 6 p.m.",
        trap: "Use there are with two or more things: there are two cafés, not there is two cafés.",
      },
      {
        label: "Writing 2 · A2 Key style Part 6 (message)",
        task: 2,
        prompt:
          "Your friend Ben, from Canada, writes: \"What's your bedroom like?\" Write a message to Ben.\n\nIn your message:\n• say what is in your room\n• say where things are\n• ask Ben a question",
        notes: ["what is in it", "where things are", "a question"],
        target: "Write 25 words or more.",
        plan: [
          { role: "Hello", idea: "Start the message", develop: ["Hi Ben,"] },
          { role: "My room", idea: "Two or three things and where they are", develop: ["There's a bed next to …", "My books are on …"] },
          { role: "End", idea: "Ask a question and sign off", develop: ["What's your room like?", "your name"] },
        ],
        model:
          "Hi Ben,\n\nMy bedroom is small, but it's nice. There's a bed next to the door and a desk under the window. My books are on the desk, and my clothes are in a white cupboard. What's your room like?\n\nMax",
        trap: "Things on a table or a desk are on it, not in it: on the desk, in the cupboard.",
      },
    ],
  },

  study: {
    grammar: [
      ["There's + one thing", "There's a lift", "Say that something is in a place."],
      ["There are + two or more", "There are two bedrooms.", "Use are with plurals."],
      ["There isn't a …", "There isn't a bath.", "the negative of there is"],
      ["under / next to", "The desk is under the window.", "Say where things are."],
    ],
    vocab: [
      ["cupboard", "furniture with doors for clothes and other things"],
      ["sofa", "a long, soft seat"],
      ["fridge", "a cold box for food and drinks"],
      ["balcony", "a small place outside a flat"],
      ["lamp", "a small light on a table or desk"],
      ["next to", "very near, at the side of"],
    ],
    phrases: [
      "on the fifth floor",
      "a double bed",
      "next to the building",
      "the living room",
      "a washing machine",
      "a lamp on the desk",
      "in the cupboard",
      "Is there a TV in your room?",
    ],
    sentences: ["There are two bedrooms.", "There isn't a bath.", "It's small, but it's clean."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "[[There are]] three chairs in the kitchen.",
        "[[Is]] there a lift in your building? – Yes, there is.",
        "My shoes are [[under]] the bed.",
        "We sit on the [[sofa]] and watch TV.",
        "There [[isn't]] a bath, but there's a shower.",
        "The bathroom is [[next]] to the kitchen.",
      ],
    },
  ],

  vnTip: "Vẽ sơ đồ căn phòng của bạn, rồi viết 5 câu với there is / there are và in, on, under, next to. Đọc to từng câu và nhớ nói rõ âm cuối /t/, /d/, /k/: flat, bed, desk.",
};
