/** Academic IELTS Band 7–8, Review 2 (after Unit 12). Original material. The town, the ticket scheme, the people and all data are invented (practice data). */
import type { CourseCheck } from "../types";
import { BOOK_REVIEW } from "./ielts-book-review";

const PEOPLE = ["Dr Ingrid Larsen", "Professor Martin Ellery", "Ms Sofia Berg"];

export const I7_R2: CourseCheck = {
  level: "I7",
  kind: "review",
  code: "I7-R2",
  title: "Review 2: Units 7–12",
  covers: "Units 7–12",
  intro:
    "This review covers Units 7–12: advanced comparison and proportion, linking adverbials and their punctuation, that-clauses, wh-clauses and whether, relative clauses with prepositions, whose and of which, the future perfect, future continuous and modals of prediction, and accuracy with commas, fragments and run-ons. The vocabulary comes from spending, education, the media, tourism and heritage, automation and public budgets. The reading mixes matching features, flow-chart completion and Yes / No / Not Given. Work without the units, then check your answers and go back to any unit where you lost marks. Allow about 90 minutes: Reading 20 minutes, language exercises 25 minutes and Writing 40 minutes. Practise the speaking questions with a partner or your teacher in class.",

  reading: {
    title: "Paying to see the past",
    paras: [
      "For most of the past century, the old quarter of Lindhaven, a river town known for its wooden merchant houses, was free to enter. Anyone could wander its lanes, and the town earned its living from the shops, guesthouses and restaurants that visitors used. By 2019, however, annual footfall had reached 2.4 million, almost three times the figure of a decade earlier, and the town's 6,000 residents had begun to feel like extras in someone else's holiday. In 2022 the town council did what many heritage sites have since considered: it introduced an entry ticket, a cap on daily numbers and a booking system.",
      "The system works in four stages. Visitors first book a two-hour time slot online, up to thirty days in advance, choosing either a standard ticket or a cheaper ticket for weekday mornings. On arrival, they exchange their booking code for a paper wristband at one of three gates, each of which is staffed by a volunteer guide. Inside the quarter, the wristband is scanned at the door of each of the twelve merchant houses that are open to the public, which allows the council to see in real time which houses are overcrowded. When the slot ends, visitors are free to stay in the town's cafés and shops, but they cannot enter the houses again without a new booking. Residents, whose homes lie inside the ticketed area, are given permanent passes.",
      "Three years on, the results are being studied closely. Daily visitor numbers, which once peaked at over 14,000 on public holidays, are now capped at 7,500, and annual footfall has fallen by roughly a third, to 1.6 million. Income, by contrast, has held up surprisingly well. Visitors stay considerably longer than they used to, an average of 6.2 hours compared with 3.8 before the scheme, and each spends about 40% more, so total spending in the town is only slightly lower than in 2019. Ticket revenue of around US$9 million a year, meanwhile, is ring-fenced for repairs to the merchant houses, several of which had been in a dilapidated state.",
      "Not everyone reads these figures in the same way. Dr Ingrid Larsen, an economist who has studied the town since 2015, argues that the scheme has changed who visits rather than how visitors behave. 'Day-trippers on cheap coach tours have largely disappeared,' she says. 'The people who come now were always going to spend more.' In her view, the higher spending per visitor says more about the ticket price than about any improvement in the experience. Professor Martin Ellery, a heritage specialist, is more positive. He points out that wear on the floors of the most popular houses, which used to need replacing every eight years, has slowed markedly, and that the local craftsmen who carry out the repairs now have steady work.",
      "The sharpest criticism comes from businesses outside the ticketed area. Ms Sofia Berg, who runs a café two streets beyond the gates, says her takings fell by almost half in the first year, because visitors now spend their time, and their money, inside the quarter. Her complaint points to a wider risk: a cap protects the site but may simply move the pressure onto neighbouring streets that have neither the money nor the protection of the old quarter. Dr Larsen, too, has warned that the gains from the scheme may be shared far less evenly than the headline figures suggest.",
      "It would be a mistake, I think, to conclude that the scheme has failed. The purpose of a cap is not to maximise income but to secure the long-term survival of a site, and on that measure the evidence is encouraging. Nor was the alternative, unlimited free access, sustainable: the merchant houses were deteriorating faster than they could be repaired, and residents were moving out. Whether the town would eventually have lost its character entirely is impossible to say, but the trend was hardly reassuring.",
      "What the case does show is that a ticket is only the beginning. The council's next task, namely spreading the benefits more widely, may well prove harder than the first. Some residents have proposed using part of the ticket revenue to support businesses in the surrounding streets; others would like a free day each month for local people. By the end of the decade, the council will have collected enough data to judge which of these ideas works. For now, Lindhaven offers other heritage towns neither a warning nor a model to copy, but something more useful: an honest experiment.",
    ],
    tasks: [
      {
        kind: "choice",
        title: "Matching features",
        instruction:
          "Match each statement with the correct person. You may choose any person more than once. Find every mention of each person (including she, he and the surname alone), then compare the MEANING of the statement with what that person says; an idea that appears near a name may belong to someone else.",
        items: [
          { q: "The scheme has reduced physical damage to the historic buildings.", options: PEOPLE, answer: 1 },
          { q: "Visitors spend more because a different kind of visitor now comes.", options: PEOPLE, answer: 0 },
          { q: "The scheme has drawn customers away from places outside the protected area.", options: PEOPLE, answer: 2 },
          { q: "Some groups may benefit from the scheme much more than others.", options: PEOPLE, answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "Flow-chart completion",
        instruction:
          "Complete the flow chart of a visit to the old quarter. Choose ONE WORD ONLY from the passage for each answer. The stages are all in one paragraph and in order, so look for first, on arrival, inside and when; copy each word in exactly the form the passage uses.",
        items: [
          "Stage 1: book a two-hour time [[slot]] online, up to thirty days ahead",
          "Stage 2: at one of three gates, exchange the booking code for a paper [[wristband]]",
          "Stage 3: have it scanned at each merchant house, so that the council can see which houses are [[overcrowded]]",
          "Stage 4: after the time ends, stay in the cafés and shops if you wish, but make a new [[booking]] to enter the houses again",
        ],
      },
      {
        kind: "tfng",
        title: "Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN. The writer's own views are mainly in the last two paragraphs; a view reported from Dr Larsen, Professor Ellery or Ms Berg is not automatically the writer's.",
        items: [
          { q: "A visitor cap should be judged mainly by how much money it raises.", answer: "NO" },
          { q: "Sharing the benefits of the scheme is likely to be more difficult than introducing the ticket was.", answer: "YES" },
          { q: "The cheaper weekday-morning ticket has been more popular than the council expected.", answer: "NOT GIVEN" },
          { q: "Other heritage towns should copy the Lindhaven scheme as it stands.", answer: "NO" },
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "A. Grammar: choose the best answer",
      instruction: "Choose the best answer, A, B or C.",
      items: [
        { q: "Visitors now stay ___ longer than before: 6.2 hours compared with 3.8.", options: ["marginally", "considerably", "slightly"], answer: 1 },
        { q: "In 2025, spending on rent was ___ that on transport.", options: ["double", "double than", "two times as"], answer: 0 },
        { q: "The longer the queue, ___ visitors are willing to wait.", options: ["the less", "fewer", "the fewer"], answer: 2 },
        { q: "Researchers are still debating ___ the cap has reduced damage to the houses.", options: ["if or not", "whether", "that whether"], answer: 1 },
        { q: "Nobody knows exactly ___ on the busiest day.", options: ["how many people visited the town", "how many people did visit the town", "how many did people visit the town"], answer: 0 },
        { q: "The quarter has twelve merchant houses, most of ___ are open to the public.", options: ["them", "whom", "which"], answer: 2 },
        { q: "By 2030, the council ___ enough data to judge the scheme.", options: ["will collect", "will have collected", "is collecting"], answer: 1 },
        { q: "Which sentence is punctuated correctly?", options: ["The cap is popular with residents; however, local cafés have lost customers.", "The cap is popular with residents, however, local cafés have lost customers.", "The cap is popular with residents however; local cafés have lost customers."], answer: 0 },
      ],
    },
    {
      kind: "gaps",
      title: "B. Vocabulary from Units 7–12",
      instruction:
        "Complete each sentence with a word or phrase from the box. Change the form if you need to. There are two extra items. Box: impulse purchase, disposable income, rote learning, attainment, fabricated, amplify, meticulous, footfall, obsolete, feasibility.",
      items: [
        "Rising rents have left many young workers with very little [[disposable income]] at the end of the month.",
        "Sweets are placed beside the checkout to encourage [[impulse purchases|impulse purchase]].",
        "Critics say the exam encourages [[rote learning]], in which pupils memorise answers they do not understand.",
        "The quotation turned out to be completely [[fabricated]]: the minister had never said it.",
        "Social media can [[amplify]] a minor rumour until it seems like an established fact.",
        "The restorers kept a [[meticulous]] record of every timber they removed.",
        "Annual [[footfall]] at the museum rose from 200,000 to 350,000 after the new wing opened.",
        "Before any money is spent on the bridge, engineers will carry out a [[feasibility]] study.",
      ],
    },
    {
      kind: "choice",
      title: "C. Collocation and word form",
      instruction: "Choose the word that completes each sentence correctly.",
      items: [
        { q: "Lower-paid workers are likely to bear the ___ of the job losses.", options: ["front", "brunt", "edge"], answer: 1 },
        { q: "Instead of making staff redundant, the firm ___ them to new roles in the warehouse.", options: ["redeployed", "displaced", "mechanised"], answer: 0 },
        { q: "Many readers find it hard to ___ between reliable and unreliable websites.", options: ["verify", "amplify", "distinguish"], answer: 2 },
        { q: "Visitors value the ___ of the old houses more than their comfort.", options: ["authentic", "authenticity", "authenticate"], answer: 1 },
        { q: "A ___ fund of 10% has been set aside in case the project runs over budget.", options: ["safeguard", "trade-off", "contingency"], answer: 2 },
        { q: "When prices rose, many families had to ___ eating out.", options: ["cut back on", "cut off", "cut out of"], answer: 0 },
      ],
    },
    {
      kind: "open",
      title: "D. Find and correct the mistake",
      instruction: "Each sentence was written by a candidate and has one mistake. Write the correct sentence.",
      items: [
        { q: "The more tourists arrive, the town becomes more crowded.", answer: "The more tourists arrive, the more crowded the town becomes." },
        { q: "Online shopping is convenient, however it encourages people to spend more.", answer: "Online shopping is convenient; however, it encourages people to spend more. (also: … convenient. However, it …)" },
        { q: "Many readers never check where does the story come from.", answer: "Many readers never check where the story comes from." },
        { q: "The quarter has twelve houses, most of them are open to visitors.", answer: "The quarter has twelve houses, most of which are open to visitors." },
        { q: "By 2035, machines will replace half of these tasks.", answer: "By 2035, machines will have replaced half of these tasks." },
        { q: "Many students choose vocational courses. Because they want to start work quickly.", answer: "Many students choose vocational courses because they want to start work quickly. (A because-clause cannot stand alone as a sentence.)" },
      ],
    },
    ...BOOK_REVIEW["I7-R2"],
  ],

  speaking: [
    "Part 1: Do you usually pay for things with cash, a card or your phone? Why?",
    "Part 1: Where do you usually get your news from?",
    "Part 2: Describe a place you visited where there were too many tourists. You should say:",
    "where and when you went",
    "what the place was like",
    "how the number of visitors affected your visit",
    "and explain what you think could be done to improve the situation.",
    "Part 3: Should popular historic sites charge foreign visitors more than local people?",
    "Part 3: In twenty years' time, which jobs in tourism do you think will have been taken over by machines?",
    "Part 3: Is it the responsibility of schools to teach young people how to judge whether information online is true?",
  ],

  writing: {
    prompt:
      "In many countries, a growing share of payments is made by card or by phone rather than in cash. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
    target: "at least 250 words in 40 minutes (around Band 8: the model has about 300 words)",
    model:
      "In many countries, cash is rapidly giving way to card and phone payments, and in some cities notes and coins are now used for only a small fraction of transactions. Although this shift creates real risks for certain groups, I believe that its advantages outweigh its drawbacks, provided that those risks are managed.\n\nThe main concern is that paying without cash makes overspending easier. Research suggests that people who pay by phone feel the cost of a purchase far less sharply than those who hand over notes, and online shops have every reason to exploit this by removing any friction from the buying process. A second problem is exclusion. Older people, and those for whom a bank account is difficult to obtain, may find that they cannot pay for basic services, which is a serious matter rather than a minor inconvenience.\n\nNevertheless, neither problem is inevitable. Banking apps can display spending limits prominently and warn users as they approach them, while governments can require essential services to accept cash for as long as a substantial minority still depends on it. The benefits, by contrast, are considerable. Digital payments are faster and safer, and they leave a record, which makes it far harder to hide income from the tax authorities. For small traders in particular, being paid by phone means that they no longer need to keep large amounts of cash on their premises.\n\nIt is likely that, within a decade, most cities in the region will have become largely cashless, whatever governments decide. The real question, therefore, is not whether this change should happen but how it can be made fairer.\n\nIn conclusion, the move away from cash carries two genuine dangers, namely overspending and exclusion; however, with sensible safeguards, its advantages in speed, safety and transparency clearly outweigh them.",
  },

  vnTip:
    "Ở Unit 7–12, lỗi khiến bài viết Band 7 khó lên Band 8 thường là lỗi nhỏ nhưng lặp lại: viết \"double than\" thay vì \"double that of\" hoặc \"twice as high as\"; nối hai mệnh đề bằng \"however\" sau dấu phẩy; giữ trật tự câu hỏi trong mệnh đề gián tiếp (\"where does it come from\"); và viết \"most of them\" sau dấu phẩy thay vì \"most of which\". Sau khi viết xong, dành 3 phút chỉ để soát bốn lỗi này, mỗi lần một lỗi, thay vì đọc lại toàn bài một lượt.",
};
