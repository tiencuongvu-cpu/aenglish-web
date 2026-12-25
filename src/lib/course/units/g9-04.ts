/** Grade 10 Entrance English, Unit 4, "Remembering the past". Original material for the Hà Nội Grade 10 entrance exam course. */
import type { CourseUnit } from "../types";

export const G9_04: CourseUnit = {
  level: "G9",
  no: 4,
  code: "G9-04",
  title: "Remembering the past",
  theme: "History and heritage",
  topic: "culture",
  ielts: "Cloze passage: past forms · Closest meaning: wish · Pronunciation: -ed endings",
  goals: [
    "read a report about a museum visit and answer exam-style reading questions",
    "tell a story from the past with the past simple and the past continuous (when, while, as)",
    "talk about past habits with used to and would, and make present wishes with wish + past simple",
    "understand an interview about restoring an old castle and note the details",
    "say -ed endings correctly as /t/, /d/ or /ɪd/",
    "answer cloze questions on past forms and closest meaning questions with wish",
  ],

  warmup: {
    intro: "Work with a partner. Think about the oldest building, bridge or monument you have ever seen.",
    questions: [
      "What is the oldest place you have ever visited? How old is it?",
      "What did your grandparents use to do at weekends when they were your age?",
      "If you could travel back in time for one day, which period of history would you choose?",
    ],
  },

  reading: {
    title: "Back in time at Millbrook Mill",
    lead: "Last month, Year 9 students from Riverside High School visited a museum about the history of their town. Chloe wrote this report for the school magazine.",
    paras: [
      "Last month, our class visited Millbrook Mill Museum, which opened exactly one hundred years ago. To mark the anniversary, the museum has a new exhibition about life in our town long ago. The mill itself is an impressive stone structure beside the river. It was built in 1790, and for more than a century it produced cotton cloth for the whole region.",
      "Our guide, Mr Collins, met us at the entrance and showed us the huge water wheel. He explained that the river used to power all the machines. Volunteers restored the wheel ten years ago, and it still turns today. Hundreds of people worked here, and many of them were children not much older than us. They would start work at six in the morning and often stayed until dark. As we were looking at their tiny wooden shoes, the room went completely quiet.",
      "The best part of the visit was the old classroom on the top floor. A volunteer dressed as a strict teacher from the 1880s asked us to sit in rows and write on small slates. Leo was whispering to his friend when she suddenly rang a bell, and we all jumped! She told us that pupils didn't use to ask questions in class. They simply listened and copied.",
      "After lunch, we walked up the hill to observe an ancient monument: a ring of standing stones about four thousand years old. Nobody knows exactly why people built it. Mr Collins said that every generation has a duty to preserve the town's heritage, because once something old disappears, it is gone for ever.",
      "On the coach home, I kept thinking about the children who worked in the mill. Their lives were so hard, and they had so little. I wish more people knew their story, and I wish our town had more museums like this one. Next time, I'm going to bring my grandparents with me.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Exam-style reading questions",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          {
            q: "What is the passage mainly about?",
            options: ["the history of cotton cloth around the world", "why children worked in mills in the past", "a class trip to a local museum and what the students learnt", "how volunteers restored an old water wheel"],
            answer: 2,
            why: "Every paragraph follows the class visit and what Chloe learnt; the other options are only small details.",
          },
          {
            q: "The word 'They' in paragraph 3 refers to ______.",
            options: ["pupils in the past", "the students from Riverside High", "the volunteers at the museum", "the small slates"],
            answer: 0,
            why: "'They simply listened and copied' comes right after 'pupils didn't use to ask questions in class'.",
          },
          {
            q: "The word 'observe' in paragraph 4 is CLOSEST in meaning to ______.",
            options: ["build", "repair", "forget", "look at carefully"],
            answer: 3,
            why: "The students walked up the hill to see the stones, so 'observe' means look at carefully.",
          },
          {
            q: "Which of the following is TRUE according to the passage?",
            options: ["The mill closed ten years ago.", "The water wheel still turns today.", "The standing stones are younger than the mill.", "Chloe went to the museum with her grandparents."],
            answer: 1,
            why: "Paragraph 2 says the wheel was restored and 'it still turns today'.",
          },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the report again. Write TRUE if the statement agrees with the text or FALSE if it does not.",
        items: [
          { q: "The museum opened one hundred years ago.", answer: "TRUE" },
          { q: "Mr Collins restored the water wheel himself.", answer: "FALSE" },
          { q: "Some of the mill workers were children.", answer: "TRUE" },
          { q: "Chloe has already visited the museum with her grandparents.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete each sentence with words from the report. Copy them exactly.",
        items: [
          "The mill is an impressive stone [[structure]] beside the river.",
          "The child workers would start work at [[six in the morning]].",
          "In the old classroom, the students wrote on small [[slates]].",
          "The standing stones are about [[four thousand]] years old.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["ancient", "adj", "very old; from a time thousands of years ago", "Ancient Egyptians wrote on paper made from plants."],
      ["anniversary", "noun", "the day, one or more years later, when people remember a special event", "My parents celebrated their twentieth wedding anniversary in Kyoto."],
      ["monument", "noun", "a building, statue or stone that helps people remember a person or an event", "Tourists took photos in front of the monument in the main square."],
      ["generation", "noun", "all the people born at about the same time; one step in a family (grandparents, parents, children)", "Three generations of my family live in the same house."],
      ["structure", "noun", "something that people have built, such as a bridge, a tower or a building", "The new bridge is the tallest structure in Westfield."],
      ["observe", "verb", "watch or look at something carefully", "Our science class observed the stars through a telescope."],
      ["heritage", "noun", "the buildings, traditions and skills that people have kept from the past", "The old harbour is an important part of the city's heritage."],
      ["preserve", "verb", "keep something old in good condition so that it is not lost", "The library preserves old photos by keeping them in special boxes."],
      ["restore", "verb", "repair something old so that it looks or works as it did before", "It took three years to restore the old theatre."],
      ["exhibition", "noun", "a show of objects or pictures in a museum or gallery", "There is an exhibition of old toys at the town library."],
      ["century", "noun", "a period of 100 years", "The castle was built in the thirteenth century."],
      ["ruins", "noun", "the parts of an old building that are left after most of it has fallen down", "We had a picnic next to the ruins of an old farmhouse."],
      ["historic", "adj", "important in history, or famous because it is old", "Edinburgh has many historic buildings and narrow streets."],
      ["volunteer", "noun", "a person who does a job without being paid", "Volunteers clean the beach every Sunday morning."],
    ],
    vn: "\"Historic\" là có ý nghĩa lịch sử, nổi tiếng vì lâu đời (a historic building); \"historical\" là thuộc về lịch sử (historical documents, a historical film). \"Anniversary\" là ngày kỷ niệm tròn năm, đi với \"celebrate / mark the anniversary\". \"Restore\" là phục hồi (sửa lại như cũ), còn \"preserve\" là bảo tồn (giữ cho khỏi mất).",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word from the list. Change the form if you need to.",
        items: [
          "This year is the 300th [[anniversary]] of the town's famous clock tower.",
          "The pyramids are [[ancient|historic]] structures that are more than 4,000 years old.",
          "It took the builders two years to [[restore]] the old cinema.",
          "Grandma's stories help my [[generation]] understand how life used to be.",
          "We went to an [[exhibition]] of old maps at the city museum.",
          "Every country should [[preserve]] its heritage for the future.",
          "We walked around the [[ruins]] of an old castle on the hill.",
        ],
      },
      {
        kind: "choice",
        title: "B. Word forms",
        instruction: "Choose the correct form of the word.",
        items: [
          { q: "Edinburgh Castle is one of the most ______ buildings in Scotland.", options: ["history", "historic", "historian", "historically"], answer: 1 },
          { q: "The ______ of the old theatre cost more than two million pounds.", options: ["restore", "restored", "restoration", "restoring"], answer: 2 },
          { q: "Every ______ has its own music, fashion and ideas.", options: ["generate", "generous", "generally", "generation"], answer: 3 },
          { q: "The guide spoke ______ about the town's long history.", options: ["proud", "proudly", "pride", "prouder"], answer: 1 },
          { q: "The ______ of old buildings protects a town's heritage.", options: ["preserve", "preserved", "preservation", "preserving"], answer: 2 },
          { q: "Lots of young ______ helped to clean the old castle walls.", options: ["volunteers", "voluntary", "voluntarily", "volunteering"], answer: 0 },
        ],
      },
    ],
  },

  grammar: {
    title: "Past simple and past continuous; used to and would; wish + past simple",
    notice:
      "Find these sentences in the report. Which one describes an action in progress when something else happened? Which one describes a repeated action in the past with would? Which one describes a past situation that is not true now? Which one is about a present situation that Chloe wants to be different? Leo was whispering to his friend when she suddenly rang a bell / They would start work at six in the morning / the river used to power all the machines / I wish our town had more museums like this one",
    rules: [
      ["Past simple: finished actions and states", "It was built in 1790", "A completed action or state at a known time in the past (in 1790, last month, ten years ago). Regular verbs add -ed; learn the irregular forms (build → built, take → took)."],
      ["Past continuous + past simple (when / while / as)", "Leo was whispering to his friend when she suddenly rang a bell", "The longer background action is in the past continuous (was / were + -ing); the short action that interrupts it is in the past simple."],
      ["used to + infinitive: past habits and states", "the river used to power all the machines", "Something that was regularly true in the past but is not true now. Negative: didn't use to; question: Did … use to …? It works with actions and with states (be, have, live, know)."],
      ["would + infinitive: repeated past actions", "They would start work at six in the morning", "A typical action that happened again and again in the past, often in stories and memories. Not for states: say 'I used to live there', not 'I would live there'."],
      ["wish + past simple (had, knew, could, were): present wishes", "I wish our town had more museums like this one", "A present situation that you want to be different. The verb moves one step back: have → had, can → could, am / is → were. The meaning is present, not past."],
    ],
    signals: {
      head: ["past simple", "past continuous", "used to / would", "wish"],
      rows: [
        ["in 1790, last month, ago, then", "when, while, as, at that moment", "in those days, when I was young, every morning", "I wish + had / knew / could / were"],
        ["finished actions, one after another", "background or interrupted actions", "old habits (would: actions only)", "present situations we want to change"],
      ],
    },
    vn: "\"Would\" chỉ dùng cho hành động lặp lại trong quá khứ (They would start work at six), không dùng cho trạng thái: không nói \"I would live in a village\", phải nói \"I used to live…\". Sau \"wish\" nói về hiện tại, động từ lùi một thì: I wish I knew (không phải I wish I know); với \"be\" dùng \"were\" cho mọi ngôi.",
    trap: [
      { wrong: "I wish I have more time to visit museums.", right: "I wish I had more time to visit museums.", why: "For a wish about the present, use the past simple after wish." },
      { wrong: "When I was small, I would live near the castle.", right: "When I was small, I used to live near the castle.", why: "Live is a state, so use used to, not would." },
      { wrong: "While we walked around the ruins, it was starting to rain.", right: "While we were walking around the ruins, it started to rain.", why: "The long background action is in the past continuous; the short action that interrupts it is in the past simple." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "Grace ______ photos of the monument when her phone battery died.", options: ["took", "was taking", "takes", "has taken"], answer: 1 },
          { q: "In the 1880s, mill workers ______ walk to work in the dark every winter morning.", options: ["would", "were", "are used to", "use to"], answer: 0 },
          { q: "There ______ a cinema in the square, but it closed years ago.", options: ["would be", "was being", "used to be", "is used to be"], answer: 2 },
          { q: "I wish I ______ how to read these old letters.", options: ["know", "have known", "will know", "knew"], answer: 3 },
          { q: "What ______ you doing when the guide called your name?", options: ["did", "was", "were", "are"], answer: 2 },
          { q: "I wish my grandparents ______ closer to us, so we could visit them every weekend.", options: ["live", "lived", "are living", "will live"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Past simple or past continuous?",
        instruction: "Write the verbs in brackets in the past simple or the past continuous.",
        items: [
          "When we (arrive) [[arrived]] at the castle, a guide (tell) [[was telling]] a group of tourists about its history.",
          "The builders (find) [[found]] the old coins while they (dig) [[were digging]] near the wall.",
          "At ten o'clock yesterday morning, we (walk) [[were walking]] around the ruins.",
          "The museum (open) [[opened]] in 1926 to mark the town's anniversary.",
          "Mia (not / hear) [[didn't hear|did not hear]] the bell because she (listen) [[was listening]] to music.",
        ],
      },
      {
        kind: "gaps",
        title: "C. used to, would or wish?",
        instruction: "Complete the sentences with used to, would or the correct form after wish and the verb in brackets.",
        items: [
          "My grandad (live) [[used to live]] near the old mill, but he moved away in 1980.",
          "Every summer, the children (swim) [[would swim|used to swim]] in the river after work.",
          "(you / play) [[Did you use to play|did you use to play]] in the castle gardens when you were young?",
          "I'm not good at history. I wish I (be) [[were|was]] better at remembering dates.",
          "We can't go up the tower today. I wish we (can) [[could]] see the view from the top.",
        ],
      },
      {
        kind: "open",
        title: "D. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same as the first one. Use the word or words in brackets.",
        items: [
          { q: "My town had a busy market in the past, but it doesn't now. (used)", answer: "My town used to have a busy market." },
          { q: "I don't know much about my family's history. (I wish …)", answer: "I wish I knew more about my family's history." },
          { q: "We were walking through the museum. In the middle of our walk, the lights went out. (while)", answer: "While we were walking through the museum, the lights went out." },
          { q: "It's a pity I can't read these old letters. (I wish …)", answer: "I wish I could read these old letters." },
        ],
      },
    ],
  },

  listening: {
    title: "Grandad and the castle",
    context: "You will hear Mia interviewing her grandfather for a school history project about a castle near Lake Arden.",
    speakers: {
      Mia: "female, British, Year 9 student, curious and cheerful",
      Grandad: "male, British (Scottish), retired, warm and speaks slowly",
    },
    script: [
      ["Mia", "Grandad, our history teacher wants us to interview someone about the past. Can I ask you about the castle at Lake Arden?"],
      ["Grandad", "Of course. When I was fifteen, the castle was just a pile of ruins. Nobody had looked after it for almost two centuries. Then, in the summer of 1975, a group of volunteers started to restore it, and I joined them."],
      ["Mia", "What did you use to do there?"],
      ["Grandad", "Hard work, mostly! We would carry stones up the hill every morning and clean them with brushes. In the afternoons we sometimes helped the experts to dig near the old kitchen."],
      ["Mia", "Did you find anything interesting?"],
      ["Grandad", "Yes! One hot afternoon, while I was digging near the wall, my spade hit something small and hard. It was a silver coin, over four hundred years old. Everybody stopped and cheered."],
      ["Mia", "Wow! Where is it now?"],
      ["Grandad", "It's in the town museum, in a glass case with my name next to it. I was so proud."],
      ["Mia", "And where did you sleep?"],
      ["Grandad", "In tents by the lake. In the evenings we would cook over a fire and tell stories. There weren't any phones, of course. Sometimes I wish young people today spent more evenings like that."],
      ["Mia", "Hey, we're not that bad! Is the castle open to the public now?"],
      ["Grandad", "Yes, it opened in 1977, so next year is its fiftieth anniversary. There's going to be a big historic festival in June, with music and old crafts."],
      ["Mia", "Let's go together. You can show me exactly where you found the coin."],
      ["Grandad", "I'd love that. I only wish my knees were as strong as they used to be!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why is Mia talking to her grandad?", options: ["for a school history project", "to plan a family holiday", "to write a newspaper story"], answer: 0 },
          { q: "What happened while Grandad was digging near the wall?", options: ["He hurt his knee.", "He found an old silver coin.", "He met a famous expert."], answer: 1 },
          { q: "What will Mia and Grandad probably do next year?", options: ["work as volunteers again", "visit a museum in another city", "go to the festival at the castle"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the notes",
        instruction: "Listen again. Complete the notes with words or numbers from the conversation.",
        items: [
          "When Grandad was fifteen, the castle was a pile of [[ruins]].",
          "Volunteers started to restore it in the summer of [[1975]].",
          "Grandad found a [[silver coin]], over four hundred years old.",
          "The volunteers slept in [[tents]] by the lake.",
          "Fiftieth anniversary festival: in [[June]]",
        ],
      },
    ],
  },

  pron: {
    title: "-ed endings: /t/, /d/ and /ɪd/",
    explain: [
      "After the sounds /t/ and /d/, -ed is an extra syllable /ɪd/: visited, started, protected, decided, needed.",
      "After the voiceless sounds /p/, /k/, /f/, /s/, /ʃ/, /tʃ/ and /ks/, -ed is /t/: stopped, walked, laughed, dressed, finished, watched, fixed.",
      "After all other sounds (voiced consonants and vowels), -ed is /d/: played, cheered, restored, observed, carried. Listen to the last sound, not the last letter: 'laughed' ends in the sound /f/, so it is /t/.",
    ],
    drill: [
      "/t/: walked, looked, watched, finished, worked",
      "/d/: played, cheered, restored, observed, carried",
      "/ɪd/: visited, started, decided, needed, protected",
      "We visited the mill and watched the old wheel.",
      "Volunteers restored the castle and carried the stones.",
      "Everybody stopped and cheered.",
      "The guide decided that we needed a break.",
    ],
    vn: "Người Việt hay bỏ đuôi -ed hoặc thêm âm \"ơ\" (walk-ơ). Chỉ đọc /ɪd/ sau âm /t/ và /d/; các trường hợp khác -ed không tạo thêm âm tiết: \"watched\" chỉ có một âm tiết /wɒtʃt/. Trong đề thi, hãy nhìn âm cuối của động từ gốc, không nhìn chữ cái cuối.",
    practice: [
      {
        kind: "choice",
        title: "A. Exam practice: -ed endings",
        instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
        items: [
          { q: "", options: ["visit^^ed^^", "start^^ed^^", "restor^^ed^^", "protect^^ed^^"], answer: 2, why: "'Restored' ends in /d/; the other three end in /ɪd/ because the verbs end in /t/." },
          { q: "", options: ["observ^^ed^^", "walk^^ed^^", "watch^^ed^^", "finish^^ed^^"], answer: 0, why: "'Observed' ends in /d/ after the voiced sound /v/; the others end in /t/." },
          { q: "", options: ["cheer^^ed^^", "carri^^ed^^", "play^^ed^^", "look^^ed^^"], answer: 3, why: "'Looked' ends in /t/ after /k/; the others end in /d/." },
          { q: "", options: ["kick^^ed^^", "decid^^ed^^", "laugh^^ed^^", "fix^^ed^^"], answer: 1, why: "'Decided' ends in /ɪd/ because the verb ends in /d/; the others end in /t/." },
          { q: "", options: ["need^^ed^^", "celebrat^^ed^^", "hop^^ed^^", "add^^ed^^"], answer: 2, why: "'Hoped' ends in /t/ after /p/; the others end in /ɪd/." },
        ],
      },
      {
        kind: "choice",
        title: "B. Sort the -ed endings",
        instruction: "How do you say the -ed ending? Choose /t/, /d/ or /ɪd/.",
        items: [
          { q: "restored", options: ["/t/", "/d/", "/ɪd/"], answer: 1 },
          { q: "watched", options: ["/t/", "/d/", "/ɪd/"], answer: 0 },
          { q: "protected", options: ["/t/", "/d/", "/ɪd/"], answer: 2 },
          { q: "observed", options: ["/t/", "/d/", "/ɪd/"], answer: 1 },
          { q: "finished", options: ["/t/", "/d/", "/ɪd/"], answer: 0 },
          { q: "celebrated", options: ["/t/", "/d/", "/ɪd/"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Have you ever visited a museum or a historic place? Where?",
      "What did your grandparents use to do when they were your age?",
      "Do you enjoy history lessons at school? Why or why not?",
      "Is there an old building in your area that you would like to know more about?",
    ],
    card: {
      cue: "Talk for one minute about a historic place you have visited.",
      points: ["where it is and when you went there", "what you saw and what happened during the visit", "what people used to do there in the past"],
      explain: "and explain how you felt about the visit.",
    },
    notes: [
      "place: Edinburgh Castle, with my family, two summers ago",
      "what: huge stone structure on an old volcano; parts almost 1,000 years old",
      "happened: a band playing music while we were walking up to the gate",
      "past: royal rooms; great hall where guests would eat together; kings and queens used to live there",
      "feelings: one of the best days; wish I lived closer",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to talk about Edinburgh Castle, which I visited with my family two summers ago. It's a huge stone structure on top of an old volcano, and parts of it are almost a thousand years old. While we were walking up to the gate, a band was playing traditional music, so it felt like travelling back in time. Inside, we saw the old royal rooms and the great hall, where important guests would eat together at long tables. Our guide told us that kings and queens used to live there, and I tried to imagine their daily lives. It was one of the best days of my life, and I wish I lived closer, because I'd go back every month.",
    },
    part3: [
      "Why is it important to preserve old buildings and monuments?",
      "How can museums make history more interesting for young people?",
      "Do you think life was better in the past? Why or why not?",
    ],
    phrases: [
      "I'd like to talk about …, which I visited …",
      "While we were …ing, …",
      "In the past, people used to …",
      "They would … every …",
      "It felt like travelling back in time.",
      "I wish I …, because …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email about a school trip",
        task: 2,
        prompt:
          "Your English pen friend Jack has asked about your school trip last week. Write an email to Jack. Tell him where you went, describe something that happened during the visit and say what you learnt.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Thank him; say where you went", develop: ["Thanks for your email!", "Last Friday our class went to …, which is celebrating …"] },
          { role: "The place", idea: "What it is and what people used to do there", develop: ["The museum is inside …", "In the past, it would …; the journey used to take …"] },
          { role: "A story", idea: "One funny or surprising moment", develop: ["The funniest moment came while we were …ing: …"] },
          { role: "What you learnt and close", idea: "One idea; a wish; sign off", develop: ["I learnt that …", "I wish you lived nearer, because …", "Write soon,"] },
        ],
        model:
          "Hi Jack,\n\nThanks for your email! Last Friday our class went to Westfield Railway Museum, which is celebrating its fiftieth anniversary this year. The museum is inside the old station, a beautiful brick building from 1880.\n\nA guide showed us the first steam train in our region. In the past, it would carry families to the coast every Sunday, and the journey used to take four hours! The funniest moment came while we were sitting in an old carriage: the guide blew a whistle so loudly that Sam dropped his sandwich.\n\nI learnt that trains changed people's lives completely, because suddenly everyone could travel. I wish you lived nearer, because I'd love to take you there.\n\nWrite soon,\nEmma",
        trap: "Use the past continuous for the background and the past simple for the short action: while we were sitting …, the guide blew a whistle. After wish, use the past simple: I wish you lived nearer (not live).",
      },
      {
        label: "Writing B · Paragraph: a historic place",
        task: 2,
        prompt:
          "Write a paragraph about a historic place that you know. Describe it, say what it used to be like in the past and explain why it should be preserved.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Name the place and where it is", develop: ["The historic place I like most is …"] },
          { role: "The past", idea: "When it was built; what people used to do there", develop: ["It was built over … years ago.", "In those days, … used to …; every evening he would …"] },
          { role: "Then and now", idea: "What happened to it", develop: ["When modern technology arrived, …", "Fortunately, volunteers restored it in …"] },
          { role: "Opinion", idea: "Why we should preserve it; a wish", develop: ["I think we should preserve places like this, because …", "I only wish …"] },
        ],
        model:
          "The historic place I like most is the old lighthouse on the cliffs near Riverside. It was built over two hundred years ago, and for more than a century it guided ships safely into the harbour. In those days, a keeper used to live inside with his family. Every evening he would climb ninety steps to light the lamp, even in terrible storms. When modern technology arrived, the lighthouse closed, and for years nobody looked after it. Fortunately, a group of volunteers restored it in 2019, and now it is a small museum. I think we should preserve places like this, because they show us how earlier generations lived and worked. I only wish more young people visited it.",
        trap: "Would is for repeated actions (he would climb ninety steps), not for states. For a state, use used to: a keeper used to live inside.",
      },
    ],
  },

  study: {
    grammar: [
      ["past continuous + past simple", "Leo was whispering to his friend when she suddenly rang a bell", "a background action + a short action that interrupts it"],
      ["used to + infinitive", "the river used to power all the machines", "a past habit or state that is not true now"],
      ["would + infinitive", "They would start work at six in the morning", "a repeated past action in memories and stories"],
      ["wish + past simple", "I wish our town had more museums like this one", "a present situation we want to be different"],
    ],
    vocab: [
      ["anniversary", "the day when people remember a special event, one or more years later"],
      ["monument", "a building or stone that helps people remember the past"],
      ["ancient", "from a time thousands of years ago"],
      ["heritage", "buildings, traditions and skills kept from the past"],
      ["restore", "repair something old so that it is as it was before"],
      ["generation", "all the people born at about the same time"],
    ],
    phrases: ["mark the anniversary", "an impressive stone structure", "an ancient monument", "preserve the town's heritage", "gone for ever", "a pile of ruins", "travelling back in time", "open to the public"],
    sentences: [
      "Nobody knows exactly why people built it.",
      "One hot afternoon, while I was digging near the wall, my spade hit something small and hard.",
      "I wish more people knew their story.",
    ],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        { q: "", options: ["help^^ed^^", "end^^ed^^", "jump^^ed^^", "dress^^ed^^"], answer: 1, why: "'Ended' ends in /ɪd/ because the verb ends in /d/; 'helped', 'jumped' and 'dressed' end in /t/." },
        { q: "", options: ["arriv^^ed^^", "remember^^ed^^", "travell^^ed^^", "search^^ed^^"], answer: 3, why: "'Searched' ends in /t/ after the sound /tʃ/; the other three end in /d/ after voiced sounds." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        { q: "The students ______ around the old mill when the fire alarm suddenly rang.", options: ["were walking", "walked", "are walking", "have walked"], answer: 0, why: "The walk was in progress when the short action (the alarm rang) interrupted it, so we need the past continuous." },
        { q: "My grandmother ______ in a small fishing village, but she moved to the city when she got married.", options: ["would live", "has lived", "is used to living", "used to live"], answer: 3, why: "'Live' is a state that is not true now, so we use 'used to'. 'Would' is only for repeated actions." },
        { q: "I wish I ______ more about the history of my own town.", options: ["know", "will know", "knew", "have known"], answer: 2, why: "A wish about the present takes the past simple: I wish I knew." },
        { q: "This year our town is celebrating the 200th ______ of its famous stone bridge.", options: ["generation", "anniversary", "monument", "century"], answer: 1, why: "An 'anniversary' is the day we remember an event a number of years later: the 200th anniversary." },
        { q: "Leo: \"I visited the castle ruins at Lake Arden last weekend.\" – Grace: \"______\"", options: ["Yes, I do.", "You're welcome.", "Really? What were they like?", "No, thanks. I'm busy."], answer: 2, why: "Grace shows interest and asks about the visit. The other replies answer a question, thanks or an invitation." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "It's a pity our town doesn't have a history museum.",
          options: [
            "I wish our town had a history museum.",
            "I wish our town has a history museum.",
            "I wish our town didn't have a history museum.",
            "Our town used to have a history museum.",
          ],
          answer: 0,
          why: "'It's a pity … doesn't have' becomes a positive wish with the past simple: I wish our town had.",
        },
        {
          q: "I'm sorry that I'm not old enough to join the restoration team.",
          options: [
            "I wish I am old enough to join the restoration team.",
            "I wish I weren't old enough to join the restoration team.",
            "I wish I were old enough to join the restoration team.",
            "If I am old enough, I join the restoration team.",
          ],
          answer: 2,
          why: "After wish, 'am' moves back to 'were', and the negative becomes positive: I wish I were old enough.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "The village under the lake",
        paras: [
          "Eighty years ago, the small village of Ashford stood in the green valley where Lake Arden lies today. In 1946, engineers built a dam across the river to supply water to the growing city nearby, and the families of Ashford had to (10) ______ their homes. Slowly, the water covered the cottages, the school and the old market hall. Older residents (11) ______ tell their grandchildren about the lost village, but most young people thought it was just a story.",
          "Then, last summer, the weather was so dry that the level of the lake fell by twelve metres. Two teenagers were walking along the shore when they (12) ______ the top of an old stone wall. Within a week, thousands of visitors came to see the ruins. (13) ______ them was 92-year-old Mrs Ellis, who was born in Ashford. \"My friends and I would race across that bridge every morning,\" she said. \"I wish my old school friends were here to see it with me.\"",
          "Local historians took hundreds of photographs (14) ______ they knew the ruins would soon disappear under the water again. They are now making an online exhibition so that future generations can learn about the village's (15) ______.",
        ],
      },
      items: [
        { q: "", options: ["leaving", "to leave", "left", "leave"], answer: 3, why: "'Have to' (had to) is followed by the bare infinitive: had to leave." },
        { q: "", options: ["use to", "used to", "were used to", "are used to"], answer: 1, why: "A past habit that has stopped is 'used to + infinitive'. 'Be used to' means be familiar with and needs an -ing form." },
        { q: "", options: ["noticed", "were noticing", "notice", "have noticed"], answer: 0, why: "The walk was in progress (past continuous) and the short action that happened in the middle of it is in the past simple: noticed." },
        { q: "", options: ["Among", "Between", "During", "Through"], answer: 0, why: "'Among' means 'one of a group' (the thousands of visitors). 'Between' is for two people or things." },
        { q: "", options: ["although", "unless", "so", "because"], answer: 3, why: "The second part gives the reason for taking photos, so we need 'because'." },
        { q: "", options: ["historic", "history", "historical", "historian"], answer: 1, why: "After the possessive 'the village's' we need a noun: history. 'Historic' and 'historical' are adjectives; a 'historian' is a person." },
      ],
    },
  ],

  vnTip: "Với bài điền từ (cloze) về thì quá khứ, hãy tìm dấu hiệu quanh chỗ trống: \"was / were + V-ing … when\" thì động từ sau \"when\" ở quá khứ đơn; \"while\" thường đi với quá khứ tiếp diễn; \"in those days / every morning\" gợi ý \"used to\" hoặc \"would\". Với câu gần nghĩa dùng \"wish\", nhớ đảo khẳng định/phủ định và lùi thì: \"I can't go\" → \"I wish I could go\"; \"I'm not\" → \"I wish I were\".",
};
