import type { CourseCheck } from "../types";

/** Grade 10 Entrance English, mock exam 18: a full 40-question paper in the order and question types of the 2026 Hà Nội paper. All texts and questions are original. */
export const G9_M18: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M18",
  title: "Mock exam 18",
  covers: "The whole paper",
  minutes: 60,
  intro: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes, in the order of the 2026 paper. Its texts are about spotting false news, a swimming pool timetable, a lost letter, art in underground stations and a boy who watches penguins online. This paper is a little harder than the real one.",
  exercises: [
    {
      kind: "choice",
      title: "Questions 1–6: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "True, False or Just Loud?",
        paras: [
          "A few years ago, a photo of a shark swimming along a flooded street was shared more than a million times in two days. The street was real, and so was the flood. The shark, however, had been added on a computer. It was not even a new joke: the same shark had already 'visited' five other cities.",
          "Why do clever people believe such stories? Psychologists say that the answer lies in our feelings rather than in our intelligence. News that makes us angry, afraid or amazed encourages us to react at once, and sharing takes only a second. Besides, we trust our friends. If a message comes from a cousin, we seldom ask where the cousin found it.",
          "At Brennan High School, students spend one lesson a week learning how to slow down. First, they ask who published the story and whether that person could be wrong or could earn money from it. Next, they search for the same news in other places, since a real shark in a real street would interest every newspaper. Finally, they check the date, because old pictures often return with new headlines.",
          "The results have been encouraging. In a test at the end of the year, the students recognised false stories twice as often as before. Their teacher, Ms Adler, was even more delighted by something else. Several parents complained, half seriously, that their children had begun to question everything that was said at dinner. 'I don't want them to believe nothing,' she explains. 'I want them to have good reasons for what they believe.'"
        ]
      },
      items: [
        {
          q: "The word 'seldom' in paragraph 2 is OPPOSITE in meaning to ______.",
          options: [
            "rarely",
            "never",
            "politely",
            "often"
          ],
          answer: 3,
          why: "'Seldom' means not often, so its opposite is 'often'. 'Rarely' means the same as 'seldom'."
        },
        {
          q: "The word 'it' in 'could earn money from it' (paragraph 3) refers to ______.",
          options: [
            "the lesson",
            "the story",
            "the newspaper",
            "the date"
          ],
          answer: 1,
          why: "Students ask who published the story and if that person 'could earn money from it', that is, from the story."
        },
        {
          q: "The word 'encouraging' in paragraph 4 is CLOSEST in meaning to ______.",
          options: [
            "promising",
            "disappointing",
            "surprising",
            "confusing"
          ],
          answer: 0,
          why: "The next sentence says the students recognised false stories twice as often, so the results give hope: 'promising'. 'Disappointing' is the opposite."
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "The flood in the photo did not really happen.",
            "Only people who are not clever believe false stories.",
            "The picture of the shark had been used in other places before.",
            "The students' parents asked the school to stop the lessons."
          ],
          answer: 2,
          why: "Paragraph 1: 'the same shark had already \"visited\" five other cities'. The flood was real, paragraph 2 speaks of 'clever people', and the parents complained only 'half seriously'."
        },
        {
          q: "According to the passage, why do people share false news so quickly?",
          options: [
            "They earn money each time they share something.",
            "They want to play a joke on their friends.",
            "Strong feelings make them act before they think.",
            "They have checked the story in several newspapers."
          ],
          answer: 2,
          why: "Paragraph 2: news that makes us 'angry, afraid or amazed encourages us to react at once'. Earning money is about the person who published the story, not the people who share it."
        },
        {
          q: "What would be the best title for the passage?",
          options: [
            "Learning to Question What We See Online",
            "The Shark That Visited Six Cities",
            "How to Edit Photos on a Computer",
            "Why Families Should Talk at Dinner"
          ],
          answer: 0,
          why: "The passage explains why people believe false stories and how students learn to check them. The shark and the dinner conversations are only examples."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 7–8: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "NOTICE: \"Tickets bought online cannot be exchanged or returned.\"",
          options: [
            "You can return an online ticket only at the ticket office.",
            "You cannot change your mind after buying a ticket online.",
            "Tickets must be bought online.",
            "Online tickets can be exchanged but not returned."
          ],
          answer: 1,
          why: "Both actions are impossible: you cannot get another ticket for it, and you cannot give it back for money."
        },
        {
          q: "SIGN: \"Beware of falling rocks.\"",
          options: [
            "Watch out: stones may come down here.",
            "Do not throw stones here.",
            "The rocks here have already been removed.",
            "You may climb the rocks carefully."
          ],
          answer: 0,
          why: "'Beware of' warns people about a danger. It is not an order about throwing or climbing."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 9–10: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "I didn't bring a map, so we got lost.",
          options: [
            "If I brought a map, we wouldn't get lost.",
            "If I had brought a map, we wouldn't have got lost.",
            "If I had brought a map, we would have got lost.",
            "If I hadn't brought a map, we wouldn't have got lost."
          ],
          answer: 1,
          why: "Both facts are in the past, so we use the third conditional and change positive into negative and negative into positive."
        },
        {
          q: "\"Why don't we share the cost?\" said Mark.",
          options: [
            "Mark suggested sharing the cost.",
            "Mark suggested to share the cost.",
            "Mark asked why we didn't share the cost.",
            "Mark refused to share the cost."
          ],
          answer: 0,
          why: "'Why don't we …?' is a suggestion, not a question about a reason. 'Suggest' is followed by an -ing form."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 11–14: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "SUMMER TIMETABLE AT OAKLEY POOL",
        paras: [
          "From 1 June, the pool will stay open (11) ______ 9 p.m. every evening except Monday.",
          "Families can use the small pool all day. The large pool is (12) ______ for swimming clubs between 5 and 7 p.m.",
          "Would you like to improve your swimming? Lessons are given by (13) ______ teachers in groups of six.",
          "Please take a shower before you swim, and (14) ______ sure you have a coin for your locker."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "by",
            "to",
            "since",
            "until"
          ],
          answer: 3,
          why: "'Until 9 p.m.' means that it continues to be open up to that time. 'By' means not later than and is used for one finished action."
        },
        {
          q: "",
          options: [
            "deserved",
            "served",
            "reserved",
            "preserved"
          ],
          answer: 2,
          why: "'Reserved for' means kept for the use of certain people. 'Preserve' means protect from damage, and 'deserve' means be good enough to receive something."
        },
        {
          q: "",
          options: [
            "quality",
            "qualified",
            "qualification",
            "qualify"
          ],
          answer: 1,
          why: "We need an adjective before 'teachers': people with the right training. The other words are two nouns and a verb."
        },
        {
          q: "",
          options: [
            "do",
            "take",
            "make",
            "give"
          ],
          answer: 2,
          why: "'Make sure' is a fixed phrase: check that something is true. The other verbs do not go with 'sure'."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 15: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "______ It had fallen behind a shelf in the sorting office in 1973, and workers found it only when the building was repaired. The card said, 'See you on Saturday!' Mr Dale, now seventy-eight, laughed until he cried."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "The price of sending a letter has risen several times in recent years.",
            "Last month, George Dale received a birthday card that was posted fifty-four years ago.",
            "George Dale worked in a sorting office for most of his life.",
            "It is a good idea to send a birthday card a few days early."
          ],
          answer: 1,
          why: "'It had fallen behind a shelf … in 1973' needs a noun that can be lost in a post office: the card. 'Mr Dale' and 'The card' later confirm this."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 16: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "When the lights went out, everyone in the lift became quiet.",
          "a. Forty minutes later, when the doors finally opened, nobody was in a hurry to leave.",
          "b. Then a woman with a violin case asked if anybody would like some music.",
          "c. She played one song after another, and people began to sing along."
        ]
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: [
            "b – a – c",
            "c – b – a",
            "b – c – a",
            "a – c – b"
          ],
          answer: 2,
          why: "The woman is introduced in (b), so 'She played' (c) must follow. The doors open at the end (a), and people do not want to go because they are enjoying themselves."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 17–22: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "A Museum Under the Ground",
        paras: [
          "Every day, more than a million people walk through one of the world's longest art galleries, and most of them are on their way (17) ______ work. In Stockholm, more than ninety of the hundred underground stations have been decorated by artists. The walls of some stations have been left as rough rock and painted bright blue or red, so passengers feel as if they (18) ______ inside a cave.",
          "The idea was born in the 1950s, when artists argued that beautiful things (19) ______ belong only to people who could pay for a museum ticket. At first, not everyone agreed. Some politicians complained that the money (20) ______ on faster trains instead.",
          "Today, few people would want to lose the paintings. Visitors come from abroad (21) ______ to see them, and researchers have noticed that the decorated stations are damaged less often than plain ones. (22) ______, a wall that somebody has cared for is a wall that others respect."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "for",
            "at",
            "in",
            "to"
          ],
          answer: 3,
          why: "'On your way to a place': on their way to work."
        },
        {
          q: "",
          options: [
            "are being",
            "will be",
            "were",
            "had"
          ],
          answer: 2,
          why: "After 'as if' we use the past form for something that is not real: they are not inside a cave, but it feels like that."
        },
        {
          q: "",
          options: [
            "must not have",
            "should not",
            "would rather",
            "did not use"
          ],
          answer: 1,
          why: "The artists gave an opinion about what is right: beautiful things should not belong only to rich people. The other forms do not fit before 'belong'."
        },
        {
          q: "",
          options: [
            "should have been spent",
            "should have spent",
            "should spend",
            "has been spending"
          ],
          answer: 0,
          why: "Somebody spends money, so the passive is needed, and it is a criticism of the past: should have been + past participle."
        },
        {
          q: "",
          options: [
            "special",
            "specially for",
            "especially",
            "especial"
          ],
          answer: 2,
          why: "An adverb is needed: they come mainly for this reason. 'Specially for' cannot be followed by 'to see'."
        },
        {
          q: "",
          options: [
            "In contrast",
            "It seems that",
            "Despite this",
            "For this purpose"
          ],
          answer: 1,
          why: "The writer draws a conclusion from the facts. 'In contrast' and 'Despite this' would need an opposite idea."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 23–30: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "The new bridge, ______ cost ten million pounds, will be opened by the mayor.",
          options: [
            "that",
            "who",
            "which",
            "what"
          ],
          answer: 2,
          why: "Extra information between commas about a thing begins with 'which'. 'That' is not used after a comma."
        },
        {
          q: "He denied ______ the window.",
          options: [
            "to break",
            "break",
            "breaking",
            "to have broken it"
          ],
          answer: 2,
          why: "'Deny' (say that you did not do something) is followed by an -ing form."
        },
        {
          q: "You can borrow my camera ______ you promise to be careful.",
          options: [
            "as long as",
            "as soon as",
            "as well as",
            "as far as"
          ],
          answer: 0,
          why: "'As long as' gives a condition, like 'if'. 'As soon as' is about time, and 'as well as' means 'and also'."
        },
        {
          q: "It's high time we ______ home. It's getting dark.",
          options: [
            "go",
            "going",
            "have gone",
            "went"
          ],
          answer: 3,
          why: "'It's (high) time' + subject + past simple means that something should happen now."
        },
        {
          q: "The scientist's explanation was so ______ that even small children understood it.",
          options: [
            "clearly",
            "clear",
            "clarity",
            "unclear"
          ],
          answer: 1,
          why: "After 'was so' we need an adjective with a positive meaning, because everyone understood. 'Clearly' is an adverb."
        },
        {
          q: "They ______ dinner when the guests arrived an hour early.",
          options: [
            "have still cooked",
            "still cook",
            "were still cooking",
            "had still been cooked"
          ],
          answer: 2,
          why: "The cooking was in progress when something else happened: past continuous."
        },
        {
          q: "I didn't mean to hurt you. Please don't take it ______.",
          options: [
            "personal",
            "personality",
            "in person",
            "personally"
          ],
          answer: 3,
          why: "'Take something personally' means feel that it is meant against you. 'In person' means by being there yourself."
        },
        {
          q: "Ivy: \"I've been learning to skate, but I keep falling.\" – Jay: \"______\"",
          options: [
            "Keep trying. You'll get better.",
            "Keep falling. It's great.",
            "Same to you. Have fun.",
            "You should keep it a secret."
          ],
          answer: 0,
          why: "Ivy has difficulties, so a friend encourages her. 'Same to you' answers a wish such as 'Have a nice weekend'."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "Despite / feel / nervous / she / give / excellent / presentation.",
          options: [
            "Despite she felt nervous, she gave an excellent presentation.",
            "Despite feeling nervous, but she gave an excellent presentation.",
            "Despite of feeling nervous, she gave an excellent presentation.",
            "Despite feeling nervous, she gave an excellent presentation."
          ],
          answer: 3,
          why: "'Despite' + noun or -ing form. It is not followed by a clause or by 'of', and we do not add 'but'."
        },
        {
          q: "This / be / most difficult / exam / I / ever / take.",
          options: [
            "This is the most difficult exam I have ever took.",
            "This is most difficult exam I have ever taken.",
            "This is the most difficult exam I ever take.",
            "This is the most difficult exam I have ever taken."
          ],
          answer: 3,
          why: "the + superlative + noun + present perfect with 'ever'. The past participle of 'take' is 'taken'."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 33–34: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        {
          q: "",
          options: [
            "b^^u^^sy",
            "m^^u^^st",
            "l^^u^^nch",
            "h^^u^^ngry"
          ],
          answer: 0,
          why: "In 'busy', the letter u is /ɪ/; in 'must', 'lunch' and 'hungry' it is /ʌ/."
        },
        {
          q: "",
          options: [
            "^^c^^ulture",
            "^^c^^orner",
            "^^c^^andle",
            "^^c^^ertain"
          ],
          answer: 3,
          why: "Before e, the letter c is /s/: certain. Before u, o and a it is /k/."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 35–36: Word stress",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        {
          q: "",
          options: [
            "device",
            "planet",
            "system",
            "message"
          ],
          answer: 0,
          why: "de-VICE has the stress on the second syllable; PLAN-et, SYS-tem and MES-sage have it on the first."
        },
        {
          q: "",
          options: [
            "technology",
            "scientific",
            "community",
            "activity"
          ],
          answer: 1,
          why: "sci-en-TIF-ic has the stress on the third syllable, just before -ic; tech-NOL-o-gy, com-MU-ni-ty and ac-TIV-i-ty have it on the second."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 37–40: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "Watching Penguins from Bed",
        paras: [
          "At the age of eleven, Callum knew more about penguins than most adults, although he had never seen a live one. He had a serious illness, and for almost a year he was (37) ______. One afternoon, a nurse showed him a website where scientists had put half a million photographs taken by cameras in Antarctica.",
          "The scientists had a problem. The cameras took a picture every hour, and there were far (38) ______. They had therefore asked the public for help. All a volunteer had to do was look at a photo and click on every adult, chick and egg.",
          "Callum began with ten pictures a day. Soon he was doing three hundred. He learned to recognise a chick hidden under its parent, and he noticed something (39) ______: at one place, the eggs were appearing almost two weeks earlier than in the older photos. He wrote a short message to the research team, expecting no reply.",
          "The answer came from Dr Lindqvist, who leads the project. She told him that he was right, and that the early eggs were an important sign of warmer springs. When the results were published, Callum's name was on the list of people who had helped. He is healthy now and plans to study biology. 'I couldn't leave my room,' he says, 'but (40) ______.'"
        ]
      },
      items: [
        {
          q: "",
          options: [
            "weak enough to go to school",
            "so weak to go to school",
            "too weak going to school",
            "too weak to go to school"
          ],
          answer: 3,
          why: "too + adjective + to-infinitive shows that he could not go. 'Weak enough to go' does not make sense, and 'so weak' needs 'that'."
        },
        {
          q: "",
          options: [
            "too many for a small team to count",
            "too much for a small team to count",
            "so many for a small team counting",
            "enough for a small team to count"
          ],
          answer: 0,
          why: "'Pictures' is countable: 'far too many'. The next sentence says that they asked for help 'therefore', so the number was a problem."
        },
        {
          q: "",
          options: [
            "who nobody else had seen",
            "that nobody else had seen",
            "that everybody had already seen",
            "nobody else had seen it"
          ],
          answer: 1,
          why: "'Something' is followed by 'that', and the pronoun 'it' is not repeated. His discovery was new and important, so nobody had seen it before."
        },
        {
          q: "",
          options: [
            "I have never been interested in animals",
            "travelling to the end of the world every day",
            "because I was in hospital for almost a year",
            "I travelled to the end of the world every day"
          ],
          answer: 3,
          why: "'But' contrasts the small room with the great distance that he 'travelled' through the photos. We need a full clause with a subject and a verb."
        }
      ]
    }
  ],
  speaking: [],
  writing: {
    prompt: "",
    target: "",
    model: ""
  },
  vnTip: "Bài đọc có câu hỏi về lý do (Why): tìm các tín hiệu because, so, as, in order to, hoặc câu đứng ngay trước và sau sự việc. Đáp án thường diễn đạt lại bằng từ khác, không chép nguyên văn."
};
