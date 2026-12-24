import type { CourseCheck } from "../types";

export const G9_M5: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M5",
  title: "Mock exam 5",
  covers: "The whole paper",
  intro:
    "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes. This paper is a little harder than the real exam, for students aiming at 9.5 or 10: its texts are about teenagers learning a language through games, careers in clean energy, a plastic-free school canteen, a community Repair Café and the history of the bicycle.",
  minutes: 60,
  exercises: [
    {
      kind: "choice",
      title: "Question 1: Paragraph completion",
      instruction: "Read the paragraph and choose the sentence that best fills the gap.",
      passage: {
        paras: [
          "For years, Mia found her Spanish lessons dull: long lists of words, grammar tables and a test every Friday. Then her teacher introduced a mobile game in which players solve mysteries by talking to characters in Spanish. ______ Within a term, her vocabulary had doubled, and she was no longer afraid to speak in class.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "However, the game was so difficult that she gave it up after one day.",
            "Because she wanted to find out what happened next, Mia played for twenty minutes every evening without being asked.",
            "Most mobile games are designed for players who already speak several languages.",
            "Her teacher, therefore, decided to give the class more grammar tables to learn.",
          ],
          answer: 1,
          why: "The gap must explain how her vocabulary doubled: she kept playing every evening. Giving up, more tables or a general fact about games do not lead to that result.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Question 2: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the paragraph.",
      passage: {
        paras: [
          "Some teachers worry that games make language learning too easy.",
          "a. They believe the words stayed in the players' memory because they had to use them again and again to win.",
          "b. Researchers at Northgate University, however, have found the opposite.",
          "c. In their study, teenagers who learned French through a word-building game remembered more words six months later than those who used only textbooks.",
        ],
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: ["c – b – a", "b – a – c", "a – b – c", "b – c – a"],
          answer: 3,
          why: "'However … the opposite' (b) answers the opening worry, 'In their study' (c) gives the result, and (a) explains why 'the words stayed' in memory, which refers back to c.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 3–8: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "Powering the Future: Jobs in Clean Energy",
        paras: [
          "When people imagine work in renewable energy, they often picture scientists in laboratories. In reality, the industry needs a far wider range of skills. As countries replace coal and gas with wind, solar and water power, millions of new jobs are being created, from engineers and electricians to data analysts and communication officers.",
          "Take wind energy as an example. Each giant turbine must be designed, built, transported and looked after for twenty years or more. Technicians who climb the towers to repair the blades are in such high demand that some companies train them for free. The job is physically demanding and not for anyone who is afraid of heights, but it pays well and offers the satisfaction of seeing your work make a difference.",
          "Not every role is so adventurous. Solar farms rely on software experts who use weather data to predict how much electricity the panels will produce each day. Others work in offices, helping communities understand the benefits of new projects or making sure that land is used responsibly. \"People think you need to love physics,\" says Leo Hart, a planning officer at a solar company in Greystone. \"Actually, the ability to listen and explain things clearly is just as important.\"",
          "Experts warn that the industry may face a shortage of skilled workers in the next decade. Many of these jobs did not even exist when today's teachers were at school, so students rarely hear about them. To close this gap, some energy firms now visit secondary schools, offer work experience and sponsor apprenticeships, which allow young people to earn money while they train.",
          "For teenagers who want a career that is both secure and meaningful, clean energy is worth considering. It is a field where almost any talent can be put to good use.",
        ],
      },
      items: [
        {
          q: "What is the main idea of the passage?",
          options: [
            "Renewable energy offers many different kinds of jobs, not only scientific ones.",
            "Wind turbine technicians earn more money than scientists.",
            "Solar farms are replacing coal and gas power stations.",
            "Teachers should learn more about renewable energy.",
          ],
          answer: 0,
          why: "The passage starts by saying the industry 'needs a far wider range of skills' than science and ends with 'almost any talent can be put to good use'.",
        },
        {
          q: "According to paragraph 2, why do some companies train wind technicians for free?",
          options: [
            "Because the work is very safe and easy to learn",
            "Because turbines only last for a few years",
            "Because there are not enough technicians to meet the need",
            "Because technicians do not want to be paid well",
          ],
          answer: 2,
          why: "Technicians are 'in such high demand that' companies train them free: there are too few of them for the work.",
        },
        {
          q: "The word 'adventurous' in paragraph 3 is closest in meaning to ______.",
          options: ["well-paid", "scientific", "exciting and risky", "tiring and boring"],
          answer: 2,
          why: "'Not every role is so adventurous' contrasts office and computer jobs with climbing tall towers: 'adventurous' means exciting and a little dangerous.",
        },
        {
          q: "The word 'Others' in paragraph 3 refers to ______.",
          options: ["other solar panels", "other workers in the industry", "other kinds of weather data", "other communities"],
          answer: 1,
          why: "'Others work in offices, helping communities…': people who do other jobs in clean energy, not things.",
        },
        {
          q: "What does Leo Hart suggest about working in clean energy?",
          options: [
            "Only people who love physics should apply.",
            "Planning officers must work outdoors most of the time.",
            "Listening skills matter less than technical knowledge.",
            "Communication skills can be as valuable as scientific knowledge.",
          ],
          answer: 3,
          why: "He says 'the ability to listen and explain things clearly is just as important' as loving physics.",
        },
        {
          q: "Which of the following is NOT mentioned as a way energy firms are reaching young people?",
          options: [
            "giving students free university places",
            "visiting secondary schools",
            "offering work experience",
            "sponsoring apprenticeships",
          ],
          answer: 0,
          why: "Paragraph 4 mentions school visits, work experience and apprenticeships, but not university places.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 9–14: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "A Canteen without Plastic",
        paras: [
          "Two years ago, the canteen at Oakfield Secondary School threw away more than 30,000 plastic cups, straws and food boxes every term. Today, that number is almost zero. The change began when a group of Year 9 students (9) ______ a survey and discovered how much waste the school was producing. They presented their findings to the head teacher, (10) ______ agreed to support a plastic-free trial.",
          "Plastic cups were replaced by metal ones, and students were encouraged to bring their own (11) ______ water bottles. At first, some people complained that the new system was slow and (12) ______. Lunch queues became longer, and a few students kept forgetting their bottles. (13) ______, after a month, most people had got used to it. The canteen also saved money, because it no longer had to buy thousands of disposable items. The students still check the bins every Friday to make sure that the plan is working. Now other schools in the area are (14) ______ Oakfield's example.",
        ],
      },
      items: [
        {
          q: "",
          options: ["put on", "carried out", "took part", "brought about"],
          answer: 1,
          why: "The collocation is 'carry out a survey'. 'Take part' needs 'in', 'put on' means wear or stage a show, and 'bring about' means cause.",
        },
        {
          q: "",
          options: ["which", "whom", "that", "who"],
          answer: 3,
          why: "A non-defining clause about a person (after a comma) uses 'who' as the subject. 'That' cannot follow a comma, and 'whom' is an object form.",
        },
        {
          q: "",
          options: ["reusable", "reuse", "reusing", "reusably"],
          answer: 0,
          why: "An adjective is needed before the noun 'water bottles': reusable (able to be used again).",
        },
        {
          q: "",
          options: ["convenient", "sustainable", "inconvenient", "efficient"],
          answer: 2,
          why: "People 'complained', so a negative word is needed to go with 'slow': inconvenient. The others are positive.",
        },
        {
          q: "",
          options: ["Therefore", "Moreover", "As a result", "However"],
          answer: 3,
          why: "The sentence contrasts with the problems just described, so 'However'.",
        },
        {
          q: "",
          options: ["taking", "following", "making", "getting"],
          answer: 1,
          why: "The collocation is 'follow someone's example', meaning do the same as they did.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 15–16: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "STAFF ONLY BEYOND THIS POINT",
          options: [
            "Only employees are allowed to go past here.",
            "Staff must stop working at this point.",
            "Visitors should ask staff for directions here.",
            "This area is only for visitors.",
          ],
          answer: 0,
          why: "'Beyond this point' means past here; 'staff only' means only people who work here may go on.",
        },
        {
          q: "TICKET OFFICE: \"Tickets are non-refundable but may be transferred to another person.\"",
          options: [
            "You can get your money back if you cannot come.",
            "Tickets can only be used by the person who bought them.",
            "You cannot get your money back, but someone else can use your ticket.",
            "You must give your ticket to another person.",
          ],
          answer: 2,
          why: "'Non-refundable' means no money back; 'may be transferred' means you are allowed (not required) to give it to someone else.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 17–20: Notice completion",
      instruction: "Read the notice and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "REPAIR CAFÉ – DON'T THROW IT AWAY, FIX IT!",
        paras: [
          "Is your toaster broken? Has your favourite jacket got a hole (17) ______ it? Before you throw anything away, bring it to the Westbrook Repair Café. Our volunteers – electricians, tailors and bike mechanics – will help you repair it at no (18) ______.",
          "When: the first Saturday of every month, 10 a.m. – 1 p.m.",
          "Where: Westbrook Community Hall, next to the library",
          "Please note: we cannot (19) ______ responsibility for items that cannot be repaired. Tea and homemade cakes will be available, and all donations will go (20) ______ buying new tools.",
        ],
      },
      items: [
        {
          q: "",
          options: ["on", "in", "at", "by"],
          answer: 1,
          why: "We say 'a hole in something'.",
        },
        {
          q: "",
          options: ["price", "money", "pay", "cost"],
          answer: 3,
          why: "The fixed phrase is 'at no cost', meaning free.",
        },
        {
          q: "",
          options: ["accept", "make", "do", "get"],
          answer: 0,
          why: "The collocation is 'accept responsibility for something'.",
        },
        {
          q: "",
          options: ["up", "at", "towards", "over"],
          answer: 2,
          why: "Money 'goes towards' something when it helps to pay for it.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 21–28: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "By the time we arrived at the station, the last train ______.",
          options: ["leaves", "has left", "had left", "would leave"],
          answer: 2,
          why: "The train left before we arrived (two past actions), so the earlier one takes the past perfect: had left.",
        },
        {
          q: "Solar panels are ______ than they were ten years ago, so many more families can afford them.",
          options: ["much cheaper", "more cheaper", "very cheaper", "much cheap"],
          answer: 0,
          why: "'Much' (or 'far', 'a lot') can make a comparative stronger: much cheaper. We never say 'more cheaper', 'very' cannot go before a comparative, and 'than' needs the comparative form.",
        },
        {
          q: "All mobile phones ______ off before the exam begins.",
          options: ["must turn", "must be turning", "must have turned", "must be turned"],
          answer: 3,
          why: "Phones do not turn themselves off, so we need the passive with a modal: must be + past participle.",
        },
        {
          q: "Sam has ______ great progress in maths this term.",
          options: ["done", "made", "got", "taken"],
          answer: 1,
          why: "The collocation is 'make progress'.",
        },
        {
          q: "I'll never forget ______ the mountain for the first time: the view was amazing.",
          options: ["climbing", "to climb", "climb", "to have climbed"],
          answer: 0,
          why: "'Forget + -ing' is about a memory of something done in the past; 'forget to do' means not remember to do a task.",
        },
        {
          q: "It is ______ to leave your bike unlocked in the city centre; it may be stolen.",
          options: ["responsible", "responsibility", "irresponsibly", "irresponsible"],
          answer: 3,
          why: "After 'It is' we need an adjective, and the meaning is negative (a bad idea): irresponsible.",
        },
        {
          q: "The concert had to be ______ until next month because the singer was ill.",
          options: ["put up", "put off", "put on", "put out"],
          answer: 1,
          why: "'Put off' means delay to a later time.",
        },
        {
          q: "Leo: \"How about joining our beach clean-up this Saturday?\" – Chloe: \"______\"",
          options: ["You're welcome.", "Never mind.", "I'd love to, but I've already promised to help my grandparents.", "Yes, I did."],
          answer: 2,
          why: "'How about…?' is an invitation. A polite refusal shows interest first and then gives a reason: 'I'd love to, but…'. 'You're welcome' answers thanks, 'Never mind' answers an apology, and 'Yes, I did' answers a question about the past.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 29–30: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        {
          q: "",
          options: ["cou^^gh^^", "enou^^gh^^", "tou^^gh^^", "dau^^gh^^ter"],
          answer: 3,
          why: "In 'daughter' the 'gh' is silent; in cough, enough and tough it is pronounced /f/.",
        },
        {
          q: "",
          options: ["laugh^^s^^", "machine^^s^^", "week^^s^^", "graph^^s^^"],
          answer: 1,
          why: "'Machines' ends in /z/ after the voiced /n/; laughs and graphs (ending in /f/) and weeks (ending in /k/) end in /s/.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "Despite / heavy rain, / thousands / people / take part / the charity race / yesterday.",
          options: [
            "Despite the heavy rain, thousands of people took part in the charity race yesterday.",
            "Despite it rained heavily, thousands of people took part in the charity race yesterday.",
            "Despite the heavy rain, thousands people took part in the charity race yesterday.",
            "Despite the heavy rain, thousands of people have taken part the charity race yesterday.",
          ],
          answer: 0,
          why: "'Despite' + noun phrase, 'thousands of people', 'take part in', and the past simple with 'yesterday'.",
        },
        {
          q: "This / be / the first time / I / ever / try / such / delicious / dessert.",
          options: [
            "This is the first time I ever try such a delicious dessert.",
            "This was the first time I have ever tried such delicious dessert.",
            "This is the first time I have ever tried such a delicious dessert.",
            "This is the first time I had ever tried such a delicious dessert.",
          ],
          answer: 2,
          why: "'This is the first time' + present perfect, and 'such a + adjective + singular countable noun'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 33–34: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "Ben doesn't practise every day, so he can't play the piano well.",
          options: [
            "If Ben practises every day, he can play the piano well.",
            "If Ben practised every day, he could play the piano well.",
            "If Ben didn't practise every day, he couldn't play the piano well.",
            "If Ben had practised every day, he can play the piano well.",
          ],
          answer: 1,
          why: "The situation is unreal now (he doesn't practise, so he can't play well), so we use the second conditional: If + past simple, could + infinitive. A talks about a real possibility, C reverses the meaning, and D mixes the tenses.",
        },
        {
          q: "It's a pity I can't come to your party on Saturday.",
          options: [
            "I wish I can come to your party on Saturday.",
            "I wish I didn't come to your party on Saturday.",
            "I wish I had come to your party on Saturday.",
            "I wish I could come to your party on Saturday.",
          ],
          answer: 3,
          why: "A wish about a present or future situation uses 'could': I wish I could come. 'Had come' is about the past.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 35–36: Word stress",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        {
          q: "",
          options: ["alternative", "technician", "electricity", "renewable"],
          answer: 2,
          why: "'Electricity' is stressed on the third syllable (e-lec-TRI-ci-ty); alternative, technician and renewable are stressed on the second (al-TER-, tech-NI-, re-NEW-).",
        },
        {
          q: "",
          options: ["recycle", "energy", "industry", "difficult"],
          answer: 0,
          why: "'Recycle' is stressed on the second syllable (-cy-); energy, industry and difficult on the first.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 37–40: Sentence insertion",
      instruction: "Read the passage and choose the sentence or phrase that best fits each numbered gap.",
      passage: {
        title: "From Running Machine to Safety Bicycle",
        paras: [
          "The bicycle is now so common that it is hard to imagine a world without it. Yet the first version, built in Germany in 1817 by an inventor called Karl Drais, (37) ______. Riders sat on a wooden frame and pushed themselves along with their feet, rather like young children on a balance bike today. It was known as the 'running machine'.",
          "In the 1860s, inventors in France added pedals to the front wheel. (38) ______. Because each turn of the pedals moved the bike only as far as the wheel could travel, makers began to build front wheels that were enormous, sometimes almost as tall as an adult. These 'high-wheelers' were fast, (39) ______.",
          "The real breakthrough came in the 1880s with the 'safety bicycle'. It had two wheels of the same size and a chain that connected the pedals to the back wheel. (40) ______. Within a few years, millions of people, including many women who had never enjoyed such freedom of movement before, were riding to work, to school and into the countryside. Cycling clubs, races and touring holidays soon followed.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "had a powerful engine at the back",
            "had neither pedals nor a chain",
            "which was made entirely of metal",
            "was ridden by millions of people every day",
          ],
          answer: 1,
          why: "The next sentence says riders pushed with their feet on a wooden frame, so the bike had no pedals or chain. C leaves the sentence without a main verb.",
        },
        {
          q: "",
          options: [
            "Since then, the design has never changed.",
            "As a result, the front wheel became much smaller.",
            "This made bicycles cheap enough for every family.",
            "This allowed riders to move without touching the ground, but it created a new problem.",
          ],
          answer: 3,
          why: "The following 'Because…' sentence explains a problem with pedals on the front wheel, so the gap must introduce that problem.",
        },
        {
          q: "",
          options: [
            "but they were also dangerous, as riders could easily fall from a great height",
            "so they became the most popular choice for families",
            "and their pedals were attached to the back wheel",
            "because their wheels were the same size",
          ],
          answer: 0,
          why: "'Fast, but dangerous' prepares for the 'safety bicycle' in the next paragraph. The pedals were on the front wheel and the wheels were not the same size.",
        },
        {
          q: "",
          options: [
            "Unfortunately, it was much slower and more dangerous than the high-wheeler.",
            "However, very few people could afford one for over a century.",
            "Riders could now reach high speeds with their feet close to the ground, so cycling became both fast and safe.",
            "It was invented by the same man who had built the first wooden machine.",
          ],
          answer: 2,
          why: "The chain gave speed without a giant wheel, which explains why millions began cycling 'within a few years'. A and B contradict the next sentence.",
        },
      ],
    },
  ],
  speaking: [],
  writing: { prompt: "", target: "", model: "" },
  vnTip:
    "Với câu giao tiếp, đọc kỹ câu nói đầu: lời mời 'How about…?' muốn từ chối lịch sự thì nói 'I'd love to, but…' rồi nêu lý do; hỏi 'Would you mind if I…?' mà muốn đồng ý thì trả lời 'Not at all' hoặc 'Of course not', không phải 'Yes'. Đề khó ở chỗ nghĩa trong ngữ cảnh, nên đọc cả câu trước và câu sau chỗ trống rồi mới chọn. Dành 5 phút cuối soát lại phiếu trả lời.",
};
