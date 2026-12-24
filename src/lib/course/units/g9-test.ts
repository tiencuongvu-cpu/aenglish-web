/** Grade 10 Entrance English: end-of-course test (Units 1–12), a full paper in the Hà Nội exam format. Original material. */
import type { CourseCheck } from "../types";

export const G9_TEST: CourseCheck = {
  level: "G9",
  kind: "test",
  code: "G9-T",
  title: "End-of-course test",
  covers: "Units 1–12",
  minutes: 60,
  intro:
    "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes. It checks the grammar, vocabulary and question types of Units 1–12 through texts about a community garden, learning the guitar, a teenager's small business, a school library makeover, a science fair and a student newspaper. Work on your own, keep to the time, and mark one answer (A, B, C or D) for every question.",

  exercises: [
    {
      kind: "choice",
      title: "Question 1: Paragraph completion",
      instruction: "Read the paragraph and choose the sentence that best fills the gap.",
      passage: {
        paras: [
          "Two years ago, the empty land behind Westfield Library was full of rubbish and broken furniture. Then a group of neighbours decided to turn it into a community garden. ______ Today, more than forty families grow vegetables there, and every Saturday they share what they have picked with older people who live alone.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "Instead, they asked the council to build a car park on the land.",
            "Sadly, they gave up the plan after only a few weeks.",
            "They cleared the rubbish, built raised beds and asked the council for a water tap.",
            "The library itself was built more than a hundred years ago.",
          ],
          answer: 2,
          why: "The gap must explain how the land became a garden. Clearing the rubbish and building beds links 'decided to turn it into a garden' with 'Today, more than forty families grow vegetables there'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Question 2: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the paragraph.",
      passage: {
        paras: [
          "When Leo turned fourteen, he decided to learn the guitar, but the first month was much harder than he had expected.",
          "a. Instead of giving up, he asked his music teacher for advice and started practising for twenty minutes every day.",
          "b. In those first weeks, his fingers hurt, and he could not play even a simple song without making mistakes.",
          "c. By the end of the term, he was confident enough to play in the school concert.",
        ],
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: ["b – a – c", "a – b – c", "b – c – a", "c – a – b"],
          answer: 0,
          why: "Sentence b describes the problems of 'the first month', a says what he did about them ('Instead of giving up'), and c gives the result at 'the end of the term'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 3–8: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "From hobby to business",
        paras: [
          "When Chloe Bennett was thirteen, she spent most of her pocket money on beads and thread. She made bracelets for her friends as birthday presents, and before long, other students at Riverside High School were asking her to make bracelets for them too. \"At first I did it for free,\" she remembers, \"but then I realised I couldn't afford the materials any more.\"",
          "With her parents' help, Chloe set up a small online shop. She took photos of her bracelets on the kitchen table, wrote short descriptions and chose a name for her business: Knot & Bead. In the first month, she sold only six bracelets, and two of those were bought by her grandmother. Instead of giving up, she asked her customers what they liked and changed her designs.",
          "Two years later, Knot & Bead has sold more than 1,500 bracelets to customers in nine countries. Chloe still makes every bracelet by hand, so her evenings are busy. To manage her time, she has a strict rule: homework comes first, and she never works on her shop after ten o'clock at night. \"It's demanding,\" she admits, \"but I've learnt to prioritise.\"",
          "Running a business has taught Chloe lessons that she could not learn from a textbook. She now knows how to keep accounts, answer complaints politely and work out the cost of each product. Last year, she gave ten per cent of her profits to the children's hospital in her town, and she plans to do the same again this year.",
          "Chloe is not sure if she will pursue a career in business. \"I might become a designer, or I might study something completely different,\" she says. \"But whatever I do, I'll know how to turn an idea into something real.\"",
        ],
      },
      items: [
        {
          q: "What is the passage mainly about?",
          options: [
            "why teenagers should not spend their pocket money on hobbies",
            "how a teenager turned a hobby into a successful small business",
            "how to make bracelets from beads and thread",
            "the problems of selling products online",
          ],
          answer: 1,
          why: "Every paragraph follows Chloe's bracelet hobby as it grows into the business Knot & Bead. The other options are either not discussed or only small details.",
        },
        {
          q: "Why did Chloe start asking people to pay for her bracelets?",
          options: [
            "Her parents told her to stop giving them away.",
            "Her friends offered to pay her.",
            "She wanted to save money for a holiday.",
            "She could no longer pay for the materials herself.",
          ],
          answer: 3,
          why: "Paragraph 1: 'I realised I couldn't afford the materials any more.' 'Afford' means have enough money to pay for something.",
        },
        {
          q: "The word \"those\" in paragraph 2 refers to ______.",
          options: [
            "the six bracelets she sold in the first month",
            "Chloe's first customers",
            "the photos of her bracelets",
            "the descriptions she wrote",
          ],
          answer: 0,
          why: "'She sold only six bracelets, and two of those were bought by her grandmother': things that are bought are the bracelets, not the customers.",
        },
        {
          q: "The word \"demanding\" in paragraph 3 is closest in meaning to ______.",
          options: [
            "bringing in a lot of money",
            "asking other people for help",
            "needing a lot of time and effort",
            "making people feel bored",
          ],
          answer: 2,
          why: "A demanding job needs a lot of time and effort. Chloe says it with 'but I've learnt to prioritise', after describing her busy evenings.",
        },
        {
          q: "Which of the following is NOT mentioned as something Chloe has learnt from running her business?",
          options: [
            "keeping accounts",
            "answering complaints politely",
            "working out the cost of each product",
            "advertising her products on the radio",
          ],
          answer: 3,
          why: "Paragraph 4 lists keeping accounts, answering complaints politely and working out the cost of each product. Advertising on the radio is not mentioned.",
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "Chloe works on her shop late at night after she has finished her homework.",
            "Chloe's grandmother bought two of the first bracelets she sold.",
            "Chloe has decided to study business at university.",
            "Knot & Bead now pays other people to make its bracelets.",
          ],
          answer: 1,
          why: "Paragraph 2 says two of the first six bracelets were bought by her grandmother. She never works after ten, she is not sure about a business career, and she still makes every bracelet herself.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 9–14: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "A library that students love",
        paras: [
          "Last year, the library at Millbrook Secondary School was a quiet, dusty room (9) ______ few students ever visited. The books were old, and the chairs were so uncomfortable that nobody wanted to stay for long. Then the head teacher asked a group of Year 9 students to come up (10) ______ a plan to make the room more attractive.",
          "The students carried out a survey and found that most of their classmates wanted more comic books, comfortable seats and a space for group work. (11) ______ they had a very small budget, they managed to do a lot. Parents donated beanbags and lamps, a local bookshop gave them 200 new books, and the art club painted the walls in bright, (12) ______ colours.",
          "Since the library reopened in March, the number of visitors (13) ______ by more than sixty per cent. Students now borrow books, (14) ______ their homework together and even hold a book club every Friday. \"It's the best room in the school,\" says one Year 8 student.",
        ],
      },
      items: [
        {
          q: "",
          options: ["who", "where", "which", "whose"],
          answer: 2,
          why: "'Which' refers to a thing (the room) and is the object of 'visited'. 'Where' cannot be used because 'visit' already needs an object: few students visited the room.",
        },
        {
          q: "",
          options: ["with", "for", "against", "over"],
          answer: 0,
          why: "'Come up with' a plan or an idea means think of it.",
        },
        {
          q: "",
          options: ["Despite", "Because", "So", "Although"],
          answer: 3,
          why: "The two ideas contrast (a small budget, but they did a lot), and a full clause follows, so we need 'Although'. 'Despite' is followed by a noun or an -ing form, not a clause.",
        },
        {
          q: "",
          options: ["cheer", "cheerful", "cheerfully", "cheerfulness"],
          answer: 1,
          why: "An adjective is needed before the noun 'colours', like 'bright'. 'Cheerful' is the adjective.",
        },
        {
          q: "",
          options: ["has risen", "rose", "is rising", "had risen"],
          answer: 0,
          why: "'Since' + a past time (since the library reopened in March) goes with the present perfect in the main clause: the number has risen.",
        },
        {
          q: "",
          options: ["make", "take", "do", "have"],
          answer: 2,
          why: "The collocation is 'do homework'. We do not say 'make homework'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 15–16: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "SWIMMING POOL – NO DIVING IN THE SHALLOW END",
          options: [
            "You can only dive when a lifeguard is watching.",
            "You must not jump in head first where the water is not deep.",
            "The shallow end of the pool is closed today.",
            "Diving lessons take place at the shallow end.",
          ],
          answer: 1,
          why: "'No diving' means you must not jump in head first, and 'the shallow end' is the part of the pool where the water is not deep.",
        },
        {
          q: "RECEPTION: \"Lost property is kept here for 30 days. After that, it is given to charity.\"",
          options: [
            "Reception staff will post lost items back to their owners.",
            "You can buy lost items at reception after 30 days.",
            "Lost items are given to charity on the first day of every month.",
            "You have 30 days to collect a lost item before it goes to charity.",
          ],
          answer: 3,
          why: "Lost things stay at reception for 30 days; after that they go to charity, so owners must collect them within 30 days.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 17–20: Notice completion",
      instruction: "Read the notice and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "MILLBROOK YOUTH SCIENCE FAIR",
        paras: [
          "Are you curious about how the world works? Then take part (17) ______ this year's Youth Science Fair! The fair will be held in the sports hall (18) ______ Saturday, 14 March, from 9 a.m. to 3 p.m.",
          "Students aged 12–16 can enter alone or in teams of up to three. Your project can be about anything from plants to robots, but it must be your own work. Please fill (19) ______ the entry form at the school office by 20 February.",
          "Prizes will be given for (20) ______ most creative project and the best presentation. Families and friends are welcome, and entry is free.",
        ],
      },
      items: [
        {
          q: "",
          options: ["in", "on", "at", "for"],
          answer: 0,
          why: "The fixed phrase is 'take part in' something.",
        },
        {
          q: "",
          options: ["in", "at", "on", "by"],
          answer: 2,
          why: "We use 'on' with days and dates: on Saturday, 14 March.",
        },
        {
          q: "",
          options: ["up", "in", "with", "down"],
          answer: 1,
          why: "'Fill in' a form means write the information it asks for. 'Fill up' is used for containers, such as a bottle.",
        },
        {
          q: "",
          options: ["a", "an", "some", "the"],
          answer: 3,
          why: "A superlative adjective (most creative) needs 'the', just like 'the best presentation'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 21–28: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "Mia hasn't finished her science project yet, ______?",
          options: ["hasn't she", "does she", "has she", "is she"],
          answer: 2,
          why: "A negative statement takes a positive tag with the same auxiliary: hasn't … → has she?",
        },
        {
          q: "The winners of the science fair ______ on the school website next Monday.",
          options: ["will be announced", "will announce", "are announcing", "have been announced"],
          answer: 0,
          why: "The winners do not announce anything; someone announces them, so we need the passive. 'Next Monday' shows the future: will be announced.",
        },
        {
          q: "If I ______ a better singer, I would join the school choir.",
          options: ["am", "were", "will be", "would be"],
          answer: 1,
          why: "'Would join' shows an unreal present situation (type 2 conditional), so the if-clause uses the past form: If I were …",
        },
        {
          q: "I wish I ______ more time for my hobbies, but I have too much homework.",
          options: ["have", "will have", "am having", "had"],
          answer: 3,
          why: "A wish about the present uses the past simple: I wish I had more time (but I don't).",
        },
        {
          q: "The teacher allowed us ______ our dictionaries during the test.",
          options: ["to use", "using", "use", "used"],
          answer: 0,
          why: "The pattern is 'allow someone to do something'.",
        },
        {
          q: "The longer you leave a problem, ______ it becomes to solve.",
          options: ["more difficult", "the most difficult", "the more difficult", "the difficult"],
          answer: 2,
          why: "The pattern is 'the + comparative …, the + comparative …': the longer you leave it, the more difficult it becomes.",
        },
        {
          q: "We should use ______ materials, such as bamboo, which can be grown again quickly.",
          options: ["obsolete", "sustainable", "disposable", "demanding"],
          answer: 1,
          why: "'Sustainable' materials can be used without harming the environment, because they can be replaced. 'Obsolete' means out of date and 'disposable' means used once and thrown away.",
        },
        {
          q: "Grace: \"Congratulations on winning the science fair!\" – Daniel: \"______\"",
          options: [
            "Never mind. Better luck next time.",
            "Yes, please. I'd love to.",
            "It doesn't matter at all.",
            "Thanks a lot. I couldn't have done it without my team.",
          ],
          answer: 3,
          why: "We reply to congratulations by thanking the speaker. 'Never mind' is for bad news, and 'Yes, please' answers an offer.",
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
          options: ["rain^^ed^^", "help^^ed^^", "mix^^ed^^", "kiss^^ed^^"],
          answer: 0,
          why: "'Rained' ends in /d/ because 'rain' ends in a voiced sound. 'Helped', 'mixed' and 'kissed' end in /t/ after the voiceless sounds /p/, /ks/ and /s/.",
        },
        {
          q: "",
          options: ["c^^o^^me", "m^^o^^ther", "h^^o^^me", "l^^o^^ve"],
          answer: 2,
          why: "The 'o' in 'home' is /əʊ/. In 'come', 'mother' and 'love' it is /ʌ/.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "The girl / whose / bike / steal / yesterday / be / my classmate.",
          options: [
            "The girl whose bike stole yesterday is my classmate.",
            "The girl who bike was stolen yesterday is my classmate.",
            "The girl whose bike was stolen yesterday are my classmate.",
            "The girl whose bike was stolen yesterday is my classmate.",
          ],
          answer: 3,
          why: "'Whose' shows possession (her bike), the bike did not steal anything so we need the passive 'was stolen', and the subject 'The girl' takes 'is'.",
        },
        {
          q: "We / not / see / our cousins / since / they / move / to Canada.",
          options: [
            "We didn't see our cousins since they moved to Canada.",
            "We haven't seen our cousins since they moved to Canada.",
            "We haven't seen our cousins for they moved to Canada.",
            "We haven't saw our cousins since they moved to Canada.",
          ],
          answer: 1,
          why: "'Since' + a past point (they moved, past simple) goes with the present perfect in the main clause: haven't seen. 'For' is used with a period of time, and the past participle of 'see' is 'seen'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 33–34: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "\"Can you help me with my science project?\" Ella asked Jack.",
          options: [
            "Ella asked Jack if he can help me with my science project.",
            "Ella told Jack that she could help him with his science project.",
            "Ella asked Jack if he could help her with her science project.",
            "Ella asked Jack could he help her with her science project.",
          ],
          answer: 2,
          why: "A reported yes/no question uses 'if', statement word order (he could), the tense moves back (can → could) and the pronouns change (me → her).",
        },
        {
          q: "Although Ben was tired, he finished painting the library walls.",
          options: [
            "Despite being tired, Ben finished painting the library walls.",
            "Because he was tired, Ben didn't finish painting the library walls.",
            "Despite he was tired, Ben finished painting the library walls.",
            "Ben was so tired that he couldn't finish painting the library walls.",
          ],
          answer: 0,
          why: "'Despite' + an -ing form (or a noun phrase) keeps the meaning of 'although' + a clause. 'Despite he was' is wrong, and the other two change the meaning: Ben did finish.",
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
          options: ["garden", "repair", "music", "budget"],
          answer: 1,
          why: "'Repair' is stressed on the second syllable (re-PAIR). 'Garden', 'music' and 'budget' are stressed on the first.",
        },
        {
          q: "",
          options: ["engineer", "volunteer", "Japanese", "musician"],
          answer: 3,
          why: "'Musician' is stressed on the second syllable (mu-SI-cian). Words ending in -eer and -ese take the stress on that ending: en-gi-NEER, vol-un-TEER, Ja-pa-NESE.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 37–40: Sentence insertion",
      instruction: "Read the passage and choose the sentence or phrase that best fits each numbered gap.",
      passage: {
        title: "The Westfield Echo",
        paras: [
          "Every month, a team of twelve students at Westfield High School produces the Westfield Echo, the school's own newspaper. The project started three years ago (37) ______. Since then, it has grown from a single sheet of paper into a twelve-page magazine with news, interviews, sports results and a puzzle page.",
          "Each member of the team has a clear role. Some students write articles, others take photos, and two Year 10 students check every page for mistakes. (38) ______. \"Meeting deadlines is the hardest part,\" says the editor, Olivia Grant. \"If one person is late, the whole team has to wait.\"",
          "The students have also learnt to collaborate with people outside school. Last spring, they interviewed a local firefighter and a retired pilot, (39) ______. These interviews were so popular with readers that the team decided to include one in every issue.",
          "Working on the newspaper takes a lot of time, especially in the week before each issue goes to print, but the students say it is worth it. (40) ______, and several former members now study journalism at university.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "when two friends decided that their school needed a place to share student news",
            "because nobody at the school was interested in reading or writing",
            "although it was closed after only a few weeks",
            "which is printed on the last Friday of every term",
          ],
          answer: 0,
          why: "The gap tells us how the project began, and 'Since then, it has grown' shows it was a success. 'Closed after a few weeks' contradicts this, and 'which is printed' does not follow 'three years ago'.",
        },
        {
          q: "",
          options: [
            "As a result, the newspaper is often full of spelling mistakes",
            "Nobody on the team knows what the other members are doing",
            "The whole team meets every Tuesday after school to plan the next issue and share out the work",
            "However, the newspaper has never printed any photos",
          ],
          answer: 2,
          why: "Planning the next issue together fits 'a clear role' and leads into Olivia's words about deadlines. The other sentences contradict the paragraph (checkers, clear roles, students taking photos).",
        },
        {
          q: "",
          options: [
            "which were both closed to the public",
            "where they spent most of their free time",
            "whose interviews were never published",
            "who both talked about the skills they needed in their jobs",
          ],
          answer: 3,
          why: "'Who' refers to the two people, and the interviews were popular, so they were published. 'Which' and 'where' cannot refer to people here.",
        },
        {
          q: "",
          options: [
            "Most of them have decided never to write again",
            "Many of them say they have become more confident speakers and better writers",
            "Nobody reads the newspaper any more",
            "The paper is now too expensive to print",
          ],
          answer: 1,
          why: "The gap must show why the work is 'worth it' and link with former members studying journalism. Only becoming more confident and better writers does this.",
        },
      ],
    },
  ],

  speaking: [],
  writing: { prompt: "", target: "", model: "" },

  vnTip:
    "Ngày thi: làm theo thứ tự đề nhưng không sa lầy, mỗi câu khó chỉ dừng tối đa 1 phút rồi đánh dấu để quay lại. Bài đọc và đoạn văn điền câu hãy đọc lướt cả đoạn trước khi chọn. Tô đáp án vào phiếu ngay sau mỗi phần, để dành 5 phút cuối kiểm tra phiếu và không bỏ trống câu nào vì sai không bị trừ điểm.",
};
