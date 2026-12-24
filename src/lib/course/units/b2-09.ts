/** B2 Unit 9, "Selling dreams". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_09: CourseUnit = {
  level: "B2",
  no: 9,
  code: "B2-09",
  title: "Selling dreams",
  theme: "Media and advertising",
  topic: "work",
  ielts: "B2 First Writing: essay and review; B2 First Speaking: long turn and collaborative task; B2 First Reading Part 7: multiple matching with an opinion article; B2 First Listening Parts 2 and 4",
  goals: [
    "read an opinion article about advertising and identify the writer's views (Yes / No / Not Given)",
    "report what people said with verbs such as claim, deny, suggest, persuade and refuse, using the right pattern",
    "follow a tutorial in which students analyse two adverts, and complete notes",
    "stress the key words in a sentence to sound persuasive",
    "compare photographs of different kinds of advertising, and discuss with a partner how much adverts influence what we buy (B2 First Speaking)",
    "write a B2 First essay on advertising aimed at children and a review of something you bought after seeing an advert",
  ],

  warmup: {
    intro: "Work in small groups. Think about the last advert that made you want to buy something.",
    questions: [
      "Where did you see it: on television, on a social media app, on a billboard or somewhere else?",
      "Did it tell you facts about the product, or did it sell you a feeling?",
      "Do you think you are easy or difficult to persuade? Give an example.",
    ],
  },

  reading: {
    title: "Selling dreams",
    lead: "Media columnist Hannah Baker asks why so many adverts sell us a feeling instead of a product, and whether we should be worried.",
    paras: [
      "Last month, my nine-year-old nephew asked for a pair of trainers that cost more than his parents spend on food in a week. When I asked him why he wanted that particular pair, he did not mention comfort or quality. He told me that the footballer in the advert \"never gives up\", and that wearing the same shoes would help him play like a champion. The company, of course, had never claimed this in so many words. It did not need to. The advert had sold him a dream, and the shoes simply came with it.",
      "This is hardly a new trick. Advertisers worked out long ago that people rarely buy things for purely practical reasons. A shampoo advert seldom explains what is in the bottle; instead, it shows a confident young woman walking into a job interview. A car advert shows an empty mountain road rather than a traffic jam in Cầu Giấy at six in the evening. In my view, this is not always dishonest. Most adults understand that a new car will not give them an empty road, just as they know that a fizzy drink will not bring their family closer together.",
      "What has changed is the way these dreams reach us. Twenty years ago, a television campaign appeared in the advert breaks, and everybody knew it was an advert. Today, much of the selling is far more subtle. Influencers with millions of followers film their \"morning routine\" and mention, almost by accident, the face cream they use. Some of them insist that they only recommend products they truly love, and I believe that many of them are sincere. Yet when a person is paid to endorse a brand, it becomes very difficult for their followers to separate honest advice from a sales message.",
      "Young people are the most obvious target. A survey of 1,200 secondary-school students in Hà Nội and Đà Nẵng, carried out by a university research team last year, found that almost two thirds of them could not tell the difference between a sponsored video and an ordinary one. When the researchers suggested that sponsored posts should carry a large, clear label, several social media companies refused to comment. One firm denied targeting teenagers at all, although its adverts regularly appear between videos made for thirteen-year-olds.",
      "Some people argue that the answer is simply to ban advertising aimed at children, as a few countries have done for television. I am not convinced that this would work online, where adverts cross borders in seconds. I would rather see schools teach media literacy as seriously as they teach maths. A teenager who has learnt to ask \"Who paid for this, and what do they want me to feel?\" is far harder to fool than one who has only been warned to be careful.",
      "Adverts also play on our insecurities. Many beauty campaigns persuade viewers to feel unhappy with their skin or their hair before offering a product that will \"fix\" the problem. A friend who works in marketing once admitted to me that her team spent more time studying what customers were afraid of than what they actually needed. She was not proud of it, but she pointed out that fear sells more reliably than facts.",
      "None of this means that all advertising is harmful. Adverts pay for much of the news and entertainment we enjoy for free, and a clever, funny advert can be a small work of art. Nor do I think consumers are as gullible as advertisers sometimes hope. But dreams are powerful, and when they are sold to people who are not yet old enough to recognise them, we should ask harder questions. My nephew, by the way, now has his trainers. He still loses most of his football matches, and he still loves the game.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer, A, B or C.",
        items: [
          {
            q: "Why does the writer tell the story about her nephew in paragraph A?",
            options: [
              "to show how expensive children's trainers have become",
              "to show that an advert can sell a feeling rather than a product",
              "to criticise her nephew's parents for spending too much",
            ],
            answer: 1,
          },
          {
            q: "According to paragraph C, why is it hard for followers to judge an influencer's advice?",
            options: [
              "Influencers rarely show the products they use.",
              "Influencers have too many followers to answer questions.",
              "Paid promotion and honest advice look very similar.",
            ],
            answer: 2,
          },
          {
            q: "What did the writer's friend in marketing say?",
            options: [
              "Fear persuades customers more reliably than facts.",
              "Her team always studied what customers really needed.",
              "She was proud of the way her team worked.",
            ],
            answer: 0,
          },
        ],
      },
      {
        kind: "match",
        title: "B2 First Reading Part 7: Multiple matching",
        instruction: "For questions 1–6, choose from the paragraphs (A–G). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        items: [
          {
            q: "In which paragraph does the writer describe a child's reason for wanting an expensive product?",
            answer: 0,
          },
          {
            q: "argue that showing an ideal picture in an advert is not always dishonest?",
            answer: 1,
          },
          {
            q: "explain how advertising has become harder to recognise?",
            answer: 2,
          },
          {
            q: "give the results of a survey of young people?",
            answer: 3,
          },
          {
            q: "suggest an alternative to a ban?",
            answer: 4,
          },
          {
            q: "describe an advertising method that makes people feel bad about themselves?",
            answer: 5,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "The university survey asked [[1,200|1200]] secondary-school students about online videos.",
          "Almost [[two thirds]] of the students could not tell a sponsored video from an ordinary one.",
          "The researchers wanted sponsored posts to carry a large, clear [[label]].",
          "Beauty campaigns often promise to \"fix\" a problem after making viewers feel unhappy with their skin or their [[hair]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["slogan", "noun", "a short, easy-to-remember phrase used in advertising", "The bank's new slogan is printed on every bus in the city."],
      ["brand", "noun", "the name of a product or company that people recognise", "My grandmother has bought the same brand of fish sauce for forty years."],
      ["target", "verb / noun", "to aim a product or message at a particular group of people", "The new game is targeted at players aged twelve to sixteen."],
      ["consumer", "noun", "a person who buys goods or services", "Consumers are paying more attention to where their food comes from."],
      ["persuasive", "adj", "able to make people believe or do something", "Her argument was so persuasive that the whole class changed their minds."],
      ["exaggerate", "verb", "to describe something as bigger, better or worse than it really is", "He exaggerated a little when he said the queue was a kilometre long."],
      ["misleading", "adj", "giving a wrong idea, even if not exactly false", "The photo on the menu was misleading: the real portion was much smaller."],
      ["endorse", "verb", "to say publicly that you support a product or person", "A famous chef was paid to endorse the new rice cooker."],
      ["influencer", "noun", "a person with many online followers who can affect what they buy", "The café became popular after a travel influencer posted a video there."],
      ["campaign", "noun", "a planned series of adverts or activities with one aim", "The city ran a campaign to persuade people to use the metro."],
      ["appeal to", "phrasal verb", "to attract or interest a particular feeling or group", "Bright colours and simple songs appeal to young children."],
      ["insecurity", "noun", "a feeling of not being confident about yourself", "The film deals with the insecurities of a shy teenager."],
      ["subtle", "adj", "not obvious; small but clever", "There was a subtle change in his voice when he mentioned the price."],
      ["gullible", "adj", "too ready to believe what people tell you", "Don't be so gullible: nobody gives away a free phone."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "\"Just do your best\" would make a good [[slogan]] for a sports shop.",
          "The headline was [[misleading]]: the article itself said the risk was very small.",
          "Many fans buy whatever their favourite singer [[endorses|has endorsed]].",
          "The advert is clearly [[targeted]] at students who have just started university.",
          "Only a very [[gullible]] person would believe that a cream can make you ten years younger.",
          "The changes to the logo were so [[subtle]] that most customers did not notice them.",
        ],
      },
    ],
  },

  grammar: {
    title: "Reporting verbs: claim, deny, suggest, persuade",
    notice:
      "Find these sentences in the text. Underline the reporting verb, then look at what comes straight after it: a that-clause, an -ing form, a to-infinitive, or a person + to-infinitive? Some of them insist that they only recommend products they truly love. / One firm denied targeting teenagers at all. / Several social media companies refused to comment. / Many beauty campaigns persuade viewers to feel unhappy with their skin or their hair.",
    rules: [
      ["verb + that-clause: claim, insist, admit, argue, point out, warn", "Some of them insist that they only recommend products they truly love", "Reports the content of what someone said. Change the tense of the original words if the situation is now in the past."],
      ["verb + -ing: deny, admit, suggest, recommend", "One firm denied targeting teenagers at all", "Reports an action that someone did or should do. deny and admit can also take a that-clause."],
      ["verb + to-infinitive: refuse, agree, promise, offer, threaten", "several social media companies refused to comment", "Reports what the speaker decided or promised to do themselves."],
      ["verb + object + to-infinitive: persuade, encourage, urge, warn, advise", "Many beauty campaigns persuade viewers to feel unhappy with their skin or their hair", "Reports how one person tries to make another person act. The object (viewers, me, them) is needed."],
      ["suggest / recommend + that + (should) + base form", "the researchers suggested that sponsored posts should carry a large, clear label", "Reports an idea or advice. Never suggest someone to do something."],
    ],
    signals: {
      head: ["+ that-clause", "+ -ing", "+ to-infinitive", "+ object + to-infinitive"],
      rows: [
        ["claim, insist", "deny", "refuse, agree", "persuade, encourage"],
        ["admit, argue", "admit", "promise, offer", "urge, advise"],
        ["point out, warn", "suggest, recommend", "threaten", "warn, remind"],
      ],
    },
    vn: "Câu \"Anh ấy gợi ý tôi mua...\" rất dễ bị dịch thành \"He suggested me to buy\" (sai). Hãy nói \"He suggested that I (should) buy...\" hoặc \"He suggested buying...\". Tương tự, \"deny\" luôn đi với -ing: \"She denied taking it\", không phải \"denied to take\".",
    trap: [
      { wrong: "The salesman suggested me to buy the bigger model.", right: "The salesman suggested that I buy the bigger model. / The salesman suggested buying the bigger model.", why: "suggest is never followed by object + to-infinitive." },
      { wrong: "The company denied to use fake reviews.", right: "The company denied using fake reviews.", why: "deny is followed by -ing (or a that-clause), not by to." },
      { wrong: "The advert persuaded to buy a new phone.", right: "The advert persuaded me to buy a new phone.", why: "persuade needs an object: persuade someone to do something." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct pattern",
        instruction: "Choose the correct answer.",
        items: [
          { q: "The influencer denied ___ money for the post.", options: ["to receive", "receiving", "that receive"], answer: 1 },
          { q: "My sister persuaded ___ the cheaper phone.", options: ["me to buy", "me buying", "to buy"], answer: 0 },
          { q: "The manager refused ___ the price of the tickets.", options: ["lowering", "that she lowers", "to lower"], answer: 2 },
          { q: "Our teacher suggested ___ a survey before the presentation.", options: ["us to do", "doing", "to do"], answer: 1 },
          { q: "The company claimed ___ the healthiest drink on the market.", options: ["that it made", "making", "it to make"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete with the correct form",
        instruction: "Write the verb in brackets in the correct form (-ing or to-infinitive).",
        items: [
          "The shop offered (give) [[to give]] us a full refund.",
          "He admitted (copy) [[copying]] the slogan from an old advert.",
          "The doctor warned him (not eat) [[not to eat]] so much sugar.",
          "They agreed (remove) [[to remove]] the misleading photo from the website.",
          "She recommended (read) [[reading]] the small print before signing.",
        ],
      },
      {
        kind: "open",
        title: "C. Report what they said",
        instruction: "Rewrite each sentence in reported speech using the verb in brackets. Start with the name given.",
        items: [
          { q: "\"I didn't break the screen,\" said Nick. (deny)", answer: "Nick denied breaking the screen. / Nick denied that he had broken the screen." },
          { q: "\"Why don't we ask forty students?\" said Lily. (suggest)", answer: "Lily suggested asking forty students. / Lily suggested that they (should) ask forty students." },
          { q: "\"I'll send the slides by Tuesday,\" said Marco. (promise)", answer: "Marco promised to send the slides by Tuesday." },
          { q: "\"You really should try this cream, Mia,\" said the shop assistant. (encourage)", answer: "The shop assistant encouraged Mia to try the cream." },
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "The advert claims to the drink gives you energy all day.", answer: "The advert claims that the drink gives you energy all day." },
          { q: "My friend recommended me to watch the documentary.", answer: "My friend recommended that I watch the documentary. / My friend recommended watching the documentary." },
          { q: "The company refused answering our questions.", answer: "The company refused to answer our questions." },
        ],
      },
    ],
  },

  listening: {
    title: "Tutorial: analysing two adverts",
    context:
      "You will hear two university students, Lily and Marco, talking to their tutor, Dr Evans, about a presentation in which they analyse two adverts.",
    speakers: {
      "Dr Evans": "male, British, university tutor, calm and encouraging",
      Lily: "female, Vietnamese, university student, clear and confident",
      Marco: "male, Italian accent, university student, relaxed and friendly",
    },
    script: [
      ["Dr Evans", "Come in, both of you. So, you're presenting your advert analysis next Thursday, aren't you? How's it going?"],
      ["Lily", "Pretty well, I think. We've chosen two adverts that are aimed at very different audiences."],
      ["Dr Evans", "Good. Remind me which ones."],
      ["Marco", "The first is for a yoghurt drink called FreshStart. It's a thirty-second video, and the slogan is \"Start strong, stay strong.\""],
      ["Dr Evans", "And who's the target audience?"],
      ["Marco", "Mainly parents with young children. It shows a family having breakfast, and then the kids win a running race at school."],
      ["Lily", "Which is a bit misleading, if you ask me. The voice-over claims the drink gives children energy for the whole day, but when we checked the label, it contains quite a lot of sugar."],
      ["Dr Evans", "Interesting. Did you contact the company?"],
      ["Lily", "We did. We emailed them and asked how they could support that claim. They denied exaggerating anything and said the energy was \"natural\", but they didn't send any evidence."],
      ["Dr Evans", "That's worth a slide on its own. What's the second advert?"],
      ["Marco", "It's for a smartwatch, the Orbit 5. It's aimed at people in their twenties, and it hardly mentions the product's features at all."],
      ["Lily", "It's all about lifestyle. There's a young woman running along the beach in Nha Trang at sunrise, then working in a stylish café, then, um, laughing with friends on a rooftop. The watch only appears in the last three seconds."],
      ["Dr Evans", "So what's it appealing to?"],
      ["Marco", "The dream of a busy, successful, healthy life, I'd say. Honestly, I almost fell for it myself. I looked up the price straight afterwards."],
      ["Dr Evans", "Well, that's very honest research! How are you going to organise the presentation?"],
      ["Lily", "We thought we'd start with the techniques both adverts use, like music and colour, and then compare the language."],
      ["Dr Evans", "Hmm. Can I suggest a different order? Start with the audiences, because everything else depends on who the advert is targeting. Then the techniques make much more sense."],
      ["Marco", "OK, yeah, that's a good point."],
      ["Dr Evans", "And how long will it be?"],
      ["Lily", "About fifteen minutes, plus five minutes for questions."],
      ["Dr Evans", "Fine. One more thing: I'd encourage you to include some data. Have you thought about a quick survey?"],
      ["Lily", "Actually, we've already asked forty students which advert they found more persuasive. Twenty-six chose the smartwatch."],
      ["Dr Evans", "Excellent. Put that on a chart rather than reading out the numbers. And make sure you finish with your own judgement, not just a description. Was either advert dishonest, or just clever?"],
      ["Marco", "Right. We'll work on the conclusion this weekend."],
      ["Dr Evans", "Great. Send me your slides by Tuesday at noon, and I'll give you some feedback."],
      ["Lily", "Thanks, Dr Evans."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "B2 First Listening Part 4: Multiple choice",
        instruction: "For each question, choose the best answer (A, B or C).",
        items: [
          { q: "1. The FreshStart advert is mainly aimed at", options: ["teenagers.", "parents with young children.", "people in their twenties."], answer: 1 },
          { q: "2. When the students contacted the company, it", options: ["agreed to send some evidence.", "refused to answer the email.", "denied exaggerating anything."], answer: 2 },
          { q: "3. Dr Evans suggests that the presentation should begin with", options: ["the audiences of the adverts.", "the techniques the adverts use.", "the results of the survey."], answer: 0 },
          { q: "4. What does Dr Evans say about the survey results?", options: ["The students should read them out clearly.", "The students should show them on a chart.", "The students should leave them out."], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B2 First Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence. Write ONE WORD AND/OR A NUMBER, or a short phrase, as you hear it.",
        items: [
          "The FreshStart label shows that it contains quite a lot of [[sugar]].",
          "In the Orbit 5 advert, a young woman runs along the beach at [[sunrise]].",
          "The watch appears only in the last [[3|three]] seconds of the advert.",
          "The presentation should last about [[15|fifteen]] minutes, plus five minutes for questions.",
          "In the survey, [[26|twenty-six]] out of forty students chose the smartwatch.",
          "The slides must be sent to Dr Evans by Tuesday at [[noon]].",
        ],
      },
    ],
  },

  pron: {
    title: "Persuasive stress",
    explain: [
      "In persuasive speech, speakers give extra stress to the words that carry the message: strong adjectives, numbers, contrasts and words like never, only and every. The stressed word is louder, longer and a little higher.",
      "Contrast is the strongest tool: \"It's not just a WATCH. It's a WAY of LIFE.\" Moving the stress changes the meaning, so decide which word you want the listener to remember before you speak.",
      "Don't stress every word. If everything is strong, nothing stands out. Keep the small words (a, the, of, to) weak and quick.",
    ],
    drill: [
      "It's not just a WATCH. It's a WAY of LIFE.",
      "ONLY ONE drink gives you energy for the WHOLE DAY.",
      "TWENTY-SIX out of FORTY students chose the SMARTwatch.",
      "We don't sell SHOES. We sell CONfidence.",
      "You've NEVER seen colours this BRIGHT.",
      "It's FASTER, it's LIGHTER, and it's HALF the PRICE.",
      "The advert didn't LIE. It just didn't tell the WHOLE TRUTH.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Which word gets the strongest stress?",
        instruction: "Read each sentence aloud. Choose the word that should get the strongest stress to make the meaning clear.",
        items: [
          { q: "It isn't cheap. It's GOOD VALUE. (Which word in the first sentence?)", options: ["It", "isn't", "cheap"], answer: 2 },
          { q: "I didn't say it was dishonest. I said it was CLEVER. (Which word in the first sentence?)", options: ["dishonest", "didn't", "say"], answer: 0 },
          { q: "Buy one, get one free. (Which word?)", options: ["Buy", "get", "free"], answer: 2 },
          { q: "This is the only phone you'll ever need. (Which word?)", options: ["only", "phone", "you'll"], answer: 0 },
          { q: "Most people saw the advert, but only a few actually bought the drink. (Which word in the second half?)", options: ["the", "few", "drink"], answer: 1 },
          { q: "We don't make it bigger. We make it better. (Which word in the second sentence?)", options: ["We", "make", "better"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    exam: "B2 First",
    part1: [
      "Do you often notice adverts when you are out in the street?",
      "Where do you see the most adverts these days?",
      "Have you ever bought something because of an advert?",
      "Do you think there are too many adverts on social media?",
    ],
    pictures: [
      "A young man is filming himself as he unpacks a new pair of trainers in his bedroom, smiling at the camera on his phone.",
      "A huge advertising screen over a busy road shows a smiling family in a new car. Drivers are waiting in traffic below it.",
    ],
    longTurn: {
      task: "Your photographs show different ways of advertising products. Compare the photographs, and say how effective you think each type of advertising might be.",
      question: "How effective might each type of advertising be?",
      partner: "Have you ever bought something because of an advert? What was it?",
    },
    collab: {
      task: "Here are some kinds of advertising that people see every day, and a question for you to discuss.",
      question: "How much do these kinds of advertising influence what people buy?",
      prompts: ["adverts on social media", "TV commercials", "famous people using products", "free samples", "online reviews"],
      decide: "Which kind of advertising should be more strictly controlled?",
    },
    model: {
      band: "B2 First: a strong answer (Grade A)",
      text:
        "Both photographs show advertising, but in very different forms. The first shows a young man filming himself opening a box of trainers, while the second shows a giant advertising screen above a busy road.\n\nThe first kind of advert is probably very effective with young people. The man seems to be an ordinary person, so his followers trust him more than a company. Of course, he might have been paid to endorse the trainers, but he doesn't mention it, which some people would say is misleading.\n\nThe screen is more traditional. Thousands of drivers see it every day, so it's good for making people remember a brand. However, it's quite general: it targets everyone, not a particular group, so I doubt it persuades many people to actually buy a car.\n\nOverall, I'd say the video is more effective, simply because people don't realise they're being sold something.",
    },
    part4: [
      "Why do you think so many adverts sell a lifestyle rather than describing the product?",
      "Should famous people be responsible for the products they advertise?",
      "How might advertising change in the next twenty years?",
    ],
    phrases: [
      "his followers trust him more than …",
      "he might have been paid to endorse …",
      "some people would say that's misleading",
      "it targets everyone, not a particular group",
      "I doubt it persuades many people to …",
      "My friend recommended that I …",
      "I'd suggest that we …",
      "Let's agree on …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · B2 First Part 1 (essay)",
        task: 2,
        prompt:
          "In your English class you have been talking about advertising. Now, your English teacher has asked you to write an essay.\n\nWrite an essay using all the notes and giving reasons for your point of view.\n\nShould all advertising aimed at children be banned?\n\nNotes. Write about:",
        notes: ["children's ability to understand adverts", "the role of parents", "your own idea"],
        target: "Write your essay in 140–190 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "Partly agree: ban for young children, rules for older ones", develop: [] },
          { role: "Note 1", idea: "Understanding adverts", develop: ["under-eights cannot tell an advert from a programme"] },
          { role: "Note 2", idea: "Parents", develop: ["parents can explain, but cannot watch every screen"] },
          { role: "Own idea", idea: "Unhealthy food", develop: ["sugary snacks: the strongest case for a ban"] },
          { role: "Conclusion", idea: "Ban adverts for young children and junk food", develop: [] },
        ],
        model:
          "Children see hundreds of adverts every week, on television, online and even in games. I believe advertising aimed at young children should be banned, although older children need protection rather than a complete ban.\n\nThe main argument for a ban is that young children cannot understand what an advert is. Research suggests that many children under eight cannot tell the difference between a programme and a commercial, so they simply believe what they are told.\n\nSome people claim that it is the parents' job to explain advertising to their children. Parents certainly have a role, but they cannot watch every video their children see on a tablet, and adverts are often hidden inside games.\n\nThe strongest case of all concerns unhealthy food. Adverts for sugary snacks are designed to appeal to children, and they make it harder for families to eat well.\n\nIn conclusion, advertising aimed at children under twelve, and all advertising of junk food to children, should be banned.",
        trap: "\"Some people claim that …\" and \"Research suggests that …\" report ideas. Make sure your own view is still clear in your own sentences.",
      },
      {
        label: "Writing 2 · B2 First Part 2 (review)",
        task: 2,
        prompt:
          "You see this announcement on a consumer website.\n\nDid the advert tell the truth?\nWrite a review of something you bought after seeing an advert for it. Tell us what the advert promised, what the product was really like, and whether you would recommend it.\n\nWrite your review.",
        target: "Write your answer in 140–190 words in an appropriate style.",
        plan: [
          { role: "Title", idea: "Product name and verdict", develop: ["AquaPure water bottle: good, but not magic"] },
          { role: "The advert", idea: "Reporting verbs", develop: ["claimed it would keep water cold for 24 hours", "persuaded me with a famous runner"] },
          { role: "The reality", idea: "What it was like", develop: ["cold for about 12 hours; strong; lid leaks"] },
          { role: "Recommend?", idea: "Balanced verdict", develop: ["yes, at a lower price"] },
        ],
        model:
          "AquaPure bottle: good, but not magic\n\nLast summer, I kept seeing an advert for the AquaPure water bottle on my phone. A well-known marathon runner claimed that it would keep water ice-cold for twenty-four hours, even in the desert. The advert also suggested that using it would make me fitter, which, looking back, was rather optimistic! Anyway, it persuaded me to spend more than I normally would on a bottle.\n\nSo what is it really like? To be fair, it is very well made. I have dropped it several times and it still looks new. It keeps water cold for about twelve hours, which is good, but nowhere near the twenty-four promised in the advert. The biggest problem is the lid, which sometimes leaks into my bag.\n\nWould I recommend it? Yes, but only if you can find it on sale. It is a good bottle, but the advert promised a miracle, and it isn't one.",
      },
    ],
  },

  study: {
    grammar: [
      ["deny + -ing", "One firm denied targeting teenagers at all", "deny is followed by -ing (or a that-clause), never by to"],
      ["suggest + that + should", "the researchers suggested that sponsored posts should carry a large, clear label", "suggest + that-clause; never suggest someone to do"],
      ["refuse + to-infinitive", "several social media companies refused to comment", "the speaker's own decision: refuse, agree, promise, offer"],
      ["persuade + object + to-infinitive", "Many beauty campaigns persuade viewers to feel unhappy with their skin or their hair", "one person makes another act: persuade, encourage, urge, warn"],
    ],
    vocab: [
      ["subtle", "not obvious; small but clever"],
      ["endorse", "say publicly that you support a product"],
      ["target", "aim something at a particular group"],
      ["gullible", "too ready to believe what people say"],
      ["misleading", "giving a wrong idea"],
      ["appeal to", "attract a particular feeling or group"],
    ],
    phrases: [
      "cross borders in seconds",
      "endorse a brand",
      "the most obvious target",
      "tell the difference between",
      "play on our insecurities",
      "media literacy",
      "a sales message",
      "fear sells",
    ],
    sentences: [
      "The advert had sold him a dream, and the shoes simply came with it.",
      "Today, much of the selling is far more subtle.",
      "Some people claim that it is the parents' job to explain advertising to their children.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "The singer denied [[taking]] money to promote the shampoo.",
        "The new campaign is clearly [[aimed|targeted]] at teenagers.",
        "My friend persuaded [[me]] to try the new bubble tea shop.",
        "The company refused [[to]] change the misleading advert.",
        "Advertisers sometimes play [[on]] our insecurities to sell beauty products.",
        "Our teacher suggested [[that]] we should compare two adverts.",
      ],
    },
  ],

  vnTip:
    "Khi học một động từ tường thuật mới (claim, deny, urge…), đừng chỉ học nghĩa: hãy ghi luôn cấu trúc theo sau nó, ví dụ \"deny + V-ing\", \"persuade + sb + to V\". Mỗi tuần, đọc một quảng cáo thật và viết 3 câu tường thuật xem quảng cáo đó \"claims\", \"suggests\" hay \"promises\" điều gì.",
};
