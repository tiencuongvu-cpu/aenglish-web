/** A2 Unit 7, "My gadgets". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A2_07: CourseUnit = {
  level: "A2",
  no: 7,
  code: "A2-07",
  title: "My gadgets",
  theme: "Technology",
  topic: "science",
  ielts: "A2 Key Reading Part 3 and Listening Parts 2–3; Speaking: interview and a discussion; Writing: a Part 6 message and a Part 7 story",
  goals: [
    "read a class survey report and find numbers and details",
    "use the present perfect with ever and never to talk about experiences",
    "talk about gadgets, apps and things you do online",
    "understand an interview for a school survey",
    "say contractions like I've and she's clearly",
    "write a message about your experiences with technology and a picture story",
  ],

  warmup: {
    intro: "Work with a partner. Look at the gadgets in your bag or your pocket.",
    questions: [
      "How many gadgets have you got? What are they?",
      "Which app do you use most every day?",
      "Can you live without your phone for one day?",
    ],
  },

  reading: {
    title: "Our class tech survey",
    lead: "Students in class 10A at a secondary school in London asked their classmates about their gadgets. Here is their report.",
    paras: [
      "Last month, we did a survey about technology in our class. We asked thirty students ten questions about their phones, computers and apps. Here are the most interesting results.",
      "Everybody in our class has got a smartphone, and most students use it for more than three hours a day. Twenty-six students have used a smartwatch, but only four have got one at home. Eight students have never had their own laptop. They use the computers in the school library or a family computer.",
      "Our next question was \"Have you ever learnt something new from a video app?\" Twenty-eight students said yes. Max has learnt to play the guitar from online videos, and Sarah has taught herself to bake bread. Natalie has never paid for an app, but she has downloaded more than fifty free ones!",
      "Some answers surprised us. Five students have never sent an email, because they always use chat apps. Our teacher was very surprised. \"I've sent thousands of emails!\" she laughed. Almost half of the class have lost a phone at least once, and two students have dropped their phones in a lake! Only three students have ever turned off their phone for a whole day.",
      "So what have we learnt? Gadgets are a big part of our lives, and they help us learn new things. But maybe we should all try one day without our phones. Has anyone in your class ever done that?",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "A2 Key Reading Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "How many students answered the survey?", options: ["ten", "thirty", "twenty-six"], answer: 1 },
          { q: "How do the eight students without a laptop use a computer?", options: ["at school or on a family computer", "at their friends' houses", "at an internet café"], answer: 0 },
          { q: "What has Sarah learnt from online videos?", options: ["to play the guitar", "to make an app", "to bake bread"], answer: 2 },
          { q: "Why have five students never sent an email?", options: ["They haven't got a computer.", "They always use chat apps.", "Their teacher doesn't use email."], answer: 1 },
          { q: "What does the writer suggest at the end?", options: ["buying a new phone", "trying one day without phones", "using more apps"], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the report again. Are the sentences TRUE or FALSE?",
        items: [
          { q: "Every student in the class has got a smartphone.", answer: "TRUE" },
          { q: "Twenty-six students have got a smartwatch at home.", answer: "FALSE" },
          { q: "Natalie has paid for a lot of apps.", answer: "FALSE" },
          { q: "The class teacher has sent a lot of emails.", answer: "TRUE" },
          { q: "Most students have turned off their phone for a whole day.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete the sentences. Write NO MORE THAN TWO WORDS AND/OR A NUMBER from the report for each answer.",
        items: [
          "Most students use their phone for more than [[three hours|3 hours]] a day.",
          "Max has learnt to play the [[guitar]] from online videos.",
          "Natalie has downloaded more than [[fifty|50]] free apps.",
          "Two students have dropped their phones in a [[lake]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["gadget", "noun", "a small machine or electronic device, like a phone or a smartwatch", "My uncle loves new gadgets. He buys one every month."],
      ["survey", "noun", "a set of questions that you ask a lot of people", "Our school did a survey about students' breakfast habits."],
      ["laptop", "noun", "a small computer that you can carry", "I take my laptop to the library to study."],
      ["smartwatch", "noun", "a watch that works like a small computer", "My smartwatch counts my steps every day."],
      ["app", "noun", "a program on a phone or a tablet", "This app helps me learn new English words."],
      ["download", "verb", "copy something from the internet onto your phone or computer", "You can download the timetable from the school website."],
      ["online", "adjective / adverb", "on the internet", "I bought these shoes online."],
      ["turn off", "phrasal verb", "stop a machine or a light from working", "Please turn off your phones before the film starts."],
      ["drop", "verb", "let something fall by accident", "Be careful! Don't drop the eggs."],
      ["charger", "noun", "a thing that puts electricity into a phone or a laptop", "Can I borrow your charger? My phone is almost dead."],
    ],
    vn: "\"turn off\" = tắt, \"turn on\" = bật. Đừng dùng \"open / close\" cho máy móc: nói \"turn on the TV\", không nói \"open the TV\" (lỗi dịch từ \"mở / đóng\" trong tiếng Việt).",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Please [[turn off]] the lights when you leave the room.",
          "I need my [[charger]]. My phone battery is very low.",
          "Be careful with that glass. Don't [[drop]] it!",
          "You can [[download]] this game for free.",
          "We did a [[survey]] about how students travel to school.",
          "My dad works on his [[laptop]] on the bus.",
        ],
      },
    ],
  },

  grammar: {
    title: "Present perfect with ever and never",
    notice: "Find these sentences in the report. Which word comes after have or has? Do we know WHEN these things happened? Twenty-six students have used a smartwatch. / Natalie has never paid for an app. / Have you ever learnt something new from a video app?",
    rules: [
      ["have / has + past participle", "Twenty-six students have used a smartwatch.", "An experience at some time in your life up to now. We don't say when."],
      ["Have you ever + past participle?", "Have you ever learnt something new from a video app?", "ever = at any time in your life. We use it in questions."],
      ["never + past participle", "Eight students have never had their own laptop.", "never = not at any time in your life. Don't use not with never."],
      ["Short answers", "Have you ever made a video call? Yes, I have. / No, I haven't.", "Answer with have / haven't or has / hasn't. Don't repeat the main verb."],
      ["Past simple for the details", "Last week, I ordered a new phone charger.", "When we say WHEN (last week, in 2023, yesterday), we change to the past simple."],
    ],
    signals: {
      head: ["Verb", "Past simple", "Past participle"],
      rows: [
        ["be", "was / were", "been"],
        ["have", "had", "had"],
        ["send", "sent", "sent"],
        ["lose", "lost", "lost"],
        ["learn", "learnt", "learnt"],
        ["take", "took", "taken"],
        ["see", "saw", "seen"],
      ],
    },
    vn: "Tiếng Việt hỏi \"Bạn đã bao giờ… chưa?\", nên người học hay nói \"Did you ever…?\". Hỏi về trải nghiệm trong đời thì dùng \"Have you ever + V3?\". Nhớ dùng V3 (quá khứ phân từ), không dùng V2: \"I have ate\" sai, phải là \"I have eaten\".",
    trap: [
      { wrong: "I have never went to Harrogate.", right: "I have never been to Harrogate.", why: "After have, use the past participle. For experiences of places, use been." },
      { wrong: "Have you ever see a robot?", right: "Have you ever seen a robot?", why: "The present perfect needs the past participle (seen), not the base form." },
      { wrong: "I have lost my phone last year.", right: "I lost my phone last year.", why: "last year is a finished time, so use the past simple." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "Have you ever ___ a robot?", options: ["saw", "seen"], answer: 1 },
          { q: "I ___ never used a smartwatch.", options: ["have", "has"], answer: 0 },
          { q: "My grandmother ___ an email. She doesn't know how.", options: ["has never sent", "has ever sent"], answer: 0 },
          { q: "A: Have you ever lost your phone? B: Yes, I ___.", options: ["did", "have"], answer: 1 },
          { q: "I ___ my phone in a taxi last month.", options: ["have left", "left"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the past participle",
        instruction: "Write the past participle of the verb in brackets.",
        items: [
          "Have you ever (take) [[taken]] a photo with a drone?",
          "I have never (be) [[been]] to Singapore.",
          "She has (write) [[written]] three blogs about her trip.",
          "We have (play) [[played]] this game many times.",
          "Have you ever (buy) [[bought]] clothes online?",
        ],
      },
      {
        kind: "gaps",
        title: "C. ever or never?",
        instruction: "Write ever or never.",
        items: [
          "Have you [[ever]] used a smartwatch?",
          "I have [[never]] made a video. I don't know how.",
          "Has your dad [[ever]] played video games?",
          "My grandfather has [[never]] had a smartphone.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "I have never went to the Isle of Wight.", answer: "I have never been to the Isle of Wight." },
          { q: "Has she ever download this app?", answer: "Has she ever downloaded this app?" },
          { q: "We have bought a new laptop two weeks ago.", answer: "We bought a new laptop two weeks ago." },
        ],
      },
    ],
  },

  listening: {
    title: "A survey about gadgets",
    context: "You will hear Leo, a student, asking his neighbour Mr Ward questions for a school survey. Mr Ward is from Australia and lives in London.",
    speakers: {
      "Leo": "male, teenager, polite",
      "Mr Ward": "male, Australian, in his sixties, cheerful",
    },
    script: [
      ["Leo", "Excuse me, Mr Ward. Have you got five minutes? I'm doing a survey about gadgets for my school project."],
      ["Mr Ward", "Of course, Leo. Go ahead."],
      ["Leo", "First question. How many gadgets have you got?"],
      ["Mr Ward", "Let me think. A phone, a laptop, an e-reader and a camera. So, four."],
      ["Leo", "Have you ever used a smartwatch?"],
      ["Mr Ward", "No, I haven't. I've never wanted one. I've got a normal watch. It was my father's."],
      ["Leo", "OK. Have you ever bought anything online?"],
      ["Mr Ward", "Yes, I have. I've bought lots of books. Last week, I ordered a new phone charger, and it came the next day."],
      ["Leo", "Have you ever made a video call?"],
      ["Mr Ward", "Oh, yes. My daughter lives in Melbourne, so we have a video call every Sunday. My grandson's only two, but he's learnt to wave at the screen!"],
      ["Leo", "That's lovely. Next question: have you ever lost a phone?"],
      ["Mr Ward", "Yes, twice! The first time, I left it in a taxi. The second time, I found it in the fridge!"],
      ["Leo", "In the fridge?"],
      ["Mr Ward", "I know! I was making breakfast, and I put it down next to the milk."],
      ["Leo", "Last question. Which gadget can't you live without?"],
      ["Mr Ward", "My camera. I've taken photos in almost every county in England. I've never been to Northumberland, but I'm going there in March."],
      ["Leo", "Thank you, Mr Ward!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "A2 Key Listening Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Why is Leo asking Mr Ward questions?", options: ["for a school project", "for a newspaper", "for a phone shop"], answer: 0 },
          { q: "Why hasn't Mr Ward got a smartwatch?", options: ["It is too expensive.", "He has never wanted one.", "His old one broke."], answer: 1 },
          { q: "Why does Mr Ward make video calls?", options: ["to talk to his daughter", "to talk to his friends", "for his work"], answer: 0 },
          { q: "Where did Mr Ward find his phone the second time?", options: ["in a taxi", "in the fridge", "in his car"], answer: 1 },
          { q: "Which gadget is the most important to Mr Ward?", options: ["his phone", "his laptop", "his camera"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "A2 Key Listening Part 2: Gap fill",
        instruction: "You will hear the recording again. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        items: [
          "Number of gadgets: [[four|4]]",
          "Last week he ordered a new phone [[charger]]",
          "Video call with his daughter: every [[Sunday]]",
          "Lost his phone twice: once in a taxi, once in the [[fridge]]",
          "Trip to Northumberland: in [[March]]",
        ],
      },
    ],
  },

  pron: {
    title: "Contractions: I've, she's, haven't",
    explain: [
      "In speech, have and has are usually short after a pronoun: I've, you've, we've, they've (with a /v/ sound) and he's, she's, it's (with a /z/ or /s/ sound).",
      "'s can mean is or has. If a past participle comes next, it means has: She's downloaded a new app (= she has). If not, it usually means is: She's at home (= she is).",
      "In negatives, say haven't /ˈhævnt/ and hasn't /ˈhæznt/ as one word.",
    ],
    drill: [
      "I've never used a smartwatch.",
      "She's learnt to play the guitar.",
      "We've sent the survey.",
      "He's never lost his phone.",
      "They've downloaded the app.",
      "I haven't seen that film.",
      "It's been a long day.",
    ],
    vn: "Người Việt hay nuốt mất âm /v/ cuối trong I've, we've, nên câu nghe như \"I never used…\" và sai thì. Hãy giữ rõ /v/: I've /aɪv/, và âm /z/ trong she's /ʃiːz/.",
    practice: [
      {
        kind: "choice",
        title: "is or has?",
        instruction: "Say each sentence aloud. Does 's mean is or has?",
        items: [
          { q: "He's never used a laptop.", options: ["is", "has"], answer: 1 },
          { q: "She's at home.", options: ["is", "has"], answer: 0 },
          { q: "It's my brother's tablet.", options: ["is", "has"], answer: 0 },
          { q: "She's downloaded a new game.", options: ["is", "has"], answer: 1 },
          { q: "He's learning to code.", options: ["is", "has"], answer: 0 },
          { q: "Sarah's taught herself to bake bread.", options: ["is", "has"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    exam: "A2 Key",
    part1: [
      "What's your name? Where do you live?",
      "What gadgets do you use every day?",
      "What apps do you use most? Why?",
      "Have you ever lost your phone? What happened?",
      "Tell me about your favourite gadget.",
    ],
    pictures: ["A: a smartphone", "B: a laptop", "C: a games console", "D: a smartwatch", "E: headphones"],
    collab: {
      task: "Here are some gadgets that people often use.",
      question: "Do you think these gadgets are useful? Say why or why not.",
      prompts: ["a smartphone", "a laptop", "a games console", "a smartwatch", "headphones"],
      decide: "Which of these gadgets is the most useful for a student? Why?",
    },
    model: {
      band: "A2 Key: a strong answer (Grade A)",
      text: "A: Do you think a smartphone is useful?\nB: Yes, very! I've used mine for everything: maps, music and messages. What about you?\nA: Me too. A laptop is useful for homework. I've never done my homework on my phone.\nB: Really? I have! I don't think a games console is useful, but it's fun.\nA: That's true. Have you ever used a smartwatch?\nB: No, I haven't. I think headphones are more useful. I use them on the bus every day.\nA: Good point.",
    },
    part4: [
      "Is it a good idea for young children to have a phone? Why or why not?",
      "Do you think people will use more gadgets in the future?",
    ],
    phrases: ["Do you think … is useful?", "I've used it for …", "I've never …", "Have you ever …?", "No, I haven't.", "Good point."],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · A2 Key Part 6 (message)",
        task: 2,
        prompt: "Your friend Sam wants to buy a smartwatch. You have got one. Write a message to Sam.\n\nIn your message:\n• say what you have done with your smartwatch\n• give one bad point\n• give Sam some advice",
        notes: ["done with it", "bad point", "advice"],
        target: "Write 25 words or more.",
        plan: [
          {
            role: "Point 1",
            idea: "Present perfect: experience",
            develop: ["I've used it to …"],
          },
          {
            role: "Point 2",
            idea: "A problem",
            develop: ["But the battery …"],
          },
          {
            role: "Point 3",
            idea: "Advice",
            develop: ["Don't buy …"],
          },
        ],
        model: "Hi Sam,\n\nI've used my smartwatch to count my steps, and I've never missed a message! But the battery isn't very good. My advice: don't buy the most expensive one. A cheap one is fine.\n\nOscar",
        trap: "Present perfect for experience: I've used it, I've never missed (not I've never miss).",
      },
      {
        label: "Writing 2 · A2 Key Part 7 (picture story)",
        task: 2,
        prompt: "Look at the three pictures. Write the story shown in the pictures.\n\nPicture 1: A girl is walking in the park and looking at her phone. She doesn't see a lake in front of her.\n\nPicture 2: Her phone falls into the lake. She looks very worried.\n\nPicture 3: An old man is helping her get the phone out of the water with a long stick.",
        target: "Write 35 words or more.",
        plan: [
          {
            role: "Picture 1",
            idea: "Past continuous: what she was doing",
            develop: ["Ruby was walking … and looking at …"],
          },
          {
            role: "Picture 2",
            idea: "What happened",
            develop: ["Suddenly, her phone …"],
          },
          {
            role: "Picture 3",
            idea: "How it ended",
            develop: ["Luckily, an old man …"],
          },
        ],
        model: "Ruby was walking in the park and looking at her phone. She didn't see the lake, and suddenly her phone fell into the water! She was very worried. Luckily, an old man helped her. He got the phone out with a long stick. Now Ruby never looks at her phone when she walks.",
      },
    ],
  },

  study: {
    grammar: [
      ["have / has + past participle", "Twenty-six students have used a smartwatch", "an experience; we don't say when"],
      ["Have you ever …?", "Have you ever learnt something new from a video app?", "ask about experiences in someone's life"],
      ["never + past participle", "Natalie has never paid for an app", "not at any time in your life"],
      ["past simple for the details", "Last week, I ordered a new phone charger", "say WHEN with the past simple"],
    ],
    vocab: [
      ["gadget", "a small electronic device"],
      ["survey", "questions you ask a lot of people"],
      ["download", "copy from the internet onto your phone"],
      ["turn off", "stop a machine from working"],
      ["drop", "let something fall by accident"],
      ["charger", "it puts electricity into a phone"],
    ],
    phrases: ["do a survey", "learn something new", "download free apps", "send an email", "use chat apps", "lose a phone", "turn off your phone", "make a video call"],
    sentences: [
      "Gadgets are a big part of our lives, and they help us learn new things.",
      "I've never wanted one.",
      "Have you ever bought anything online?",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "Have you ever [[been]] to Harrogate?",
        "I have [[never]] used a smartwatch. I'd like to try one.",
        "Please [[turn]] off your phone in class.",
        "I [[bought]] a new laptop last week.",
        "Can I borrow your [[charger]]? My battery is low.",
        "My little brother [[has]] downloaded ten new games!",
      ],
    },
  ],

  vnTip: "Mỗi ngày hỏi một người bạn 1 câu \"Have you ever…?\" và tự trả lời bằng 2 câu: 1 câu hiện tại hoàn thành (I've… / I've never…), 1 câu quá khứ đơn có thời gian (I did it last…). Nhớ giữ rõ âm /v/ trong I've.",
};
