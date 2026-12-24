/** B2 Review 2 (after Unit 12). Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const B2_R2: CourseCheck = {
  level: "B2",
  kind: "review",
  code: "B2-R2",
  title: "Review 2: Units 7–12",
  covers: "Units 7–12",
  intro:
    "This review covers Units 7–12: modals of deduction, wish and if only, reporting verbs, reference and substitution, gerunds and infinitives, and nominalisation and hedging, with the vocabulary of crime and the law, culture, advertising, transport, ageing and the economy. Do it without looking back at the units, then check your answers and go back to any unit where you made several mistakes. Allow about 90 minutes: reading 20 minutes, language exercises 30 minutes and writing 40 minutes. Practise the speaking questions with a partner in class. The speaking and writing in this review use the IELTS format, as a first taste of the test many learners take after B2.",

  reading: {
    title: "Why \"new and improved\" still works",
    paras: [
      "Walk through any shopping centre in London and you will be told, dozens of times, that something is \"new and improved\". A shampoo claims to leave your hair twice as soft; a phone promises to change the way you live. Most of us know these phrases are empty, and yet we keep buying. I want to suggest that this is not because we are foolish, but because good advertising rarely tries to inform us at all.",
      "Consider the way adverts talk about time. Older advertisements described what a product did: a washing powder removed stains, a fan cooled a room. Modern ones describe who you will become. A running shoe is not sold as a shoe; it is sold as the morning you finally got up early and went for a run. Companies deny that they are selling dreams, but it is hard to see what else they are doing.",
      "This matters most for young people. Teenagers today see far more adverts than their parents did, and many of these do not look like adverts. A video in which a popular singer happens to drink a certain tea is, in effect, a commercial. Young viewers, in particular, find it hard to tell the difference between a friend's honest recommendation and a paid message. Some regulators have suggested that such videos should carry a clear label, and I think this would be a sensible first step, although it would not solve the problem completely.",
      "Of course, advertising has real benefits. It pays for much of the free content we enjoy online, and it helps small businesses reach customers they could never meet in person. A family bakery in Liverpool can now attract buyers from across the country with a single well-made video. To condemn all advertising would be both unrealistic and unfair.",
      "What, then, should consumers do? Avoiding adverts completely is impossible, and I am not convinced that simply \"being careful\" helps much either. A more useful habit is to wait. Advertisers understand this very well, which is why so many special offers end at midnight. If you still want something a week after you first saw it advertised, the desire is probably your own. If you have forgotten it, the advert was doing the wanting for you.",
    ],
    tasks: [
      {
        kind: "tfng",
        title: "Reading skills: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
        items: [
          { q: "People buy advertised products because they are not intelligent.", answer: "NO" },
          { q: "Modern adverts focus more on who the buyer will become than on what the product does.", answer: "YES" },
          { q: "Labelling videos that contain hidden adverts would fully solve the problem.", answer: "NO" },
          { q: "Adverts aimed at teenagers are more expensive to make than other adverts.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "choice",
        title: "B2 First Reading Part 5: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which you think fits best according to the text.",
        items: [
          { q: "The writer mentions a running shoe to show that modern adverts", options: ["give accurate technical information", "sell a picture of a better self", "are aimed mainly at athletes", "are usually funny and memorable"], answer: 1 },
          { q: "According to the writer, one benefit of advertising is that it", options: ["helps small firms find customers far away", "makes products cheaper", "teaches consumers to compare prices", "encourages companies to improve quality"], answer: 0 },
          { q: "What is the writer's main advice to consumers?", options: ["Avoid adverts completely.", "Compare several brands before buying.", "Wait before deciding to buy.", "Only buy products from well-known companies."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "Older adverts explained, for example, how a washing powder removed [[stains]].",
          "Some regulators think that videos with hidden adverts should carry a clear [[label]].",
          "Advertising pays for much of the [[free content]] that people enjoy online.",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "A. Grammar: choose the correct form",
      instruction: "Choose the best answer.",
      items: [
        { q: "The lights are off and nobody is answering the door. They ___ out.", options: ["can't have gone", "should go", "must have gone"], answer: 2 },
        { q: "He ___ the money. He was in Harrogate all that week.", options: ["must have stolen", "might steal", "can't have stolen"], answer: 2 },
        { q: "I wish I ___ more time to visit my grandparents. I'm always so busy.", options: ["have", "had", "would have"], answer: 1 },
        { q: "If only my neighbours ___ playing loud music every night! It's so annoying.", options: ["would stop", "will stop", "are stopping"], answer: 0 },
        { q: "The company denied ___ customers about the price.", options: ["to mislead", "misleading", "that mislead"], answer: 1 },
        { q: "The manager suggested ___ the advertising campaign until spring.", options: ["delaying", "to delay", "us to delay"], answer: 0 },
        { q: "My old phone broke, so I bought a new ___.", options: ["it", "one", "that"], answer: 1 },
        { q: "I'll never forget ___ the sea for the first time. I was six years old.", options: ["seeing", "to see", "see"], answer: 0 },
        { q: "On the way to Snowdonia, we stopped ___ lunch in a small town.", options: ["having", "to have", "for have"], answer: 1 },
        { q: "There has been ___ in the number of people shopping online.", options: ["a sharp increase", "increase sharply", "a sharply increase"], answer: 0 },
      ],
    },
    {
      kind: "gaps",
      title: "B. Grammar: one word",
      instruction: "Complete each sentence with ONE word.",
      items: [
        "She can't [[have]] seen the email; she hasn't been online all day.",
        "I wish I [[had]] listened to my grandmother's stories when I was younger.",
        "The police accused the man [[of]] breaking into three shops.",
        "The minister refused [[to]] answer questions about the new law.",
        "Traffic in the city centre is far worse than [[that]] in the suburbs.",
        "\"Will prices rise next year?\" \"Most economists think [[so]].\"",
        "The rise in prices appears [[to]] have slowed down.",
        "It [[seems|appears]] that more young people are choosing to rent rather than buy.",
        "I regret [[to]] tell you that your application has not been successful.",
      ],
    },
    {
      kind: "gaps",
      title: "C. Vocabulary from Units 7–12",
      instruction:
        "Complete each sentence with a word from the box. There are two extra words. Box: sentence, witness, multinational, traditions, slogan, target, congestion, pedestrians, retirement, elderly, inflation, purchase.",
      items: [
        "The judge gave the thief a two-year prison [[sentence]].",
        "A [[witness]] told the police that she had seen a man running from the shop.",
        "Big [[multinational]] companies now sell the same products in almost every country.",
        "Many young people still keep the [[traditions]] of Christmas alive, even in big cities.",
        "The advert's catchy [[slogan]] was soon repeated by children all over the country.",
        "The campaign was aimed at a [[target]] audience of people aged 18 to 25.",
        "Building more roads rarely reduces [[congestion]] for long.",
        "The old bridge is now open only to cyclists and [[pedestrians]].",
        "After forty years as a teacher, my aunt is looking forward to her [[retirement]].",
        "When [[inflation]] is high, the money in your savings account buys less each year.",
      ],
    },
    {
      kind: "open",
      title: "D. Find and correct the mistake",
      instruction: "Each sentence has one mistake. Write the correct sentence.",
      items: [
        { q: "He must have forget his phone at home.", answer: "He must have forgotten his phone at home." },
        { q: "I wish I can speak Japanese.", answer: "I wish I could speak Japanese." },
        { q: "The singer denied to take money for the post.", answer: "The singer denied taking money for the post." },
        { q: "The government promised building a new metro line.", answer: "The government promised to build a new metro line." },
        { q: "I remember to visit my grandparents' village when I was little.", answer: "I remember visiting my grandparents' village when I was little." },
        { q: "The consume of fast food has increased.", answer: "The consumption of fast food has increased." },
        { q: "Cars cause pollution, and it also causes noise.", answer: "Cars cause pollution, and they also cause noise." },
      ],
    },
  ],

  speaking: [
    "Part 1: What kinds of adverts do you notice most often in your daily life?",
    "Part 2: Describe an older person in your family whom you admire. You should say who this person is, what they do or used to do and what you have learned from them, and explain why you admire them.",
    "Part 3: Why might a teenager have started painting graffiti on public buildings, and what should happen to them?",
    "Part 3: Do you wish your city had kept more of its traditional culture? Why or why not?",
    "Part 3: Some people claim that advertising makes people unhappy with what they have. Do you agree?",
  ],

  writing: {
    prompt:
      "In many countries, more and more older people are living alone rather than with their adult children. Why is this happening? Is it a positive or a negative development? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
    target: "at least 250 words in 40 minutes (around Band 7: the model has about 280 words)",
    model:
      "In many countries, including Britain, it is becoming more common for older people to live on their own instead of sharing a home with their grown-up children. In my view, this trend has two main causes, and although it brings some benefits, it is largely a negative development.\n\nThe first reason is economic. Young adults increasingly move to large cities such as London or Glasgow to find work, and they cannot easily take their parents with them, since housing there is expensive and flats are often small. The second reason is a change in attitudes. Many older people today are healthier and more financially independent than their parents' generation, and they prefer to stay in their own homes, where they have friends and familiar routines, rather than depend on their children.\n\nSome people argue that this independence is positive, and to some extent they are right. Older people who live alone often remain active for longer, and they avoid the arguments that can happen when three generations share a small house. However, I believe the disadvantages are more serious. Living alone can lead to loneliness, which appears to affect both mental and physical health. Furthermore, if an elderly person falls ill at home, there may be nobody nearby to help quickly. Grandchildren also lose the chance to learn from their grandparents in daily life.\n\nIn conclusion, older people live alone mainly because of work migration and changing values. While this gives them a degree of freedom, I think the risks of loneliness and poor care make it a negative trend overall, so families and communities need to find new ways to stay connected.",
  },

  vnTip:
    "Học động từ tường thuật theo cả cụm: deny + V-ing, suggest + V-ing, refuse + to V, promise + to V, accuse somebody of + V-ing. Người Việt hay dịch từng chữ nên viết \"suggest to do\" hoặc \"deny to do\". Hãy viết mỗi cụm thành một câu về cuộc sống của bạn và đọc to cho quen miệng.",
};
