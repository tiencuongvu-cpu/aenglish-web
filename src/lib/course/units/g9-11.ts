/** Grade 10 Entrance English, Unit 11, "Friends and experiences". Original material for the Hà Nội Grade 10 entrance exam course. */
import type { CourseUnit } from "../types";

export const G9_11: CourseUnit = {
  level: "G9",
  no: 11,
  code: "G9-11",
  title: "Friends and experiences",
  theme: "Friendship and experiences",
  topic: "society",
  ielts: "Closest meaning: linking words · Sentences from cues: so … that · Word stress",
  goals: [
    "read a story about a first experience and answer exam-style questions",
    "link ideas with so … that, such … that, too … to, enough … to, although, despite, because of and therefore",
    "use phrasal verbs about friendship: get on with, look up to, give up, come up with, fall out with and make up",
    "understand a school radio programme about friendship and note the key details",
    "put the stress on the right syllable in four-syllable words",
    "talk for one minute about a good friend, and write an email and a paragraph about friends and experiences",
  ],

  warmup: {
    intro: "Work with a partner. Think about your friends and about new things you have tried.",
    questions: [
      "How did you meet your best friend?",
      "What was the first thing you did on your own, without your family?",
      "What makes someone a good friend?",
    ],
  },

  reading: {
    title: "The hill I almost didn't climb",
    lead: "Grace Miller, 15, writes about her first week at an outdoor camp, and the friend who changed it.",
    paras: [
      "Last summer, my parents sent me to an outdoor camp at Lake Arden for a week. I had never been away from my family before, and I was so nervous that I couldn't eat breakfast on the first morning. Everyone else seemed to know each other already. Although the leaders were kind, I spent the first evening alone in my tent, wishing I could go home.",
      "On the second day, we were put into teams of four. My team included a girl called Chloe, who had come all the way from Edinburgh. She was such a cheerful person that it was impossible to feel sad near her. We got on with each other immediately, and by lunchtime we were laughing about everything, from the terrible camp food to my muddy boots.",
      "The biggest challenge came on the fourth day: a long walk to the top of Eagle Hill. Halfway up, it started to rain heavily, and the path became too slippery to walk on quickly. My legs hurt, and I wanted to give up. \"I'm not fit enough to do this,\" I told Chloe. Instead of arguing, she came up with a game: every time we passed a tree, we had to name a song. Despite the rain, we kept going.",
      "Because of the bad weather, we reached the top two hours late, and the view was mostly clouds. Even so, it was one of the best moments of my life. I had done something I thought was impossible, and I had not done it alone.",
      "Chloe and I still talk every week, although we live hundreds of kilometres apart. I look up to her because she is brave and never makes anyone feel left out. That week taught me that new experiences are often frightening at first; therefore, it is worth having a good friend by your side.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Exam-style reading questions",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          {
            q: "What is the best title for the passage?",
            options: ["A Terrible Week at Camp", "How to Climb a Hill in the Rain", "The Friend Who Helped Me Reach the Top", "Why Camp Food Is Bad"],
            answer: 2,
            why: "The story is about a hard first experience and how Chloe helped the writer through it. The other titles cover only small details.",
          },
          {
            q: "Why did the writer spend the first evening alone in her tent?",
            options: ["The camp leaders were unkind to her.", "She felt nervous and did not know anyone.", "She was ill after breakfast.", "Her tent was far from the others."],
            answer: 1,
            why: "Paragraph A says she was very nervous, everyone else seemed to know each other, and the leaders were kind.",
          },
          {
            q: "The word \"her\" in paragraph E refers to ______.",
            options: ["the writer", "the writer's mother", "a camp leader", "Chloe"],
            answer: 3,
            why: "\"Chloe and I still talk every week … I look up to her\": 'her' is Chloe.",
          },
          {
            q: "The word \"slippery\" in paragraph C is closest in meaning to ______.",
            options: ["wet and difficult to stand on", "steep and very long", "narrow and dark", "dry and dusty"],
            answer: 0,
            why: "It was raining heavily, so the path was wet and it was hard to walk on it quickly.",
          },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the passage again. Write TRUE if the statement agrees with the passage, or FALSE if it does not.",
        items: [
          { q: "Chloe lived near Lake Arden.", answer: "FALSE" },
          { q: "The writer and Chloe became friends quickly.", answer: "TRUE" },
          { q: "The walk to Eagle Hill took place on the second day.", answer: "FALSE" },
          { q: "The writer and Chloe are still in contact.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete each sentence with a word or words from the passage. Copy them exactly.",
        items: [
          "At the camp, the students were put into teams of [[four|4]].",
          "On the walk, the girls had to name a song every time they passed a [[tree]].",
          "They reached the top of Eagle Hill [[two hours|2 hours]] late.",
          "The writer looks up to Chloe because she is [[brave]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["get on with", "phrasal verb", "have a friendly relationship with someone", "I get on with my cousins, so we often spend the holidays together."],
      ["look up to", "phrasal verb", "admire and respect someone", "Many young players look up to their team captain."],
      ["give up", "phrasal verb", "stop trying to do something", "Don't give up: the last part of the race is always the hardest."],
      ["come up with", "phrasal verb", "think of an idea or a plan", "Our group came up with a great name for the project."],
      ["fall out with", "phrasal verb", "stop being friendly with someone after an argument", "Leo fell out with his brother over a computer game."],
      ["make up", "phrasal verb", "become friends again after an argument", "They argued in the morning but made up before lunch."],
      ["count on", "phrasal verb", "trust someone to help you", "You can always count on Sam to arrive on time."],
      ["have … in common", "phrase", "share the same interests or ideas", "Emma and I have a lot in common: we both love drawing."],
      ["cheerful", "adj", "happy and friendly", "Our new music teacher is always cheerful in the morning."],
      ["nervous", "adj", "worried or a little afraid about something that is going to happen", "I always feel nervous before a piano exam."],
      ["challenge", "noun", "something new and difficult that tests your ability", "Learning to swim at fourteen was a real challenge for me."],
      ["left out", "adj", "not included in a group or activity", "Nobody should feel left out at a birthday party."],
      ["trust", "noun", "the belief that someone is honest and will not hurt you", "Every friendship is built on trust."],
      ["experience", "noun", "something that happens to you and affects you", "Travelling alone for the first time was an amazing experience."],
    ],
    vn: "Cụm động từ (phrasal verb) phải học cả cụm: \"look up to\" (ngưỡng mộ) khác \"look up\" (tra từ); \"make up\" (làm lành) còn có nghĩa \"bịa ra\", nên hãy đoán nghĩa theo ngữ cảnh. Nói \"get on with someone\", không nói \"get on someone\".",
    practice: [
      {
        kind: "choice",
        title: "A. Phrasal verbs",
        instruction: "Choose the best answer.",
        items: [
          { q: "Chloe and I ______ really well, so we always work together.", options: ["get on", "give up", "look up", "fall out"], answer: 0 },
          { q: "I ______ my grandmother because she started her own business at the age of sixty.", options: ["come up with", "look up to", "count on", "make up"], answer: 1 },
          { q: "We need to ______ a good idea for the class party.", options: ["look up to", "fall out with", "come up with", "get on with"], answer: 2 },
          { q: "Leo and Sam ______ over a football game, but they are friends again now.", options: ["made up", "fell out", "gave up", "looked up"], answer: 1 },
          { q: "After a week of silence, the two friends finally ______.", options: ["fell out", "came up", "gave up", "made up"], answer: 3 },
          { q: "You can ______ me. I'll help you carry the boxes on Saturday.", options: ["count on", "give up", "fall out with", "come up with"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Word building",
        instruction: "Complete each sentence with the correct form of the word in brackets.",
        items: [
          "Chloe is a very [[cheerful]] person. (cheer)",
          "Real [[friendship]] is built on trust. (friend)",
          "I felt very [[nervous]] before my first day at camp. (nerve)",
          "The walk was hard, but reaching the top was a great [[achievement]]. (achieve)",
          "Mia always tells the truth: she is very [[honest]]. (honesty)",
          "Grace was really [[helpful]] when I failed my test. (help)",
        ],
      },
    ],
  },

  grammar: {
    title: "Linking ideas: result, contrast and reason",
    notice:
      "Find these sentences in the story. Which ones show a result? Which ones show a contrast? I was so nervous that I couldn't eat breakfast. / She was such a cheerful person that it was impossible to feel sad near her. / Although the leaders were kind, I spent the first evening alone. / Despite the rain, we kept going.",
    rules: [
      [
        "so + adjective / adverb + that + clause",
        "I was so nervous that I couldn't eat breakfast",
        "A result. Use so with an adjective or adverb on its own (so nervous, so quickly), and with many / much (so many people).",
      ],
      [
        "such + (a / an) + adjective + noun + that + clause",
        "She was such a cheerful person that it was impossible to feel sad near her",
        "A result. Use such when there is a noun: such a cheerful person, such bad weather (uncountable or plural nouns have no a / an).",
      ],
      [
        "too + adjective + (for someone) + to-infinitive",
        "the path became too slippery to walk on quickly",
        "More than is possible or good, so the result is negative. Do not repeat the object: too slippery to walk on (not 'to walk on it').",
      ],
      [
        "adjective + enough + to-infinitive; enough + noun",
        "I'm not fit enough to do this",
        "Enough comes after an adjective (fit enough) but before a noun (enough time).",
      ],
      [
        "although + clause; despite / in spite of + noun or -ing; because of + noun; therefore + result",
        "Despite the rain, we kept going",
        "Although and despite show contrast; because of gives a reason; therefore (more formal) gives a result and comes after a full stop or a semicolon.",
      ],
    ],
    signals: {
      head: ["Contrast", "Reason", "Result"],
      rows: [
        ["although / even though + clause", "because / as + clause", "so + clause; so … that; such … that"],
        ["despite / in spite of + noun or -ing", "because of + noun", "therefore / as a result (new sentence)"],
      ],
    },
    vn: "Tiếng Việt nói \"Tuy … nhưng …\" và \"Vì … nên …\", nhưng tiếng Anh KHÔNG dùng \"although … but\" hay \"because … so\" trong cùng một câu. Chọn một từ nối thôi: \"Although it rained, we kept going.\" hoặc \"It rained, but we kept going.\"",
    trap: [
      { wrong: "Although it rained, but we kept going.", right: "Although it rained, we kept going.", why: "Use although or but, not both in one sentence." },
      { wrong: "Despite it rained heavily, we reached the top.", right: "Despite the heavy rain, we reached the top.", why: "Despite is followed by a noun or an -ing form, not by a clause." },
      { wrong: "The box is too heavy for me to carry it.", right: "The box is too heavy for me to carry.", why: "After too … to, do not repeat the object: the box is already the thing you carry." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "It was ______ a hot day that we stayed by the lake all afternoon.", options: ["so", "such", "too", "very"], answer: 1 },
          { q: "Daniel is not old ______ to join the climbing club.", options: ["too", "so", "enough", "such"], answer: 2 },
          { q: "______ the long journey, Chloe was full of energy.", options: ["Despite", "Although", "Because of", "Therefore"], answer: 0 },
          { q: "The film was ______ boring that we left after half an hour.", options: ["such", "so", "too", "enough"], answer: 1 },
          { q: "We cancelled the picnic ______ the storm.", options: ["although", "despite", "because", "because of"], answer: 3 },
          { q: "Mia studied very hard; ______, she passed the test easily.", options: ["although", "despite", "therefore", "because"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete with one word",
        instruction: "Complete each sentence with so, such, too, enough, although or despite.",
        items: [
          "The water was [[too]] cold to swim in.",
          "Leo is [[such]] a good listener that everyone tells him their problems.",
          "[[Although]] we live far apart, we talk every week.",
          "Are you tall [[enough]] to reach the top shelf?",
          "[[Despite]] feeling tired, Grace finished the walk.",
          "The test was [[so]] easy that everyone finished early.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same, beginning with the words given.",
        items: [
          { q: "The path was very slippery. We couldn't walk on it quickly. → The path was too …", answer: "The path was too slippery for us to walk on quickly." },
          { q: "It rained heavily, but we kept going. → Despite …", answer: "Despite the heavy rain, we kept going." },
          { q: "Chloe is very cheerful. Everyone likes her. → Chloe is such …", answer: "Chloe is such a cheerful person that everyone likes her." },
          { q: "Leo is very clever. He can solve the puzzle. → Leo is clever …", answer: "Leo is clever enough to solve the puzzle." },
          { q: "Because the weather was bad, we arrived late. → Because of …", answer: "Because of the bad weather, we arrived late." },
          { q: "Although she was tired, she helped me. → Despite …", answer: "Despite being tired, she helped me." },
        ],
      },
    ],
  },

  listening: {
    title: "Friendship Friday on school radio",
    context: "You will hear Sam presenting a school radio programme. He talks to two students, Daniel and Mia, about making friends and keeping them.",
    speakers: {
      Sam: "male, British, Year 10 student, presenter of the school radio programme",
      Daniel: "male, Canadian, Year 10 student, new at the school this year",
      Mia: "female, Irish, Year 9 student, warm and talkative",
    },
    script: [
      ["Sam", "Welcome back to Friendship Friday on Riverside Radio. Today I'm talking to Mia and Daniel. Daniel, you joined our school this year. Was it hard to make friends?"],
      ["Daniel", "At first, yes. I moved here from Toronto in January, and I didn't know anyone. I was too shy to talk to people at lunch. But then I joined the chess club, and I met Leo there. We have a lot in common: we both love chess and old films. Now we hang out every weekend."],
      ["Sam", "Mia, what do you think makes a good friend?"],
      ["Mia", "For me, it's trust. A good friend is someone you can count on when things go wrong. Last year I failed a maths test, and I was so upset that I didn't want to talk to anyone. My friend Grace came round with some chocolate and helped me study for the next one."],
      ["Sam", "That's lovely. Do you ever fall out with your friends?"],
      ["Mia", "Of course! Everyone does. Grace and I had an argument about a group project once, and we didn't speak for three days. In the end, I apologised, and we made up. Although it was difficult, I learned to say sorry first."],
      ["Daniel", "I think good friends are honest, too. Leo tells me when I'm wrong, which I don't always enjoy, but he's usually right."],
      ["Sam", "Any advice for students who feel lonely?"],
      ["Daniel", "Join a club. It's much easier to get on with people when you're doing something together."],
      ["Mia", "And don't give up after one bad day. Try to come up with something you can do together, like a walk or a small project."],
      ["Sam", "Great advice. Thanks, both of you. That's all for this week."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "How did Daniel make his first friend at the school?", options: ["He met him in the canteen.", "He joined the chess club.", "A teacher introduced them."], answer: 1 },
          { q: "Why did Mia and Grace fall out?", options: ["They argued about a group project.", "Grace failed a maths test.", "Mia forgot Grace's birthday."], answer: 0 },
          { q: "What advice does Daniel give to lonely students?", options: ["Talk to a teacher.", "Watch old films.", "Join a club."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Note completion",
        instruction: "Listen again. Complete the notes. Write ONE OR TWO WORDS OR A NUMBER from the programme.",
        items: [
          "Daniel moved to the school from [[Toronto]] in January.",
          "Daniel and Leo both love chess and [[old films]].",
          "For Mia, the most important thing in a friendship is [[trust]].",
          "After their argument, Mia and Grace didn't speak for [[three days|3 days]].",
          "Mia learned to say [[sorry]] first.",
        ],
      },
    ],
  },

  pron: {
    title: "Stress in four-syllable words",
    explain: [
      "A four-syllable word has one strong (stressed) syllable. Say it louder and longer, and say the other syllables quickly: ex-PE-ri-ence, re-LA-tion-ship, con-ver-SA-tion.",
      "Endings help. With -tion, -sion, -ic, -ity and -graphy, the stress usually falls on the syllable just before the ending: com-pe-TI-tion, sci-en-TIF-ic, ac-TIV-i-ty, ge-OG-ra-phy.",
      "Many words ending in -ary, -ory or -y have the stress near the start: NEC-es-sar-y, CAT-e-go-ry, DIF-fi-cul-ty.",
    ],
    drill: [
      "ex-PE-ri-ence: It was an amazing experience.",
      "re-LA-tion-ship: We have a good relationship.",
      "con-ver-SA-tion: We had a long conversation.",
      "un-der-STAND-ing: She is kind and understanding.",
      "NEC-es-sar-y: Is it necessary to bring a tent?",
      "ac-TIV-i-ty: Climbing was my favourite activity.",
      "in-de-PEN-dent: Camp made me more independent.",
    ],
    vn: "Người Việt hay đọc đều mọi âm tiết, nên từ dài nghe như đọc từng chữ một. Hãy nói âm tiết được nhấn to hơn, dài hơn và đọc lướt nhẹ các âm còn lại (thường là âm /ə/).",
    practice: [
      {
        kind: "choice",
        title: "A. Exam style: word stress",
        instruction: "Choose the word that has its main stress on a different syllable from the other three.",
        items: [
          { q: "", options: ["experience", "activity", "relationship", "conversation"], answer: 3, why: "con-ver-SA-tion: 3rd syllable. The others: 2nd." },
          { q: "", options: ["information", "necessary", "difficulty", "secondary"], answer: 0, why: "in-for-MA-tion: 3rd syllable. The others: 1st." },
          { q: "", options: ["celebration", "photographer", "understanding", "introduction"], answer: 1, why: "pho-TOG-ra-pher: 2nd syllable. The others: 3rd." },
          { q: "", options: ["community", "ability", "competition", "geography"], answer: 2, why: "com-pe-TI-tion: 3rd syllable. The others: 2nd." },
          { q: "", options: ["biology", "independent", "optimistic", "scientific"], answer: 0, why: "bi-OL-o-gy: 2nd syllable. The others: 3rd." },
        ],
      },
      {
        kind: "choice",
        title: "B. Find the stress",
        instruction: "Which syllable is stressed? Choose the answer.",
        items: [
          { q: "relationship", options: ["1st syllable", "2nd syllable", "3rd syllable", "4th syllable"], answer: 1 },
          { q: "necessary", options: ["1st syllable", "2nd syllable", "3rd syllable", "4th syllable"], answer: 0 },
          { q: "conversation", options: ["1st syllable", "2nd syllable", "3rd syllable", "4th syllable"], answer: 2 },
          { q: "activity", options: ["1st syllable", "2nd syllable", "3rd syllable", "4th syllable"], answer: 1 },
          { q: "category", options: ["1st syllable", "2nd syllable", "3rd syllable", "4th syllable"], answer: 0 },
          { q: "independent", options: ["1st syllable", "2nd syllable", "3rd syllable", "4th syllable"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you prefer spending time with one close friend or with a big group?",
      "What do you and your friends usually do at weekends?",
      "Have you ever tried something new that frightened you at first?",
      "How do you usually make up with a friend after an argument?",
    ],
    card: {
      cue: "Talk for one minute about a good friend.",
      points: ["who the friend is and how you met", "what you have in common", "one experience you shared"],
      explain: "and explain why this person is important to you.",
    },
    notes: [
      "Sam: neighbour, met at 7, same red bike",
      "in common: football, terrible jokes",
      "experience: lost in Westfield Forest, Year 7",
      "Sam calm → plan: follow the stream to a road",
      "why: can count on him; honest; never gives up on friends",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to talk about my friend Sam. He lives next door, and we met when we were seven, because we both had the same red bike. We have a lot in common: we love football, and we both tell terrible jokes.\n\nOne experience I will never forget happened in Year 7. We went for a walk in Westfield Forest and got completely lost. I was so frightened that I couldn't think clearly, but Sam stayed calm. He came up with a plan: we followed a stream until we found a road.\n\nSam is important to me because I can always count on him. Although he can be too honest sometimes, he never gives up on his friends.",
    },
    part3: [
      "Is it easier to make friends at school or online? Why?",
      "Why do friends sometimes fall out?",
      "Should people try new experiences even when they feel nervous?",
    ],
    phrases: [
      "I'd like to talk about …",
      "We met when …",
      "We have a lot in common: …",
      "One experience I will never forget is …",
      "I was so … that …",
      "… is important to me because …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email: a first experience",
        task: 2,
        prompt:
          "Your English-speaking friend Olivia has asked about something new you tried for the first time this year. Write an email to Olivia. Tell her what you did, how you felt and what happened, and say what you learned.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Thank her and give your news", develop: ["Thanks for your email.", "I've just tried … for the first time!"] },
          { role: "What happened", idea: "Where, who with, how you felt", develop: ["The wall looked so high that …", "Although …, I …"] },
          { role: "The turning point", idea: "A problem and how you solved it", develop: ["I almost gave up. Then … came up with a plan: …", "Despite my fear, I …"] },
          { role: "What you learned and close", idea: "One lesson; a question back", develop: ["I learned that …", "Have you tried anything new recently?"] },
        ],
        model:
          "Hi Olivia,\n\nThanks for your email. You asked about my year, so here's my big news: I've just tried rock climbing for the first time!\n\nMy cousin Leo took me to an indoor climbing centre in Westfield last Saturday. The wall looked so high that my hands started shaking before I even touched it. Although the instructor was very patient, I fell twice in the first ten minutes, and I almost gave up. Then Leo came up with a plan: I should only look at the next hold, not at the top. Despite my fear, I reached the top on my third try!\n\nI learned that it's worth trying again when something is difficult. Have you tried anything new recently?\n\nLove,\nMia",
        trap: "Do not write 'Although I was afraid, but I kept going.' Use although or but, never both in the same sentence.",
      },
      {
        label: "Writing B · Paragraph: a friend I look up to",
        task: 2,
        prompt:
          "Write a paragraph about a friend you look up to. Say who the friend is, describe their personality with examples, and explain what you have learned from them.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Who the friend is", develop: ["The friend I look up to most is …, who …"] },
          { role: "Personality 1", idea: "One quality with an example", develop: ["… is such a kind person that …"] },
          { role: "Personality 2", idea: "A second quality with a short story", develop: ["Last year, …; however, she did not give up.", "She trained so hard that …"] },
          { role: "What you learned", idea: "A lesson and a closing sentence", develop: ["Because of …, I have learned to …"] },
        ],
        model:
          "The friend I look up to most is Grace, who has been in my class since Year 6. Grace is such a kind person that everyone in our class goes to her with their problems. She is also very determined. Last year, she broke her arm just before the school sports day; however, she did not give up. She trained so hard after her arm got better that she won the 800-metre race in the spring. Despite being busy, she always finds time to help classmates who feel left out. Because of Grace, I have learned to be more patient and to keep trying when things go wrong. I am lucky to have such a good friend.",
        trap: "After 'despite', use a noun or an -ing form: 'Despite being busy', not 'Despite she is busy'.",
      },
    ],
  },

  study: {
    grammar: [
      ["so + adjective + that", "I was so nervous that I couldn't eat breakfast", "a result after an adjective"],
      ["such + a + adjective + noun + that", "She was such a cheerful person that it was impossible to feel sad near her", "a result after a noun phrase"],
      ["adjective + enough + to", "I'm not fit enough to do this", "enough comes after the adjective"],
      ["despite + noun", "Despite the rain, we kept going", "contrast + a noun, not a clause"],
    ],
    vocab: [
      ["get on with", "have a friendly relationship with someone"],
      ["look up to", "admire and respect someone"],
      ["come up with", "think of an idea or a plan"],
      ["count on", "trust someone to help you"],
      ["fall out with", "stop being friends after an argument"],
      ["left out", "not included in a group"],
    ],
    phrases: [
      "teams of four",
      "get on with each other",
      "the biggest challenge",
      "give up",
      "come up with a game",
      "have a lot in common",
      "say sorry first",
      "a good friend by your side",
    ],
    sentences: [
      "Despite the rain, we kept going.",
      "A good friend is someone you can count on when things go wrong.",
      "It's much easier to get on with people when you're doing something together.",
    ],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Word stress",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        {
          q: "",
          options: ["population", "economic", "situation", "majority"],
          answer: 3,
          why: "ma-JOR-i-ty is stressed on the 2nd syllable; pop-u-LA-tion, e-co-NOM-ic and sit-u-A-tion on the 3rd.",
        },
        {
          q: "",
          options: ["helicopter", "material", "supermarket", "dangerously"],
          answer: 1,
          why: "ma-TE-ri-al is stressed on the 2nd syllable; HEL-i-cop-ter, SU-per-mar-ket and DAN-ger-ous-ly on the 1st.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "The hill was ______ steep that we had to stop every ten minutes.",
          options: ["such", "too", "so", "enough"],
          answer: 2,
          why: "so + adjective + that shows a result. 'Such' needs a noun, and 'too' is not followed by 'that'.",
        },
        {
          q: "______ living in different countries, the two girls are still close friends.",
          options: ["Despite", "Although", "Because of", "However"],
          answer: 0,
          why: "The gap is followed by an -ing form (living) and the meaning is contrast, so we need 'despite'. 'Although' needs a clause.",
        },
        {
          q: "When I was younger, I really looked up ______ my older cousin.",
          options: ["on", "for", "with", "to"],
          answer: 3,
          why: "'Look up to someone' means admire and respect them. The other prepositions do not make a phrasal verb with this meaning.",
        },
        {
          q: "Chloe: \"I'm sorry I was rude to you yesterday.\" – Grace: \"______\"",
          options: ["You're welcome.", "Don't worry. Let's forget about it.", "Congratulations!", "Yes, please."],
          answer: 1,
          why: "A good reply to an apology accepts it: 'Don't worry.' 'You're welcome' answers 'Thank you'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "The camp / be / so / exciting / that / I / not want / go home.",
          options: [
            "The camp was so exciting that I didn't want to go home.",
            "The camp was such exciting that I didn't want to go home.",
            "The camp was so exciting that I didn't want going home.",
            "The camp was so excited that I didn't want to go home.",
          ],
          answer: 0,
          why: "so + adjective + that; 'want' is followed by a to-infinitive; 'exciting' describes the camp ('excited' describes how a person feels).",
        },
        {
          q: "It / be / such / beautiful day / that / we / decide / have / picnic.",
          options: [
            "It was such beautiful day that we decided to have a picnic.",
            "It was so a beautiful day that we decided to have a picnic.",
            "It was such a beautiful day that we decided to have a picnic.",
            "It was such a beautiful day that we decided having a picnic.",
          ],
          answer: 2,
          why: "such + a + adjective + singular noun + that; 'decide' is followed by a to-infinitive.",
        },
        {
          q: "Although / Daniel / be / new / the school, / he / make / lot / friends / quickly.",
          options: [
            "Although Daniel was new at the school, but he made a lot of friends quickly.",
            "Although Daniel was new at the school, he made a lot of friends quickly.",
            "Although Daniel was new in the school, he made lots friends quickly.",
            "Although Daniel is new at the school, he makes a lot of friend quickly.",
          ],
          answer: 1,
          why: "Although is not used with 'but' in the same sentence; we say 'a lot of friends' (plural) and 'new at the school'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "The tea was too hot for me to drink.",
          options: [
            "The tea was hot enough for me to drink.",
            "The tea was so hot that I could drink it.",
            "The tea wasn't hot enough for me to drink.",
            "The tea was so hot that I couldn't drink it.",
          ],
          answer: 3,
          why: "too … to has a negative result: I could not drink it. 'So hot that I couldn't drink it' keeps this meaning.",
        },
        {
          q: "Although the test was difficult, Mia passed it easily.",
          options: [
            "Despite the difficult test, Mia passed it easily.",
            "Because the test was difficult, Mia passed it easily.",
            "The test was difficult, so Mia passed it easily.",
            "Despite the test was difficult, Mia passed it easily.",
          ],
          answer: 0,
          why: "The meaning is contrast. 'Despite' + noun phrase is correct; 'despite' cannot be followed by a clause, and 'because' and 'so' change the meaning.",
        },
        {
          q: "Leo stopped training because he had a bad knee.",
          options: [
            "Despite his bad knee, Leo gave up training.",
            "Because his bad knee, Leo gave up training.",
            "Because of his bad knee, Leo gave up training.",
            "Leo's knee was bad enough to keep training.",
          ],
          answer: 2,
          why: "'Because of' + noun phrase gives the same reason. 'Because' needs a clause, and 'despite' changes the meaning to contrast.",
        },
        {
          q: "The film was so interesting that we watched it twice.",
          options: [
            "It was such interesting film that we watched it twice.",
            "It was such an interesting film that we watched it twice.",
            "The film was too interesting for us to watch twice.",
            "The film wasn't interesting, so we watched it twice.",
          ],
          answer: 1,
          why: "so + adjective + that = such + an + adjective + noun + that. 'Such interesting film' needs 'an'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice E: Paragraph completion",
      instruction: "Read the paragraph and choose the sentence that best fills the gap.",
      passage: {
        paras: [
          "Moving to a new school can be frightening. Daniel, who moved from Toronto last January, felt too shy to speak to anyone at lunch for his first few weeks. ______ There he met Leo, and they soon found that they had a lot in common. Today, the two boys are best friends.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "Therefore, he decided never to eat lunch at school again.",
            "Despite this, he had already made many friends in his class.",
            "Toronto is one of the largest cities in Canada.",
            "Then a teacher suggested that he should join the chess club.",
          ],
          answer: 3,
          why: "The next sentence begins 'There he met Leo', so the gap must name a place: the chess club. The other sentences do not connect to 'There'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice F: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the paragraph.",
      passage: {
        paras: [
          "Last month, our class went on a two-day camping trip to the mountains.",
          "a. However, after a few minutes, Olivia came up with a clever idea: we could use our raincoats as a second roof.",
          "b. On the first night, it rained so heavily that water came into our tent.",
          "c. Thanks to her, we stayed dry and slept well until morning.",
        ],
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: ["a – b – c", "b – c – a", "b – a – c", "c – b – a"],
          answer: 2,
          why: "First the problem (b: the rain), then 'However' introduces the solution (a: Olivia's idea), and 'Thanks to her' refers back to Olivia (c).",
        },
      ],
    },
  ],

  vnTip:
    "Câu hỏi \"closest meaning\" với từ nối: kiểm tra 3 điều. (1) Quan hệ ý có giữ nguyên không: tương phản, nguyên nhân hay kết quả. (2) Cấu trúc có đúng không: despite + danh từ/V-ing, although + mệnh đề, such a + tính từ + danh từ. (3) Nghĩa khẳng định/phủ định có bị đảo không: \"too … to\" mang nghĩa phủ định (không thể làm).",
};
