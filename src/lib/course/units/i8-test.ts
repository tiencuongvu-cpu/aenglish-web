/** Aenglish Academic IELTS Band 8+ · End-of-course test (Units 1–12). Original material. */
import type { CourseCheck } from "../types";
import { BOOK_REVIEW } from "./ielts-book-review";

export const I8_TEST: CourseCheck = {
  level: "I8",
  kind: "test",
  code: "I8-T",
  title: "End-of-course test",
  covers: "Units 1–12",
  intro:
    "This is the final test of the Aenglish Academic IELTS Band 8+ course. It covers all twelve units and takes about 1 hour 25 minutes: Reading 20 minutes (one Passage 3 text with 13 questions of three types, as in the exam), language in use 25 minutes and Writing Task 2 40 minutes, followed by a full speaking test of 11–14 minutes with your teacher. Work without a dictionary or your notes, and keep strictly to the times. A result at Band 8.5–9 means at least 12 of the 13 reading questions correct, at least 30 of the 34 language items, and an essay that your teacher marks at Band 8.5 or above on all four criteria. Note every mistake, then go back to the unit that teaches it before your exam.",

  reading: {
    title: "What the retiring engineer knows",
    paras: [
      "In 2019, a water utility serving a mid-sized river city found that it could no longer locate several of its own valves. The valves had not been moved; they were still buried where they had been installed half a century earlier. What had disappeared was the knowledge of where they were. For decades, the utility had relied on a small group of field engineers who carried the network's peculiarities in their heads, and when the last of them retired, the maps they left behind turned out to be incomplete in ways that nobody had noticed while they were there to fill the gaps. The direct cost of the episode was modest. The lesson it taught was not.",
      "Researchers who study organisations distinguish between explicit knowledge, which can be set out in documents and procedures, and tacit knowledge, which is expressed only in action. An experienced engineer may know that a particular pipe tends to fail after heavy rain, or that the reading from one sensor should be ignored when the river is high, without ever having articulated why. Asked to explain, such experts frequently understate what they know, not out of modesty but because much of it has never been put into words, even in their own minds. It is precisely this kind of knowledge, accumulated slowly and seldom recorded, that is most at risk when experienced staff leave.",
      "The problem is not new, but its scale is. In many industrialised countries, the generation that built and ran much of today's infrastructure is now retiring, and in some sectors the gap between those leaving and those arriving is stark. One survey of water and energy utilities in a European country found that just over two fifths of skilled technical staff were expected to retire within a decade, while the number of trainees entering the same roles had fallen by roughly a third since 2010. Organisations that once had years in which to pass knowledge from one generation to the next increasingly have months. Nor is the difficulty confined to engineering; hospitals, courts and schools face similar losses, although these are far less often measured.",
      "The usual response has been documentation. Departing staff are asked to write handover notes, record their procedures and correct the maps, and the results are stored in databases designed to outlast any individual. Such efforts are far from worthless, but they capture mainly what was already explicit. Dr Kirsten Ashworth, who reviewed handover documents at eleven organisations, found that they described routine procedures in considerable detail but rarely recorded exceptions: the occasions on which an experienced worker had departed from the procedure, and the reasons for doing so. \"The manual tells you what normally happens,\" she observes. \"The expert's value lies in knowing when it does not.\"",
      "What appears to work better is closer to apprenticeship than to archiving. In a three-year study at a port authority, Professor Nguyễn Đức Thịnh compared two ways of preparing new staff to take over from retiring supervisors. One group studied written guidance prepared by the supervisors; the other spent several months shadowing them on shifts, with time set aside at the end of each week to discuss any decisions that had surprised them. Once the supervisors had left, the second group made markedly fewer serious errors and, perhaps more tellingly, were far quicker to recognise situations they did not understand and to ask for advice. Thịnh is careful not to overstate the result: fewer than forty new staff took part, and the port authority was unusually willing to release its supervisors from their normal duties.",
      "Shadowing of this kind is expensive, and the expense comes first. For several months, two people are paid to do one job, while the benefits, which consist largely of mistakes that are never made, are almost impossible to measure. It is hardly surprising, then, that such programmes are among the first to be cut when budgets tighten. Thịnh argues that this reflects a systematic bias in the way organisations account for knowledge: the cost of preserving it appears in this year's figures, whereas the cost of losing it is diffuse, delayed and frequently attributed to something else entirely.",
      "There are, in any case, limits to what any method can preserve. Some tacit knowledge is bound so closely to particular equipment or circumstances that it becomes obsolete when they change, and an organisation that tried to preserve everything its experts knew would waste much of its effort. The more useful question, Ashworth suggests, is not how to capture all of an expert's knowledge but how to identify which parts of it would be costly to rediscover. Knowledge of where a valve is buried meets that test; knowledge of how to repair a machine that is about to be replaced does not.",
      "Technology may help, though not in the way that is often promised. Systems that record sensor readings alongside the decisions engineers take in response can, over time, reveal patterns that the engineers themselves could never have described. Several utilities that adopted such systems early have found them most useful for routine faults, which their experienced engineers could already diagnose with ease. Yet such systems learn only from situations that have already occurred, and the rarest events, a flood of the kind that arrives once in thirty years, for example, are precisely those for which experienced judgement is most valuable and data most scarce. Were organisations to treat these tools as a substitute for experienced staff rather than a supplement to them, they would risk losing exactly the knowledge they most need.",
      "What the utility's lost valves ultimately illustrate is that knowledge is less an asset an organisation holds than a practice it sustains. It survives only as long as it is used, questioned and passed on, and it is lost not in a single moment of retirement but gradually, over years in which nobody thought to ask the people who held it what they knew.",
    ],
    tasks: [
      {
        kind: "headings",
        title: "Matching headings",
        instruction:
          "Choose the correct heading for paragraphs B–F from the list of headings. There are more headings than paragraphs, and some headings fit paragraphs you are not asked about. Read the whole paragraph and choose the heading that covers its main idea, not one that matches a single detail or repeats its words.",
        headings: [
          "Choosing which knowledge is worth keeping",
          "A narrowing window for passing on expertise",
          "Why some expertise resists being written down",
          "Experts who are unwilling to share what they know",
          "Records that miss what matters most",
          "The advantage of learning alongside the expert",
          "Why a worthwhile investment is often abandoned",
          "The rising cost of replacing ageing equipment",
        ],
        items: [
          { para: "Paragraph B", answer: 2 },
          { para: "Paragraph C", answer: 1 },
          { para: "Paragraph D", answer: 4 },
          { para: "Paragraph E", answer: 5 },
          { para: "Paragraph F", answer: 6 },
        ],
      },
      {
        kind: "tfng",
        title: "Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN. Separate the writer's own judgement from the findings and opinions of the researchers the writer reports.",
        items: [
          { q: "The water utility's experience had little significance beyond its immediate cost.", answer: "NO" },
          { q: "Organisations should not try to preserve everything that their experienced staff know.", answer: "YES" },
          { q: "Younger engineers are less willing than older ones to stay with one employer for many years.", answer: "NOT GIVEN" },
          { q: "Systems that learn from past data are least helpful in the situations where expert judgement matters most.", answer: "YES" },
        ],
      },
      {
        kind: "gaps",
        title: "Summary completion",
        instruction:
          "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for each answer. The summary paraphrases paragraphs D–F in order; check that each answer fits the grammar of the sentence.",
        items: [
          "10. Ashworth found that handover documents seldom recorded [[exceptions]], that is, the times when experienced workers had not followed the usual procedure.",
          "11. In Thịnh's study, new staff who spent months [[shadowing]] retiring supervisors later made fewer serious errors than those who studied written guidance.",
          "12. Programmes of this kind are costly because, for a period, [[two people]] are paid to do the work of one.",
          "13. According to Thịnh, the cost of losing knowledge is diffuse and [[delayed]], and it is often blamed on other causes.",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "A. Grammar for Band 9: choose the best answer",
      instruction: "Choose the best answer, A, B or C. The items cover the grammar of all twelve units.",
      items: [
        { q: "The number of skilled technicians who retire each year ___ rising steadily.", options: ["are", "is", "have been"], answer: 1 },
        { q: "By the time the last engineer retired, the maps ___ for over a decade.", options: ["had not been updated", "were not updated", "have not been updated"], answer: 0 },
        { q: "Trainee numbers fell from 300 to 205, a fall of ___ a third.", options: ["well over", "exactly", "just under"], answer: 2 },
        { q: "Guidance ___ by the retiring supervisors was stored in a shared database.", options: ["preparing", "prepared", "was prepared"], answer: 1 },
        { q: "Which claim is stated most precisely for the findings of one three-year study?", options: ["Shadowing always prevents serious errors.", "Shadowing could maybe possibly reduce errors.", "Shadowing appears to reduce serious errors, at least in the setting studied."], answer: 2 },
        { q: "The loss of experienced staff had a serious effect ___ the utility's ability to respond to leaks.", options: ["on", "to", "for"], answer: 0 },
        { q: "Not until several valves could not be found ___ the scale of the problem.", options: ["the managers realised", "had realised the managers", "did the managers realise"], answer: 2 },
        { q: "The supervisors, ___ had worked at the port for over thirty years, were asked to train their successors.", options: ["most of them", "most of whom", "most of who"], answer: 1 },
        { q: "___ the shadowing programme, the new staff would almost certainly have made far more errors.", options: ["Without", "Unless", "Otherwise"], answer: 0 },
        { q: "Site-based courses had completion rates of 82 per cent, ___ classroom courses managed only 51 per cent.", options: ["whereas", "despite", "however"], answer: 0 },
      ],
    },
    {
      kind: "gaps",
      title: "B. Open cloze: one word",
      instruction: "Complete each sentence with ONE word.",
      items: [
        "[[Had]] the engineers been asked earlier, the maps would have been complete.",
        "So complex [[was]] the network that no single map could describe it.",
        "What the manual leaves out [[is]] the exceptions.",
        "Rarely [[do]] handover notes record the reasons behind a decision.",
        "The supervisors, [[whose]] experience could not easily be replaced, all retired within two years.",
        "Should the budget [[be]] cut, the training programme will be the first to go.",
        "Several staff wanted to retrain, but few were given the chance to do [[so]].",
        "The new monitoring system is nowhere [[near]] as reliable as an experienced engineer.",
      ],
    },
    {
      kind: "gaps",
      title: "C. Vocabulary from Units 1–12",
      instruction:
        "Complete each sentence with a word from the box in the correct form. There are two extra words. Box: understate, obsolete, accumulate, diffuse, earmark, apprenticeship, disproportionately, mitigate, caveat, interoperable.",
      items: [
        "Experts often [[understate]] what they know, because much of it has never been put into words.",
        "There is little point in learning to repair equipment that will soon be [[obsolete]].",
        "Over thirty years, she had [[accumulated]] a detailed knowledge of every pipe in the district.",
        "The costs of losing knowledge are [[diffuse]], so they rarely appear in any single budget.",
        "The council has [[earmarked]] two million dollars for training new technicians.",
        "A two-year [[apprenticeship]] gives trainees time to learn from experienced staff on the job.",
        "Budget cuts fall [[disproportionately]] on programmes whose benefits are hard to measure.",
        "Shadowing can [[mitigate]] the risks of losing experienced staff, but it cannot remove them.",
      ],
    },
    {
      kind: "open",
      title: "D. Edit for Band 9",
      instruction:
        "Each sentence comes from a Band 7–8 script and has one mistake from Units 1–12. Rewrite it correctly and name the problem.",
      items: [
        { q: "Having retired, the company could no longer ask the engineers for help.", answer: "Once the engineers had retired, the company could no longer ask them for help. (dangling participle: the company did not retire)" },
        { q: "The knowledge which lost when experts retire is hard to replace.", answer: "The knowledge that is lost when experts retire is hard to replace. (also: The knowledge lost when experts retire …) (relative clause / reduced relative)" },
        { q: "Only when the valves went missing the managers understood the problem.", answer: "Only when the valves went missing did the managers understand the problem. (inversion in the main clause)" },
        { q: "Many organisations rely on manuals, however manuals rarely record exceptions.", answer: "Many organisations rely on manuals; however, manuals rarely record exceptions. (comma splice: however is not a conjunction)" },
        { q: "The number of trainees have fallen by roughly a third since 2010.", answer: "The number of trainees has fallen by roughly a third since 2010. (agreement with the head noun)" },
        { q: "If the utility kept better records in the past, it would have found the valves quickly.", answer: "If the utility had kept better records in the past, it would have found the valves quickly. (also: Had the utility kept …) (third conditional)" },
        { q: "Shadowing is expensive. Because two people are paid to do one job.", answer: "Shadowing is expensive, because two people are paid to do one job. (also: Shadowing is expensive: two people are paid to do one job.) (fragment)" },
        { q: "The rise of retirements is causing the loss of the knowledge in many utilities.", answer: "The rise in retirements is causing a loss of knowledge in many utilities. (a rise IN; no article before a general uncountable noun)" },
      ],
    },
    ...BOOK_REVIEW["I8-T"],
  ],

  speaking: [
    "Part 1: Is there anyone in your family whose skills you would like to learn?",
    "Part 1: Do you prefer to learn something new by reading instructions or by watching someone do it?",
    "Part 1: How often do you write notes or lists to help you remember things?",
    "Part 1: Have you ever taught someone else how to do something?",
    "Part 2: Describe a person from an older generation who taught you something useful.",
    "Say who the person is and how you know them.",
    "Say what they taught you.",
    "Say how they taught it to you.",
    "Explain why this knowledge has been valuable to you.",
    "Part 3: What kinds of knowledge are lost when experienced workers retire?",
    "Part 3: Should companies be required to train successors before experienced staff leave?",
    "Part 3: Can technology ever replace the judgement of an experienced professional?",
    "Part 3: Do young people today value the experience of older generations as much as people did in the past?",
  ],

  writing: {
    prompt:
      "Statistics are now used far more widely in news reports and political debates than they were in the past. Why do you think this is? Has it improved the quality of public discussion? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
    target: "at least 250 words in 40 minutes (Band 9: the model has about 320 words)",
    model:
      "Figures now appear in almost every news report and political argument, from the share of household income spent on food to the number of hours commuters lose in traffic. This trend has several causes, and although it has given public debate a firmer factual basis in some respects, I believe its overall effect has been more mixed than its advocates suggest.\n\nThe rise of statistics in public life owes much to the sheer availability of data. Governments publish far more figures than they once did, and digital records allow almost any activity to be counted. Numbers also suit the way news is now consumed: a single striking figure can be read in seconds and shared widely, whereas a careful argument cannot. Perhaps most importantly, numbers carry an air of objectivity. A politician who says that crime has risen by twelve per cent sounds more authoritative than one who simply says it is getting worse, whether or not the figure supports the claim.\n\nUsed well, statistics undoubtedly improve debate. They allow citizens to test claims against evidence and to compare the scale of different problems; a resident who learns that a single junction accounts for a third of a city's road accidents can judge where public money would do most good. The difficulty is that a figure is only as informative as its context. Percentages quoted without the numbers behind them, averages that conceal wide variation and comparisons between years chosen to flatter a policy can all mislead while appearing precise. Such misuse is rarely detected, because few readers have the time or the training to ask how a number was produced.\n\nOn balance, the spread of statistics has made public discussion better informed only for those equipped to interpret them. For everyone else, it has often replaced one form of persuasion with another that is harder to challenge. The remedy is not fewer numbers but better ones, presented with their limitations stated plainly.",
  },

  vnTip:
    "Chúc mừng bạn đã hoàn thành khóa Aenglish Academic IELTS Band 8+. Ở band 8.5–9, điểm số không đến từ từ vựng \"đao to búa lớn\" mà từ độ chính xác: đọc đúng quan điểm tác giả (Yes/No/Not Given), chép đúng từ trong bài khi điền tóm tắt, và trong bài viết thì mỗi câu đều đúng ranh giới câu, đúng hòa hợp chủ ngữ và đúng giới từ. Bài văn mẫu ở trên trả lời hai câu hỏi riêng biệt (Why? và Has it improved?) và đưa ra một kết luận có điều kiện (\"better informed only for those equipped to interpret them\"). Đó là cách đạt Task Response band 9 với dạng câu hỏi hai phần: trả lời rõ cả hai, và đừng ngại nói \"có, nhưng chỉ khi…\". Trước ngày thi, hãy làm lại phần nào trong bài kiểm tra này bạn sai, rồi quay lại đúng bài học dạy phần đó.",
};
