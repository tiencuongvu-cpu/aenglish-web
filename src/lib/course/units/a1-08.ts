/** A1 Unit 8, "In town". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A1_08: CourseUnit = {
  level: "A1",
  no: 8,
  code: "A1-08",
  title: "In town",
  theme: "Places and directions",
  topic: "places",
  ielts: "Foundation for A2 Key: Reading Part 3 and Listening Parts 2–3 at A1 level; Speaking: an interview and a short discussion; Writing: a short message",
  goals: [
    "read a guest house note and follow the directions in it",
    "use imperatives and Don't to give directions and instructions",
    "use next to, between, opposite, in front of and behind",
    "understand directions in a short conversation",
    "say -st and -ts at the end of words clearly",
    "give directions to a place you like and write a message with directions",
  ],

  warmup: {
    intro: "Work with a partner. Think about the street where you live.",
    questions: [
      "What places are there near your home?",
      "Is there a market or a supermarket near you?",
      "How do you go from your home to school or work?",
    ],
  },

  reading: {
    title: "Welcome to Rose Garden Guest House",
    lead: "Mrs Quinn has a small guest house in Bath. She gives this note to all her guests.",
    paras: [
      "Welcome to Rose Garden Guest House! Our guest house is on Park Street, between a bakery and a small bank. Here is some information about places near us.",
      "The market: Go out of the guest house and turn left. Go straight on to the traffic lights. The market is on your right, opposite the post office. It opens at six in the morning.",
      "The beach: Take the yellow bus at the bus stop in front of the bank. Get off at the last stop. The bus takes about twenty minutes.",
      "Restaurants: There are a lot of good restaurants on River Street. Turn right and take the first street on the left. Try the fish and chips at Nan's Kitchen!",
      "Please don't park your bike on the pavement. Park it behind the guest house. And don't forget your key! Enjoy your stay.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "A2 Key style: Reading Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Where is the guest house?", options: ["next to the market", "between a bakery and a bank", "opposite the post office"], answer: 1 },
          { q: "How do you get to the market?", options: ["Turn left, then go straight on to the traffic lights.", "Take the yellow bus.", "Turn right and take the first street on the left."], answer: 0 },
          { q: "Where is the bus stop?", options: ["behind the guest house", "next to the market", "in front of the bank"], answer: 2 },
          { q: "Where can guests park their bikes?", options: ["on the pavement", "behind the guest house", "in front of the bakery"], answer: 1 },
          { q: "How long does the bus to the beach take?", options: ["about ten minutes", "about twenty minutes", "about an hour"], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the note again. Write TRUE or FALSE.",
        items: [
          { q: "The market is opposite the post office.", answer: "TRUE" },
          { q: "The market opens at eight in the morning.", answer: "FALSE" },
          { q: "The bus to the beach takes about twenty minutes.", answer: "TRUE" },
          { q: "The restaurants are on Park Street.", answer: "FALSE" },
          { q: "Guests can park on the pavement.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Find the words",
        instruction: "Complete the sentences. Write ONE OR TWO WORDS from the note for each answer.",
        items: [
          "To go to the market, turn left and go straight on to the [[traffic lights]].",
          "Get off the yellow bus at the [[last]] stop.",
          "Mrs Quinn says: try the [[fish and chips]] at Nan's Kitchen.",
          "Don't forget your [[key]]!",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["bakery", "noun", "a shop that makes and sells bread and cakes", "I buy bread at the bakery every morning."],
      ["bank", "noun", "a place where you keep or change money", "The bank opens at eight o'clock."],
      ["market", "noun", "a place with a lot of small shops or stalls, often outside", "We buy fruit and vegetables at the market."],
      ["post office", "noun", "a place where you send letters and parcels", "The post office is next to my school."],
      ["bus stop", "noun", "the place where a bus stops for people", "Wait for me at the bus stop."],
      ["traffic lights", "noun", "red, yellow and green lights on the road", "Stop at the traffic lights when they are red."],
      ["turn left / turn right", "phrase", "go to the left / go to the right", "Turn right at the bank."],
      ["go straight on", "phrase", "go forward; don't turn", "Go straight on for two hundred metres."],
      ["opposite", "preposition", "on the other side of the road from", "My house is opposite a school."],
      ["between", "preposition", "in the middle of two things", "The café is between the bank and the bookshop."],
    ],
    vn: "\"opposite\" không đi với \"of\": nói \"opposite the bank\", không nói \"opposite of the bank\". \"between\" đi với \"and\": between the bank and the café.",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above.",
        items: [
          "I want to send a letter. Where is the [[post office]]?",
          "Wait at the [[bus stop]] for the number 9 bus.",
          "We buy bread and cakes at the [[bakery]].",
          "Don't turn left or right. Go [[straight on]].",
          "The café is [[between]] the bank and the school.",
          "My house is [[opposite]] the park, on the other side of the road.",
        ],
      },
    ],
  },

  grammar: {
    title: "Imperatives; prepositions of place",
    notice: "Find these sentences in the text. Which ones tell people what to do? Which ones say where a place is? Go straight on to the traffic lights. / Please don't park your bike on the pavement. / The market is on your right, opposite the post office. / Park it behind the guest house.",
    rules: [
      ["Imperative: verb, with no subject", "Go straight on to the traffic lights.", "Give directions, instructions and advice. Don't put you before the verb."],
      ["Don't + verb", "Don't forget your key!", "Tell people not to do something."],
      ["Please + imperative", "Please don't park your bike on the pavement.", "Please makes it polite."],
      ["next to / between … and … / opposite", "between a bakery and a small bank", "Say where a place is in a street."],
      ["in front of / behind / on your left / on your right", "Park it behind the guest house.", "More ways to say where something is."],
    ],
    signals: {
      head: ["Directions", "Meaning"],
      rows: [
        ["go straight on", "go forward; don't turn"],
        ["turn left / turn right", "go to the left / right"],
        ["take the first street on the left", "the first road you see on the left"],
        ["go past the bank", "walk by the bank and don't stop"],
        ["cross the road", "go to the other side"],
        ["it's on your left / right", "look left / right: it's there"],
      ],
    },
    vn: "Người Việt hay nói \"No park here\" hoặc \"You no turn left\". Câu mệnh lệnh phủ định luôn là \"Don't + động từ\": Don't park here. Câu mệnh lệnh không cần chủ ngữ \"you\".",
    trap: [
      { wrong: "No park your bike here.", right: "Don't park your bike here.", why: "Make a negative imperative with Don't + verb." },
      { wrong: "The bank is opposite of the market.", right: "The bank is opposite the market.", why: "Don't use of after opposite." },
      { wrong: "The café is between the bank with the school.", right: "The café is between the bank and the school.", why: "We say between … and …" },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "___ left at the bank.", options: ["Turning", "Turn"], answer: 1 },
          { q: "___ your bag on the bus!", options: ["Don't forget", "No forget"], answer: 0 },
          { q: "The school is ___ the park.", options: ["opposite", "opposite of"], answer: 0 },
          { q: "The bank is between the café ___ the bakery.", options: ["with", "and"], answer: 1 },
          { q: "Please ___ quiet in the library.", options: ["be", "are"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Read the street plan",
        instruction:
          "Read about Park Road. One side of the road, from left to right: bank, café, bakery. The other side, from left to right: school, park, cinema. The school is across the road from the bank, the park is across the road from the café, and the cinema is across the road from the bakery. Write next to, between or opposite.",
        items: [
          "The café is [[between]] the bank and the bakery.",
          "The park is [[opposite]] the café.",
          "The bakery is [[next to]] the café.",
          "The school is [[opposite]] the bank.",
          "The park is [[between]] the school and the cinema.",
        ],
      },
      {
        kind: "gaps",
        title: "C. Complete the directions",
        instruction: "Use these words: straight, cross, past, take.",
        items: [
          "Go [[straight]] on to the traffic lights.",
          "[[Cross]] the road at the traffic lights.",
          "Walk [[past]] the bank and the café.",
          "[[Take]] the first street on the left.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "You no turn right here.", answer: "Don't turn right here." },
          { q: "The post office is opposite of the bank.", answer: "The post office is opposite the bank." },
          { q: "Please to wait at the bus stop.", answer: "Please wait at the bus stop." },
        ],
      },
    ],
  },

  listening: {
    title: "Excuse me, where's the post office?",
    context: "You will hear Emma, a visitor, asking Adam, a young man in the street, for directions.",
    speakers: {
      Emma: "female, British, visitor, polite",
      Adam: "male, young local man, friendly and clear",
    },
    script: [
      ["Emma", "Excuse me. Is there a post office near here?"],
      ["Adam", "Yes, there is. It's near the river."],
      ["Emma", "How do I get there?"],
      ["Adam", "Go straight on to the bridge. Don't cross the bridge. Turn right and walk along the river."],
      ["Emma", "OK. Turn right at the bridge."],
      ["Adam", "That's right. The post office is the second building on your left. It's next to a school."],
      ["Emma", "Sorry, next to what?"],
      ["Adam", "A school. And it's opposite a small park."],
      ["Emma", "Great. Is it far?"],
      ["Adam", "No, it isn't. It's about ten minutes on foot."],
      ["Emma", "And what time does it close?"],
      ["Adam", "At five o'clock, I think. It's half past four now, so walk quickly!"],
      ["Emma", "Oh no! Thank you. One more question. Is there a good café near the post office?"],
      ["Adam", "Yes. There's a lovely café behind the park. Try the coconut coffee there. It's delicious."],
      ["Emma", "Coconut coffee? I love coconut! Thanks a lot."],
      ["Adam", "You're welcome. Enjoy your day!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "A2 Key style: Listening Part 3 (multiple choice)",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "What does Emma want to find?", options: ["a bank", "a post office", "a school"], answer: 1 },
          { q: "What does Adam say about the bridge?", options: ["Don't cross it.", "Cross it and turn left.", "The post office is on it."], answer: 0 },
          { q: "Where is the café?", options: ["next to the school", "opposite the post office", "behind the park"], answer: 2 },
          { q: "Is the post office far?", options: ["Yes, it's an hour by bus.", "No, it's about ten minutes on foot.", "No, it's on the bridge."], answer: 1 },
          { q: "What time is it now?", options: ["half past four", "five o'clock", "half past five"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "A2 Key style: Listening Part 2 (gap fill)",
        instruction: "You will hear the recording again. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        items: [
          "Go straight on to the [[bridge]].",
          "Turn [[right]] and walk along the river.",
          "The post office is next to a [[school]].",
          "It closes at [[five|5]] o'clock.",
          "At the café, try the [[coconut]] coffee.",
        ],
      },
    ],
  },

  pron: {
    title: "Final consonant clusters: -st and -ts",
    explain: [
      "Many English words end in two consonants: -st in first, last, post and next, and -ts in lights, streets, it's and that's.",
      "Say both sounds. Don't stop after the vowel: \"firs\" and \"ligh\" are wrong. For -ts, say /t/ and /s/ together, like the end of cats.",
    ],
    drill: [
      "first, last, post, next",
      "lights, streets, it's, that's",
      "Take the first street on the left.",
      "Turn left at the traffic lights.",
      "Get off at the last stop.",
      "The post office is next to the bank.",
      "It's opposite the market.",
    ],
    vn: "Tiếng Việt không có hai phụ âm đứng cuối từ, nên người Việt hay nói \"firs\" hoặc \"ligh\". Hãy nói chậm, đủ cả hai âm: /st/ trong first, /ts/ trong lights, rồi nói nhanh dần.",
    practice: [
      {
        kind: "gaps",
        title: "-st or -ts?",
        instruction: "Complete the words with st or ts. Then say the sentences aloud.",
        items: [
          "Take the fir[[st]] street on the right.",
          "Turn left at the traffic ligh[[ts]].",
          "Get off at the la[[st]] stop.",
          "The po[[st]] office is opposite the bank.",
          "There are two marke[[ts]] in our town.",
          "There are a lot of cafés on these stree[[ts]].",
        ],
      },
    ],
  },

  speaking: {
    exam: "A2 Key",
    practice: "Practice in the format of the Cambridge A2 Key Speaking test, at A1 level",
    part1: ["What's your name?", "Where do you live?", "Is your home near the town centre?", "How do you go to school or work?"],
    pictures: ["A: a market", "B: a park", "C: a beach", "D: a café", "E: a cinema"],
    collab: {
      task: "Here are some places in a town.",
      question: "Do you like going to these places? Say why or why not.",
      prompts: ["a market", "a park", "a beach", "a café", "a cinema"],
      decide: "Which place is the best for a visitor?",
    },
    model: {
      band: "A1: a strong answer",
      text: "A: Do you like going to the market?\nB: Yes, I do. The food is cheap and good. What about you?\nA: I don't like markets. They're very busy. I like the park.\nB: Me too. There's a nice park near my home.\nA: I love the beach in summer!\nB: Cafés are good when it's rainy. And the cinema?\nA: It's OK, but it's expensive.\nB: I think the beach is the best place for a visitor.\nA: Yes, I agree.",
    },
    part4: ["What is your favourite place in your town? Why?", "What can visitors do in your town?"],
    phrases: [
      "Do you like going to …?",
      "The food is cheap and good.",
      "They're very busy.",
      "There's a nice … near my home.",
      "It's OK, but it's expensive.",
      "I think … is the best place for a visitor.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · A2 Key style Part 6 (message)",
        task: 2,
        prompt:
          "Your classmate Finn wants to visit you. He comes by bus. Write a message to Finn.\n\nIn your message:\n• say where to get off the bus\n• give directions from the bus stop to your home\n• say what time to come",
        notes: ["bus stop", "directions", "time"],
        target: "Write 25 words or more.",
        plan: [
          { role: "Start", idea: "Where to get off the bus", develop: ["Get off the bus at …"] },
          { role: "Directions", idea: "Two or three steps", develop: ["Go straight on to …", "Turn left / right at …", "Take the first street on the …"] },
          { role: "Your home", idea: "Where your house is", develop: ["next to …, between … and …, opposite …"] },
          { role: "Close", idea: "A time; your name", develop: ["See you at …!"] },
        ],
        model:
          "Hi Finn,\n\nGet off the bus at the bus stop opposite the bank. Go straight on to the traffic lights and turn left. Take the first street on the right. My house is number 12, between a bakery and a pharmacy. See you at three!\n\nZoe",
        trap: "Directions use the imperative: Turn left. Go straight on. For a negative, write Don't turn left, not \"No turn left\".",
      },
      {
        label: "Writing 2 · A note for a visitor",
        task: 2,
        prompt:
          "A visitor is staying at your home. Write a note about two or three places near your home. Say where they are, and give one piece of advice with Don't.",
        target: "30–50 words",
        plan: [
          { role: "Welcome", idea: "Say welcome", develop: ["Welcome!"] },
          { role: "Places", idea: "Two or three places and where they are", develop: ["There is a … next to …", "The … is opposite …"] },
          { role: "Advice", idea: "One thing not to do", develop: ["Don't …, because …"] },
          { role: "Close", idea: "A friendly ending", develop: ["Enjoy your stay!"] },
        ],
        model:
          "Welcome! There is a small market next to our building. It opens at six. The bus stop is opposite the school, in front of a big tree. Don't walk on the road near the school in the morning, because it's very busy. Enjoy your stay!",
      },
    ],
  },

  study: {
    grammar: [
      ["imperative", "Go straight on to the traffic lights.", "directions and instructions: start with the verb"],
      ["Don't + verb", "don't park your bike on the pavement", "tell people not to do something"],
      ["between … and …", "between a bakery and a small bank", "in the middle of two places"],
      ["opposite", "opposite the post office", "on the other side of the road; no of"],
    ],
    vocab: [
      ["bakery", "a shop for bread and cakes"],
      ["post office", "a place where you send letters"],
      ["traffic lights", "red, yellow and green lights on the road"],
      ["go straight on", "go forward; don't turn"],
      ["opposite", "on the other side of the road"],
      ["between", "in the middle of two things"],
    ],
    phrases: ["turn left", "turn right", "go straight on", "on your right", "take the first street on the left", "get off at the last stop", "in front of the bank", "Enjoy your stay!"],
    sentences: ["Go straight on to the traffic lights.", "Get off at the last stop.", "Is there a post office near here?"],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "[[Turn]] left at the traffic lights.",
        "[[Don't|Do not]] park your bike here.",
        "The café is [[between]] the bank and the bakery.",
        "The school is [[opposite]] the park, on the other side of the road.",
        "I send letters at the [[post office]].",
        "Go straight [[on]] to the bridge.",
      ],
    },
  ],

  vnTip: "Vẽ một bản đồ nhỏ từ nhà bạn đến trường, rồi viết chỉ đường bằng tiếng Anh: Go straight on…, Turn left…, It's opposite… Đọc to và nói rõ âm cuối: first, last, lights.",
};
