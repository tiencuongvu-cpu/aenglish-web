import type { CourseCheck } from "../types";

/** Grade 10 Entrance English, mock exam 16: a full 40-question paper in the order and question types of the 2026 Hà Nội paper. All texts and questions are original. */
export const G9_M16: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M16",
  title: "Mock exam 16",
  covers: "The whole paper",
  minutes: 60,
  intro: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes, in the order of the 2026 paper. Its texts are about exam stress, a charity concert, a very old tree, bamboo and a young cook who learned from his failures.",
  exercises: [
    {
      kind: "choice",
      title: "Questions 1–6: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "When Your Body Sounds the Alarm",
        paras: [
          "Your hands are wet, your heart is beating fast, and you have read the same question three times. Almost every student knows this feeling. It is called stress, and it is much older than exams. Thousands of years ago, it helped people to run away from dangerous animals. The trouble is that your body reacts to a maths test as if it were a lion.",
          "A little stress is not harmful. It can make you more alert and give you the energy to revise. It becomes a problem when it lasts for weeks. Then you may sleep badly, get angry easily or stop enjoying the things that you usually love. Some students try to solve this by working even longer hours, but tired brains learn slowly.",
          "Doctors often give a simple piece of advice: move. In a study of two thousand teenagers, those who were active for thirty minutes a day reported far fewer signs of stress. It did not seem to matter what they did. Dancing in the bedroom worked as well as football. Exercise uses up the energy that stress produces, and it also improves sleep.",
          "Another useful habit is talking. A worry often shrinks when you say it aloud to a friend, a parent or a teacher. Breathing slowly for one minute before you open the exam paper can help, too. None of these methods will answer the questions for you. But they can persuade your body that there is no lion in the room, so that your mind is free to do its work."
        ]
      },
      items: [
        {
          q: "The word 'harmful' in paragraph 2 is OPPOSITE in meaning to ______.",
          options: [
            "dangerous",
            "painful",
            "harmless",
            "common"
          ],
          answer: 2,
          why: "'Harmful' means causing damage; with the ending -less it becomes the opposite, 'harmless'. 'Dangerous' is close to 'harmful' in meaning."
        },
        {
          q: "The word 'It' in 'It becomes a problem' (paragraph 2) refers to ______.",
          options: [
            "the energy",
            "a maths test",
            "a lion",
            "stress"
          ],
          answer: 3,
          why: "The paragraph is about stress: 'A little stress is not harmful. It can make you … It becomes a problem when it lasts for weeks.' All these pronouns mean the same thing."
        },
        {
          q: "The word 'shrinks' in paragraph 4 is CLOSEST in meaning to ______.",
          options: [
            "becomes louder",
            "becomes smaller",
            "starts again",
            "stays longer"
          ],
          answer: 1,
          why: "Talking is called a 'useful habit', so a worry must get better when you say it aloud: it becomes smaller."
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "All stress is bad for students.",
            "Students should study longer when they feel stressed.",
            "Football works much better than dancing against stress.",
            "Different kinds of exercise can help to reduce stress."
          ],
          answer: 3,
          why: "Paragraph 3: 'It did not seem to matter what they did. Dancing … worked as well as football.' A little stress can even help, and working longer makes the brain tired."
        },
        {
          q: "Why does the writer mention a lion?",
          options: [
            "to show that the body treats an exam like a real danger",
            "to explain why some students are afraid of animals",
            "to prove that life was easier thousands of years ago",
            "to describe what may happen in an exam room"
          ],
          answer: 0,
          why: "Paragraph 1 says stress once helped people to escape from animals, and today the body reacts to a test 'as if it were a lion'. The lion is a picture of danger, not a real animal."
        },
        {
          q: "What would be the best title for the passage?",
          options: [
            "How to Answer Difficult Maths Questions",
            "Dangerous Animals of the Past",
            "Understanding Stress and Keeping It Small",
            "Why Teenagers Do Not Like Football"
          ],
          answer: 2,
          why: "The text explains what stress is, when it becomes a problem and how to reduce it. Maths, animals and football are only examples."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 7–8: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "SIGN AT A STATION: \"Mind the gap between the train and the platform.\"",
          options: [
            "Do not stand near the train doors.",
            "Wait here because there is no train.",
            "Put your bags between the train and the platform.",
            "Be careful when you step on or off the train."
          ],
          answer: 3,
          why: "'Mind' means be careful of. There is a space where you could put your foot by accident, so take care as you get on or off."
        },
        {
          q: "NOTICE: \"The swimming pool will reopen on 1 June.\"",
          options: [
            "You cannot use the pool until 1 June.",
            "The pool is open for the last time on 1 June.",
            "The pool will be closed from 1 June.",
            "A second pool will be built on 1 June."
          ],
          answer: 0,
          why: "'Reopen' means open again, so the pool is closed now and can be used from that day."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 9–10: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "I prefer walking to taking the bus.",
          options: [
            "I like taking the bus more than walking.",
            "I don't like walking or taking the bus.",
            "I like walking more than taking the bus.",
            "I like walking as much as taking the bus."
          ],
          answer: 2,
          why: "'Prefer A to B' = like A more than B. So walking is the favourite."
        },
        {
          q: "Because of the heavy rain, we couldn't go camping.",
          options: [
            "It rained heavily, so we couldn't go camping.",
            "Although it rained heavily, we went camping.",
            "It rained heavily because we couldn't go camping.",
            "If it rains heavily, we can't go camping."
          ],
          answer: 0,
          why: "'Because of + noun' gives the reason, and 'so + clause' gives the result. The sentence is about one past event, not a general condition."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 11–14: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "MUSIC FOR CLEAN WATER",
        paras: [
          "Come and enjoy an evening of live music at Parkside School (11) ______ Saturday 8 November at 7 p.m.",
          "Three student bands and the teachers' choir will (12) ______ songs from five countries.",
          "Tickets cost £4 and can be (13) ______ from the school office. Children under six do not need a ticket.",
          "All the money will be used to build a well in a village (14) ______ people have no clean water."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "in",
            "at",
            "for",
            "on"
          ],
          answer: 3,
          why: "We use 'on' with days and dates."
        },
        {
          q: "",
          options: [
            "perform",
            "act",
            "play with",
            "do"
          ],
          answer: 0,
          why: "Bands and choirs 'perform songs'. People act in plays, and 'play with' is used for toys."
        },
        {
          q: "",
          options: [
            "buy",
            "buying",
            "to buy",
            "bought"
          ],
          answer: 3,
          why: "After the modal 'can' the passive is 'be + past participle'. People buy the tickets."
        },
        {
          q: "",
          options: [
            "where",
            "which",
            "who",
            "that"
          ],
          answer: 0,
          why: "'Where' = in that village. The clause after the gap already has a subject (people) and an object (no clean water), so 'which' or 'that' has no place."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 15: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "The great oak in Mill Square is more than four hundred years old. ______ When the council wanted to cut it down to build a car park, over a thousand people signed a letter to save it."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "Oak is often used to make strong furniture and floors.",
            "There are not enough car parks in the centre of most towns.",
            "Generations of children have climbed it, and countless couples have met under it.",
            "Young trees need more water than old ones in dry summers."
          ],
          answer: 2,
          why: "The next sentence shows how much people care about the tree. The gap must explain why: it is part of everyone's memories. 'It' in the missing sentence refers to the great oak."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 16: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "Last Sunday, our family decided to spend a whole day without screens.",
          "a. By the afternoon, however, we were laughing over a board game that we had forgotten we owned.",
          "b. We have agreed to do the same on the first Sunday of each month.",
          "c. In the morning, everybody was bored and my brother kept looking for his tablet."
        ]
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: [
            "a – c – b",
            "b – c – a",
            "c – a – b",
            "c – b – a"
          ],
          answer: 2,
          why: "The time words give the order: 'In the morning' (c), 'By the afternoon, however' (a). The decision about the future (b) comes after the good experience."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 17–22: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "The Grass That Builds Houses",
        paras: [
          "Bamboo looks like a tree, but it is actually a kind of grass. It is also one of the (17) ______ plants in the world: some types can grow almost a metre in a single day. When it is cut, it grows back from the same roots, so there is no need (18) ______ it again.",
          "People have used bamboo for thousands of years. (19) ______ it is light, it is extremely strong, and whole bridges have been made of it. You can also find it in chairs, bicycles and even clothes. Young bamboo can be (20) ______, although it must be cooked first.",
          "Today, builders are becoming interested (21) ______ it again. Producing steel and concrete creates a lot of pollution, while bamboo cleans the air as it grows. It must be protected from water and insects, but if this is done well, a bamboo house can (22) ______ for more than fifty years."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "fast-growing",
            "fastest-growing",
            "faster-growing",
            "most fast-growing"
          ],
          answer: 1,
          why: "'One of the + superlative + plural noun'. The superlative of 'fast' is 'fastest', not 'most fast'."
        },
        {
          q: "",
          options: [
            "planting",
            "to plant",
            "plant",
            "planted"
          ],
          answer: 1,
          why: "'There is no need' is followed by a to-infinitive."
        },
        {
          q: "",
          options: [
            "Although",
            "Because",
            "If",
            "Despite"
          ],
          answer: 0,
          why: "'Light' and 'extremely strong' are a surprising contrast, so 'Although' + clause. 'Despite' must be followed by a noun or -ing form."
        },
        {
          q: "",
          options: [
            "ate",
            "eaten",
            "eat",
            "eating"
          ],
          answer: 1,
          why: "Passive after a modal: can be + past participle. The past participle of 'eat' is 'eaten'."
        },
        {
          q: "",
          options: [
            "on",
            "in",
            "with",
            "about"
          ],
          answer: 1,
          why: "'Interested in something' is a fixed combination."
        },
        {
          q: "",
          options: [
            "last",
            "lasts",
            "keep",
            "spend"
          ],
          answer: 0,
          why: "'Last for fifty years' means continue to exist. After 'can' we use the base form, and 'keep' and 'spend' need an object here."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 23–30: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "Emma is ______ than her older sister.",
          options: [
            "much taller",
            "more taller",
            "very taller",
            "as taller"
          ],
          answer: 0,
          why: "'Much' makes a comparative stronger. 'More taller' is a double comparative, and 'very' is not used before comparatives."
        },
        {
          q: "They were watching TV when the lights ______.",
          options: [
            "were going out",
            "went out",
            "go out",
            "had gone out"
          ],
          answer: 1,
          why: "A long action (were watching) is interrupted by a short one in the past simple: went out (stopped shining)."
        },
        {
          q: "The teacher made us ______ the exercise again.",
          options: [
            "to do",
            "doing",
            "did",
            "do"
          ],
          answer: 3,
          why: "make + person + verb without 'to'."
        },
        {
          q: "Could you give me some ______ about universities in Canada?",
          options: [
            "an information",
            "informations",
            "information",
            "informing"
          ],
          answer: 2,
          why: "'Information' is uncountable: it has no plural form and takes no 'an'."
        },
        {
          q: "That's the hotel ______ we stayed last summer.",
          options: [
            "which",
            "when",
            "where",
            "who"
          ],
          answer: 2,
          why: "We stayed in the hotel, so 'where' (= in which). 'Which' alone would need 'in': the hotel which we stayed in."
        },
        {
          q: "You've already finished your homework, ______?",
          options: [
            "have you",
            "didn't you",
            "don't you",
            "haven't you"
          ],
          answer: 3,
          why: "A positive sentence has a negative question tag with the same auxiliary: You have … haven't you?"
        },
        {
          q: "Our plan fell ______ because nobody had enough time.",
          options: [
            "through",
            "off",
            "over",
            "down on"
          ],
          answer: 0,
          why: "When a plan 'falls through', it fails to happen. 'Fall off' and 'fall over' are about people or things that drop."
        },
        {
          q: "Kate: \"I think all students should learn to cook.\" – Will: \"______\"",
          options: [
            "I couldn't cook more. I'm full.",
            "Yes, please. I'm hungry.",
            "I couldn't agree more. It's a useful skill.",
            "Me neither. I can't cook."
          ],
          answer: 2,
          why: "Kate gives an opinion. 'I couldn't agree more' means 'I agree completely'. 'Me neither' is used to agree with a negative sentence."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "She / be / such / good swimmer / that / she / win / every race.",
          options: [
            "She is such good swimmer that she wins every race.",
            "She is so a good swimmer that she wins every race.",
            "She is such a good swimmer that she wins every race.",
            "She is such a good swimmer so she wins every race that."
          ],
          answer: 2,
          why: "such + a/an + adjective + singular noun + that …. 'So' is used before an adjective without a noun."
        },
        {
          q: "I / would like / thank / everybody / help / me / with / project.",
          options: [
            "I would like thank everybody who helped me with my project.",
            "I would like to thank everybody who helped me with my project.",
            "I would like to thank everybody helped me with my project.",
            "I would like to thank to everybody who helped me with my project."
          ],
          answer: 1,
          why: "'Would like' + to-infinitive; 'thank' + person without 'to'; and 'who' is needed to join 'helped me' to 'everybody'."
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
            "^^s^^ummer",
            "^^s^^ugar",
            "^^s^^ister",
            "^^s^^eason"
          ],
          answer: 1,
          why: "In 'sugar', s is /ʃ/; in 'summer', 'sister' and 'season' the first s is /s/."
        },
        {
          q: "",
          options: [
            "f^^ar^^m",
            "st^^ar^^t",
            "p^^ar^^k",
            "w^^ar^^m"
          ],
          answer: 3,
          why: "'Warm' has /ɔː/; 'farm', 'start' and 'park' have /ɑː/."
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
            "follow",
            "carry",
            "begin",
            "practise"
          ],
          answer: 2,
          why: "be-GIN has the stress on the second syllable; FOL-low, CAR-ry and PRAC-tise have it on the first."
        },
        {
          q: "",
          options: [
            "computer",
            "tomorrow",
            "banana",
            "musical"
          ],
          answer: 3,
          why: "MU-si-cal has the stress on the first syllable; com-PU-ter, to-MOR-row and ba-NA-na have it on the second."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 37–40: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "The Boy Who Burned the Soup",
        paras: [
          "At the age of thirteen, Marco opened a restaurant in his parents' garage. It had two tables, and it was open only on Saturdays. On the first evening, the soup burned, the pasta stuck together, and (37) ______. His first guests, an elderly couple from next door, ate everything politely and asked for a glass of water.",
          "Marco was so ashamed that he wanted to close at once. His mother told him to write down everything (38) ______. The list filled two pages. Every Saturday he tried to correct one thing on it, and by the winter it was down to three lines.",
          "News of the tiny restaurant spread. A food writer came without telling anyone who she was. She described the fish as simple and perfect, and (39) ______. The next morning, the telephone did not stop ringing, and the family had to park their car in the street for good.",
          "Marco is now nineteen and works in a famous kitchen in the capital. He starts at seven in the morning and often peels onions for hours. He does not mind. On the wall above his bed hangs the old list, (40) ______. 'People frame their certificates,' he laughs. 'I framed my mistakes. They taught me more.'"
        ]
      },
      items: [
        {
          q: "",
          options: [
            "he dropped the dessert on the floor",
            "dropping the dessert on the floor",
            "the dessert was the best of all",
            "he dropping the dessert on the floor"
          ],
          answer: 0,
          why: "The list of disasters needs a third clause with a subject and a past verb. A perfect dessert would not fit in a list of things that went wrong."
        },
        {
          q: "",
          options: [
            "who had gone wrong",
            "what had gone wrong",
            "had gone wrong",
            "that had gone wrong"
          ],
          answer: 3,
          why: "'Everything' is followed by a relative clause with 'that'. 'What' cannot follow 'everything', and without 'that' the clause has no subject."
        },
        {
          q: "",
          options: [
            "told her readers never to go there",
            "promised her readers that they would not find better",
            "promising her readers that they would not find better",
            "she was a famous writer promised better"
          ],
          answer: 1,
          why: "'She described … and promised …': two past verbs with the same subject. The phone kept ringing the next day, so the article was very positive."
        },
        {
          q: "",
          options: [
            "it still has burn marks on it",
            "which still has burn marks on it",
            "who still has burn marks on it",
            "that still has burn marks on it"
          ],
          answer: 1,
          why: "After a comma, extra information about a thing begins with 'which'. 'That' is not used after a comma, and 'it still has …' would join two sentences with only a comma."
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
  vnTip: "Khi không chắc đáp án, hãy loại trừ: gạch những lựa chọn sai ngữ pháp trước, rồi những lựa chọn sai nghĩa. Không bỏ trống câu nào vì câu sai không bị trừ điểm."
};
