import type { CourseCheck } from "../types";

export const G9_M5: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M5",
  title: "Mock exam 5",
  covers: "The whole paper",
  intro: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes, in the order of the 2026 paper. This paper is a little harder than the real exam, for students aiming at 9.5 or 10: its texts are about careers in clean energy, a call for young tour guides, teenagers learning a language through games, a plastic-free school canteen and the history of the bicycle.",
  minutes: 60,
  exercises: [
    {
      kind: "choice",
      title: "Questions 1–6: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "Powering the Future: Jobs in Clean Energy",
        paras: [
          "When people imagine work in renewable energy, they often picture scientists in laboratories. In reality, the industry needs a far wider range of skills. As countries replace coal and gas with wind, solar and water power, millions of new jobs are being created, from engineers and electricians to data analysts and communication officers.",
          "Take wind energy as an example. Each giant turbine must be designed, built, transported and looked after for twenty years or more. Technicians who climb the towers to repair the blades are in such high demand that some companies train them for free. The job is physically demanding and not for anyone who is afraid of heights, but it pays well and offers the satisfaction of seeing your work make a difference.",
          "Not every role is so adventurous. Solar farms rely on software experts who use weather data to predict how much electricity the panels will produce each day. Others work in offices, helping communities understand the benefits of new projects. \"People think you need to love physics,\" says Leo Hart, a planning officer at a solar company in Greystone. \"Actually, the ability to listen and explain things clearly is just as important.\"",
          "Experts warn that the industry may face a shortage of skilled workers in the next decade. Many of these jobs did not even exist when today's teachers were at school, so students rarely hear about them. To close this gap, some energy firms now visit secondary schools and sponsor apprenticeships, which allow young people to earn money while they train. For teenagers who want a career that is both secure and meaningful, clean energy is a field where almost any talent can be put to good use.",
        ],
      },
      items: [
        {
          q: "The word 'demanding' in paragraph 2 is OPPOSITE in meaning to ______.",
          options: ["exhausting", "rewarding", "effortless", "risky"],
          answer: 2,
          why: "A 'physically demanding' job needs a lot of effort; the opposite is 'effortless', needing no effort. 'Exhausting' is close in meaning, and 'rewarding' and 'risky' describe other things.",
        },
        {
          q: "The word 'Others' in paragraph 3 refers to ______.",
          options: ["other workers in the industry", "other solar panels", "other kinds of weather data", "other communities"],
          answer: 0,
          why: "'Others work in offices, helping communities …': only people can work in offices, so 'Others' means other workers in clean energy.",
        },
        {
          q: "The word 'adventurous' in paragraph 3 is CLOSEST in meaning to ______.",
          options: ["well-paid", "scientific", "tiring and boring", "exciting and risky"],
          answer: 3,
          why: "'Not every role is so adventurous' contrasts office and computer jobs with climbing tall towers, so 'adventurous' means exciting and a little dangerous.",
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "Wind turbines usually have to be replaced after a few years.",
            "Some of today's clean energy jobs did not exist a generation ago.",
            "Leo Hart believes a love of physics is the most important skill.",
            "Energy firms have stopped sponsoring apprenticeships.",
          ],
          answer: 1,
          why: "Paragraph 4: many jobs 'did not even exist when today's teachers were at school'. Turbines last twenty years or more, Leo Hart says listening matters just as much, and firms do sponsor apprenticeships.",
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
          q: "What is the passage mainly about?",
          options: [
            "Why wind technicians earn more than scientists",
            "How solar farms are replacing coal and gas",
            "Why teachers should learn more about renewable energy",
            "The wide range of jobs that clean energy offers",
          ],
          answer: 3,
          why: "The passage opens by saying the industry 'needs a far wider range of skills' than science and ends with 'almost any talent can be put to good use'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 7–8: Signs and notices",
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
      title: "Questions 9–10: Closest meaning",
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
      title: "Questions 11–14: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "YOUNG TOUR GUIDES WANTED – MILLBROOK HERITAGE TRAIL",
        paras: [
          "Do you know your town well? Are you good (11) ______ talking to people? The Millbrook Tourist Office is looking for students aged 14–17 to show visitors (12) ______ the old town on summer weekends.",
          "• Training is free and will be given by experienced guides.",
          "• You will learn the history of our main sights and how to (13) ______ a short tour in English.",
          "• Every guide who completes six tours will receive a certificate from the Tourist Office.",
          "Please (14) ______ your application at the Tourist Office, next to the station, by 30 April.",
        ],
      },
      items: [
        {
          q: "",
          options: ["in", "on", "with", "at"],
          answer: 3,
          why: "'Good at + -ing' is the fixed pattern for a skill: good at talking to people. 'Good with' is followed by a noun such as 'children' or 'numbers'.",
        },
        {
          q: "",
          options: ["around", "about", "over", "through"],
          answer: 0,
          why: "'Show someone around a place' means walk with them and point out the interesting things there.",
        },
        {
          q: "",
          options: ["make", "take", "lead", "have"],
          answer: 2,
          why: "A guide 'leads' a tour. 'Take a tour' means go on one as a visitor, which is the wrong meaning here.",
        },
        {
          q: "",
          options: ["hand out", "hand in", "give up", "take off"],
          answer: 1,
          why: "'Hand in' means give a form or a piece of work to the person who collects it. 'Hand out' means give things to many people.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Question 15: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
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
      title: "Question 16: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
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
      title: "Questions 17–22: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "A Canteen without Plastic",
        paras: [
          "Two years ago, the canteen at Oakfield Secondary School threw away more than 30,000 plastic cups, straws and food boxes every term. Today, that number is almost zero. The change began when a group of Year 9 students (17) ______ a survey and discovered how much waste the school was producing. They presented their findings to the head teacher, (18) ______ agreed to support a plastic-free trial.",
          "Plastic cups were replaced by metal ones, and students were encouraged to bring their own (19) ______ water bottles. At first, some people complained that the new system was slow and (20) ______. Lunch queues became longer, and a few students kept forgetting their bottles. (21) ______, after a month, most people had got used to it. The canteen also saved money, because it no longer had to buy thousands of disposable items. The students still check the bins every Friday to make sure that the plan is working. Now other schools in the area are (22) ______ Oakfield's example.",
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
          why: "An adjective is needed before the noun 'water bottles': reusable (able to be used again). 'Reuse' is a verb or noun, 'reusing' an -ing form and 'reusably' an adverb.",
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
          why: "The sentence contrasts with the problems just described, so 'However'. 'Moreover' adds a similar point, and 'Therefore' and 'As a result' introduce a result, not a contrast.",
        },
        {
          q: "",
          options: ["taking", "following", "making", "getting"],
          answer: 1,
          why: "The collocation is 'follow someone's example', meaning do the same as they did. 'Take', 'make' and 'get' are not used with 'example' in this meaning.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 23–30: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "It was ______ interesting talk that nobody wanted it to end.",
          options: ["so", "such", "such an", "so an"],
          answer: 2,
          why: "'Such + a/an + adjective + noun + that' shows a result: such an interesting talk. 'So' goes before an adjective alone (so interesting that), and 'an' is needed before the vowel sound in 'interesting'.",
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
          why: "The collocation is 'make progress'. We 'do' homework, 'get' a mark and 'take' an exam, but 'progress' goes with 'make' and has no plural.",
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
          q: "The careers adviser recommended ______ an apprenticeship instead of going straight to university.",
          options: ["to do", "doing", "do", "that I doing"],
          answer: 1,
          why: "'Recommend' is followed by an -ing form (recommended doing) or by 'that + subject + (should) + infinitive'. It is never followed by a to-infinitive without an object.",
        },
        {
          q: "Leo: \"How about joining our beach clean-up this Saturday?\" – Chloe: \"______\"",
          options: [
            "You're welcome.",
            "Never mind.",
            "I'd love to, but I've already promised to help my grandparents.",
            "Yes, I did.",
          ],
          answer: 2,
          why: "'How about…?' is an invitation. A polite refusal shows interest first and then gives a reason: 'I'd love to, but…'. 'You're welcome' answers thanks, 'Never mind' answers an apology, and 'Yes, I did' answers a question about the past.",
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
      title: "Questions 33–34: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        {
          q: "",
          options: ["cou^^gh^^", "enou^^gh^^", "tou^^gh^^", "dau^^gh^^ter"],
          answer: 3,
          why: "In 'daughter' the 'gh' is silent; in cough, enough and tough it is pronounced /f/. The spelling 'gh' is silent in many words, for example 'night', 'high' and 'taught'.",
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
          why: "'Recycle' is stressed on the second syllable (-cy-); energy, industry and difficult on the first. The prefix re- is usually not stressed in verbs: re-CY-cle, re-TURN, re-PEAT.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 37–40: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "From Running Machine to Safety Bicycle",
        paras: [
          "The bicycle is now so common that it is hard to imagine a world without it. Yet the first version, built in Germany in 1817 by an inventor called Karl Drais, (37) ______. Riders sat on a wooden frame and pushed themselves along with their feet, rather like young children on a balance bike today. It was known as the 'running machine'.",
          "In the 1860s, inventors in France added pedals to the front wheel, which (38) ______. Because each turn of the pedals moved the bike only as far as the wheel could travel, makers began to build front wheels that were enormous, sometimes almost as tall as an adult. These 'high-wheelers' were fast, (39) ______.",
          "The real breakthrough came in the 1880s with the 'safety bicycle'. It had two wheels of the same size and a chain that connected the pedals to the back wheel, so (40) ______. Within a few years, millions of people, including many women who had never enjoyed such freedom of movement before, were riding to work, to school and into the countryside. Cycling clubs, races and touring holidays soon followed.",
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
            "made the front wheel much smaller as a result",
            "has never changed since then",
            "making bicycles cheap enough for every family",
            "let riders keep their feet off the ground but created a new problem",
          ],
          answer: 3,
          why: "The next sentence explains a problem with pedals on the front wheel, so the clause must introduce that problem. The wheels became bigger, not smaller, 'has never changed' breaks the past story, and 'which making' is not a clause.",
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
            "it was much slower and more dangerous than the high-wheeler",
            "very few people could afford one for over a century",
            "riders could reach high speeds with their feet close to the ground",
            "being invented by the same man who had built the first machine",
          ],
          answer: 2,
          why: "'So' introduces a result of the new design: speed without a giant wheel, which explains why millions began cycling 'within a few years'. A and B contradict the next sentence, and 'so being' is not a clause.",
        },
      ],
    },
  ],
  speaking: [],
  writing: {
    prompt: "",
    target: "",
    model: "",
  },
  vnTip: "Với câu giao tiếp, đọc kỹ câu nói đầu: lời mời 'How about…?' muốn từ chối lịch sự thì nói 'I'd love to, but…' rồi nêu lý do. Ở câu 37–40, phương án là mệnh đề hoặc cụm động từ: kiểm tra cả ngữ pháp (có đủ chủ ngữ, động từ không, hợp với từ nối trước chỗ trống không) lẫn nghĩa với câu sau. Dành 5 phút cuối soát lại phiếu trả lời.",
};
