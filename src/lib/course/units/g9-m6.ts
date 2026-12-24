import type { CourseCheck } from "../types";

export const G9_M6: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M6",
  title: "Mock exam 6",
  covers: "The whole paper",
  intro:
    "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes. This last mock is a little harder than the real exam, for students aiming at 9.5 or 10: its texts are about a national park in New Zealand, artificial intelligence in the classroom, a rooftop farm, a charity fun run and a student who overcame shyness through drama.",
  minutes: 60,
  exercises: [
    {
      kind: "choice",
      title: "Question 1: Paragraph completion",
      instruction: "Read the paragraph and choose the sentence that best fills the gap.",
      passage: {
        paras: [
          "Glenmore National Park, on New Zealand's South Island, is famous for its glaciers, rainforests and rare birds. Every year, more than a million visitors come to walk its trails. ______ To protect the park, rangers now limit the number of people on the most popular paths and ask every visitor to clean their boots before entering, so that seeds of plants from elsewhere are not carried in.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "Most visitors, therefore, prefer to stay in the city centre rather than walk.",
            "As a result, the number of rare birds in the park has risen every year.",
            "The park was named after a famous mountain climber from Scotland.",
            "However, such large numbers can damage fragile plants and bring in species that do not belong there.",
          ],
          answer: 3,
          why: "'To protect the park' needs a threat just before it: crowds that damage plants and bring in foreign species. That also explains the boot cleaning.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Question 2: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the paragraph.",
      passage: {
        paras: [
          "The kea, a large green parrot, is one of the most surprising animals in Glenmore National Park.",
          "a. Sadly, this curiosity sometimes puts the birds in danger, as they may swallow food or objects that are bad for them.",
          "b. It is known for its intelligence and its habit of investigating everything, from hikers' backpacks to car tyres.",
          "c. For this reason, visitors are asked never to feed them or leave bags open.",
        ],
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: ["a – b – c", "b – a – c", "b – c – a", "c – b – a"],
          answer: 1,
          why: "(b) describes the bird's curious habits, (a) 'this curiosity' refers back to them and names the danger, and (c) 'For this reason' gives the rule that follows from the danger.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 3–8: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "A New Kind of Classroom Helper",
        paras: [
          "At Ashford Academy, Year 9 students begin each maths lesson in an unusual way. Before the teacher says a word, they log in to an artificial intelligence (AI) tutor that sets each of them a different warm-up task. A student who struggled with fractions yesterday will get extra practice; a student who found them easy will move on to something more challenging.",
          "Supporters say that this kind of personalised learning is AI's greatest strength. In a class of thirty, even the best teacher cannot check every student's work instantly. An AI tutor can, and it never runs out of patience. Ms Ellis, the school's head of maths, says it has also changed her own role. \"I spend less time marking and more time actually talking to students,\" she explains. \"The software shows me who is stuck, so I know exactly where I am needed.\"",
          "Not everyone is convinced, however. Some parents worry that children will become too dependent on technology and lose the habit of thinking problems through on their own. Others point out that AI tools sometimes give answers that sound confident but are simply wrong. For this reason, Ashford students are taught to treat the AI as a starting point, not as the final word, and to check its answers against their textbooks.",
          "There are also questions about privacy. Every answer a student types is stored, so schools must make sure that this information is kept safe and is never used for other purposes.",
          "Most experts agree that AI will not replace teachers. A machine can explain a formula, but it cannot notice that a student is worried about a problem at home or inspire a class with a story. The challenge for schools is to use AI wisely, so that it supports human teaching rather than taking its place.",
        ],
      },
      items: [
        {
          q: "Which of the following best describes the passage?",
          options: [
            "A report proving that AI tutors are better than human teachers",
            "A guide to choosing the best AI software for maths",
            "A balanced look at the benefits and risks of using AI in school",
            "A complaint from parents about technology in classrooms",
          ],
          answer: 2,
          why: "Paragraph 2 gives the benefits, paragraphs 3–4 the worries, and paragraph 5 a balanced conclusion.",
        },
        {
          q: "According to paragraph 1, how does the AI tutor decide on each student's warm-up task?",
          options: [
            "It looks at how well the student did in earlier work.",
            "It lets students choose the topic they like best.",
            "It gives the hardest task to the whole class.",
            "It asks the teacher to choose for each student.",
          ],
          answer: 0,
          why: "A student 'who struggled with fractions yesterday' gets extra practice, so the task depends on the student's earlier results.",
        },
        {
          q: "The phrase 'runs out of' in paragraph 2 is closest in meaning to ______.",
          options: ["keeps", "has no more", "looks for", "gets back"],
          answer: 1,
          why: "To 'run out of' something is to use it all so that none is left; the AI 'never runs out of patience'.",
        },
        {
          q: "The word 'it' in 'it has also changed her own role' (paragraph 2) refers to ______.",
          options: ["the class of thirty", "the student's work", "patience", "the AI tutor"],
          answer: 3,
          why: "Ms Ellis explains how the AI tutor has changed her job: she marks less and talks to students more.",
        },
        {
          q: "Why are Ashford students taught to check the AI's answers against their textbooks?",
          options: [
            "Because the AI is not allowed to explain formulas",
            "Because their parents do not let them use computers at home",
            "Because the AI can sometimes give wrong answers that sound correct",
            "Because textbooks are more modern than AI tools",
          ],
          answer: 2,
          why: "Paragraph 3: AI tools 'sometimes give answers that sound confident but are simply wrong. For this reason…'",
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "Ms Ellis now spends less of her time marking students' work.",
            "Most experts believe AI will soon replace teachers.",
            "Student answers typed into the AI are deleted immediately.",
            "All parents at Ashford support the use of AI tutors.",
          ],
          answer: 0,
          why: "Ms Ellis says 'I spend less time marking'. Experts say AI will not replace teachers, answers are stored, and some parents are worried.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 9–14: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Farms in the Sky",
        paras: [
          "In many big cities, space is so limited that there is almost no land left for growing food. A growing number of people, however, have found an answer right above their heads: the roof. In Portbridge, a busy port city, the flat roof of an old car park has been (9) ______ into a farm that produces more than two tonnes of vegetables a year. The project is run by local volunteers, most of (10) ______ had never grown anything before.",
          "Rooftop farms bring several benefits. They (11) ______ the distance food has to travel from farm to plate, and the plants help to keep buildings cool in summer. They also give city residents a place to relax and meet their neighbours. (12) ______, rooftop farming is not without problems. Roofs must be strong enough to carry heavy soil and water, and strong winds can damage young plants. Despite these challenges, the city council is so (13) ______ with the results that it plans to (14) ______ ten more rooftop farms by 2030.",
        ],
      },
      items: [
        {
          q: "",
          options: ["built", "grown", "turned", "taken"],
          answer: 2,
          why: "'Turn something into something' means change it into something new: the roof has been turned into a farm.",
        },
        {
          q: "",
          options: ["who", "whom", "them", "which"],
          answer: 1,
          why: "After a preposition ('most of') we use 'whom' for people in a relative clause. 'Them' would need 'and' to join two clauses.",
        },
        {
          q: "",
          options: ["increase", "rise", "raise", "reduce"],
          answer: 3,
          why: "Growing food on city roofs makes the journey from farm to plate shorter: reduce. 'Rise' cannot take an object.",
        },
        {
          q: "",
          options: ["However", "Moreover", "Therefore", "For example"],
          answer: 0,
          why: "The text turns from benefits to problems, so a contrast word is needed: However.",
        },
        {
          q: "",
          options: ["pleasure", "pleased", "pleasant", "pleasing"],
          answer: 1,
          why: "After 'so' we need an adjective that describes a feeling, followed by 'with': pleased with.",
        },
        {
          q: "",
          options: ["take up", "give up", "put up with", "set up"],
          answer: 3,
          why: "'Set up' means start or create something new, such as a farm or a business.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 15–16: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "PLEASE DO NOT LEAVE BAGS UNATTENDED",
          options: [
            "Bags are not allowed in this area.",
            "Please give your bag to a member of staff.",
            "Keep your bags with you at all times.",
            "Lost bags can be collected here.",
          ],
          answer: 2,
          why: "'Unattended' means with nobody looking after it, so you must stay with your bags.",
        },
        {
          q: "SWIMMING POOL: \"Children under 12 must be accompanied by an adult at all times.\"",
          options: [
            "Children younger than 12 cannot be here without an adult.",
            "Adults must not bring children under 12.",
            "Children under 12 can come in free with an adult.",
            "Only adults are allowed in at certain times.",
          ],
          answer: 0,
          why: "'Accompanied by an adult' means an adult must be with them; nothing is said about prices.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 17–20: Notice completion",
      instruction: "Read the notice and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "GREENVALE CHARITY FUN RUN",
        paras: [
          "Put on your trainers and join us for our annual 5 km Fun Run (17) ______ Sunday morning, 20 April! All the money raised will go to Greenvale Children's Hospital.",
          "• The run starts at 8 a.m. sharp (18) ______ the main gate of Lakeside Park.",
          "• You can run, jog or walk. It's not a race, so everyone is welcome, whatever your (19) ______ of fitness.",
          "• Entry costs £5. Runners are also encouraged to collect sponsorship from family and friends.",
          "To sign (20) ______, visit the school office before Friday 11 April.",
        ],
      },
      items: [
        {
          q: "",
          options: ["in", "at", "during", "on"],
          answer: 3,
          why: "With a particular day, even with 'morning' added, we use 'on': on Sunday morning.",
        },
        {
          q: "",
          options: ["on", "at", "in", "to"],
          answer: 1,
          why: "We use 'at' for a meeting point or exact place: at the main gate.",
        },
        {
          q: "",
          options: ["size", "amount", "level", "number"],
          answer: 2,
          why: "The collocation is 'level of fitness'.",
        },
        {
          q: "",
          options: ["up", "out", "off", "over"],
          answer: 0,
          why: "'Sign up' means put your name down to take part in an event.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 21–28: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "The village ______ my grandmother grew up now has a shopping centre and a train station.",
          options: ["which", "where", "who", "whose"],
          answer: 1,
          why: "'Where' is used for a place when the clause is complete without it: my grandmother grew up there. 'Which' would need 'in' (in which), 'who' is for people, and 'whose' needs a noun after it.",
        },
        {
          q: "When I arrived at the party, most of the guests ______ home.",
          options: ["go", "have gone", "are going", "had gone"],
          answer: 3,
          why: "They left before I arrived (an earlier past action), so we use the past perfect: had gone.",
        },
        {
          q: "Most experts cannot imagine machines ______ teachers completely.",
          options: ["replacing", "to replace", "replace", "replaced"],
          answer: 0,
          why: "'Imagine' is followed by an object + -ing form: imagine machines replacing teachers.",
        },
        {
          q: "Thanks to modern ______, many jobs that people used to do by hand are now done by machines.",
          options: ["automate", "automatic", "automation", "automatically"],
          answer: 2,
          why: "After the adjective 'modern' we need a noun: automation (the use of machines to do work).",
        },
        {
          q: "I've ______ up my mind: I'm going to study engineering.",
          options: ["taken", "made", "done", "got"],
          answer: 1,
          why: "'Make up your mind' means decide.",
        },
        {
          q: "This year's science fair was not ______ last year's, which attracted twice as many visitors.",
          options: ["as successful than", "more successful as", "as successful as", "so successfully as"],
          answer: 2,
          why: "The pattern is 'not as + adjective + as'. 'Than' goes with comparatives, and we need the adjective 'successful' after 'was'.",
        },
        {
          q: "Typewriters became ______ when computers became cheap enough for every office.",
          options: ["famous", "popular", "reliable", "obsolete"],
          answer: 3,
          why: "'Obsolete' means no longer used because something better exists, which is what cheap computers did to typewriters.",
        },
        {
          q: "Noah: \"I think AI tutors will replace teachers one day.\" – Grace: \"______\"",
          options: [
            "I'm not so sure. A machine can't understand how students feel.",
            "Don't mention it.",
            "Yes, please.",
            "Congratulations!",
          ],
          answer: 0,
          why: "Noah gives an opinion, so the reply should agree or disagree with it. 'I'm not so sure' disagrees politely and gives a reason. 'Don't mention it' answers thanks, 'Yes, please' accepts an offer, and 'Congratulations' answers good news.",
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
          options: ["c^^ou^^ntry", "en^^ou^^gh", "h^^ou^^se", "t^^ou^^ch"],
          answer: 2,
          why: "'House' has /aʊ/; country, enough and touch have /ʌ/.",
        },
        {
          q: "",
          options: ["n^^a^^tional", "n^^a^^ture", "h^^a^^bitat", "f^^a^^mily"],
          answer: 1,
          why: "'Nature' has /eɪ/; national, habitat and family have /æ/. Be careful: 'nation' has /eɪ/, but 'national' has /æ/.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "The test / so / difficult / that / few / students / can / finish / it / on time.",
          options: [
            "The test was so difficult that few students can finish it on time.",
            "The test was such difficult that few students could finish it on time.",
            "The test was so difficult that a few students could finish it on time.",
            "The test was so difficult that few students could finish it on time.",
          ],
          answer: 3,
          why: "'So + adjective + that', with past forms throughout (was … could). 'A few' changes the meaning of the cue 'few' (almost nobody).",
        },
        {
          q: "My mother / suggest / we / visit / the farm / at / weekend.",
          options: [
            "My mother suggested that we should visit the farm at the weekend.",
            "My mother suggested us to visit the farm at the weekend.",
            "My mother suggested that we visiting the farm at the weekend.",
            "My mother suggested we to visit the farm at weekend.",
          ],
          answer: 0,
          why: "'Suggest that + subject + (should) + infinitive'. 'Suggest someone to do' is wrong, and we say 'at the weekend'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 33–34: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "Nobody in our class is taller than Jack.",
          options: [
            "Jack is shorter than everyone in our class.",
            "Jack is as tall as some people in our class.",
            "Jack is the tallest student in our class.",
            "Everybody in our class is taller than Jack.",
          ],
          answer: 2,
          why: "If nobody is taller than Jack, he is the tallest: a comparative with 'nobody' becomes a superlative.",
        },
        {
          q: "\"You had better not swim in the lake, Mia,\" said the ranger.",
          options: [
            "The ranger ordered Mia to swim in the lake.",
            "The ranger advised Mia not to swim in the lake.",
            "The ranger asked Mia if swimming in the lake was fun.",
            "The ranger advised Mia to not swimming in the lake.",
          ],
          answer: 1,
          why: "'You had better not…' is advice, reported as 'advise someone not to do something'.",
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
          options: ["communicate", "conversation", "celebration", "competition"],
          answer: 0,
          why: "'Communicate' is stressed on the second syllable (com-MU-ni-cate); words ending in -tion are stressed on the syllable just before it (con-ver-SA-tion, cel-e-BRA-tion, com-pe-TI-tion).",
        },
        {
          q: "",
          options: ["confidence", "audience", "personal", "performance"],
          answer: 3,
          why: "'Performance' is stressed on the second syllable (-for-); confidence, audience and personal on the first.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 37–40: Sentence insertion",
      instruction: "Read the passage and choose the sentence or phrase that best fits each numbered gap.",
      passage: {
        title: "Finding My Voice",
        paras: [
          "Until I was thirteen, I was so shy that I would rather stay silent than risk saying something wrong. In class, I always sat at the back, (37) ______. Even ordering food in a café made my heart race.",
          "Everything began to change when my English teacher, Mr Collins, persuaded me to join the school drama club. I agreed only because my best friend, Chloe, was a member. (38) ______. We played silly games, made strange noises and pretended to be animals, and soon I was laughing so much that I forgot to feel nervous.",
          "After a few months, Mr Collins offered me a small part in the end-of-year play. I had just four lines, but I practised them every night in front of the mirror. (39) ______. When I finally walked onto the stage, my hands were shaking, yet I remembered every word, and the audience laughed in all the right places.",
          "Today I am sixteen, and I still get nervous before speaking in public. (40) ______. Drama taught me that confidence is not something you are born with; it is something you build, one small step at a time.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "so that the teacher could see me clearly",
            "which made me the most popular student in the class",
            "hoping that the teacher would not ask me any questions",
            "and I often put my hand up to answer questions",
          ],
          answer: 2,
          why: "A shy student sits at the back to avoid attention. The other options do not fit someone who prefers to stay silent.",
        },
        {
          q: "",
          options: [
            "As I had expected, the first meeting was the worst day of my life.",
            "To my surprise, the first meeting was nothing like a serious acting class.",
            "Chloe left the club a week later because she was bored.",
            "Mr Collins asked me to perform a long speech alone on the first day.",
          ],
          answer: 1,
          why: "The next sentence describes silly games and laughter, which matches 'nothing like a serious acting class'.",
        },
        {
          q: "",
          options: [
            "Then I decided to give the part to someone else.",
            "However, I forgot all of them on the night of the play.",
            "As a result, I decided not to go on stage.",
            "My little brother heard them so many times that he could say them better than I could.",
          ],
          answer: 3,
          why: "'Them' refers to the four lines, and hearing them every night follows from the practice. The other options contradict the next sentence, in which the writer goes on stage and remembers every word.",
        },
        {
          q: "",
          options: [
            "The difference is that now I know the feeling will pass once I begin.",
            "That is why I have never spoken in public since that play.",
            "Because of this, I have left the drama club for good.",
            "Fortunately, I have never felt nervous again.",
          ],
          answer: 0,
          why: "It follows 'I still get nervous' with what has changed, and leads to the lesson about building confidence. D contradicts 'I still get nervous'.",
        },
      ],
    },
  ],
  speaking: [],
  writing: { prompt: "", target: "", model: "" },
  vnTip:
    "Ở phần chèn câu vào đoạn văn, đọc cả câu trước và câu sau chỗ trống; chú ý đại từ (she, them, this) và từ nối (however, as a result) để loại phương án sai. Đêm trước ngày thi hãy ngủ đủ giấc, mang bút chì 2B, tẩy và thước, đừng học thêm bài mới.",
};
