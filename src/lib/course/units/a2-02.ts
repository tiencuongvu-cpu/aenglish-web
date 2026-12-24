/** A2 Unit 2, "Life stories". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A2_02: CourseUnit = {
  level: "A2",
  no: 2,
  code: "A2-02",
  title: "Life stories",
  theme: "Life events",
  topic: "education",
  ielts: "Speaking Part 1 starter: answer questions about your past",
  goals: [
    "read a short biography and find key dates and events",
    "use the past simple of irregular verbs and make past simple questions",
    "talk about life events: be born, grow up, move, graduate, retire",
    "understand an interview with a classmate about her life",
    "say the weak forms of was and were",
    "talk about an important day, and write a short biography and a short story",
  ],

  warmup: {
    intro: "Work with a partner. Think about the life of an older person you know well.",
    questions: [
      "When and where was this person born?",
      "What are two important events in this person's life?",
      "What is one important event in your own life so far?",
    ],
  },

  reading: {
    title: "Never too late",
    lead: "Mary Walker left school at fourteen. More than thirty years later, she graduated from college. This is her story.",
    paras: [
      "Mary Walker was born in 1962 in a small village in Thái Bình. Her parents were rice farmers, and she was the oldest of five children. She loved school, and she was always the first to arrive in the morning.",
      "When Mary was fourteen, her father became ill. She left school and went to work in the rice fields with her mother. \"I cried for a week,\" she remembers. \"I wanted to be a teacher, but my family needed me.\" In the evenings, she taught her younger brothers and sisters to read.",
      "In 1984, Mary got married and moved to Nam Định. She and her husband opened a small noodle shop near the market, and they had two children. The shop did well, but Mary never forgot her dream. Every night, after the shop closed, she read her children's school books.",
      "In 2001, Mary made a big decision. She went back to school at the age of thirty-nine. She studied at night for three years, and then she took the entrance exam for a teacher training college. She passed it on her second try. In 2009, at the age of forty-seven, she graduated.",
      "Mrs Walker taught at a primary school in Nam Định for thirteen years, and she retired in 2022. Now she runs free reading classes for adults in her neighbourhood. \"Some of my students are over sixty,\" she says. \"I tell them what I learned: it is never too late.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "Why did Mary leave school?", options: ["Her father was ill, and her family needed her.", "She didn't like school.", "She wanted to open a shop."], answer: 0 },
          { q: "What did Mary do every night after the shop closed?", options: ["She taught adults to read.", "She cooked noodles for the next day.", "She read her children's school books."], answer: 2 },
          { q: "What does Mrs Walker do now?", options: ["She teaches at a primary school.", "She runs free reading classes for adults.", "She works in her noodle shop."], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the text again. Write TRUE if the sentence agrees with the text, or FALSE if it does not.",
        items: [
          { q: "Mary was the youngest child in her family.", answer: "FALSE" },
          { q: "When she was young, Mary wanted to be a teacher.", answer: "TRUE" },
          { q: "Mary and her husband opened a shop in Thái Bình.", answer: "FALSE" },
          { q: "Mary passed the entrance exam the first time she took it.", answer: "FALSE" },
          { q: "Mrs Walker stopped working at the primary school in 2022.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Write NO MORE THAN TWO WORDS AND/OR A NUMBER from the text in each gap.",
        items: [
          "Mary's parents were [[rice farmers]].",
          "Mary went back to school at the age of [[thirty-nine|39]].",
          "For three years, she studied at [[night]].",
          "Mary graduated in [[2009]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["be born", "phrase", "come into the world as a baby", "My little sister was born in March 2015."],
      ["grow up", "phrasal verb", "change from a child into an adult", "I grew up in a small town near Huế."],
      ["leave school", "phrase", "stop going to school", "My uncle left school at sixteen and became a cook."],
      ["get married", "phrase", "become husband and wife", "My parents got married in 1998."],
      ["move", "verb", "go to live in a new place", "We moved to a bigger flat last year."],
      ["pass an exam", "phrase", "get a good enough result in an exam", "Did you pass your driving test?"],
      ["graduate", "verb", "finish university or college with a degree", "My cousin graduated from university in June."],
      ["retire", "verb", "stop working because you are older", "Our headteacher retired at the age of sixty."],
      ["decision", "noun", "a choice you make after thinking", "Moving to Đà Nẵng was a good decision."],
      ["dream", "noun", "something you really want to do in the future", "Her dream is to open a bakery."],
    ],
    vn: "\"graduate\" là động từ: \"I graduated from university\" (nhớ có \"from\"). Người Việt hay nói \"I born\", nhưng phải là \"I was born\". \"move\" ở đây là \"chuyển nhà, chuyển đến sống\": \"We moved to Hà Nội in 2015.\"",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "My father [[retired]] last year, and now he works in his garden every day.",
          "Where did you [[grow]] up?",
          "My aunt [[graduated]] from medical school in 2019.",
          "Choosing a university is a big [[decision]].",
          "We [[moved]] to Hải Phòng when I was ten.",
          "His [[dream]] is to play football for Vietnam.",
        ],
      },
    ],
  },

  grammar: {
    title: "Past simple: irregular verbs and questions",
    notice: "Find the past form of these verbs in the text: be, become, leave, go, have, make, take. Do any of them end in -ed? Now find three questions with did in the listening.",
    rules: [
      ["Regular verbs: verb + -ed", "She passed it on her second try.", "Most verbs add -ed: move → moved, pass → passed, open → opened."],
      ["Irregular verbs: a special past form", "She left school and went to work in the rice fields", "Learn these one by one: leave → left, go → went, take → took."],
      ["Negative: didn't + verb", "I didn't speak any Vietnamese", "Use the base verb after didn't: didn't speak, not didn't spoke."],
      ["Yes / no questions: Did + subject + verb?", "Did you like Singapore?", "Short answers: Yes, I did. / No, I didn't."],
      ["Wh- questions: question word + did + subject + verb?", "When did you come to Hà Nội?", "With be, we do not use did: Where were you born? Was it hard?"],
    ],
    signals: {
      head: ["verb", "past simple", "verb", "past simple"],
      rows: [
        ["be", "was / were", "leave", "left"],
        ["become", "became", "make", "made"],
        ["find", "found", "read", "read (said /red/)"],
        ["go", "went", "take", "took"],
        ["have", "had", "teach", "taught"],
      ],
    },
    vn: "Tiếng Việt không đổi động từ khi nói về quá khứ (chỉ thêm \"đã\"), nên người học hay viết \"Yesterday I go\". Sau \"did\" và \"didn't\", động từ trở về nguyên mẫu: \"Did you go?\", không phải \"Did you went?\".",
    trap: [
      { wrong: "I born in 2008.", right: "I was born in 2008.", why: "be born always needs was / were when we talk about the past." },
      { wrong: "Did she went to university?", right: "Did she go to university?", why: "After did, use the base verb." },
      { wrong: "Where you were born?", right: "Where were you born?", why: "In a question, was / were comes before the subject." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "My grandparents ___ in a small village near Huế.", options: ["grew up", "growed up"], answer: 0 },
          { q: "___ you see the football match last night?", options: ["Were", "Did"], answer: 1 },
          { q: "We ___ to Đà Lạt last summer.", options: ["goed", "went"], answer: 1 },
          { q: "She ___ her keys, so she couldn't open the door.", options: ["lost", "losed"], answer: 0 },
          { q: "Where ___ your parents born?", options: ["did", "were"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the past simple",
        instruction: "Write the past simple of the verb in brackets.",
        items: [
          "My cousin (leave) [[left]] home when she was eighteen.",
          "We (take) [[took]] a lot of photos on our trip to Hội An.",
          "Mr Saunders (teach) [[taught]] maths at my school for thirty years.",
          "I (not have) [[didn't have|did not have]] breakfast this morning.",
          "My brother (find) [[found]] a good job after he graduated.",
        ],
      },
      {
        kind: "gaps",
        title: "C. Write the question",
        instruction: "Use the words in brackets to write a past simple question.",
        items: [
          "(where / you / grow up) [[Where did you grow up]]?",
          "(when / she / graduate) [[When did she graduate]]?",
          "(you / like / your first school) [[Did you like your first school]]?",
          "(where / you / born) [[Where were you born]]?",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "My parents getted married in 1995.", answer: "My parents got married in 1995." },
          { q: "Did you passed the test?", answer: "Did you pass the test?" },
          { q: "I didn't went to school yesterday.", answer: "I didn't go to school yesterday." },
        ],
      },
    ],
  },

  listening: {
    title: "Tell me about your life",
    context: "You will hear Nick interviewing his new classmate Emma for a class project about life stories.",
    speakers: {
      Nick: "male, Vietnamese, teenage student, polite",
      Emma: "female, Australian, teenage student, friendly",
    },
    script: [
      ["Nick", "Hi, Emma. Can I ask you some questions for our class project?"],
      ["Emma", "Sure, go ahead."],
      ["Nick", "OK. Where were you born?"],
      ["Emma", "I was born in Perth, in Australia, in 2009."],
      ["Nick", "And did you grow up there?"],
      ["Emma", "Not really. We moved to Singapore when I was six, because my dad got a job there."],
      ["Nick", "Did you like Singapore?"],
      ["Emma", "Yes, I did. I went to an international school, and I learned to swim there."],
      ["Nick", "When did you come to Hà Nội?"],
      ["Emma", "Three years ago. My mum's a nurse, and she found a job at a hospital here."],
      ["Nick", "Was it hard at first?"],
      ["Emma", "Yes, it was! I didn't speak any Vietnamese, and the traffic was really scary."],
      ["Nick", "Who was your first friend here?"],
      ["Emma", "A girl called Rosie. She lived in my building, and she taught me my first Vietnamese words."],
      ["Nick", "That's nice. What was the best day of your life so far?"],
      ["Emma", "Hmm. Last year, I won a swimming race for our school. My parents were there, and they were so proud."],
      ["Nick", "Great! And do you want to leave Hà Nội one day?"],
      ["Emma", "Maybe for university, but I really love it here. You can get a bowl of phở on every street!"],
      ["Nick", "Thanks, Emma. That was really interesting."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why did Emma's family move to Singapore?", options: ["Her dad got a job there.", "Her mum found a job at a hospital.", "Emma wanted to go to an international school."], answer: 0 },
          { q: "How did Emma feel when she first came to Hà Nội?", options: ["It was easy for her.", "It was hard for her.", "She was bored."], answer: 1 },
          { q: "What was the best day of Emma's life so far?", options: ["her first day in Hà Nội", "the day she met Rosie", "the day she won a swimming race"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Note completion",
        instruction: "Listen again. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Place of birth: [[Perth]], Australia",
          "Year of birth: [[2009]]",
          "Age when the family moved to Singapore: [[6|six]]",
          "Mum's job: [[nurse]]",
          "First friend in Hà Nội: [[Rosie]]",
          "Last year: won a [[swimming]] race",
        ],
      },
    ],
  },

  pron: {
    title: "Weak forms of was and were",
    explain: [
      "In most sentences, was and were are weak: was /wəz/, were /wə/. The vowel is the short, quiet sound /ə/, and the word joins the next one: I was born /aɪ wəz bɔːn/.",
      "They are strong at the end of a sentence and in short answers: Yes, it was. /wɒz/ Yes, they were. /wɜː/",
      "The negatives are always strong: wasn't /ˈwɒznt/, weren't /wɜːnt/.",
    ],
    drill: [
      "I was born in Hà Nội.",
      "Where were you born?",
      "We were at home all day.",
      "It was cold, and the roads were wet.",
      "Was it hard? Yes, it was.",
      "Were they proud? Yes, they were.",
      "It wasn't easy, but we weren't scared.",
    ],
    vn: "Người Việt hay đọc rõ và mạnh từng từ, nên \"was\" luôn thành /wɒz/. Trong câu bình thường, hãy đọc nhẹ /wəz/ và nối vào từ sau: \"I was born\". Chỉ đọc mạnh ở cuối câu trả lời ngắn: \"Yes, I was.\"",
    practice: [
      {
        kind: "choice",
        title: "Weak or strong?",
        instruction: "Say each sentence aloud. Is the word was, were, wasn't or weren't weak or strong?",
        items: [
          { q: "I was born in 2009.", options: ["weak", "strong"], answer: 0 },
          { q: "Was it hard? Yes, it was.", options: ["weak", "strong"], answer: 1 },
          { q: "Where were you yesterday?", options: ["weak", "strong"], answer: 0 },
          { q: "No, it wasn't.", options: ["weak", "strong"], answer: 1 },
          { q: "My parents were very proud.", options: ["weak", "strong"], answer: 0 },
          { q: "Were they at home? Yes, they were.", options: ["weak", "strong"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Where were you born?",
      "Where did you grow up?",
      "Did you enjoy primary school? Why or why not?",
      "What did you do last summer?",
    ],
    card: {
      cue: "Describe an important day in your life.",
      points: ["when it was", "where you were", "what happened"],
      explain: "and explain how you felt.",
    },
    notes: ["July 2023, I was fifteen", "high school entrance exam, studied hard, nervous", "results day: my old school, my name on the list", "phoned Mum; big family dinner", "felt: happy, proud, tired"],
    model: {
      band: "around Band 4",
      text:
        "I want to talk about the day I passed my high school entrance exam. It was in July 2023, and I was fifteen.\n\nI took the exam in June, and I studied very hard for it. I was very nervous. On the day of the results, I went to my old school with my best friend. There was a long list on the wall, and I saw my name on it. I passed!\n\nI phoned my mum, and she cried a little. In the evening, my family had a big dinner at my grandparents' house.\n\nI felt very happy and proud, but also tired, because I didn't sleep much the night before. It was the best day of the year for me.",
    },
    part3: [
      "What are the most important days in a person's life?",
      "Do families in Vietnam often move to a new city? Why?",
      "Is it a good idea to go back to school when you are older? Why?",
    ],
    phrases: [
      "I want to talk about the day …",
      "It was in …, and I was …",
      "On the day of …, I went to …",
      "In the evening, …",
      "I felt … because …",
      "It was the best day of …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Short biography",
        task: 2,
        prompt:
          "Write a short biography of an older person in your family, for example a grandparent. Say when and where this person was born, describe two or three important events in this person's life, and say what this person does now.",
        target: "60–90 words",
        plan: [
          { role: "Birth", idea: "When and where", develop: ["… was born in … in a village near …"] },
          { role: "Early life", idea: "Childhood", develop: ["He / She grew up …"] },
          { role: "Big events", idea: "Two or three events with years", develop: ["In 1972, he moved to …", "got married, had children, became …"] },
          { role: "Now", idea: "Life today", develop: ["He retired in …", "Now he lives … / Every morning, he …"] },
        ],
        model:
          "My grandfather, Brian Smith, was born in 1950 in a village near Hải Dương. He grew up on a farm with his three brothers.\n\nIn 1972, he moved to Hà Nội and found a job in a bicycle factory. He got married in 1976, and he had two children. Later, he became the manager of the factory.\n\nHe retired in 2010, and now he lives with my family. Every morning, he walks around the lake, and in the afternoon he teaches me to play chess.",
      },
      {
        label: "Writing 2 · Short story",
        task: 2,
        prompt: "Write a short story that begins with this sentence: \"It was my first day in a new city.\"",
        target: "60–90 words",
        plan: [
          { role: "Beginning", idea: "Use the first sentence; say why you were there", develop: ["My family moved from … to …"] },
          { role: "Problem", idea: "How you felt", develop: ["I didn't know anyone.", "I was nervous."] },
          { role: "What happened", idea: "One or two events", develop: ["At lunch, a girl came to my table …"] },
          { role: "Ending", idea: "A happy or surprising end", develop: ["That day, I found …"] },
        ],
        model:
          "It was my first day in a new city. My family moved from Vinh to Hồ Chí Minh City, and I didn't know anyone.\n\nIn the morning, I went to my new school. I was nervous, so I sat at the back of the class. At lunch, a girl came to my table. Her name was Ruby. She smiled and gave me half of her bánh mì.\n\nAfter school, we walked home together. That day, I found my best friend.",
        trap: "In a story about the past, check every verb: \"I went\", \"she gave\", \"we walked\", not \"I go\", \"she give\", \"we walk\".",
      },
    ],
  },

  study: {
    grammar: [
      ["irregular past simple", "She left school and went to work in the rice fields", "leave → left, go → went"],
      ["was born", "Mary Walker was born in 1962", "be born: always with was / were"],
      ["Did …?", "Did you like Singapore?", "Did + subject + base verb"],
      ["Wh- question", "When did you come to Hà Nội?", "question word + did + subject + base verb"],
    ],
    vocab: [
      ["grow up", "change from a child into an adult"],
      ["got married", "became husband and wife"],
      ["graduate", "finish university or college with a degree"],
      ["retire", "stop working because you are older"],
      ["decision", "a choice you make after thinking"],
      ["entrance exam", "an exam to get into a school or college"],
    ],
    phrases: ["the oldest of five children", "left school", "made a big decision", "at the age of", "on her second try", "found a job", "it is never too late"],
    sentences: ["She passed it on her second try.", "The shop did well, but Mary never forgot her dream.", "She went back to school at the age of thirty-nine."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "My sister [[was]] born in 2012.",
        "We [[went]] to Phú Quốc last summer and swam every day.",
        "After he [[graduated]] from university, he got a job in a bank.",
        "[[Did]] you see Max at the party on Saturday?",
        "My grandmother [[retired]] when she was sixty, and now she grows vegetables.",
        "I [[didn't|did not]] have time for breakfast this morning.",
      ],
    },
  ],

  vnTip: "Làm một bảng động từ bất quy tắc của riêng bạn. Mỗi ngày học 5 động từ: đọc to \"go – went\", rồi đặt một câu thật về hôm qua, ví dụ \"Yesterday I went to the market.\" Cuối tuần tự kiểm tra lại cả bảng.",
};
