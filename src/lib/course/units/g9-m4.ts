import type { CourseCheck } from "../types";

export const G9_M4: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M4",
  title: "Mock exam 4",
  covers: "The whole paper",
  intro: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes, in the order of the 2026 paper. Its texts are about keeping crafts and folk music alive in a growing town, a school Book Swap, screen time and family life, a coral reef project and an exchange student's first month in Canada.",
  minutes: 60,
  exercises: [
    {
      kind: "choice",
      title: "Questions 1–6: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "Old Skills in a New Town",
        paras: [
          "Ten years ago, Harlow Bridge was a quiet market town known for its hand-woven baskets and its folk music. Today it has a new train line, two shopping centres and a large technology park, and thousands of young families have moved in. For many older residents, however, this progress came with a worry: would the town's traditions disappear?",
          "Their fears were understandable. By 2020, only three basket makers were still working, and all of them were over seventy. The town's folk band, which had played at every summer fair for more than a century, had just six members left. Young people were busy with school, sports and screens, and few of them saw any reason to learn skills that seemed old-fashioned.",
          "Then a group of volunteers came up with an idea. Instead of asking teenagers to visit the museum, they brought the traditions to places where young people already spent their time. Basket makers ran free weekend workshops in the new shopping centre, and the folk band began performing short sets before football matches. The volunteers also posted videos of the craftspeople online, and these quickly attracted thousands of views.",
          "The results surprised everyone. More than two hundred students have now attended a workshop, and twelve of them sell their own baskets at the Saturday market. The band has fifteen new members, the youngest of whom is just eleven. \"It doesn't feel like history any more,\" says sixteen-year-old Grace Porter, who plays the fiddle. \"It feels like something that belongs to us.\" Harlow Bridge has shown that a growing town does not have to lose its heritage.",
        ],
      },
      items: [
        {
          q: "The word 'old-fashioned' in paragraph 2 is OPPOSITE in meaning to ______.",
          options: ["traditional", "modern", "useful", "difficult"],
          answer: 1,
          why: "'Old-fashioned' means belonging to the past and no longer popular, so its opposite is 'modern'. 'Traditional' is close in meaning, not opposite.",
        },
        {
          q: "The word 'these' in paragraph 3 refers to ______.",
          options: ["the football matches", "the craftspeople", "the weekend workshops", "the videos"],
          answer: 3,
          why: "'The volunteers also posted videos … and these quickly attracted thousands of views': things that get views online are the videos.",
        },
        {
          q: "The word 'heritage' in paragraph 4 is CLOSEST in meaning to ______.",
          options: ["traditions passed down from the past", "new technology", "a growing population", "modern buildings"],
          answer: 0,
          why: "'Heritage' means the customs, skills and culture a place passes down from earlier generations, here the baskets and the folk music.",
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "The folk band stopped playing at the summer fair in 2020.",
            "Grace Porter is the youngest member of the band.",
            "The volunteers shared videos of the craftspeople on the internet.",
            "All of the students who attended a workshop now sell baskets.",
          ],
          answer: 2,
          why: "The volunteers 'posted videos of the craftspeople online'. The band never stopped, the youngest member is eleven (Grace is sixteen), and only twelve students sell baskets.",
        },
        {
          q: "How did the volunteers bring the traditions to young people?",
          options: [
            "By making museum visits free for teenagers",
            "By holding workshops and performances where young people already went",
            "By asking schools to add basket weaving to their timetables",
            "By paying students to join the folk band",
          ],
          answer: 1,
          why: "Paragraph 3: they 'brought the traditions to places where young people already spent their time': workshops in the shopping centre and music before football matches.",
        },
        {
          q: "What is the passage mainly about?",
          options: [
            "Why young families are moving to Harlow Bridge",
            "The history of basket weaving in small towns",
            "How a growing town helped young people take up its old traditions",
            "The problems caused by new technology parks",
          ],
          answer: 2,
          why: "Every paragraph is about the town's traditions and how young people were brought back to them. The other options are small details or are not discussed.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 7–8: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "NO SWIMMING WHEN THE RED FLAG IS FLYING",
          options: [
            "You can swim only when there is a red flag.",
            "Swimming is not allowed while a red flag is up.",
            "Red flags are sold at this beach.",
            "You must fly a red flag before swimming.",
          ],
          answer: 1,
          why: "The sign bans swimming at the times when the red flag is flying. 'Only when there is a red flag' reverses the meaning: the flag is a warning of danger.",
        },
        {
          q: "MUSEUM: \"Photography is allowed, but flash may not be used.\"",
          options: [
            "Visitors are not allowed to take photos in the museum.",
            "You must use a flash when you take photos.",
            "Photos of the museum are on sale here.",
            "You may take photos as long as you do not use a flash.",
          ],
          answer: 3,
          why: "'Photography is allowed' means you may take photos; 'flash may not be used' adds one condition: no flash.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 9–10: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "\"Where did you buy your basket?\" the tourist asked me.",
          options: [
            "The tourist asked me where had I bought my basket.",
            "The tourist told me where I had bought her basket.",
            "The tourist asked me where I have bought my basket.",
            "The tourist asked me where I had bought my basket.",
          ],
          answer: 3,
          why: "A reported question keeps the question word, uses statement word order (where I had bought), moves the tense back (did buy → had bought) and changes 'your' to 'my'.",
        },
        {
          q: "We started using the new library app three months ago.",
          options: [
            "We have used the new library app for three months.",
            "We used the new library app three months.",
            "We haven't used the new library app for three months.",
            "We have used the new library app since three months.",
          ],
          answer: 0,
          why: "'Started … ago' becomes the present perfect with 'for' + a period of time. 'Since' needs a point in time, not 'three months', and 'haven't used' says the opposite.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 11–14: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "BOOK SWAP AT RIVERSIDE HIGH SCHOOL LIBRARY",
        paras: [
          "Have you got books at home that you have already read? Bring them along and swap them for something new! The Book Swap will take place on Friday 21 March, (11) ______ 3.30 to 5 p.m.",
          "• Each student may bring up to five books in good condition.",
          "• For every book you bring, you will receive (12) ______ token that you can exchange for another book.",
          "• Please do not bring textbooks or magazines.",
          "Books that are not swapped will be (13) ______ to the children's hospital in Millbrook. If you would like to help on the day, please (14) ______ your name with Ms Harper in the library by Wednesday.",
        ],
      },
      items: [
        {
          q: "",
          options: ["since", "between", "from", "during"],
          answer: 2,
          why: "'From … to …' gives the start and the end of a period of time. 'Between' would need 'and' (between 3.30 and 5 p.m.), 'since' goes with the present perfect, and 'during' is followed by a noun.",
        },
        {
          q: "",
          options: ["a", "an", "the", "some"],
          answer: 0,
          why: "One token, mentioned for the first time, before a consonant sound: 'a token'. 'An' goes before a vowel sound, 'some' with plural or uncountable nouns, and 'the' would mean a token that we already know.",
        },
        {
          q: "",
          options: ["given up", "taken up", "put off", "donated"],
          answer: 3,
          why: "To 'donate' something to a hospital or charity is to give it free. The phrasal verbs have other meanings (stop, start a hobby, delay).",
        },
        {
          q: "",
          options: ["take", "leave", "keep", "make"],
          answer: 1,
          why: "'Leave your name with someone' means give your name to that person so they can contact you.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Question 15: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "Many families now spend their evenings in the same room but in different digital worlds. Parents answer work emails while children scroll through videos or play online games. ______ To change this, the Bennett family in Westfield keep a small basket by the front door, and every phone goes into it at seven o'clock.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "Online games are often designed by large international companies.",
            "Because of this, parents have stopped using their phones for work.",
            "As a result, family members are together but rarely talk to one another.",
            "However, most children prefer reading books to watching videos.",
          ],
          answer: 2,
          why: "'To change this' needs a problem just before it: the family is in one room but nobody is talking. The other sentences are off the topic or contradict the paragraph.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Question 16: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "Last spring, Olivia's parents suggested a 'tech-free Sunday' for the whole family.",
          "a. However, after a few weeks they started looking forward to the board games, long walks and big family lunch.",
          "b. Now it is the day of the week that everyone enjoys most.",
          "c. At first, Olivia and her brother complained that the day would be boring.",
        ],
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: ["c – a – b", "a – c – b", "c – b – a", "b – c – a"],
          answer: 0,
          why: "'At first' (c) reacts to the suggestion, 'However, after a few weeks' (a) shows the change, and 'Now' (b) gives the result today.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 17–22: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Gardens under the Sea",
        paras: [
          "Coral reefs cover less than one per cent of the ocean floor, but they are home to about a quarter of all sea creatures. Sadly, warmer water and pollution have (17) ______ many reefs to lose their colour and die. On the island of Kalani, a team of divers is trying to bring one reef back to life.",
          "The divers grow small pieces of coral on underwater 'trees' (18) ______ are made of plastic pipes. After six to nine months, when the pieces are big enough, they are (19) ______ planted on the damaged reef. The work is slow and physically (20) ______, but it is beginning to pay off. (21) ______ the project started only four years ago, fish have already returned to areas that were almost empty.",
          "Local schools also take part. Every month, students (22) ______ the divers on the beach to learn how to check the health of the reef and record what they find.",
        ],
      },
      items: [
        {
          q: "",
          options: ["caused", "made", "let", "had"],
          answer: 0,
          why: "'Cause someone/something to do' takes the to-infinitive. 'Make', 'let' and 'have' are followed by a bare infinitive, so 'made many reefs to lose' is wrong.",
        },
        {
          q: "",
          options: ["who", "whose", "which", "where"],
          answer: 2,
          why: "The relative pronoun for things ('trees') as the subject of the clause is 'which' (or 'that').",
        },
        {
          q: "",
          options: ["care", "careful", "carefulness", "carefully"],
          answer: 3,
          why: "An adverb is needed to describe the verb 'planted': carefully. 'Care' and 'carefulness' are nouns and 'careful' is an adjective, so they cannot describe an action.",
        },
        {
          q: "",
          options: ["comfortable", "demanding", "harmless", "possible"],
          answer: 1,
          why: "'Physically demanding' means it needs a lot of physical effort, which fits 'slow' and the contrast 'but it is beginning to pay off'.",
        },
        {
          q: "",
          options: ["Although", "Because", "Despite", "Unless"],
          answer: 0,
          why: "The two ideas contrast (only four years, yet fish are back), and a full clause follows, so 'Although'. 'Despite' needs a noun or -ing form.",
        },
        {
          q: "",
          options: ["meet up", "join in", "join", "take part"],
          answer: 2,
          why: "'Join someone' takes a direct object. 'Join in', 'take part' and 'meet up' need a preposition before 'the divers' (join in with, take part in, meet up with).",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 23–30: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "When my grandmother was young, she ______ folk songs while she worked in the fields.",
          options: ["used to sing", "is used to singing", "has sung", "uses to sing"],
          answer: 0,
          why: "'Used to + infinitive' describes a past habit that has stopped. 'Be used to + -ing' means be familiar with something, and 'uses to' is not a form.",
        },
        {
          q: "Our village's summer fair ______ every year since 1890.",
          options: ["is held", "has held", "has been held", "was holding"],
          answer: 2,
          why: "'Since 1890' needs the present perfect, and the fair does not hold itself, so we need the passive: has been held. 'Is held' does not go with 'since', and 'has held' is active.",
        },
        {
          q: "If my grandparents ______ closer, I would visit them every weekend.",
          options: ["live", "lived", "will live", "would live"],
          answer: 1,
          why: "Second conditional (an unreal present situation: they live far away): If + past simple, would + infinitive.",
        },
        {
          q: "I wish it ______ the weekend already. I'm so tired after this week.",
          options: ["is", "will be", "has been", "were"],
          answer: 3,
          why: "A wish about the present uses a past form, and with 'be' we can use 'were' for every person: I wish it were the weekend.",
        },
        {
          q: "The festival was a great ______: more than five thousand people came.",
          options: ["succeed", "successful", "successfully", "success"],
          answer: 3,
          why: "After 'a great' we need a noun: success. 'Succeed' is a verb, 'successful' an adjective and 'successfully' an adverb.",
        },
        {
          q: "At the workshop, the basket maker showed us ______ the long strips of willow.",
          options: ["how to weave", "how weaving", "what to weave", "to how weave"],
          answer: 0,
          why: "A question word + to-infinitive follows verbs like show, tell and know: how to weave. 'What to weave' does not fit because 'the strips' are already the object.",
        },
        {
          q: "Our teacher reminded us ______ our projects before Friday.",
          options: ["hand in", "handing in", "to hand in", "handed in"],
          answer: 2,
          why: "'Remind someone to do something' takes the to-infinitive. The pattern is the same as 'tell', 'ask' or 'advise someone to do something'.",
        },
        {
          q: "Leo: \"I'm sorry I forgot to bring your book back.\" – Mia: \"______\"",
          options: [
            "Yes, I'm sorry too.",
            "Never mind. You can give it to me tomorrow.",
            "It's my pleasure.",
            "Of course you did.",
          ],
          answer: 1,
          why: "'Never mind' is the natural way to accept an apology for something small. 'It's my pleasure' answers thanks, and 'Of course you did' sounds rude after an apology.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "Grace / be / the girl / whose / grandfather / teach / us / folk dancing / last summer.",
          options: [
            "Grace is the girl who grandfather taught us folk dancing last summer.",
            "Grace is the girl whose grandfather teaches us folk dancing last summer.",
            "Grace is the girl whose grandfather taught us folk dancing last summer.",
            "Grace was the girl whose grandfather has taught us folk dancing last summer.",
          ],
          answer: 2,
          why: "'Whose' shows possession (her grandfather), and 'last summer' needs the past simple: taught. 'Who' cannot stand before a noun to show possession, and the present perfect is not used with 'last summer'.",
        },
        {
          q: "If / it / rain / tomorrow, / we / hold / the concert / in / the school hall.",
          options: [
            "If it will rain tomorrow, we will hold the concert in the school hall.",
            "If it rains tomorrow, we will hold the concert in the school hall.",
            "If it rained tomorrow, we will hold the concert in the school hall.",
            "If it rains tomorrow, we would hold the concert on the school hall.",
          ],
          answer: 1,
          why: "First conditional: If + present simple, will + infinitive. We say 'in the school hall'. 'Will' does not go in this if-clause, and 'would' belongs to the second conditional.",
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
          options: ["^^c^^entury", "^^c^^raft", "^^c^^ulture", "^^c^^oral"],
          answer: 0,
          why: "'Century' has /s/ because the 'c' comes before 'e'; craft, culture and coral have /k/. The rule: c is /s/ before e, i and y, and /k/ before a, o, u and most consonants.",
        },
        {
          q: "",
          options: ["f^^oo^^d", "sch^^oo^^l", "m^^oo^^n", "b^^oo^^k"],
          answer: 3,
          why: "'Book' has the short vowel /ʊ/; food, school and moon have the long vowel /uː/. The spelling 'oo' is usually short before k: book, look, cook.",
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
          options: ["basket", "perform", "village", "market"],
          answer: 1,
          why: "'Perform' is stressed on the second syllable (per-FORM); basket, village and market are stressed on the first.",
        },
        {
          q: "",
          options: ["festival", "carefully", "tradition", "family"],
          answer: 2,
          why: "'Tradition' is stressed on the second syllable (-di-); the others on the first. Words ending in -tion always have the stress on the syllable just before the ending: tra-DI-tion.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 37–40: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "My First Month in Canada",
        paras: [
          "When Daniel Price arrived in Lakeview, Canada, as an exchange student from Edinburgh, the first thing he noticed was the cold. It was only October, (37) ______. His host family, the Morins, laughed and took him straight to a shop to buy a proper winter coat, a hat and a pair of thick gloves.",
          "School was the next surprise. Daniel had expected lessons to be very similar to those at home, but in fact (38) ______. Students often worked in groups, called some of their teachers by their first names and could choose subjects such as outdoor education and woodwork. Daniel chose woodwork and made a small table in his first week.",
          "The hardest part, however, was feeling homesick. During the second week, Daniel missed his family so much that he hardly spoke at dinner. Mrs Morin, (39) ______, suggested that he join the school's hiking club, and on his first trip he made two good friends, Chloe and Sam.",
          "By the end of the month, Daniel felt much more at home. He had tried ice skating, learnt a few words of French from his host family and even started to enjoy the cold mornings. In a message to his parents, he wrote that (40) ______.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "so he decided to go swimming in the lake every morning",
            "because the summer in Canada is very long",
            "and he had already been to Canada twice",
            "but the temperature had already fallen below zero at night",
          ],
          answer: 3,
          why: "'Only October, but…' sets up a surprise that explains the cold and the need for a winter coat.",
        },
        {
          q: "",
          options: [
            "they were quite different in several ways",
            "they were exactly the same as he had imagined",
            "being quite different from his old school",
            "which made him leave the school after a week",
          ],
          answer: 0,
          why: "'Expected … but in fact' needs a contrast, and the next sentence lists differences. 'Being' gives no finite verb, and 'which' has nothing to refer to.",
        },
        {
          q: "",
          options: [
            "who gave him extra homework to keep him busy",
            "noticing nothing unusual about him",
            "who noticed that something was wrong",
            "that she had met Chloe and Sam before",
          ],
          answer: 2,
          why: "Between commas we need a non-defining clause with 'who', and she must have seen he was unhappy to suggest the club. 'That' cannot start a clause between commas, and he meets Chloe and Sam only later.",
        },
        {
          q: "",
          options: [
            "he still wished he had never left Edinburgh",
            "he could hardly believe it had only been four weeks",
            "to stay in Canada for another year",
            "making friends at school had been impossible",
          ],
          answer: 1,
          why: "'He wrote that' needs a clause, and the paragraph is about feeling at home. 'To stay' is not a clause, and A and D contradict the story.",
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
  vnTip: "Phân bổ thời gian: khoảng 15 phút cho bài đọc hiểu (câu 1–6) và bài điền từ (câu 17–22), 10 phút cho đoạn văn điền mệnh đề (câu 37–40), phần còn lại làm nhanh. Câu nào chưa chắc thì đánh dấu, làm tiếp rồi quay lại; đừng để trống ô nào trên phiếu trả lời.",
};
