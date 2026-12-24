/** Academic IELTS Band 5–7 (I5) Review 2 (after Unit 12). Original material. */
import type { CourseCheck } from "../types";
import { BOOK_REVIEW } from "./ielts-book-review";

export const I5_R2: CourseCheck = {
  level: "I5",
  kind: "review",
  code: "I5-R2",
  title: "Review 2: Units 7–12",
  covers: "Units 7–12",
  intro:
    "This review covers Units 7–12: used to, would and the past simple for past habits, first and second conditionals, clauses of reason, result and contrast, that-clauses and reporting verbs, noun phrases, and sentence accuracy, with the vocabulary of family life, tourism, energy, the news, heritage and public money. The reading mixes three question types from these units: Yes / No / Not Given, matching features and summary completion. Work without the units, then check your answers and go back to any unit where you lost marks. Allow about 85 minutes: reading 20 minutes, language exercises 25 minutes and writing 40 minutes. Practise the speaking questions with a partner or your teacher.",

  reading: {
    title: "A museum of ordinary things",
    paras: [
      "In the village of Đông Phú, about seventy kilometres south of Hà Nội, the old cooperative rice store used to stand empty for most of the year. It is a simple building, with a tiled roof, thick walls and two wooden doors that are opened at seven every morning. Since 2019 it has housed one of the smallest museums I have ever visited: a single long room filled with wooden ploughs, fishing traps, bamboo baskets and the hand-written account books of the cooperative. Nothing in it is rare or valuable in the usual sense. Yet I left with a clearer picture of how people in the Red River Delta used to live than any large national museum has ever given me.",
      "The museum was started by Lại Văn Tình, a retired schoolteacher, after his granddaughter asked him what a rice mortar was. \"Children here used to grow up surrounded by these tools,\" he told me. \"My father would pound rice every evening before dinner. Now the young ones only see them in films.\" He asked neighbours to bring objects they no longer needed, expecting perhaps a few dozen. Within two years, the collection had grown to more than 1,400 items, each labelled with the name of the family that gave it. One woman arrived with a loom that had belonged to her grandmother and stayed all afternoon to show visitors how it worked.",
      "Much of the museum's appeal comes from the people who run it. Its eleven volunteers are all over sixty, and most of them grew up using the tools on display. Visitors are not simply shown a basket; they are told who made it, how long it took and what it was used to carry. Nguyễn Thị Lựu, a volunteer who worked for the cooperative for thirty years, believes that the stories matter more than the objects. \"If we didn't explain them, people would see old wood and nothing else,\" she says. Each volunteer spends one day a week at the museum, and once a month they meet to share the new stories they have collected from older relatives, which are then written on cards beside the objects.",
      "Since a travel blogger posted a short video about the museum in 2023, the number of visitors has risen sharply, from about 2,000 a year to almost 9,000. Most are students on school trips or families from the city at weekends. On some Sundays more than 300 people arrive, and the volunteers now ask school groups to book in advance. This has brought welcome income to the village, because visitors also buy lunch and handicrafts, but it has also raised difficult questions. The building has no air conditioning, and on hot, humid days some of the older account books have begun to curl and fade.",
      "Opinions differ about what should happen next. Dr Hồ Minh Châu, a historian at a provincial university, argues that the collection is so valuable that it should be moved to a modern building where the temperature can be controlled. Mr Tình, however, insists that the museum would lose its character if it left the rice store. The district authority has offered a small grant for repairs, provided that the museum starts charging an entrance fee, which the volunteers have so far refused to do. Lại Quốc An, a young engineer from the village, has suggested fitting solar panels to the roof so that the building could run fans and a dehumidifier without high electricity bills.",
      "In my view, the volunteers are right to resist a move. A museum like this works precisely because the objects are still in the place where they were used, explained by the people who used them. At the same time, I suspect that a small fee would do less harm than they fear. Most visitors I spoke to said they would happily pay the price of a cup of tea if they knew the money was spent on protecting the collection. I would also like to see the account books copied, page by page, so that what they record is safe even if the paper is not. Unless something is done soon, the most fragile parts of this heritage may not survive another decade of humid summers.",
    ],
    tasks: [
      {
        kind: "tfng",
        title: "Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the views of the writer, NO if it contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this. These questions ask about the writer's opinions, so look for words such as \"in my view\", \"I suspect\" and \"yet\".",
        items: [
          { q: "The museum in Đông Phú helped the writer to understand rural life better than larger museums have done.", answer: "YES" },
          { q: "Many of the objects in the museum would sell for a high price.", answer: "NO" },
          { q: "The grant offered by the district authority is too small to pay for the repairs.", answer: "NOT GIVEN" },
          { q: "The collection should be taken to a modern building.", answer: "NO" },
          { q: "An entrance fee would probably cause fewer problems than the volunteers expect.", answer: "YES" },
        ],
      },
      {
        kind: "choice",
        title: "Matching features",
        instruction:
          "Match each statement with the correct person, A–D. You may use any letter more than once. First, underline every person's name in the passage; the statements paraphrase what each person says or believes, so match the meaning, not the words.",
        items: [
          { q: "The explanations given to visitors are more important than the items themselves.", options: ["Lại Văn Tình", "Nguyễn Thị Lựu", "Hồ Minh Châu", "Lại Quốc An"], answer: 1 },
          { q: "The collection needs to be kept somewhere with controlled conditions.", options: ["Lại Văn Tình", "Nguyễn Thị Lựu", "Hồ Minh Châu", "Lại Quốc An"], answer: 2 },
          { q: "A new source of power could help to protect the objects at low cost.", options: ["Lại Văn Tình", "Nguyễn Thị Lựu", "Hồ Minh Châu", "Lại Quốc An"], answer: 3 },
          { q: "Moving the museum would take away what makes it special.", options: ["Lại Văn Tình", "Nguyễn Thị Lựu", "Hồ Minh Châu", "Lại Quốc An"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "Summary completion",
        instruction:
          "Complete the summary of paragraph D. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer. Decide first what kind of word each gap needs, then copy it exactly as it is written in the passage.",
        items: [
          "In 2023, a [[travel blogger]] posted a short video about the museum.",
          "Since then, the number of visitors each year has risen to almost [[9,000]].",
          "The village earns more money because visitors also pay for lunch and [[handicrafts]].",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "A. Grammar: choose the correct answer",
      instruction: "Choose the correct answer, A, B or C.",
      items: [
        { q: "When I was a child, my family ___ in a small house near the river.", options: ["would live", "used to live", "was used to live"], answer: 1 },
        { q: "I ___ like vegetables, but now I eat them every day.", options: ["didn't use to", "didn't used to", "wasn't used to"], answer: 0 },
        { q: "If the island ___ a daily cap on visitors, the beaches would be less crowded.", options: ["introduces", "introduced", "will introduce"], answer: 1 },
        { q: "___ the high cost, the city went ahead with the new power station.", options: ["Although", "Despite", "Because"], answer: 1 },
        { q: "Demand for electricity peaks in the evening. ___, prices are higher at that time.", options: ["As a result", "Although", "Despite this"], answer: 0 },
        { q: "The researchers ___ that most young readers never check a story before sharing it.", options: ["told", "said us", "pointed out"], answer: 2 },
        { q: "Which sentence is punctuated correctly?", options: ["Prevention saves money, however it is often ignored.", "Prevention saves money; however, it is often ignored.", "Prevention saves money however, it is often ignored."], answer: 1 },
        { q: "Which of these is a complete sentence?", options: ["Because the savings take many years to appear.", "Such as libraries, parks and sports centres.", "Because the savings take many years to appear, politicians often ignore prevention."], answer: 2 },
      ],
    },
    {
      kind: "gaps",
      title: "B. Grammar: one word",
      instruction: "Complete each sentence with ONE word.",
      items: [
        "Every morning, my grandmother [[would]] get up at five and sweep the courtyard before breakfast.",
        "Did your parents [[use]] to live with their grandparents?",
        "If tourists [[pay]] a small fee, the beaches will be cleaner.",
        "If I [[were|was]] you, I would book the homestay early.",
        "The fee was introduced [[because|as|since]] the island was struggling to cope with rubbish.",
        "It is often [[claimed|argued|said|believed|thought]] that social media has made young people better informed.",
        "The study suggests [[that]] young people should check their sources before sharing a story.",
        "The people [[living]] in the village are proud of their water puppet troupe.",
      ],
    },
    {
      kind: "gaps",
      title: "C. Vocabulary from Units 7–12",
      instruction:
        "Complete each sentence with a word from the box. There are two extra words. Box: upbringing, loneliness, itinerary, intermittent, emissions, biased, artisan, revival, allocate, maintenance.",
      items: [
        "Many older people who live alone suffer from [[loneliness]], especially after they retire.",
        "Our [[itinerary]] includes two nights in a homestay and a day of walking in the hills.",
        "Wind power is [[intermittent]], so it has to be combined with other sources or with storage.",
        "Cars and motorbikes are a major source of [[emissions]] in large cities.",
        "A [[biased]] report gives only one side of the story.",
        "The [[revival]] of the water puppet troupe has brought young people back to the village.",
        "City councils often [[allocate]] too little money to repairing roads and bridges.",
        "Without regular [[maintenance]], public buildings soon become run-down.",
      ],
    },
    {
      kind: "open",
      title: "D. Find and correct the mistake",
      instruction: "These sentences come from students' essays and Speaking answers. Each has one mistake. Write the correct sentence.",
      items: [
        { q: "Before the power line was built, my village would have no electricity at night.", answer: "Before the power line was built, my village had no electricity at night. (or: … my village didn't use to have electricity at night.) Would is not used for past states." },
        { q: "If the government would spend more on prevention, people would be healthier.", answer: "If the government spent more on prevention, people would be healthier." },
        { q: "Although solar panels are expensive, but they save money in the long run.", answer: "Although solar panels are expensive, they save money in the long run. (or: Solar panels are expensive, but they save money in the long run.)" },
        { q: "Because of the price of electricity rose, many families bought fans instead of air conditioners.", answer: "Because the price of electricity rose, many families bought fans instead of air conditioners. (or: Because of the rise in the price of electricity, …)" },
        { q: "The teacher explained us how to check whether a story is true.", answer: "The teacher explained to us how to check whether a story is true." },
        { q: "Public money is limited, governments must decide what matters most.", answer: "Public money is limited, so governments must decide what matters most. (or: Public money is limited. Governments must …)" },
      ],
    },
    ...BOOK_REVIEW["I5-R2"],
  ],

  speaking: [
    "Part 1: Did you use to spend a lot of time with your grandparents when you were a child?",
    "Part 1: How do you usually find out what is happening in the world?",
    "Part 2: Describe a trip that taught you something about the history or traditions of a place. You should say:",
    "• where you went and who you went with",
    "• what you saw or did there",
    "• what you learned",
    "• and explain why this trip was memorable for you.",
    "Part 3: Should young people be encouraged to learn traditional crafts? Why or why not?",
    "Part 3: What would happen to historic places if tourists stopped visiting them?",
    "Part 3: Who should pay to protect old buildings and museums: the government, visitors or local people?",
  ],

  writing: {
    prompt:
      "Some people think that governments should spend public money on protecting traditional buildings, crafts and festivals. Others believe that this money would be better spent on modern services such as hospitals and public transport. Discuss both these views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
    target: "at least 250 words in 40 minutes (around Band 7: the model has about 285 words)",
    model:
      "Every government has to divide a limited budget, and heritage often seems less urgent than health care or transport. While some people argue that public money should help to preserve traditional buildings, crafts and festivals, others claim that it should go only to modern services. In my view, both deserve funding, but heritage should receive a small, protected share rather than compete directly with hospitals.\n\nThose who favour modern services make a strong point. A city whose hospitals are overcrowded or whose buses are unreliable can hardly justify spending large sums on restoring old temples. These services affect every resident every day, whereas many people visit a museum only once or twice a year. If funding for heritage were reduced, the money saved could shorten waiting times or extend bus routes to new suburbs.\n\nOn the other hand, supporters of heritage point out that once a tradition or an old building has gone, it cannot be brought back. A hospital that is short of money can be improved next year, but a craft that nobody practises will simply disappear when the last artisan retires. Heritage also brings practical benefits, because well-preserved old quarters attract tourists, and the income they generate helps to pay for local services.\n\nFor these reasons, I believe that the best approach is to set aside a fixed, modest part of the budget for heritage. This would prevent permanent losses while leaving most of the money for essential services. Governments could also ask visitors to contribute through entrance fees, which would reduce the burden on taxpayers.\n\nIn conclusion, modern services should remain the priority, but a small and stable investment in heritage is a sensible choice for any society that values its past.",
  },

  vnTip:
    "Ở Units 7–12, lỗi hay gặp nhất của thí sinh Band 5–6 là dùng \"would\" sau \"if\" (If I would have …), viết \"Although … but …\" và \"Despite + mệnh đề\", và dùng dấu phẩy để nối hai câu hoàn chỉnh. Trước khi nộp bài Writing, hãy dò lại từng câu có \"if\", \"although\", \"because of\" và \"however\". Với Reading dạng Yes / No / Not Given, chỉ trả lời theo quan điểm của người viết; nếu người viết không nói gì về ý đó, đáp án là NOT GIVEN, dù bạn thấy nó hợp lý.",
};
