/** B1 Unit 6, "Life online". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B1_06: CourseUnit = {
  level: "B1",
  no: 6,
  code: "B1-06",
  title: "Life online",
  theme: "Technology",
  topic: "science",
  ielts: "Writing Task 2: advantages and disadvantages (short version); giving opinions in a discussion",
  goals: [
    "read an opinion article about social media and follow the writer's argument",
    "use the first and second conditional to talk about real and imagined situations",
    "understand a discussion between students about a social media break",
    "break long sentences into chunks when you speak",
    "talk about a website or app you find useful for one to two minutes",
    "write an email of advice and a short advantages and disadvantages essay",
  ],

  warmup: {
    intro: "Work with a partner. Put your phone on the desk, but don't open it!",
    questions: [
      "How many hours a day do you think you spend online?",
      "Which three apps do you open most often? What do you use them for?",
      "What would you do if you had no phone for a whole week?",
    ],
  },

  reading: {
    title: "One week offline",
    lead: "Chloe Johnson, 17, spent seven days without social media. Here is what she learned, and what she now thinks about life online.",
    paras: [
      "Last month, my English teacher gave our class an unusual challenge: one week without social media. We could use our phones for calls, for messages to our families and for homework, but no videos, no posts and no likes. Most of my classmates laughed. \"If I stop scrolling, I'll miss everything,\" my friend Adam said. In the end, only six of us agreed to try, and I was one of them.",
      "The first two days were hard. I picked up my phone more than fifty times a day without thinking, and every time I put it down again with nothing to do. I felt left out, too. My friends were sharing photos from a birthday party, and I couldn't see them. But on the third day, something changed. I started reading a novel on the bus instead of watching short videos, and I finished it by Friday.",
      "To be fair, social media has real advantages. It keeps us in touch with relatives who live far away. My uncle works in Japan, and we would hardly know his children if we didn't share photos online. It is also a fast way to learn. Last year, I taught myself to edit videos by watching free lessons, and now I make short films for my school club.",
      "However, the disadvantages are serious too. Many apps are designed to keep us online for as long as possible. One video ends and the next one starts automatically. Lots of teenagers I know sleep with their phones next to their pillows, and they check them as soon as they wake up. If you sleep badly, you won't learn well the next day. It is that simple.",
      "There is also the problem of comparing ourselves with others. Online, everyone seems to have a perfect life: perfect holidays, perfect skin, perfect grades. Of course, people only post their best moments. During my week offline, I noticed that I felt calmer and less worried about how I looked.",
      "So would I give up social media forever? Honestly, no. If I deleted every app, I would lose contact with some friends, and I would miss useful groups for school. But I have made two rules for myself. I don't use my phone in bed, and I turn off notifications while I study. If you try these rules for a week, I think you'll be surprised. Our phones should work for us, not the other way round.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "What was the teacher's challenge?", options: ["to stop using phones completely for a week", "to stop using social media for a week", "to post something new every day"], answer: 1 },
          { q: "What happened on the third day?", options: ["Chloe started reading a novel on the bus.", "Chloe went back to social media.", "Chloe went to a birthday party."], answer: 0 },
          { q: "What is the writer's opinion at the end?", options: ["Teenagers should not use social media at all.", "Social media is only useful for school work.", "Social media is useful, but people need some rules."], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Most students in Chloe's class agreed to try the challenge.", answer: "FALSE" },
          { q: "During the challenge, Chloe was allowed to use her phone for homework.", answer: "TRUE" },
          { q: "Chloe's uncle visits Vietnam every year.", answer: "NOT GIVEN" },
          { q: "Chloe learned to edit videos in a class at school.", answer: "FALSE" },
          { q: "Chloe felt calmer during her week offline.", answer: "TRUE" },
        ],
      },
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
        instruction: "Choose the correct heading for paragraphs B, D and E from the list of headings. There are more headings than paragraphs.",
        headings: [
          "Apps that never let us stop",
          "A difficult start, then a surprise",
          "A new law for schools",
          "Everyone else looks perfect",
          "Staying close and learning fast",
          "Why screens hurt your eyes",
        ],
        items: [
          { para: "Paragraph B", answer: 1 },
          { para: "Paragraph D", answer: 0 },
          { para: "Paragraph E", answer: 3 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "At first, Chloe picked up her phone more than [[fifty times|50 times]] a day.",
          "On the bus, she read a [[novel]] instead of watching short videos.",
          "Chloe's uncle works in [[Japan]].",
          "Many teenagers sleep with their phones next to their [[pillows]].",
          "While she studies, Chloe turns off [[notifications]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["challenge", "noun", "something new and difficult that tests you", "Learning to ride a motorbike in Hà Nội traffic is a real challenge."],
      ["scroll", "verb", "move up or down a screen to see more", "He scrolled through his cousin's wedding photos for an hour."],
      ["feel left out", "phrase", "feel sad because other people are doing something without you", "I felt left out when my friends went to the cinema without me."],
      ["keep in touch (with)", "phrase", "stay in contact with someone", "My best friend moved to Canada, but we keep in touch by video call."],
      ["relative", "noun", "a member of your family", "We visit our relatives in Nam Định every Tết."],
      ["edit", "verb", "change a video, photo or text to make it better", "She edits all her photos before she shares them."],
      ["automatically", "adv", "by itself, without a person doing anything", "The lights turn off automatically at midnight."],
      ["compare", "verb", "look at two people or things to see how they are different", "Don't compare your English with your friend's. Compare it with your English last year."],
      ["post", "verb / noun", "put a photo or message online; a photo or message that you put online", "He posts a photo of his lunch every day."],
      ["offline", "adj / adv", "not connected to the internet", "You can use this map app offline."],
      ["delete", "verb", "remove something from a phone or computer", "I deleted some old videos because my phone was full."],
      ["notification", "noun", "a message on your phone that tells you something new has happened", "My phone makes a sound for every notification."],
    ],
    vn: "\"relative\" (danh từ) là họ hàng, không phải \"liên quan\". \"post\" vừa là động từ vừa là danh từ: post a photo / a new post. Nhớ đọc rõ âm cuối /t/ trong post và delete.",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "My cousin lives in Germany, but we [[keep in touch]] by video call every Sunday.",
          "I [[deleted]] all the old photos to make space on my phone.",
          "The next episode starts [[automatically]], so it's easy to watch for hours.",
          "Everyone in my group was invited to the party except me, so I [[felt left out]].",
          "Moving to a new school in the middle of the year is a big [[challenge]].",
          "Try not to [[compare]] yourself with the people you see online.",
        ],
      },
    ],
  },

  grammar: {
    title: "First and second conditional",
    notice: "Find these sentences in the text. Which ones talk about something that can really happen? Which one imagines a situation that is not true now? If I stop scrolling, I'll miss everything. / If you sleep badly, you won't learn well the next day. / If I deleted every app, I would lose contact with some friends.",
    rules: [
      ["First conditional: if + present simple, will + verb", "If I stop scrolling, I'll miss everything.", "A real possibility in the present or future. We think it can really happen."],
      ["First conditional: negative", "If you sleep badly, you won't learn well the next day.", "won't = will not. The if-part uses the present simple, never will."],
      ["Second conditional: if + past simple, would + verb", "If I deleted every app, I would lose contact with some friends.", "An imagined or unlikely situation, now or in the future. The past form does NOT mean past time."],
      ["The if-part can come second", "we would hardly know his children if we didn't share photos online", "No comma when if is in the middle. Use a comma when the if-part comes first."],
      ["Advice: If I were you, I'd …", "if I were you, Lily, I'd delete the video app first", "A second conditional for advice. We usually say were, not was, in this phrase."],
    ],
    signals: {
      head: ["First conditional (real, possible)", "Second conditional (imagined, unlikely)"],
      rows: [
        ["if + present simple", "if + past simple"],
        ["will / won't / can + verb", "would / wouldn't / could + verb"],
        ["If I see Mia, I'll tell her.", "If I saw a ghost, I'd run!"],
        ["I think it can happen.", "It is not true now, or I don't think it will happen."],
      ],
    },
    vn: "Tiếng Việt chỉ dùng \"nếu\" cho cả hai loại câu, nên người học hay viết \"If I will have time, I will call you\". Nhớ: không dùng will hoặc would ngay sau if. Câu loại 2 dùng thì quá khứ (If I had…) nhưng nói về điều tưởng tượng ở hiện tại hoặc tương lai.",
    trap: [
      { wrong: "If it will rain tomorrow, we will stay at home.", right: "If it rains tomorrow, we will stay at home.", why: "Do not use will in the if-part. Use the present simple." },
      { wrong: "If I have a lot of money, I would buy a new laptop.", right: "If I had a lot of money, I would buy a new laptop.", why: "With would in the result, the if-part takes the past simple." },
      { wrong: "If I would be you, I would talk to the teacher.", right: "If I were you, I would talk to the teacher.", why: "Never put would in the if-part. For advice, say If I were you." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "If you ___ your homework now, you'll have time to play later.", options: ["finish", "will finish", "finished"], answer: 0 },
          { q: "If I ___ a robot, I would ask it to tidy my room every day.", options: ["have", "had", "will have"], answer: 1 },
          { q: "We ___ late if we don't leave now.", options: ["would be", "were", "will be"], answer: 2 },
          { q: "If my grandmother had a smartphone, I ___ her photos every day.", options: ["will send", "would send", "send"], answer: 1 },
          { q: "What would you do if someone ___ your password?", options: ["found", "finds", "will find"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. First conditional",
        instruction: "Write the verb in brackets in the correct form.",
        items: [
          "If you (turn off) [[turn off]] notifications, you will study better.",
          "I (call) [[will call|'ll call]] you if the internet comes back.",
          "If she (not / sleep) [[doesn't sleep|does not sleep]] well tonight, she'll feel tired tomorrow.",
          "If they post that video, everyone in the school (see) [[will see|'ll see]] it.",
        ],
      },
      {
        kind: "gaps",
        title: "C. Second conditional",
        instruction: "Write the verb in brackets in the correct form.",
        items: [
          "If I (be) [[were|was]] a teacher, I would let students use phones in class.",
          "If we (live) [[lived]] in the countryside, we would spend less time online.",
          "My brother (be) [[would be|'d be]] happier if he played more sport.",
          "If you (can) [[could]] invent any app, what would it do?",
          "I (not / buy) [[wouldn't buy|would not buy]] that phone if I were you. It's too expensive.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "If I will see Laura tomorrow, I'll give her your message.", answer: "If I see Laura tomorrow, I'll give her your message." },
          { q: "If I had more free time, I will learn the guitar.", answer: "If I had more free time, I would learn the guitar." },
          { q: "If you don't charge your phone, it would stop working.", answer: "If you don't charge your phone, it will stop working." },
        ],
      },
    ],
  },

  listening: {
    title: "Club Talk: a social media break?",
    context: "You will hear three members of a university English club, Lily, Dylan and Sophie, discussing a plan for a social media break.",
    speakers: {
      Lily: "female, Vietnamese, university student, lively and quick",
      "Dylan": "male, Vietnamese, university student, calm and a little doubtful",
      Sophie: "female, British, exchange student, friendly",
    },
    script: [
      ["Lily", "OK, so the club leader wants us all to try a social media break next month. What do you two think?"],
      ["Dylan", "Hmm, I'm not sure. How long is it?"],
      ["Lily", "Ten days. It starts on the third of March."],
      ["Sophie", "Ten days isn't that long. Back home in Manchester, I did a whole month once."],
      ["Dylan", "Really? Wasn't it boring?"],
      ["Sophie", "The first week was, yeah. But then I started running in the mornings, and I slept much better. Before that, I used to check my phone at two in the morning!"],
      ["Lily", "That's me too. My screen time last week was six hours a day. Six! I was quite shocked, actually."],
      ["Dylan", "Well, I use social media for the club, remember? I run our page. If we stop posting for ten days, we'll lose followers."],
      ["Sophie", "Not necessarily. If you write the posts now, you can schedule them. The app posts them automatically."],
      ["Dylan", "Oh, I didn't know that. OK, that helps."],
      ["Lily", "And what about messages? My mum sends me messages all day."],
      ["Sophie", "Messages are fine, I think. The break is only for apps you scroll, you know, videos and photos."],
      ["Dylan", "Honestly, if I didn't have my phone at all, I'd be lost. I use it for maps, for the bus, for paying for things."],
      ["Lily", "Nobody's asking you to throw your phone in the lake, Dylan!"],
      ["Dylan", "Ha, OK, OK."],
      ["Sophie", "So what will we do instead? If we have nothing to do, people will just go back to their phones."],
      ["Lily", "Good point. How about a board game evening every Thursday? We could meet in the library café."],
      ["Sophie", "Great idea. And we could keep a diary, just a notebook, and write how we feel each day."],
      ["Dylan", "Fine, I'm in. But if I were you, Lily, I'd delete the video app first. Don't just log out."],
      ["Lily", "Ha! You're right. If it's on my phone, I'll open it."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why is Dylan worried about the break at first?", options: ["He thinks the club page will lose followers.", "He needs social media for his studies.", "He doesn't like board games."], answer: 0 },
          { q: "What happened when Sophie stopped using social media for a month?", options: ["She felt lonely.", "She slept much better.", "She read more books."], answer: 1 },
          { q: "What advice does Dylan give Lily at the end?", options: ["to turn off her phone at night", "to tell her mum about the break", "to delete the video app, not just log out"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Listen again. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Length of the break: [[10|ten]] days",
          "Lily's screen time last week: [[6|six]] hours a day",
          "Dylan's job in the club: he runs the club [[page]]",
          "Sophie's idea for the posts: write them now and [[schedule]] them",
          "Activity instead: a board game evening every [[Thursday]]",
          "Another idea: keep a [[diary|notebook]] about how we feel",
        ],
      },
    ],
  },

  pron: {
    title: "Chunking long sentences",
    explain: [
      "Long sentences are easier to say, and easier to understand, when you break them into chunks: small groups of words that belong together. Make a very short pause between chunks, never in the middle of one.",
      "Good places for a short pause: after the if-part of a conditional, before and, but and so, and after a time phrase at the start. Keep small words like the, a, to and of with the word that comes after them.",
      "In this book, / shows the end of a chunk: If I stop scrolling, / I'll miss everything.",
    ],
    drill: [
      "If I stop scrolling, / I'll miss everything.",
      "If you sleep badly, / you won't learn well / the next day.",
      "My uncle works in Japan, / and we share photos online.",
      "During my week offline, / I felt calmer / and less worried.",
      "If I deleted every app, / I would lose contact / with some friends.",
      "I don't use my phone in bed, / and I turn off notifications / while I study.",
    ],
    vn: "Người Việt hay đọc tiếng Anh từng từ một với nhịp đều, hoặc ngắt sai chỗ (the / phone). Hãy ngắt sau mệnh đề if và trước and, but, so; nói liền các từ trong cùng một cụm.",
    practice: [
      {
        kind: "choice",
        title: "Where is the best place for a short pause?",
        instruction: "Say each sentence aloud. Choose the version with the best chunks.",
        items: [
          { q: "If it rains tomorrow we'll stay at home.", options: ["If it rains / tomorrow we'll stay at home.", "If it rains tomorrow / we'll stay at home.", "If it / rains tomorrow we'll stay at home."], answer: 1 },
          { q: "I picked up my phone and put it down again.", options: ["I picked up my phone / and put it down again.", "I picked up my phone and put / it down again.", "I picked / up my phone and put it down again."], answer: 0 },
          { q: "After school on Friday I finished my novel.", options: ["After school on / Friday I finished my novel.", "After school on Friday I finished / my novel.", "After school on Friday / I finished my novel."], answer: 2 },
          { q: "If I had more time I would learn to edit videos.", options: ["If I had / more time I would learn to edit videos.", "If I had more time / I would learn to edit videos.", "If I had more time I would / learn to edit videos."], answer: 1 },
          { q: "My cousin lives in Canada but we talk every week.", options: ["My cousin lives in Canada / but we talk every week.", "My cousin lives in / Canada but we talk every week.", "My cousin lives in Canada but we / talk every week."], answer: 0 },
          { q: "You won't learn well if you sleep badly.", options: ["You won't / learn well if you sleep badly.", "You won't learn well if / you sleep badly.", "You won't learn well / if you sleep badly."], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "How much time do you spend online every day?",
      "What do you usually use the internet for?",
      "Do you prefer to read the news on your phone or on paper? Why?",
      "If you had no internet for a day, what would you do?",
    ],
    card: {
      cue: "Describe a website or app that you find useful.",
      points: ["what it is", "how you found it", "what you use it for"],
      explain: "and explain why it is useful to you.",
    },
    notes: [
      "dictionary app, English to Vietnamese, free",
      "found it in Grade 10: teacher showed our class",
      "use: new words, examples, pronunciation, my own lists",
      "review 15 minutes on the bus every morning",
      "useful: works offline, better vocab; if I lost it, feel lost",
    ],
    model: {
      band: "around Band 6",
      text:
        "I'd like to talk about a dictionary app that I use almost every day. It's an English to Vietnamese dictionary, and it's completely free.\n\nI found it when I was in Grade 10. My English teacher showed it to our class, because many of us used to translate whole sentences online, and our writing was full of strange mistakes.\n\nI mainly use it for new words. When I look up a word, the app shows me the meaning, some example sentences and the pronunciation, so I can listen and repeat. I also save words in my own lists, and I review them for about fifteen minutes on the bus every morning.\n\nI think it's really useful for two reasons. First, it works offline, so I can use it anywhere. Second, it has helped my vocabulary a lot. Honestly, if I lost this app tomorrow, I would feel quite lost, because it's like a teacher in my pocket.",
    },
    part3: [
      "What are the advantages and disadvantages of children using smartphones?",
      "Do you think people will spend more or less time online in the future? Why?",
      "Should schools teach students how to use social media safely?",
    ],
    phrases: [
      "I'd like to talk about …",
      "I mainly use it for …",
      "I think it's really useful for two reasons.",
      "First, … Second, …",
      "If I lost …, I would …",
      "Honestly, …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Email",
        task: 2,
        prompt:
          "Your cousin Leo, who is 14, has written to you. He says he spends too much time on his phone and his school results are getting worse. Write an email to Leo. In your email, show that you understand, give him two or three pieces of advice, and say how you can help.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Thank him and show you understand", develop: ["you're not the only one"] },
          { role: "Advice", idea: "Two or three clear ideas", develop: ["First conditional: if you leave your phone…, you won't…", "If I were you, I'd…"] },
          { role: "Help", idea: "Offer to do something together", develop: ["Why don't we…?", "If you come, I'll…"] },
          { role: "Close", idea: "Ask him to write back; sign off", develop: ["Tell me how it goes!", "Take care,"] },
        ],
        model:
          "Hi Leo,\n\nThanks for your email. Don't worry, you're not the only one! Lots of my friends have the same problem.\n\nHere are a few ideas. First, if you leave your phone in another room while you study, you won't check it every five minutes. Second, turn off notifications in the evening. If I were you, I'd also delete one or two video apps for a while, because they are the hardest to stop.\n\nYou could also find a hobby that keeps you away from screens. Why don't we go cycling around West Lake on Sunday mornings? If you come, I'll bring my camera and teach you to take good photos.\n\nTell me how it goes!\n\nTake care,\nSarah",
      },
      {
        label: "Writing 2 · IELTS Task 2 (short version)",
        task: 2,
        prompt:
          "Write about the following topic: More and more teenagers now use social media every day. What are the advantages and disadvantages of this? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
        target: "130–160 words at B1 (the real test asks for at least 250 words)",
        plan: [
          { role: "Introduction", idea: "Say the topic in your own words; say there are both sides", develop: ["Nowadays, many teenagers…", "This has some clear advantages, but…"] },
          { role: "Body 1", idea: "Advantages, with one example", develop: ["keep in touch with family abroad", "learn new skills from free videos"] },
          { role: "Body 2", idea: "Disadvantages, with one example", develop: ["sleep and studies: apps keep users online", "comparing themselves with others"] },
          { role: "Conclusion", idea: "Sum up; a short opinion", develop: ["if teenagers use it for a limited time, the advantages will be greater"] },
        ],
        model:
          "Nowadays, many teenagers spend time on social media every day. This has some clear advantages, but it also has several disadvantages.\n\nOn the one hand, social media helps young people keep in touch with friends and relatives. For example, a student whose parents work abroad can talk to them every evening. It is also a useful way to learn new skills, such as drawing or cooking, from free videos.\n\nOn the other hand, social media can harm teenagers' sleep and studies. Many apps are designed to keep users online for hours, so students often go to bed late. In addition, some young people compare themselves with others online and feel unhappy about their own lives.\n\nIn conclusion, social media has both benefits and drawbacks. In my opinion, if teenagers use it for a limited time each day, the advantages will be greater than the disadvantages.",
        trap: "The question asks about advantages AND disadvantages, so write one body paragraph for each side and give an example in each. In the conclusion, remember the first conditional: \"if teenagers use it\", not \"if teenagers will use it\".",
      },
    ],
  },

  study: {
    grammar: [
      ["first conditional", "If I stop scrolling, I'll miss everything", "a real possibility: if + present simple, will + verb"],
      ["first conditional, negative", "If you sleep badly, you won't learn well the next day.", "won't in the result, present simple after if"],
      ["second conditional", "If I deleted every app, I would lose contact with some friends", "an imagined situation: if + past simple, would + verb"],
      ["advice with If I were you", "if I were you, Lily, I'd delete the video app first", "a polite, friendly way to give advice"],
    ],
    vocab: [
      ["scroll", "move up or down a screen"],
      ["left out", "sad because others do things without you"],
      ["keep in touch", "stay in contact"],
      ["automatically", "by itself"],
      ["offline", "not connected to the internet"],
      ["notification", "a message on your phone about something new"],
    ],
    phrases: [
      "keeps us in touch with relatives",
      "spend time on social media",
      "turn off notifications",
      "lose contact with",
      "sleep badly",
      "learn new skills",
      "keep users online",
      "post their best moments",
    ],
    sentences: [
      "Of course, people only post their best moments.",
      "If you sleep badly, you won't learn well the next day.",
      "If it's on my phone, I'll open it.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "If you [[leave]] now, you'll catch the last bus.",
        "If I [[had|owned|bought]] a drone, I would film my village from the sky.",
        "My grandparents live in Cần Thơ, but we keep in [[touch]] by video call.",
        "The video started [[automatically]] when I opened the app.",
        "I [[would|could]] travel around the world if I didn't have to work.",
        "You can turn off [[notifications]] so your phone doesn't make a sound every time someone posts.",
      ],
    },
  ],

  vnTip: "Khi viết câu điều kiện, hãy tự kiểm tra: ngay sau \"if\" không có \"will\" hay \"would\". Mỗi tối, viết 2 câu: 1 câu loại 1 về ngày mai (If it rains tomorrow, …) và 1 câu loại 2 về một điều tưởng tượng (If I were …, …). Đọc to và ngắt nhịp sau mệnh đề if.",
};
