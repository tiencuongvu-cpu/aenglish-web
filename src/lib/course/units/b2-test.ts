/** B2 End-of-level test (Units 1–12). Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const B2_TEST: CourseCheck = {
  level: "B2",
  kind: "test",
  code: "B2-T",
  title: "End-of-level test",
  covers: "Units 1–12",
  intro:
    "This test covers all twelve units of Level B2. It takes about 2 hours: Reading (30 minutes), Language in use (40 minutes) and Writing (40 minutes), followed by a speaking test of about 14 minutes with a partner and your teacher. The speaking and writing follow the Cambridge B2 First format. Work without a dictionary or your notes. The pass mark is 60%. The exercises go from easier to harder, so do not spend too long on any one question.",

  reading: {
    title: "Back to the classroom at sixty",
    paras: [
      "At seven o'clock on a Thursday evening, the computer room of a community college in Hải Dương is full. The students are learning how to build a simple website, and most of them are over fifty-five. Mr Phạm Văn Lợi, who is sixty-three, retired from the railway two years ago. \"I had worked with my hands all my life,\" he says. \"I wanted to find out whether my brain could still learn something completely new.\"",
      "Mr Lợi is part of a growing group. Across the country, adult education centres report that more older people are signing up for courses than ever before. Some want practical skills, such as using online banking or video calls. Others are studying subjects they never had the chance to explore when they were young: history, painting, foreign languages. At one centre in Huế, the number of students over sixty has nearly tripled in five years, and the waiting list for English classes for older people is now longer than the list for the children's classes.",
      "There are several reasons for this change. People are living longer and staying healthy for more years after they stop working. At the same time, daily life has become more digital. Paying bills, booking a doctor's appointment and even buying train tickets are increasingly done online, and older people who cannot use these services risk being left behind. \"My grandchildren were always too busy to help me,\" says Mrs Đỗ Thị Hạnh, sixty-eight. \"So I decided to stop asking and learn it myself.\"",
      "People who work with older learners argue that learning brings benefits far beyond the skill itself. It is widely believed that activities which challenge the brain, such as learning a language or a musical instrument, may help people stay mentally sharp. Classes also offer something that is harder to measure: company. For many older people, especially those who live alone, a weekly class is the main time they spend with others. Teachers often notice that students arrive early and stay late simply to talk. Some groups have even started meeting for tea at the weekend, long after their course has finished.",
      "Teaching older learners, however, requires a different approach. Many of them had left school by the age of fifteen, and they remember classrooms where students were not allowed to ask questions. \"In the first lesson, nobody wanted to make a mistake in front of the others,\" says Ms Trần Minh Thư, who teaches computing to adults. \"Now I start every course by making a mistake myself, on purpose. Once they see the teacher get it wrong, they relax.\" She also slows down the pace, repeats key steps and gives printed notes, because some students find it hard to follow a screen and listen at the same time.",
      "Cost and access remain real problems. Courses in big cities are often cheap or even free, but in rural areas there may be no classes at all, and the journey to the nearest town can be long and tiring. Some centres have started offering lessons by video call, though this creates an obvious difficulty: the learners who most need digital skills are the least able to join an online class. One centre has solved this by lending tablets that are already set up, so students only need to press one button to join.",
      "For Mr Lợi, the website project has become something bigger. He is building a site about the history of the railway line he worked on for thirty-five years, with photographs collected from former colleagues and their families. \"When I started, I thought I was too old for this,\" he says. \"Now I wish I had started ten years earlier. The more I learn, the more I want to learn.\"",
    ],
    tasks: [
      {
        kind: "headings",
        title: "Questions 1–5: Matching headings",
        instruction: "Choose the correct heading for paragraphs B–F from the list of headings. There are more headings than paragraphs.",
        headings: [
          "Old fears in a new classroom",
          "Why more older people are studying now",
          "Learning online is easy for everyone",
          "A rising number of older students",
          "Getting classes to those who live far away",
          "Young teachers leaving the profession",
          "Benefits for the mind and for friendship",
          "A late start that changed a retirement",
        ],
        items: [
          { para: "Paragraph B", answer: 3 },
          { para: "Paragraph C", answer: 1 },
          { para: "Paragraph D", answer: 6 },
          { para: "Paragraph E", answer: 0 },
          { para: "Paragraph F", answer: 4 },
        ],
      },
      {
        kind: "tfng",
        title: "Questions 6–9: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Mr Lợi worked for the railway before he retired.", answer: "TRUE" },
          { q: "At the centre in Huế, fewer people are waiting for English classes for older people than for the children's classes.", answer: "FALSE" },
          { q: "Mrs Hạnh's grandchildren live in another city.", answer: "NOT GIVEN" },
          { q: "Ms Thư makes a mistake deliberately at the start of each course.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Questions 10–13: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "Some older people want to learn practical skills such as online banking or [[video calls]].",
          "Older people who cannot use online services risk being [[left behind]].",
          "As well as mental exercise, classes give older people [[company]].",
          "To help rural learners join online lessons, one centre lends them [[tablets]] that are already set up.",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "A. Choose the correct answer",
      instruction: "Choose the best answer.",
      items: [
        { q: "I ___ TV when the power suddenly went off.", options: ["was watching", "watched", "had watched"], answer: 0 },
        { q: "Online courses are ___ cheaper than classes at a language centre.", options: ["more", "much", "very"], answer: 1 },
        { q: "The hospital ___ in 1998 and has been extended twice since then.", options: ["built", "has been built", "was built"], answer: 2 },
        { q: "Don't phone me at nine; I ___ my driving test then.", options: ["will have taken", "take", "will be taking"], answer: 2 },
        { q: "If it ___ so much last week, the river wouldn't have flooded.", options: ["hadn't rained", "didn't rain", "wouldn't rain"], answer: 0 },
        { q: "The professor, ___ lecture we attended yesterday, has written six books.", options: ["who", "which", "whose"], answer: 2 },
        { q: "You ___ be tired already! We've only walked for ten minutes.", options: ["can't", "mustn't", "needn't"], answer: 0 },
        { q: "I wish I ___ to the concert last night. Everyone says it was amazing.", options: ["went", "would go", "had gone"], answer: 2 },
        { q: "The actor admitted ___ the advert only for the money.", options: ["to make", "making", "make"], answer: 1 },
        { q: "I'm sorry, I forgot ___ you back yesterday. I was really busy.", options: ["calling", "to call", "call"], answer: 1 },
      ],
    },
    {
      kind: "gaps",
      title: "B. Write the correct form of the verb",
      instruction: "Write the correct form of the verb in brackets.",
      items: [
        "When I finally found the café, my friends (already / leave) [[had already left|'d already left]].",
        "The results of the survey (publish) [[will be published]] next month.",
        "By the time she retires, she (teach) [[will have taught|will have been teaching|'ll have taught]] for forty years.",
        "If I (know) [[had known|'d known]] about the traffic, I would have taken the train.",
        "Most of the students (take) [[taking|who are taking]] the evening course are over sixty.",
        "Lan isn't answering her phone. She (must / leave) [[must have left]] it at home.",
        "I'll never forget (meet) [[meeting]] my English teacher for the first time.",
        "I wish I (live) [[lived|was living|were living]] closer to my school. It takes me an hour to get there.",
      ],
    },
    {
      kind: "gaps",
      title: "C. Vocabulary from Units 1–12",
      instruction:
        "Complete each sentence with a word or phrase from the box. There are two extra words. Box: upbringing, curriculum, symptoms, freelance, deforestation, patent, evidence, verdict, globalisation, persuade, commuters, generation gap, consumers, pension.",
      items: [
        "My grandparents had a big influence on my [[upbringing]], because my parents worked long hours.",
        "The school has added more science to its [[curriculum]].",
        "If your [[symptoms]] continue for more than three days, see a doctor.",
        "She works [[freelance]], so she can choose her own projects and hours.",
        "[[Deforestation]] in the hills has made landslides more common.",
        "The inventor applied for a [[patent]] so that nobody could copy her design.",
        "The police had no [[evidence]] that he was at the scene of the crime.",
        "Thanks to [[globalisation]], you can buy the same coffee in Hà Nội as in London.",
        "The advert tries to [[persuade]] parents that the snack is healthy.",
        "Every morning, thousands of [[commuters]] cross the river by bus.",
        "When it comes to music, there is a big [[generation gap]] between my grandmother and me.",
        "[[Consumers]] are spending less because prices have risen.",
      ],
    },
    {
      kind: "gaps",
      title: "D. Word formation",
      instruction: "Use the word in capitals to form a word that fits the gap.",
      items: [
        "The rapid [[growth]] of online shopping has hurt many small shops. (GROW)",
        "There has been a sharp [[reduction]] in air pollution since the new law was passed. (REDUCE)",
        "The [[introduction]] of robots changed the factory completely. (INTRODUCE)",
        "The new factory has led to a fall in [[unemployment]] in the town. (EMPLOY)",
        "Her [[decision]] to study abroad surprised her whole family. (DECIDE)",
        "Many young people are financially [[dependent]] on their parents until their late twenties. (DEPEND)",
      ],
    },
    {
      kind: "open",
      title: "E. Rewrite the sentences",
      instruction: "Complete the second sentence so that it means the same as the first. Use the words given.",
      items: [
        { q: "As the city gets bigger, the traffic gets worse. → The bigger …", answer: "The bigger the city gets, the worse the traffic gets." },
        { q: "People say that the old bridge is unsafe. → The old bridge is said …", answer: "The old bridge is said to be unsafe." },
        { q: "I didn't study medicine, so I'm not a doctor now. → If I had …", answer: "If I had studied medicine, I would be a doctor now." },
        { q: "I'm sure he didn't take the money. → He can't …", answer: "He can't have taken the money." },
        { q: "\"I didn't break the window,\" said Minh. → Minh denied …", answer: "Minh denied breaking the window. (also: Minh denied having broken the window.)" },
        { q: "Prices will rise next year. (Make it less certain.) → Prices are likely …", answer: "Prices are likely to rise next year." },
      ],
    },
    {
      kind: "open",
      title: "F. Find and correct the mistake",
      instruction: "Each sentence has one mistake in grammar, word choice or repetition. Write the correct sentence.",
      items: [
        { q: "When I got to the airport, I realised I left my passport at home.", answer: "When I got to the airport, I realised I had left my passport at home." },
        { q: "Hà Nội, that is the capital of Vietnam, has a population of over eight million.", answer: "Hà Nội, which is the capital of Vietnam, has a population of over eight million." },
        { q: "This time tomorrow I will lie on the beach.", answer: "This time tomorrow I will be lying on the beach." },
        { q: "I wish my brother doesn't borrow my clothes without asking.", answer: "I wish my brother wouldn't borrow my clothes without asking." },
        { q: "I stopped to eat sugar last year, and I feel much healthier now.", answer: "I stopped eating sugar last year, and I feel much healthier now." },
        { q: "The city built a new bridge, and the new bridge has reduced traffic in the centre.", answer: "The city built a new bridge, and it has reduced traffic in the centre. (also: …a new bridge, which has reduced traffic in the centre.)" },
      ],
    },
  ],

  speaking: [
    "Part 1 (interview): Where did you grow up, and what was your childhood home like?",
    "Part 1 (interview): Do you prefer studying alone or with other people? Why?",
    "Part 1 (interview): How do you usually travel around your city?",
    "Part 2 (long turn, the pictures are described in words): Picture A shows an older man learning to use a computer in a community class; picture B shows a teenager practising the guitar alone in her bedroom. Compare the pictures and say why these people might have decided to learn these skills. Talk for about a minute. Your partner then answers: Which of these skills would you rather learn? (about 30 seconds)",
    "Part 3 (collaborative task): Here are some ways of learning a new skill: online videos, a teacher, learning from friends, books and trial and error. Talk together for two minutes about the advantages of each way. Then you have one minute to decide which way works best for most people.",
    "Part 4 (discussion): Why do you think more older people are going back to study?",
    "Part 4 (discussion): How will technology have changed the way people work by 2040?",
    "Part 4 (discussion): Do you think advertising aimed at children should be controlled? Why or why not?",
  ],

  writing: {
    prompt:
      "B2 First Part 1 (essay). In your English class you have been talking about global brands and local culture. Now, your English teacher has asked you to write an essay.\n\nWrite an essay using all the notes and giving reasons for your point of view.\n\nAre international brands making every country the same?\n\nNotes. Write about:\n1. what people buy and eat\n2. local businesses\n3. ........................ (your own idea)",
    target: "140–190 words in about 40 minutes (B2 First Part 1: the model has about 180 words)",
    model:
      "Walk through any big city today and you will find the same coffee chains, clothes shops and burger restaurants. But does this mean that every country is becoming the same? In my view, the answer is only partly yes.\n\nIt is true that young people around the world often buy the same brands and eat the same fast food. In Hà Nội, as in Seoul or Bangkok, teenagers wear the same trainers and watch the same series.\n\nLocal businesses also face strong competition. Small family shops sometimes close because they cannot offer the low prices of international companies.\n\nHowever, local culture is not disappearing. In fact, global contact can help it grow. Vietnamese dishes such as phở and bánh mì are now popular all over the world, and many young designers mix traditional patterns with modern styles and sell them online.\n\nTo sum up, international brands are certainly changing how we shop, but they are not making every country the same. As long as people value their own traditions, local culture will continue to live alongside global brands.",
  },

  vnTip:
    "Khi làm bài kiểm tra cuối cấp độ, hãy làm phần dễ trước, đánh dấu câu khó và quay lại sau. Ở phần Reading, đọc kỹ yêu cầu: \"NO MORE THAN TWO WORDS\" nghĩa là viết ba từ là sai, kể cả khi ý đúng. Sau khi chấm, ghi lại 5 lỗi bạn hay mắc nhất và luyện lại chúng trước khi bắt đầu C1.",
};
