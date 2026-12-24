import type { CourseCheck } from "../types";

/** Grade 10 Entrance English, mock exam 1: a full 40-question paper at the level of the 2025 Hà Nội paper (A2+/B1). All texts and questions are original. */
export const G9_M1: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M1",
  title: "Mock exam 1",
  covers: "The whole paper",
  minutes: 60,
  intro:
    "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes. The texts are about saving energy at school, a school sports day, a robot-helper science club, a Clean Streets weekend and a teenager who learned family recipes from her grandmother abroad. Work through the whole paper in one sitting and keep to the time.",
  exercises: [
    {
      kind: "choice",
      title: "Question 1: Paragraph completion",
      instruction: "Read the paragraph and choose the sentence that best fills the gap.",
      passage: {
        paras: [
          "Last Friday, Riverside High School held its annual sports day. Every student took part in at least one event, from the 100-metre race to the tug-of-war. ______ In the end, the Blue Team won the cup, but the best moment of the day came when the whole school cheered for the last runner in the long-distance race.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "The sports day was cancelled because of heavy rain.",
            "Students should drink enough water when they exercise.",
            "The competition between the four teams stayed close all afternoon.",
            "Next year, the school is going to build a new swimming pool.",
          ],
          answer: 2,
          why: "The next sentence begins 'In the end, the Blue Team won', so the gap must describe the competition before the result.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Question 2: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the paragraph.",
      passage: {
        paras: [
          "Our class had only two weeks to prepare for the tug-of-war at sports day.",
          "a. After that, we practised every afternoon, and our teacher showed us how to pull together in rhythm.",
          "b. First, we chose the eight strongest and most determined students for the team.",
          "c. Thanks to all that hard work, we reached the final and finished second.",
        ],
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: ["a – b – c", "b – a – c", "c – b – a", "b – c – a"],
          answer: 1,
          why: "'First' starts the steps (b), 'After that' follows it (a), and 'Thanks to all that hard work' gives the result at the end (c).",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 3–8: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "The Lights-Out Challenge",
        paras: [
          "Two years ago, Westfield Secondary School had a problem: its electricity bills were the highest in the district. Lights stayed on in empty classrooms, computers were left running all night, and air conditioners worked hard while the windows were wide open. The head teacher, Mr Collins, decided that the students themselves should help to find a solution.",
          "A group of Year 9 students formed an 'Energy Team'. Every week, they walked around the school after lessons and recorded how many lights, fans and screens had been left on. They shared the results at Monday assemblies, and the class with the fewest mistakes received a small green trophy. At first, some students thought the idea was silly, but the competition soon became popular, and classes began to remind each other to switch things off.",
          "The team also made some simple changes. They put stickers next to every light switch with the message 'Last out? Lights off!' They asked teachers to close the windows whenever the air conditioning was on, and they persuaded the school to replace its old bulbs with LED ones, which use far less power and last much longer.",
          "The results were impressive. In the first year, the school's electricity use fell by nearly a quarter. The money it saved was spent on new books for the library and on solar panels for the roof of the sports hall. More importantly, many students began to switch off lights and devices at home too.",
          "Grace Miller, one of the team's founders, says the project taught her something valuable. 'Saving energy isn't about big inventions,' she explains. 'It's about small habits that everyone can practise every day.'",
        ],
      },
      items: [
        {
          q: "What is the passage mainly about?",
          options: [
            "how students helped their school use less electricity",
            "why electricity bills are rising in every school",
            "how solar panels produce electricity",
            "a competition between schools in the district",
          ],
          answer: 0,
          why: "Every paragraph is about the students' project to cut the school's electricity use; the other options are only small details or are not in the text.",
        },
        {
          q: "What did the Energy Team do every week?",
          options: [
            "They switched off all the computers in the school.",
            "They gave a trophy to the student who saved the most energy.",
            "They repaired broken lights and fans.",
            "They checked which lights and devices had been left on.",
          ],
          answer: 3,
          why: "Paragraph 2: they 'recorded how many lights, fans and screens had been left on'. The trophy went to a class, not a student.",
        },
        {
          q: "The word 'which' in paragraph 3 refers to ______.",
          options: ["stickers", "LED bulbs", "windows", "light switches"],
          answer: 1,
          why: "'LED ones, which use far less power': 'which' refers to the LED bulbs just before it.",
        },
        {
          q: "The word 'impressive' in paragraph 4 is closest in meaning to ______.",
          options: ["disappointing", "ordinary", "remarkable", "temporary"],
          answer: 2,
          why: "'Impressive' results are very good and make people notice them, so 'remarkable' is closest.",
        },
        {
          q: "What was the money saved used for?",
          options: [
            "new library books and solar panels",
            "a new sports hall",
            "trophies for every class",
            "new air conditioners",
          ],
          answer: 0,
          why: "Paragraph 4: the money 'was spent on new books for the library and on solar panels for the roof of the sports hall'.",
        },
        {
          q: "Which of the following is NOT mentioned in the passage?",
          options: [
            "Stickers were placed next to light switches.",
            "Some students did not like the idea at first.",
            "Electricity use fell by nearly a quarter in the first year.",
            "Students had to pay a fine for leaving lights on.",
          ],
          answer: 3,
          why: "The text mentions the stickers, the students who thought it was silly and the fall of nearly a quarter, but never any fines.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 9–14: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "The Robot Helpers Club",
        paras: [
          "Every Thursday after school, about twenty students meet in the science lab at Lakeside School for the Robot Helpers Club. The club was set up last year by Ms Harper, a physics teacher (9) ______ loves building machines. Its aim is simple: to design small robots that can (10) ______ people with everyday tasks.",
          "This term, the members are working on a robot that waters the plants in the school garden. It uses a sensor to check (11) ______ the soil is dry. If it is, the robot moves along the rows and gives each plant a little water. The students have had to solve many problems, and they have learned to work (12) ______ as a team.",
          "'At first I wasn't very (13) ______ in science,' says Noah, aged 14. 'Now I spend my weekends reading about robots.' Next month, the club will show its robot at the city science fair, and the members are (14) ______ forward to it.",
        ],
      },
      items: [
        {
          q: "",
          options: ["which", "who", "whose", "where"],
          answer: 1,
          why: "'Who' is the relative pronoun for a person (Ms Harper, a physics teacher) and is the subject of 'loves'.",
        },
        {
          q: "",
          options: ["help", "make", "let", "avoid"],
          answer: 0,
          why: "We say 'help someone with something'. 'Make', 'let' and 'avoid' cannot be followed by 'people with everyday tasks'.",
        },
        {
          q: "",
          options: ["what", "how", "whether", "which"],
          answer: 2,
          why: "'Check whether' means 'find out if': the robot finds out if the soil is dry or not.",
        },
        {
          q: "",
          options: ["effect", "effective", "effectiveness", "effectively"],
          answer: 3,
          why: "An adverb describes the verb 'work': work effectively.",
        },
        {
          q: "",
          options: ["interesting", "interest", "interested", "interestingly"],
          answer: 2,
          why: "A person is 'interested in' something; 'interesting' describes the thing, not the person.",
        },
        {
          q: "",
          options: ["seeing", "looking", "waiting", "hoping"],
          answer: 1,
          why: "The fixed phrase is 'look forward to something'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 15–16: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: `NOTICE: "Sports hall: indoor shoes only."`,
          options: [
            "In the sports hall you must wear shoes that you only use indoors.",
            "You cannot wear any shoes in the sports hall.",
            "Shoes for indoor sports are sold in the sports hall.",
            "You should leave your shoes outside the school.",
          ],
          answer: 0,
          why: "'Indoor shoes only' means that only shoes kept for indoor use are allowed, not outdoor shoes.",
        },
        {
          q: `NOTICE: "Bicycles left here after 6 p.m. will be removed."`,
          options: [
            "You can park your bicycle here only after 6 p.m.",
            "Bicycles are repaired here every evening.",
            "You can borrow a bicycle here until 6 p.m.",
            "Collect your bicycle before 6 p.m., or it will be taken away.",
          ],
          answer: 3,
          why: "'Removed' means 'taken away', so bicycles must be collected before 6 p.m.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 17–20: Notice completion",
      instruction: "Read the notice and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "CLEAN STREETS WEEKEND",
        paras: [
          "Help us make Millbrook cleaner and greener! The Clean Streets Weekend will take place (17) ______ Saturday 14 and Sunday 15 March.",
          "Volunteers will meet at (18) ______ main gate of Millbrook Park at 8 a.m. We will provide gloves, bags and litter pickers.",
          "Please wear comfortable clothes and bring a bottle of water. If you cannot stay for the whole day, you are welcome to come (19) ______ for a few hours.",
          "To (20) ______ part, sign up at the community centre before 10 March.",
        ],
      },
      items: [
        {
          q: "",
          options: ["in", "at", "on", "from"],
          answer: 2,
          why: "We use 'on' with days and dates: on Saturday 14 March. 'From' would need 'to' after it.",
        },
        {
          q: "",
          options: ["the", "a", "an", "no article"],
          answer: 0,
          why: "There is only one main gate of Millbrook Park, so we use 'the'.",
        },
        {
          q: "",
          options: ["across", "along", "into", "off"],
          answer: 1,
          why: "'Come along' means 'join an event or activity'.",
        },
        {
          q: "",
          options: ["make", "do", "have", "take"],
          answer: 3,
          why: "The collocation is 'take part (in something)'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 21–28: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "My brother ______ football since he was six years old.",
          options: ["plays", "has played", "played", "is playing"],
          answer: 1,
          why: "'Since + a point in the past' needs the present perfect: has played.",
        },
        {
          q: "The new sports hall ______ by the end of next year.",
          options: ["builds", "is building", "will be built", "was built"],
          answer: 2,
          why: "The hall does not build itself, so we need the passive, and 'next year' needs the future: will be built.",
        },
        {
          q: "If it ______ tomorrow, the school picnic will be moved indoors.",
          options: ["rains", "will rain", "rained", "would rain"],
          answer: 0,
          why: "First conditional: if + present simple, will + verb. We do not use 'will' in the if-clause.",
        },
        {
          q: "I wish I ______ how to swim. Then I could join the swimming club.",
          options: ["know", "will know", "have known", "knew"],
          answer: 3,
          why: "A wish about the present uses the past simple: I wish I knew.",
        },
        {
          q: "This is the ______ cake I have ever eaten.",
          options: ["good", "better", "best", "well"],
          answer: 2,
          why: "'The … I have ever …' needs a superlative: the best.",
        },
        {
          q: "You turned off the lights in the classroom, ______?",
          options: ["didn't you", "did you", "weren't you", "don't you"],
          answer: 0,
          why: "A positive past simple sentence takes a negative tag with 'did': didn't you?",
        },
        {
          q: "Mia is not old ______ to join the cooking competition for adults.",
          options: ["too", "enough", "so", "very"],
          answer: 1,
          why: "The pattern is 'adjective + enough + to-infinitive': old enough to join.",
        },
        {
          q: `Leo: "Thanks a lot for helping me with my science project." – Chloe: "______"`,
          options: ["Yes, I'd love to.", "That's a good idea.", "I'm afraid I can't.", "You're welcome. I enjoyed it too."],
          answer: 3,
          why: "We answer thanks with 'You're welcome'. The other replies answer an invitation, a suggestion or a request.",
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
          options: ["want^^ed^^", "play^^ed^^", "clean^^ed^^", "open^^ed^^"],
          answer: 0,
          why: "'Wanted' ends in /ɪd/ because the verb ends in /t/; the others end in /d/.",
        },
        {
          q: "",
          options: ["h^^ea^^t", "m^^ea^^l", "br^^ea^^d", "t^^ea^^m"],
          answer: 2,
          why: "'Bread' has /e/; heat, meal and team have /iː/.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "If / it / not / rain / tomorrow, / we / play / football / in / the park.",
          options: [
            "If it doesn't rain tomorrow, we would play football in the park.",
            "If it doesn't rain tomorrow, we will play football in the park.",
            "If it won't rain tomorrow, we will play football in the park.",
            "If it didn't rain tomorrow, we will play football in the park.",
          ],
          answer: 1,
          why: "First conditional: if + present simple (doesn't rain), will + verb (will play).",
        },
        {
          q: "The robot / which / Noah's team / build / last month / win / first prize / at / the fair / last week.",
          options: [
            "The robot which Noah's team builds last month won first prize at the fair last week.",
            "The robot who Noah's team built last month won first prize at the fair last week.",
            "The robot which Noah's team built last month wins first prize at the fair last week.",
            "The robot which Noah's team built last month won first prize at the fair last week.",
          ],
          answer: 3,
          why: "Both verbs need the past simple ('last month', 'last week'), and 'which', not 'who', is used for a thing.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 33–34: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "The students cleaned the playground yesterday.",
          options: [
            "The playground was cleaned by the students yesterday.",
            "The playground is cleaned by the students yesterday.",
            "The students were cleaned by the playground yesterday.",
            "The playground has been cleaned by the students yesterday.",
          ],
          answer: 0,
          why: "Past simple active → past simple passive: was cleaned. 'Yesterday' cannot go with the present perfect.",
        },
        {
          q: "Although it was raining, the sports day went on.",
          options: [
            "Because it was raining, the sports day went on.",
            "The sports day stopped because of the rain.",
            "Despite the rain, the sports day went on.",
            "In spite it was raining, the sports day went on.",
          ],
          answer: 2,
          why: "'Although + clause' = 'despite + noun'. 'In spite' needs 'of', and 'because' changes the meaning.",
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
          options: ["happen", "visit", "answer", "complete"],
          answer: 3,
          why: "'Complete' is stressed on the second syllable (com-PLETE); the others on the first.",
        },
        {
          q: "",
          options: ["protect", "garden", "enjoy", "begin"],
          answer: 1,
          why: "'Garden' is stressed on the first syllable (GAR-den); the others on the second.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 37–40: Sentence insertion",
      instruction: "Read the passage and choose the sentence or phrase that best fits each numbered gap.",
      passage: {
        title: "Grandma's Kitchen",
        paras: [
          "When Olivia was thirteen, she spent the summer holidays with her grandmother in a small town near Lisbon, in Portugal. (37) ______ Every morning, the two of them went to the market to buy fresh fish, tomatoes and herbs, and then they spent the rest of the morning in the small, sunny kitchen.",
          "At first, Olivia only watched. Her grandmother never used a recipe book; she measured everything with her hands and her eyes. (38) ______ So Olivia started writing down each step in a notebook, adding drawings and notes about smells and colours.",
          "By the end of the summer, she could make her grandmother's fish stew, a dish that had been in the family for more than a hundred years. (39) ______ Her parents were amazed, and her little brother asked for a second plate.",
          "Now fifteen, Olivia cooks one of her grandmother's dishes every Sunday. (40) ______ 'Food is a way of remembering where you come from,' she says. 'When I cook these dishes, I feel close to Grandma, even though she lives far away.' Every few weeks, she also video-calls her grandmother to show her the results and to learn a new dish.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "Her grandmother had moved to Canada many years before.",
            "It was there that she fell in love with cooking.",
            "Olivia was bored and wanted to go home early.",
            "She studied maths there every afternoon.",
          ],
          answer: 1,
          why: "The text goes on to describe market trips and cooking, so the gap introduces her love of cooking. The grandmother lives in Portugal, not Canada.",
        },
        {
          q: "",
          options: [
            "That is why the food always tasted the same as in the recipe book.",
            "Olivia's notebook was lost on the way home.",
            "Then her grandmother bought a new cookery book.",
            "Olivia realised that if nobody wrote the recipes down, they might one day be lost.",
          ],
          answer: 3,
          why: "'So Olivia started writing down each step' needs a reason before it: the recipes might be lost.",
        },
        {
          q: "",
          options: [
            "When she got home, she cooked it for her whole family.",
            "Unfortunately, she forgot how to make it on the plane.",
            "Her grandmother refused to teach her any more dishes.",
            "Fish stew is not a popular dish in Portugal.",
          ],
          answer: 0,
          why: "'Her parents were amazed' and her brother 'asked for a second plate', so she must have cooked the stew for her family.",
        },
        {
          q: "",
          options: [
            "She thinks cooking is a waste of time.",
            "Her brother does all the cooking now.",
            "For her, it is much more than just a meal.",
            "She has decided to stop writing in her notebook.",
          ],
          answer: 2,
          why: "The quotation that follows explains why the food matters to her, so the gap says it is more than a meal.",
        },
      ],
    },
  ],
  speaking: [],
  writing: { prompt: "", target: "", model: "" },
  vnTip:
    "Trong phòng thi, hãy làm nhanh các câu ngắn (phát âm, trọng âm, hoàn thành câu, biển báo) trong khoảng 20 phút, dành 30 phút cho các bài đọc dài, và giữ 5–10 phút cuối để soát phiếu trả lời. Không bỏ trống câu nào vì làm sai không bị trừ điểm.",
};
