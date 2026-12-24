/** B1 Unit 9, "News and media". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B1_09: CourseUnit = {
  level: "B1",
  no: 9,
  code: "B1-09",
  title: "News and media",
  theme: "Media",
  topic: "society",
  ielts: "Reading: True / False / Not Given; reporting what people said",
  goals: [
    "read a news report and decide if statements are TRUE, FALSE or NOT GIVEN",
    "report what people said and asked, using reported speech",
    "understand a radio news programme and complete notes",
    "say the /ɜː/ sound in word, world and heard clearly",
    "talk about a news story for one to two minutes",
    "write an email that reports what people said, and a short opinion essay",
  ],

  warmup: {
    intro: "Work with a partner. Think about how you found out about the news this week.",
    questions: [
      "Where do you usually get your news: TV, a newspaper, a website or social media?",
      "What was the last news story that you talked about with your family or friends?",
      "Do you believe everything you read online? Why or why not?",
    ],
  },

  reading: {
    title: "The photo that fooled a city",
    lead: "A strange photo spread across Vietnamese social media in a few hours. A group of school reporters in Hà Nội decided to find out the truth.",
    paras: [
      "On a Tuesday evening in March, a photo appeared on a popular social media page. It showed a huge fish, almost three metres long, next to a small boat on a lake. The headline said, \"Giant fish found in Hà Nội lake!\" The photo spread quickly. By the next morning, the post had more than 200,000 shares, and two online news sites had repeated the story without checking it.",
      "At a secondary school in Cầu Giấy, the students of the school's media club were not so sure. The club publishes a news website every two weeks, and its members, who are aged between thirteen and fifteen, have learned to check facts before they publish anything. \"The fish looked too perfect,\" said Annie, fourteen, the club's editor. \"I told my team that we needed to find the original photo first.\"",
      "The students used a reverse image search, a free tool that shows where else a picture has appeared online. Within twenty minutes, they found the same photo on a fishing website. It was seven years old, and it had been taken on a lake in another country. Someone had changed the background and added the name of the Hà Nội lake. The photo was a fake. \"We were surprised that it was so easy,\" Annie said. \"But we were more surprised that adults had believed it.\"",
      "Next, the team wrote to the two news sites. They asked one editor whether anyone had checked the photo before the story went online, and where the picture had come from. The editor replied that the site had been in a hurry. She said that she didn't know who had taken the photo, and she promised that they would correct the article the same day. The second site did not answer, but it removed the story the following week.",
      "The club's own report, under the headline \"No giant fish in our lake\", became the most-read article in its history. Ms Sutton said that she was proud of the students. She has been the club's teacher since it started. \"Some people think young people believe everything they see on their phones,\" she told us. \"These students have shown that the opposite can be true.\"",
      "So what advice do the young reporters have for readers? Annie said that the most important question was a simple one: where does this come from? \"If a story makes you very angry or very excited, stop for a moment,\" she said. \"Check who wrote it, look for the same news on other sites, and only share it when you're sure.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "Why did the media club think the photo might be false?", options: ["It came from a news site they did not trust.", "The fish looked too perfect.", "The boat in the photo was too small."], answer: 1 },
          { q: "How did the students find the original photo?", options: ["They asked the person who posted it.", "They phoned a fishing website.", "They used a reverse image search."], answer: 2 },
          { q: "What is the main message of the last paragraph?", options: ["Check a story before you share it.", "Never read the news on social media.", "Young people are better reporters than adults."], answer: 0 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "By the next morning, the photo had been shared more than 200,000 times.", answer: "TRUE" },
          { q: "All the students in the media club are fourteen years old.", answer: "FALSE" },
          { q: "The students found the original photo in less than half an hour.", answer: "TRUE" },
          { q: "Annie wants to become a journalist when she leaves school.", answer: "NOT GIVEN" },
          { q: "The first editor said that the site had checked the photo carefully.", answer: "FALSE" },
          { q: "The second news site removed the story.", answer: "TRUE" },
          { q: "Ms Sutton teaches English at the school.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
        instruction: "Choose the correct heading for paragraphs B, C and E from the list of headings. There are more headings than paragraphs.",
        headings: [
          "A fish that broke a record",
          "Young reporters with doubts",
          "Why adults stopped reading newspapers",
          "The club's most popular story",
          "Finding the original in minutes",
          "A new law about fake news",
        ],
        items: [
          { para: "Paragraph B", answer: 1 },
          { para: "Paragraph C", answer: 4 },
          { para: "Paragraph E", answer: 3 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "In the photo, the fish was next to a small [[boat]].",
          "The members of the club have learned to [[check facts]] before they publish anything.",
          "A reverse image search is a [[free tool]] that shows where else a picture has appeared online.",
          "The photo on the fishing website was [[seven years|7 years]] old.",
          "Ms Sutton said that she was [[proud]] of the students.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["headline", "noun", "the title of a news story, in large letters", "The headline on the front page was about the floods."],
      ["spread", "verb", "move quickly to many people or places", "Bad news spreads fast in a small village."],
      ["share", "verb / noun", "send something you have seen online to other people", "Please don't share that video until we know it's true."],
      ["post", "noun / verb", "a message, photo or video that someone puts online", "Her post about the new café got hundreds of likes."],
      ["reporter", "noun", "a person who finds and writes news stories", "A reporter from the local TV station came to our school."],
      ["editor", "noun", "the person who decides what goes in a newspaper or on a news website", "The editor asked me to make my article shorter."],
      ["publish", "verb", "print something or put it online for people to read", "The magazine publishes a new issue every month."],
      ["check the facts", "phrase", "find out if information is true", "Good reporters always check the facts before they write."],
      ["fake", "adj", "not real, but made to look real", "The website was full of fake photos."],
      ["in a hurry", "phrase", "needing to do something quickly", "I was in a hurry, so I didn't read the whole article."],
      ["correct", "verb", "make something right", "The newspaper corrected the mistake the next day."],
      ["remove", "verb", "take something away", "The company removed the video because it was false."],
    ],
    vn: "\"post\" (bài đăng) và \"share\" (chia sẻ) vừa là danh từ vừa là động từ: \"a post\", \"to post a photo\". \"Editor\" là biên tập viên, người quyết định đăng gì; người đi lấy tin và viết bài là \"reporter\" hoặc \"journalist\".",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "The [[headline]] was in big red letters: \"School wins national prize\".",
          "The news about the storm [[spread]] quickly across the country.",
          "Our club [[publishes]] a short magazine every month.",
          "The newspaper [[corrected]] the mistake in the next day's paper.",
          "The website [[removed]] the photo because it was a fake.",
          "She was [[in a hurry]], so she forgot to check the facts.",
        ],
      },
    ],
  },

  grammar: {
    title: "Reported speech: statements and questions",
    notice: "Find these sentences in the text. What were the people's actual words? Ms Sutton said that she was proud of the students. / The editor replied that the site had been in a hurry. / She promised that they would correct the article. / They asked one editor whether anyone had checked the photo.",
    rules: [
      ["say / tell + (that) + one tense back", "Ms Sutton said that she was proud of the students.", "\"I am proud\" → she said (that) she was proud. Tell needs a person (she told us that…); say does not (NOT she said us)."],
      ["past simple / present perfect → past perfect", "The editor replied that the site had been in a hurry.", "\"We were in a hurry\" → she replied that they had been in a hurry. Form: had + past participle."],
      ["will → would, can → could", "she promised that they would correct the article the same day", "\"We will correct it\" → she promised (that) they would correct it."],
      ["Yes/no questions: ask + if / whether", "They asked one editor whether anyone had checked the photo", "No do / does / did and no question mark. Use normal word order: subject + verb."],
      ["Wh- questions: ask + wh- word + subject + verb", "where the picture had come from", "\"Where did the picture come from?\" → they asked where the picture had come from."],
    ],
    signals: {
      head: ["Direct speech", "Reported speech"],
      rows: [
        ["am / is / are", "was / were"],
        ["present simple: \"I know\"", "past simple: she knew"],
        ["past simple / present perfect", "past perfect: had + past participle"],
        ["will / can", "would / could"],
        ["today / tomorrow / here", "that day / the next day / there"],
      ],
    },
    vn: "Tiếng Việt không đổi thì khi thuật lại lời nói, nên người học hay viết \"He asked me where do I live\". Mẹo: lùi một thì (is → was, will → would), và câu hỏi gián tiếp dùng trật tự câu kể, không có \"do / did\": \"He asked me where I lived.\"",
    trap: [
      { wrong: "She said me that the bus was late.", right: "She told me that the bus was late.", why: "Say does not take a person directly. Use tell + person, or say (that) + clause." },
      { wrong: "He asked me where did I live.", right: "He asked me where I lived.", why: "A reported question uses normal word order (subject + verb) and no did." },
      { wrong: "The editor said that she will correct the article.", right: "The editor said that she would correct the article.", why: "After a past reporting verb like said, will usually becomes would." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "Laura ___ me that she had finished the report.", options: ["said", "told"], answer: 1 },
          { q: "He said that he ___ the film the week before.", options: ["had seen", "has seen"], answer: 0 },
          { q: "The reporter asked me ___ I lived near the lake.", options: ["that", "if"], answer: 1 },
          { q: "My teacher asked us what time ___.", options: ["the class started", "did the class start"], answer: 0 },
          { q: "Mia said she ___ call me later, but she forgot.", options: ["will", "would"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Report the statements",
        instruction: "Complete the reported sentences. Write one or two words in each gap.",
        items: [
          "\"I'm a reporter.\" → He said that he [[was]] a reporter.",
          "\"We can help you.\" → They said that they [[could]] help us.",
          "\"I have lost my phone.\" → She said that she [[had lost]] her phone.",
          "\"I'll be late.\" → Tony told me that he [[would]] be late.",
          "\"The story isn't true.\" → The editor said that the story [[wasn't|was not]] true.",
        ],
      },
      {
        kind: "gaps",
        title: "C. Report the questions",
        instruction: "Complete the reported questions. Write one or two words in each gap.",
        items: [
          "\"Do you read the news every day?\" → She asked me [[if|whether]] I read the news every day.",
          "\"Where do you work?\" → He asked me where I [[worked]].",
          "\"Have you checked the photo?\" → They asked whether we [[had checked]] the photo.",
          "\"What time does the programme start?\" → I asked what time the programme [[started]].",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "She said me that the news was false.", answer: "She told me that the news was false. (or: She said that the news was false.)" },
          { q: "He asked me where was the station.", answer: "He asked me where the station was." },
          { q: "The editor asked did we have any photos.", answer: "The editor asked if we had any photos. (or: …whether we had any photos.)" },
        ],
      },
    ],
  },

  listening: {
    title: "City Radio: the morning news",
    context: "You will hear a local radio news programme. The newsreader, Lily, talks to the reporter Dylan about a new bus service in Hà Nội.",
    speakers: {
      Lily: "female, Vietnamese accent, radio newsreader, clear and calm",
      "Dylan": "male, Vietnamese accent, young reporter, lively",
    },
    script: [
      ["Lily", "Good morning. This is City Radio, and it's eight o'clock. Our top story this morning: from next month, buses will run through the night on three routes in Hà Nội. Our reporter Dylan was at the announcement yesterday. Dylan, what did they say?"],
      ["Dylan", "Morning, Lily. Well, the manager of the bus company, Mr Wallace, said that the night buses would start on the first of May. He told reporters that they'd run every thirty minutes, from eleven at night until five in the morning."],
      ["Lily", "And which areas will they cover?"],
      ["Dylan", "Three routes at first. One goes to the airport, one goes along the river, and the third one connects the two main hospitals. Mr Wallace said that hospital workers had asked for a night service for years."],
      ["Lily", "That makes sense. What about the price?"],
      ["Dylan", "Erm, that was the first question from the audience. A student asked whether the tickets would cost more at night. Mr Wallace said no, it'd be the same price as a day ticket, eight thousand dong."],
      ["Lily", "Good news for students, then. Were people happy about the plan?"],
      ["Dylan", "Mostly, yes. I spoke to a few people outside. One nurse, Mrs Tucker, told me she usually finished work at midnight, and she said a taxi home cost her nearly a hundred thousand dong. So she was really pleased. But a café owner asked me if the buses would be safe late at night."],
      ["Lily", "And what did the company say about that?"],
      ["Dylan", "Mr Wallace said every bus would have cameras and a second member of staff on board. He also said they'd check the service after six months. If not enough people use it, they might stop it."],
      ["Lily", "So, use it or lose it! How can people find the timetable?"],
      ["Dylan", "It's on the company's app now, and there'll be paper timetables at every stop from next week."],
      ["Lily", "Thanks, Dylan. And now, let's look at the weather."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "What is the main news story?", options: ["a new bus service at night", "a new bus to the airport only", "a change in bus prices"], answer: 0 },
          { q: "Why is the nurse pleased?", options: ["She lives near the airport.", "She wants to work at night.", "Her taxi home is expensive."], answer: 2 },
          { q: "What will happen after six months?", options: ["The tickets will cost more.", "The company will check the service.", "Two more routes will open."], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Listen again. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Night buses start: 1st [[May]]",
          "Buses run every [[30|thirty]] minutes",
          "One route connects the two main [[hospitals]]",
          "Ticket price: [[8,000|eight thousand|8000]] dong",
          "On every bus: cameras and a second member of [[staff]]",
          "Timetable: on the company's [[app]]",
        ],
      },
    ],
  },

  pron: {
    title: "The /ɜː/ sound: word, world, heard",
    explain: [
      "The long sound /ɜː/ is in word, world, heard, first, learn, turn and nurse. Keep your mouth relaxed and half open, and do not move your lips. In British English, there is no /r/ sound after it.",
      "Many spellings make this sound: or (word, world, work), ear (heard, learn, early), ir (first, bird), ur (turn, nurse), er (her, person).",
      "Be careful with pairs: work /wɜːk/ and walk /wɔːk/ are different words, and heard /hɜːd/ rhymes with word, but hear /hɪə/ does not.",
    ],
    drill: [
      "The first word I heard was \"news\".",
      "She works for a world news website.",
      "The nurse learned the news early.",
      "Her first report was about birds in the park.",
      "Have you heard the world news this morning?",
      "Turn the page and read the third word.",
    ],
    vn: "Người Việt hay đọc \"work\" giống \"walk\" và \"word\" giống \"wo\". Âm /ɜː/ gần với âm \"ơ\" kéo dài, nhưng không tròn môi. Nhớ giữ âm cuối: word có /d/, work có /k/, learn có /n/.",
    practice: [
      {
        kind: "choice",
        title: "Find the /ɜː/ sound",
        instruction: "Say the three words aloud. Choose the word with the /ɜː/ sound.",
        items: [
          { q: "1", options: ["walk", "work", "wake"], answer: 1 },
          { q: "2", options: ["hear", "here", "heard"], answer: 2 },
          { q: "3", options: ["first", "fast", "feast"], answer: 0 },
          { q: "4", options: ["torn", "turn", "tone"], answer: 1 },
          { q: "5", options: ["shirt", "short", "sheet"], answer: 0 },
          { q: "6", options: ["board", "bead", "bird"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "How do you usually get the news?",
      "Do you prefer reading the news or watching it? Why?",
      "What kind of news are you most interested in?",
      "Did your family watch the news a lot when you were a child?",
    ],
    card: {
      cue: "Describe a news story that you heard or read recently.",
      points: ["what the story was about", "where you heard or read it", "what people said about it"],
      explain: "and explain why you remember this story.",
    },
    notes: ["news website, then TV news", "students in Thanh Hóa: robot", "robot picks up rubbish from rivers", "teacher said: six months, old phone parts", "remember: good news, useful idea"],
    model: {
      band: "around Band 6",
      text:
        "I'd like to talk about a story I read about two weeks ago on a news website. Later, I also saw it on the evening news with my parents.\n\nThe story was about a group of students from a secondary school in Thanh Hóa. They built a small robot that can collect rubbish from rivers. It moves on the water and picks up plastic bottles and bags, so people don't need to go into the dirty water.\n\nIn the TV report, the students' teacher said that the project had taken six months. She said that they had used old phone parts, so the robot was very cheap. A reporter asked one boy if he was nervous, and he said he was a bit scared but very proud.\n\nI remember this story because it was good news for a change. Usually the news is about accidents or bad weather. It showed me that young people can have really useful ideas, and I hope more schools try something like this.",
    },
    part3: [
      "Why do many young people prefer to get their news from social media?",
      "Should schools teach students how to check if a news story is true?",
      "Do you think newspapers will still exist in twenty years? Why or why not?",
    ],
    phrases: [
      "I'd like to talk about…",
      "I first heard about it on…",
      "The story was about…",
      "According to the report, …",
      "He / She said that…",
      "I remember it because…",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Email",
        task: 2,
        prompt:
          "Last week, a writer visited your school and gave a talk. Your friend Hannah was ill and missed it. Write an email to Hannah. In your email, tell Hannah what the writer said, report one or two questions that students asked, and say what you thought of the talk.",
        target: "100–140 words",
        plan: [
          { role: "Opening", idea: "Hope your friend is better; say why you are writing", develop: ["You missed a great talk"] },
          { role: "What the writer said", idea: "Two or three things", develop: ["He / She told us that…", "He / She said that… (one tense back)"] },
          { role: "Questions", idea: "One or two questions from students", develop: ["X asked him / her where…", "Y asked whether…"] },
          { role: "Close", idea: "Your opinion; sign off", develop: ["I really enjoyed it", "Take care,"] },
        ],
        model:
          "Hi Hannah,\n\nI hope you're feeling better! You missed a great talk yesterday, so here's what happened.\n\nThe writer, Mr Warren, told us that he had written his first story when he was only twelve. He said that he still wrote for two hours every morning, before breakfast. He also said that reading was more important than talent.\n\nAt the end, Nick asked him where he got his ideas. Mr Warren said that most of them came from listening to people on the bus! Then a girl in Year 9 asked whether he would visit our school again, and he promised that he would come back next year.\n\nI really enjoyed it. I'll lend you the book he signed for our class.\n\nTake care,\nZoe",
      },
      {
        label: "Writing 2 · IELTS Task 2 (short version)",
        task: 2,
        prompt:
          "These days, many young people read the news on social media rather than in newspapers or on television. Is this a positive or a negative development? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
        target: "120–150 words at B1 (the real test asks for at least 250 words)",
        plan: [
          { role: "Intro", idea: "Say the topic in your own words; give your opinion", develop: ["rather than → instead of", "In my opinion, this is mostly…"] },
          { role: "Body 1", idea: "Main reason, with an example", develop: ["false stories spread quickly", "For example, …"] },
          { role: "Body 2", idea: "A second reason, and one point on the other side", develop: ["people only see news they like", "To be fair, social media is fast and free"] },
          { role: "Conclusion", idea: "Repeat your view and give advice", develop: ["In conclusion, …", "check important stories on a trusted site"] },
        ],
        model:
          "Nowadays, a lot of young people get their news from social media instead of newspapers or the TV news. In my opinion, this is mostly a negative development.\n\nThe main reason is that false stories spread very quickly online. Anyone can post a photo or a headline, and many users share it without checking. For example, last year a fake story about a school closing in my city was shared thousands of times in one day.\n\nAnother problem is that social media usually shows people the kind of news they already like, so they may miss important stories. To be fair, social media is fast and free, and it can tell people about an emergency quickly.\n\nIn conclusion, young people do not need to stop using social media, but they should always check important stories on a trusted news website.",
        trap: "Do not copy the question into your introduction. Use your own words (rather than → instead of; on television → the TV news), and give your opinion clearly in the first paragraph.",
      },
    ],
  },

  study: {
    grammar: [
      ["say + (that) + one tense back", "Ms Sutton said that she was proud of the students", "\"I am proud\" → she said she was proud"],
      ["past → past perfect", "The editor replied that the site had been in a hurry", "\"We were in a hurry\" → had been in a hurry"],
      ["ask + whether / if", "whether anyone had checked the photo before the story went online", "a yes/no question: normal word order, no did, no question mark"],
      ["ask + wh- word + subject + verb", "Nick asked him where he got his ideas", "\"Where do you get your ideas?\" → where he got his ideas"],
    ],
    vocab: [
      ["headline", "the title of a news story"],
      ["spread", "move quickly to many people"],
      ["publish", "print or put online for people to read"],
      ["fake", "not real, but made to look real"],
      ["in a hurry", "needing to do something quickly"],
      ["remove", "take something away"],
    ],
    phrases: ["check facts", "a reverse image search", "the story went online", "correct the article", "the most-read article", "share a post", "in a hurry", "look for the same news on other sites"],
    sentences: ["The fish looked too perfect.", "These students have shown that the opposite can be true.", "Check who wrote it, look for the same news on other sites, and only share it when you're sure."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "She [[told|said to]] me that the bus had already left.",
        "The reporter asked [[if|whether]] the photo was real.",
        "The newspaper [[published]] the story on its front page.",
        "He said that he [[would]] call back later.",
        "Big news can [[spread]] across the world in a few minutes.",
        "Before you share a post, always check the [[facts]].",
      ],
    },
  ],

  vnTip: "Khi nghe tin tức tiếng Anh, chọn một câu nói trực tiếp (\"I'm very happy…\") rồi viết lại bằng câu tường thuật: \"She said that she was very happy…\". Mỗi ngày 3 câu, nhớ lùi thì và không dùng \"did\" trong câu hỏi gián tiếp.",
};
