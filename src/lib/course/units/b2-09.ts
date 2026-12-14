/** B2 Unit 9, "Selling dreams". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_09: CourseUnit = {
  level: "B2",
  no: 9,
  code: "B2-09",
  title: "Selling dreams",
  theme: "Media and advertising",
  topic: "work",
  ielts: "Reading: Yes / No / Not Given with an opinion article; reporting claims in speaking and writing",
  goals: [
    "read an opinion article about advertising and identify the writer's views (Yes / No / Not Given)",
    "report what people said with verbs such as claim, deny, suggest, persuade and refuse, using the right pattern",
    "follow a tutorial in which students analyse two adverts, and complete notes",
    "stress the key words in a sentence to sound persuasive",
    "describe an advert you remember and explain why it worked",
    "write a report on a bar chart and an opinion essay on advertising to children",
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
    lead: "Media columnist Đỗ Thu Hà asks why so many adverts sell us a feeling instead of a product, and whether we should be worried.",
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
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
        items: [
          { q: "Most adults are not seriously fooled by the dreams that adverts show.", answer: "YES" },
          { q: "Advertising on television used to be easier to recognise than much of the advertising we see today.", answer: "YES" },
          { q: "Most influencers are dishonest about the products they recommend.", answer: "NO" },
          { q: "Bans on television advertising for children have been successful in the countries that introduced them.", answer: "NOT GIVEN" },
          { q: "Schools should treat media literacy as an important subject.", answer: "YES" },
          { q: "Funny adverts sell more products than serious ones.", answer: "NOT GIVEN" },
          { q: "Consumers are generally easier to fool than advertisers believe.", answer: "NO" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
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
          { q: "\"I didn't break the screen,\" said Nam. (deny)", answer: "Nam denied breaking the screen. / Nam denied that he had broken the screen." },
          { q: "\"Why don't we ask forty students?\" said Linh. (suggest)", answer: "Linh suggested asking forty students. / Linh suggested that they (should) ask forty students." },
          { q: "\"I'll send the slides by Tuesday,\" said Marco. (promise)", answer: "Marco promised to send the slides by Tuesday." },
          { q: "\"You really should try this cream, Mai,\" said the shop assistant. (encourage)", answer: "The shop assistant encouraged Mai to try the cream." },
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
      "You will hear two university students, Linh and Marco, talking to their tutor, Dr Evans, about a presentation in which they analyse two adverts. (IELTS Listening Section 3 style)",
    speakers: {
      "Dr Evans": "male, British, university tutor, calm and encouraging",
      Linh: "female, Vietnamese, university student, clear and confident",
      Marco: "male, Italian accent, university student, relaxed and friendly",
    },
    script: [
      ["Dr Evans", "Come in, both of you. So, you're presenting your advert analysis next Thursday, aren't you? How's it going?"],
      ["Linh", "Pretty well, I think. We've chosen two adverts that are aimed at very different audiences."],
      ["Dr Evans", "Good. Remind me which ones."],
      ["Marco", "The first is for a yoghurt drink called FreshStart. It's a thirty-second video, and the slogan is \"Start strong, stay strong.\""],
      ["Dr Evans", "And who's the target audience?"],
      ["Marco", "Mainly parents with young children. It shows a family having breakfast, and then the kids win a running race at school."],
      ["Linh", "Which is a bit misleading, if you ask me. The voice-over claims the drink gives children energy for the whole day, but when we checked the label, it contains quite a lot of sugar."],
      ["Dr Evans", "Interesting. Did you contact the company?"],
      ["Linh", "We did. We emailed them and asked how they could support that claim. They denied exaggerating anything and said the energy was \"natural\", but they didn't send any evidence."],
      ["Dr Evans", "That's worth a slide on its own. What's the second advert?"],
      ["Marco", "It's for a smartwatch, the Orbit 5. It's aimed at people in their twenties, and it hardly mentions the product's features at all."],
      ["Linh", "It's all about lifestyle. There's a young woman running along the beach in Nha Trang at sunrise, then working in a stylish café, then, um, laughing with friends on a rooftop. The watch only appears in the last three seconds."],
      ["Dr Evans", "So what's it appealing to?"],
      ["Marco", "The dream of a busy, successful, healthy life, I'd say. Honestly, I almost fell for it myself. I looked up the price straight afterwards."],
      ["Dr Evans", "Well, that's very honest research! How are you going to organise the presentation?"],
      ["Linh", "We thought we'd start with the techniques both adverts use, like music and colour, and then compare the language."],
      ["Dr Evans", "Hmm. Can I suggest a different order? Start with the audiences, because everything else depends on who the advert is targeting. Then the techniques make much more sense."],
      ["Marco", "OK, yeah, that's a good point."],
      ["Dr Evans", "And how long will it be?"],
      ["Linh", "About fifteen minutes, plus five minutes for questions."],
      ["Dr Evans", "Fine. One more thing: I'd encourage you to include some data. Have you thought about a quick survey?"],
      ["Linh", "Actually, we've already asked forty students which advert they found more persuasive. Twenty-six chose the smartwatch."],
      ["Dr Evans", "Excellent. Put that on a chart rather than reading out the numbers. And make sure you finish with your own judgement, not just a description. Was either advert dishonest, or just clever?"],
      ["Marco", "Right. We'll work on the conclusion this weekend."],
      ["Dr Evans", "Great. Send me your slides by Tuesday at noon, and I'll give you some feedback."],
      ["Linh", "Thanks, Dr Evans."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Questions 1–4. Choose the correct letter, A, B or C.",
        items: [
          { q: "1. The FreshStart advert is mainly aimed at", options: ["teenagers.", "parents with young children.", "people in their twenties."], answer: 1 },
          { q: "2. When the students contacted the company, it", options: ["agreed to send some evidence.", "refused to answer the email.", "denied exaggerating anything."], answer: 2 },
          { q: "3. Dr Evans suggests that the presentation should begin with", options: ["the audiences of the adverts.", "the techniques the adverts use.", "the results of the survey."], answer: 0 },
          { q: "4. What does Dr Evans say about the survey results?", options: ["The students should read them out clearly.", "The students should show them on a chart.", "The students should leave them out."], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Questions 5–10. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "FreshStart: the label shows it contains quite a lot of [[sugar]]",
          "Orbit 5 advert: a young woman runs along the beach at [[sunrise]]",
          "The watch appears only in the last [[3|three]] seconds",
          "Presentation: about [[15|fifteen]] minutes, plus five minutes for questions",
          "Survey: [[26|twenty-six]] out of forty students chose the smartwatch",
          "Send slides to Dr Evans by Tuesday at [[noon]]",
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
    part1: [
      "Do you often notice adverts when you are out in the street?",
      "Where do you see the most adverts these days?",
      "Have you ever bought something because of an advert?",
      "Do you think there are too many adverts on social media?",
    ],
    card: {
      cue: "Describe an advertisement that you remember well.",
      points: ["where and when you saw it", "what happened in it", "who it was aimed at"],
      explain: "and explain why you remember it so well.",
    },
    notes: [
      "instant noodle advert, TV, around Tết",
      "young man alone in HCMC, can't go home",
      "video call: family eating same noodles, piano, slogan",
      "aimed at young people working in big cities",
      "feeling of missing family; I was a student away from home",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'm going to talk about an advert for instant noodles that I saw on TV a few years ago, around Tết. Actually, I still remember it quite clearly, which is probably exactly what the company wanted.\n\nIt was about a young man who works in Hồ Chí Minh City and can't afford to go home for the holiday. So, on New Year's Eve, he's sitting alone in his tiny rented room, and he makes a bowl of noodles. Then his phone rings, and it's his whole family on a video call, and they're all eating the same noodles at the same time, more than a thousand kilometres away. There was hardly any talking, just soft piano music, and at the end the slogan came up, something like \"Wherever you are, you're home.\"\n\nI think it was aimed at young people who've moved to big cities for work, and that's a huge group in Vietnam. To be honest, the noodles themselves weren't special at all. They didn't even mention the taste or the price.\n\nThe reason I remember it is that it appealed to a feeling almost everyone has, which is missing your family. When I first watched it, I was a student living away from home myself, so it really hit me. My roommate even admitted that he'd cried a bit. Looking back, I can see it was a clever piece of marketing, because it made a cheap product feel meaningful. But I wouldn't call it dishonest. It didn't claim the noodles would fix anything; it just reminded people to call home.",
    },
    part3: [
      "Why do you think so many adverts sell a lifestyle rather than describing the product?",
      "Should famous people be responsible for the products they advertise?",
      "How might advertising change in the next twenty years?",
    ],
    phrases: [
      "I still remember it quite clearly, which is probably …",
      "It was aimed at … , and that's a huge group in …",
      "The reason I remember it is that …",
      "It appealed to a feeling that …",
      "Looking back, I can see …",
      "It didn't claim …; it just …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (bar chart)",
        task: 1,
        prompt:
          "The bar chart below shows the share of advertising spending in Westland that went to five types of media in 2015 and 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Share of total advertising spending by type of media, Westland (%)",
          head: ["Type of media", "2015", "2025"],
          rows: [
            ["Television", "48", "30"],
            ["Online (search and social media)", "22", "55"],
            ["Newspapers and magazines", "15", "4"],
            ["Outdoor (billboards and posters)", "10", "8"],
            ["Radio", "5", "3"],
          ],
        },
        target: "160–190 words",
        plan: [
          { role: "Intro", idea: "Paraphrase the task", develop: ["share of advertising spending → how advertising spending was divided", "five types of media → five kinds of media"] },
          { role: "Overview", idea: "Two main features", develop: ["online grew and became the largest", "every traditional medium lost share"] },
          { role: "Body 1", idea: "The falls", develop: ["TV 48 → 30", "newspapers and magazines 15 → 4 (lost almost three quarters)", "outdoor 10 → 8, radio 5 → 3"] },
          { role: "Body 2", idea: "The one rise", develop: ["online 22 → 55", "more than half in 2025 vs less than a quarter in 2015"] },
        ],
        model:
          "The bar chart compares how advertising spending in Westland was divided between five types of media in 2015 and 2025.\n\nOverall, online advertising grew dramatically and replaced television as the largest category, while every traditional medium lost part of its share.\n\nIn 2015, television accounted for nearly half of all spending, at 48%, but by 2025 its share had fallen to 30%. The decline was even more striking for newspapers and magazines, which dropped from 15% to just 4%, meaning that they lost almost three quarters of their share. Outdoor advertising, such as billboards, and radio both fell more modestly, from 10% to 8% and from 5% to 3% respectively.\n\nBy contrast, the proportion spent on online advertising, including search and social media, rose from 22% to 55%, making it the only category that grew. As a result, in 2025 more than half of all advertising money went online, compared with less than a quarter ten years earlier. Taken together, the figures suggest that advertisers were following their audiences away from print and broadcast media and towards the internet.",
        trap: "Do not list every number in the order of the table. Group the categories that behave in the same way (the four that fell, the one that rose) and put the biggest change first.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (opinion essay)",
        task: 2,
        prompt:
          "Some people think that all advertising aimed at children should be banned. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–300 words",
        plan: [
          { role: "Introduction", idea: "Background and a clear position", develop: ["children see adverts everywhere", "partly agree: strong protection, but a total ban is not realistic"] },
          { role: "Body 1", idea: "Why limits are needed", develop: ["young children cannot recognise adverts", "pressure on parents; junk food", "supporters claim TV limits have worked"] },
          { role: "Body 2", idea: "Problems with a total ban", develop: ["online adverts cross borders", "some adverts are useful: books, sports clubs"] },
          { role: "Body 3", idea: "A better solution", develop: ["ban the most harmful types; labels on sponsored content", "media education in schools"] },
          { role: "Conclusion", idea: "Repeat the position in new words", develop: ["neither realistic nor necessary; limits + education"] },
        ],
        model:
          "Children today see adverts not only on television but also on phones, tablets and even inside the games they play. For this reason, some people argue that all advertising aimed at children should be banned. Although I agree that young children need strong protection, I believe a complete ban would be very hard to enforce, and that stricter rules combined with education would work better.\n\nOn the one hand, there are convincing reasons to limit this kind of advertising. Young children often cannot tell the difference between an advert and a programme, so they tend to believe whatever they are told. Adverts for sugary snacks and expensive toys also put pressure on parents, who may feel guilty when they say no. Some countries have already restricted television adverts for under-twelves, and supporters claim that children there ask for less junk food.\n\nOn the other hand, a total ban raises practical problems. Most advertising now happens online, where a company in one country can easily target children in another, so it is not clear who would enforce the law. Moreover, some adverts give useful information, for example about books, learning apps or sports clubs, and a ban would remove these as well.\n\nIn my view, a better approach would be to ban the most harmful types, such as junk food adverts during children's programmes, and to require clear labels on all sponsored content. At the same time, schools should teach pupils from an early age to ask who made an advert and why. A child who understands how persuasion works is protected even when the rules fail.\n\nIn conclusion, while I understand why people want a complete ban, I think it is neither realistic nor entirely necessary. Sensible limits and good media education would protect children more effectively.",
        trap: "\"To what extent do you agree?\" needs a clear position in the introduction and the same position in the conclusion. Do not wait until the last paragraph to say what you think.",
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
      "A child who understands how persuasion works is protected even when the rules fail.",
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
