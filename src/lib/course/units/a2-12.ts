/** A2 Unit 12, "Friends and feelings". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const A2_12: CourseUnit = {
  level: "A2",
  no: 12,
  code: "A2-12",
  title: "Friends and feelings",
  theme: "Relationships",
  topic: "society",
  ielts: "Speaking Part 2 starter: talk for one minute",
  goals: [
    "read a letter and a reply on a problem page and understand the advice",
    "use -ed and -ing adjectives (bored, boring) correctly",
    "use verb + -ing (enjoy doing) and verb + to (want to do)",
    "understand a conversation between two friends about a problem",
    "use your voice to show feelings like surprise, sadness and excitement",
    "talk about a good friend for one minute, and write a reply to a problem and a short story",
  ],

  warmup: {
    intro: "Work with a partner. Think about your friends.",
    questions: [
      "What do you enjoy doing with your friends?",
      "What makes a person a good friend?",
      "What can you do when you have a problem with a friend?",
    ],
  },

  reading: {
    title: "Ask Kate: my best friend has new friends",
    lead: "Every week, readers send their problems to our advice page. This week, a fifteen-year-old reader writes about a friendship.",
    paras: [
      "Dear Kate, I need your help. My best friend Nina and I have been friends since primary school. We always enjoyed doing everything together: we walked to school, did our homework and watched films at the weekend. But this year, Nina joined the school drama club, and now she spends all her free time with her new friends there.",
      "I feel really lonely. At lunch, they talk about the club, and I feel bored and a bit embarrassed because I don't understand their jokes. Last week, Nina forgot to invite me to her birthday party at the club. I was so disappointed. I want to tell her, but I'm worried about losing her as a friend. What should I do? (Hannah, Liverpool)",
      "Dear Hannah, thank you for your letter. First, your feelings are normal. It is very disappointing when a close friend suddenly seems far away. But remember: Nina didn't stop being your friend. She is just excited about something new.",
      "I think you should talk to her at a quiet moment. Try to tell her how you feel without getting angry. For example, you could say: \"I miss spending time with you. Can we do something together this weekend?\" Most people are surprised to hear this, and they want to help.",
      "Also, why not try something new yourself? Many students enjoy joining a club, and it is a great way to make friends. You don't need to stop being friends with Nina, but it is good to have more than one close friend. Good luck, Hannah!",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "Why is Hannah unhappy?", options: ["She has too much homework.", "Her best friend spends time with other people.", "She doesn't like the drama club."], answer: 1 },
          { q: "What does Kate say about Hannah's feelings?", options: ["They are normal.", "They are silly.", "They will never change."], answer: 0 },
          { q: "What is Kate's advice?", options: ["Wait and say nothing.", "Find a new best friend.", "Talk to Nina and try something new."], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "True / False / Not Given",
        instruction:
          "Do these sentences agree with the problem page? Write TRUE if the sentence agrees with the text, FALSE if the text says the opposite, or NOT GIVEN if the text does not say.",
        items: [
          { q: "Hannah and Nina have been friends for a long time.", answer: "TRUE" },
          { q: "Nina invited Hannah to her birthday party.", answer: "FALSE" },
          { q: "Hannah feels bored when Nina's new friends talk about the club.", answer: "TRUE" },
          { q: "Nina is the best actor in the drama club.", answer: "NOT GIVEN" },
          { q: "Kate thinks Hannah should stop being friends with Nina.", answer: "FALSE" },
          { q: "Hannah's parents think she should talk to Nina.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "gaps",
        title: "Find the words",
        instruction: "Complete the sentences. Use NO MORE THAN TWO WORDS from the text.",
        items: [
          "At the weekend, Hannah and Nina watched [[films]] together.",
          "This year, Nina joined the school [[drama club]].",
          "Kate says Hannah should talk to Nina at a [[quiet moment]].",
          "Kate thinks it is good to have more than one [[close friend]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["lonely", "adj", "sad because you are alone or have no friends to talk to", "My grandfather lives alone, so he sometimes feels lonely. We visit him every Sunday."],
      ["embarrassed", "adj", "feeling silly because people are looking at you or laughing", "I was embarrassed when I called my teacher \"Mum\"."],
      ["disappointed", "adj", "sad because something was not as good as you hoped", "We were disappointed because the concert was cancelled."],
      ["worried", "adj", "thinking a lot about a problem; not calm", "Mum is worried because my brother is late."],
      ["close friend", "noun", "a very good friend who you know well", "Laura is my close friend. I tell her everything."],
      ["invite", "verb", "ask someone to come to a party or an event", "Did you invite Tony to the picnic?"],
      ["joke", "noun", "a short, funny story or something you say to make people laugh", "My uncle always tells the same jokes at Christmas."],
      ["make friends", "phrase", "start to be friends with new people", "It's easy to make friends at a sports club."],
      ["get on well (with)", "phrasal verb", "have a friendly relationship with someone", "I get on well with my cousins."],
      ["fall out (with)", "phrasal verb", "stop being friendly with someone after an argument", "The two brothers fell out over a computer game."],
    ],
    vn: "\"embarrassed\" là xấu hổ, ngượng, không phải \"bối rối\" theo nghĩa không hiểu (confused). \"close friend\" là bạn thân; \"close\" ở đây đọc /kləʊs/ (âm /s/), khác \"close the door\" /kləʊz/.",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "I felt very [[lonely]] in my first week at university, because I didn't know anyone.",
          "Mia and her sister [[fell]] out yesterday, but today they are friends again.",
          "We want to [[invite]] all our classmates to the party.",
          "He told a funny [[joke]], and everybody laughed.",
          "I'm [[worried]] about my exam tomorrow.",
          "Do you get [[on]] well with your neighbours?",
        ],
      },
    ],
  },

  grammar: {
    title: "-ed / -ing adjectives; verb + -ing or to + verb",
    notice: "Find these in the text: I feel bored / It is very disappointing / I was so disappointed / We always enjoyed doing everything together / I want to tell her / Nina forgot to invite me. Which adjectives describe how a person feels? Which describe the thing that makes the feeling? Which verbs are followed by -ing, and which by to?",
    rules: [
      ["-ed adjective: how a person feels", "I was so disappointed", "bored, excited, worried, embarrassed, surprised, interested"],
      ["-ing adjective: the thing that makes the feeling", "It is very disappointing when a close friend suddenly seems far away", "a boring lesson, an exciting match, an interesting club"],
      ["verb + -ing", "We always enjoyed doing everything together", "after enjoy, miss, finish, stop, love, hate"],
      ["verb + to + verb", "I want to tell her", "after want, need, decide, forget, hope, would like"],
      ["preposition + -ing", "I'm worried about losing her as a friend", "after about, at, of, without, use -ing"],
    ],
    signals: {
      head: ["verb + -ing", "verb + to + verb"],
      rows: [
        ["enjoy, finish, mind", "want, need, would like"],
        ["miss, stop, practise", "decide, hope, plan"],
        ["like, love, hate (also + to)", "forget, learn, try"],
      ],
    },
    vn: "Người Việt hay nói \"I am boring\" khi muốn nói \"tôi chán\". Thật ra \"I am boring\" nghĩa là \"tôi là người nhàm chán\"! Cảm xúc của mình dùng -ed: \"I'm bored.\" Thứ gây ra cảm xúc dùng -ing: \"The film is boring.\"",
    trap: [
      { wrong: "I am very interesting in music.", right: "I am very interested in music.", why: "Use -ed for how a person feels." },
      { wrong: "I enjoy to play badminton with my friends.", right: "I enjoy playing badminton with my friends.", why: "enjoy is followed by -ing." },
      { wrong: "She wants meeting her friends after school.", right: "She wants to meet her friends after school.", why: "want is followed by to + verb." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. -ed or -ing?",
        instruction: "Choose the correct adjective.",
        items: [
          { q: "The film was really ___. I almost fell asleep.", options: ["boring", "bored"], answer: 0 },
          { q: "We were ___ to see our old teacher at the party.", options: ["surprised", "surprising"], answer: 0 },
          { q: "I'm ___ about my English test tomorrow.", options: ["worrying", "worried"], answer: 1 },
          { q: "The end of the match was really ___!", options: ["excited", "exciting"], answer: 1 },
          { q: "Laura felt ___ when she fell over in front of the class.", options: ["embarrassed", "embarrassing"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. -ing or to + verb?",
        instruction: "Write the verb in brackets in the -ing form or as to + verb.",
        items: [
          "I really enjoy (chat) [[chatting]] with my friends online.",
          "We decided (meet) [[to meet]] at the café at seven.",
          "My brother finished (do) [[doing]] his homework at ten o'clock.",
          "Don't forget (call) [[to call]] your grandmother.",
          "She misses (live) [[living]] near her best friend.",
        ],
      },
      {
        kind: "gaps",
        title: "C. Make the adjective",
        instruction: "Write an -ed or -ing adjective from the word in brackets.",
        items: [
          "That was the most (bore) [[boring]] lesson of the week.",
          "Are you (interest) [[interested]] in joining our club?",
          "The trip to Snowdonia was really (excite) [[exciting]].",
          "He felt (embarrass) [[embarrassed]] because he forgot her name.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "I'm boring. Let's go out.", answer: "I'm bored. Let's go out." },
          { q: "My friend and I enjoy to go shopping together.", answer: "My friend and I enjoy going shopping together." },
          { q: "I hope seeing you soon.", answer: "I hope to see you soon." },
        ],
      },
    ],
  },

  listening: {
    title: "Friends again?",
    context: "You will hear two friends after school. Lily tells Jack, a student from Australia, about a problem with her best friend, Sarah.",
    speakers: {
      Jack: "male, Australian, teenage exchange student, kind",
      Lily: "female teenager, upset at first, then happier",
    },
    script: [
      ["Jack", "Hi, Lily! You look a bit sad. Are you OK?"],
      ["Lily", "Not really. I fell out with Sarah yesterday."],
      ["Jack", "Oh no! But you two never fall out. You always get on so well! What happened?"],
      ["Lily", "Well, she had a piano concert at the music school on Saturday, and I forgot to go. I was at my cousin's house, and I didn't check my phone."],
      ["Jack", "Oh dear. Was she angry?"],
      ["Lily", "Yes, very. She sent me a message that said, \"Thanks for nothing.\" I felt terrible."],
      ["Jack", "Did you say sorry?"],
      ["Lily", "I tried to call her, but she didn't answer. And at school today, she didn't talk to me at all. It was so embarrassing, because everyone noticed."],
      ["Jack", "Hmm. I think she's disappointed, not just angry. The concert was really important to her."],
      ["Lily", "I know. I feel really bad about it."],
      ["Jack", "Why don't you write her a card? In my family, we always write a card when we say sorry. It's better than a quick message."],
      ["Lily", "That's a nice idea. I could also offer to listen to her play at home."],
      ["Jack", "Great! And she has another concert soon, doesn't she?"],
      ["Lily", "Yes, next month, on the fifteenth. I promise to be there. I'll write it in my diary tonight!"],
      ["Jack", "There you go. I'm sure she'll forgive you. You've been friends for ten years!"],
      ["Lily", "Twelve, actually. Thanks, Jack. I feel much better now."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Why did Lily and Sarah fall out?", options: ["Lily broke Sarah's piano.", "Lily didn't go to Sarah's concert.", "Sarah forgot Lily's birthday."], answer: 1 },
          { q: "How did Lily feel at school today?", options: ["excited", "bored", "embarrassed"], answer: 2 },
          { q: "What is Jack's idea?", options: ["Write Sarah a card.", "Send Sarah a quick message.", "Wait for Sarah to call."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "Sentence completion",
        instruction: "Listen again. Complete the sentences. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Sarah's piano concert was on [[Saturday]].",
          "Lily was at her [[cousin's]] house and didn't check her phone.",
          "Sarah's message said: \"Thanks for [[nothing]].\"",
          "Jack thinks Sarah is [[disappointed]], not just angry.",
          "Sarah's next concert is next month, on the [[fifteenth|15th]].",
          "Lily and Sarah have been friends for [[twelve|12]] years.",
        ],
      },
    ],
  },

  pron: {
    title: "Intonation to show feeling",
    explain: [
      "The same words can sound happy, sad, surprised or bored. The difference is the music of your voice: we call it intonation.",
      "When we are excited, interested or surprised, the voice goes high and moves a lot: Really? That's amazing! When we are sad, tired or bored, the voice is low and flat: Oh. OK.",
      "In English, a flat voice can sound rude or bored, even when you don't mean it. So when you are interested, let your voice go up and down.",
    ],
    drill: [
      "Really? That's great news! (excited)",
      "Oh no! I'm so sorry. (sad)",
      "What? You forgot? (surprised)",
      "Oh. OK. Fine. (bored)",
      "I'm really worried about the test. (worried)",
      "That's amazing! Well done! (excited)",
      "Thanks, Jack. I feel much better now. (warm and happy)",
    ],
    vn: "Người Việt hay nói tiếng Anh với giọng đều đều, nên nghe có vẻ chán hoặc lạnh lùng. Khi vui hoặc ngạc nhiên, hãy nâng giọng lên cao và kéo dài từ quan trọng: \"Re-a-lly? That's a-ma-zing!\"",
    practice: [
      {
        kind: "choice",
        title: "How does the speaker feel?",
        instruction: "Read each line. How does the speaker feel? Choose, then say the line with the right intonation: high and lively, or low and flat.",
        items: [
          { q: "\"I passed! I can't believe it!\"", options: ["bored", "excited", "angry"], answer: 1 },
          { q: "\"Oh no. My new phone's broken.\"", options: ["disappointed", "excited", "surprised"], answer: 0 },
          { q: "\"You're moving to Canada? Really?\"", options: ["bored", "surprised", "tired"], answer: 1 },
          { q: "\"Thanks for nothing!\"", options: ["angry", "happy", "interested"], answer: 0 },
          { q: "\"Wow, you made this cake yourself? It's delicious!\"", options: ["lonely", "worried", "impressed"], answer: 2 },
          { q: "\"I don't know anyone at this party.\"", options: ["excited", "lonely", "surprised"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you have a lot of friends?",
      "What do you usually do with your friends?",
      "How do you feel when you meet new people?",
      "Do you prefer to chat online or to meet face to face? Why?",
    ],
    card: {
      cue: "Describe a good friend. Talk for one minute.",
      points: ["who this person is", "how you met", "what you enjoy doing together"],
      explain: "and explain why this person is a good friend.",
    },
    notes: ["Joe: classmate, friends 5 years", "met: first day, secondary school", "I felt lonely + nervous; he lent me a pen", "enjoy: playing chess, cycling round Richmond Park", "why: funny, patient, listens when I'm worried"],
    model: {
      band: "around Band 4",
      text:
        "I want to talk about my friend Joe. He is my classmate, and we have been friends for five years. We met on my first day at secondary school. I didn't know anyone, and I felt very lonely and nervous. Joe sat next to me and he lent me a pen. Then we started talking, and he was really friendly.\n\nNow we enjoy playing chess together, and at the weekend we like cycling around Richmond Park.\n\nJoe is a good friend because he is funny and patient. When I am worried about something, he always listens to me. I think everybody needs a friend like Joe.",
    },
    part3: [
      "Is it easy to make new friends at a new school? Why or why not?",
      "What makes a good friend?",
      "Is it a good idea to make friends online?",
    ],
    phrases: [
      "I want to talk about …",
      "We have been friends for …",
      "We met …",
      "We enjoy … -ing together.",
      "… is a good friend because …",
      "When I am worried about something, …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Reply to a problem",
        task: 2,
        prompt:
          "Read this letter to a problem page: \"I moved to a new school last month. I don't know anyone, and at break time I feel lonely and bored. I want to make friends, but I'm shy. What should I do? Nick, York.\" Write a reply to Nick. Say that the feelings are normal, give two pieces of advice, and end in a friendly way.",
        target: "60–90 words",
        plan: [
          { role: "Opening", idea: "Thank the writer; the feelings are normal", develop: ["Thank you for your letter.", "it's normal to feel …"] },
          { role: "Advice 1", idea: "Join a club", develop: ["try to + verb", "people who enjoy doing the same things"] },
          { role: "Advice 2", idea: "Start a conversation", develop: ["don't wait for …", "ask a simple question"] },
          { role: "Close", idea: "Encourage; sign off", develop: ["Be patient, and good luck!", "Best wishes,"] },
        ],
        model:
          "Dear Nick,\n\nThank you for your letter. Starting at a new school is not easy, and it's normal to feel lonely at first. Here is my advice. First, try to join a club. If you like sport, music or art, you will meet people who enjoy doing the same things. Second, don't wait for other students to talk to you. Ask a classmate a simple question, for example about homework. Most people are happy to help. Be patient, and good luck!\n\nBest wishes,\nKate",
        trap: "After try (when you mean make an effort) use to + verb: \"try to join a club\". After enjoy use -ing: \"enjoy doing\".",
      },
      {
        label: "Writing 2 · Short story",
        task: 2,
        prompt:
          "Write a short story that ends with these words: \"… and that is how we became best friends.\" Say what happened and how you felt.",
        target: "70–90 words",
        plan: [
          { role: "Start", idea: "Where and when; how you felt", develop: ["On my first day …", "I was very nervous."] },
          { role: "Problem", idea: "Something went wrong", develop: ["I dropped …", "I felt so embarrassed."] },
          { role: "Help", idea: "Someone helped you", develop: ["Then a girl / boy called … came to help me."] },
          { role: "End", idea: "Use the last words", develop: ["… and that is how we became best friends."] },
        ],
        model:
          "On my first day at my new school, I was very nervous. At lunch, I dropped my tray, and my rice went everywhere. Everyone laughed, and I felt so embarrassed. Then a girl called Mia came to help me. She picked up my bowl and said, \"Don't worry. I did the same thing last year!\" We started talking, and I was surprised because she loved drawing too. After lunch, she showed me her sketchbook, and that is how we became best friends.",
        trap: "Use -ed adjectives for how people feel: \"I felt so embarrassed\", not \"I felt so embarrassing\".",
      },
    ],
  },

  study: {
    grammar: [
      ["-ed adjective: a feeling", "I was so disappointed", "how a person feels"],
      ["-ing adjective: the cause", "It is very disappointing when a close friend suddenly seems far away", "the thing or situation that makes the feeling"],
      ["verb + -ing", "We always enjoyed doing everything together", "after enjoy, miss, finish, stop"],
      ["verb + to + verb", "I want to tell her", "after want, need, decide, forget, hope"],
    ],
    vocab: [
      ["lonely", "sad because you are alone"],
      ["embarrassed", "feeling silly because people are looking at you"],
      ["disappointed", "sad because something was not as good as you hoped"],
      ["close friend", "a very good friend"],
      ["get on well", "have a friendly relationship"],
      ["fall out", "stop being friendly after an argument"],
    ],
    phrases: ["spend all her free time", "make friends", "a quiet moment", "without getting angry", "try something new", "say sorry", "I feel really bad about it", "I feel much better now"],
    sentences: [
      "I miss spending time with you.",
      "Most people are happy to help.",
      "I feel much better now.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "The match was really [[exciting]]. We scored in the last minute!",
        "I'm [[bored]]. There's nothing to do at home.",
        "Do you enjoy [[playing|watching]] football?",
        "We decided [[to]] go to the cinema on Sunday.",
        "She felt [[lonely]] when her best friend moved to Brighton.",
        "Toby and Brian [[fell]] out last week, but now they are friends again.",
      ],
    },
  ],

  vnTip: "Luyện IELTS Speaking Part 2: nhìn thẻ đề, ghi 5 ý ngắn trong 1 phút, rồi bấm giờ và nói liên tục 1 phút. Ghi âm và nghe lại: bạn đã dùng đúng -ed / -ing chưa? Giọng có lên xuống tự nhiên không?",
};
