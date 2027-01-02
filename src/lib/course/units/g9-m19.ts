import type { CourseCheck } from "../types";

/** Grade 10 Entrance English, mock exam 19: a full 40-question paper in the order and question types of the 2026 Hà Nội paper. All texts and questions are original. */
export const G9_M19: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M19",
  title: "Mock exam 19",
  covers: "The whole paper",
  minutes: 60,
  intro: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes, in the order of the 2026 paper. Its texts are about a city where everything is close, a student council election, a lift, natural colours and a deaf drummer. This paper is a little harder than the real one.",
  exercises: [
    {
      kind: "choice",
      title: "Questions 1–6: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "Fifteen Minutes from Everything",
        paras: [
          "Sofia Marin used to spend three hours a day in her car. She drove to work, drove her son to school and drove to a shopping centre outside the city. Two years ago she sold the car, and she says that she does not miss it. Nothing she needs is more than a quarter of an hour away on foot or by bicycle.",
          "Her neighbourhood was one of the first to become part of what planners call a '15-minute city'. The idea is not really new, because most towns were like this before cars became common. During the last century, however, cities were divided into separate areas for living, working and shopping, and people were forced to travel between them.",
          "To bring these areas together again, Sofia's city did not knock everything down. Instead, it found new uses for what was already there. A school playground opens to the public at weekends. An empty bank has become a health centre in the morning and a dance studio at night. Two lanes of a wide road were given to cyclists, and the parking spaces were replaced by trees.",
          "Not everybody is convinced. Some shop owners feared that they would lose customers who came by car, although sales have in fact risen slightly. A more serious worry is the price of housing: now that the area is so pleasant, rents are going up, and some families can no longer afford to stay. The city has promised to build more low-cost homes. 'A neighbourhood like this should be normal,' says Sofia, 'not a luxury for a lucky few.'"
        ]
      },
      items: [
        {
          q: "The word 'separate' in paragraph 2 is OPPOSITE in meaning to ______.",
          options: [
            "different",
            "distant",
            "connected",
            "divided"
          ],
          answer: 2,
          why: "'Separate areas' are areas that are kept apart; the opposite is 'connected'. The next paragraph speaks about bringing them 'together again'. 'Divided' is close to 'separate'."
        },
        {
          q: "The word 'them' in 'travel between them' (paragraph 2) refers to ______.",
          options: [
            "the separate areas",
            "the planners",
            "the towns",
            "the cars"
          ],
          answer: 0,
          why: "The same sentence says that 'cities were divided into separate areas for living, working and shopping', and people had to travel between these areas."
        },
        {
          q: "The word 'convinced' in paragraph 4 is CLOSEST in meaning to ______.",
          options: [
            "able to pay for it",
            "informed about it",
            "angry about it",
            "sure that it is a good idea"
          ],
          answer: 3,
          why: "After 'Not everybody is convinced', the writer describes fears and worries. So these people are not sure that the plan is good."
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "The city destroyed most of its old buildings.",
            "Shops have lost many customers since the change.",
            "The 15-minute city is a completely new idea.",
            "Some buildings and places in the city now have more than one use."
          ],
          answer: 3,
          why: "Paragraph 3 gives examples: a playground, and a bank that is now a health centre and a dance studio. Nothing was knocked down, sales 'have in fact risen slightly', and old towns were already like this."
        },
        {
          q: "What problem has the success of the neighbourhood caused?",
          options: [
            "There are not enough trees along the road.",
            "Living there has become more expensive.",
            "People have to travel further to work.",
            "Children cannot use the school playground."
          ],
          answer: 1,
          why: "Paragraph 4: 'now that the area is so pleasant, rents are going up, and some families can no longer afford to stay'."
        },
        {
          q: "What is the passage mainly about?",
          options: [
            "the reasons why people should learn to drive",
            "a city that has closed all of its shopping centres",
            "the best places for a family to go cycling",
            "a way of planning cities so that daily needs are close to home"
          ],
          answer: 3,
          why: "All the paragraphs explain the '15-minute city': an example, the history, the changes and the problems. Cycling and shopping are only parts of it."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 7–8: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "NOTICE ON A MACHINE: \"Insert coins only. No change given.\"",
          options: [
            "The machine will not return money if you pay too much.",
            "You must not change the coins in this machine.",
            "This machine changes notes into coins.",
            "You do not have to pay to use this machine."
          ],
          answer: 0,
          why: "'Change' here means the money you get back when you pay more than the price. So you need the exact amount, in coins."
        },
        {
          q: "SIGN AT A CAMPSITE: \"Quiet hours: 10 p.m. to 7 a.m.\"",
          options: [
            "The campsite is closed from 10 p.m. to 7 a.m.",
            "You should not make noise at night.",
            "You must sleep for nine hours every night.",
            "It is usually quiet here during the day."
          ],
          answer: 1,
          why: "'Quiet hours' are the hours when everyone has to be quiet. People can stay there, and nobody is told how long to sleep."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 9–10: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "We only understood the danger when we saw the smoke.",
          options: [
            "Not until we saw the smoke did we understand the danger.",
            "Not until we saw the smoke we understood the danger.",
            "Not until we understood the danger did we see the smoke.",
            "We understood the danger before we saw the smoke."
          ],
          answer: 0,
          why: "When 'Not until …' begins the sentence, the main clause has the order of a question: did we understand. The smoke came first and the understanding second."
        },
        {
          q: "Perhaps Anna forgot our meeting.",
          options: [
            "Anna must have forgotten our meeting.",
            "Anna should have forgotten our meeting.",
            "Anna might have forgotten our meeting.",
            "Anna can't have forgotten our meeting."
          ],
          answer: 2,
          why: "'Perhaps' + past = 'might have + past participle'. 'Must have' means we are almost sure, and 'can't have' means it is impossible."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 11–14: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "STUDENT COUNCIL: WE NEED YOU!",
        paras: [
          "Are you full of ideas for making our school better? Then put your name (11) ______ for the student council!",
          "Every class will choose two representatives (12) ______ a secret vote on 25 September.",
          "Council members meet once a (13) ______ and discuss students' suggestions with the head teacher.",
          "You don't need any experience. What we are looking for is enthusiasm and a (14) ______ to listen to others."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "forward",
            "towards",
            "ahead of",
            "front"
          ],
          answer: 0,
          why: "'Put your name forward' means offer yourself for a position. The other words do not form this phrase."
        },
        {
          q: "",
          options: [
            "with",
            "on",
            "from",
            "by"
          ],
          answer: 3,
          why: "'By a secret vote' tells the method that is used to choose people."
        },
        {
          q: "",
          options: [
            "fortnight",
            "midnight",
            "sometimes",
            "weekly"
          ],
          answer: 0,
          why: "'Once a + period of time'. A fortnight is two weeks. 'Weekly' is an adjective or adverb, and 'midnight' is not a period."
        },
        {
          q: "",
          options: [
            "willingness",
            "willing",
            "willingly",
            "unwilling"
          ],
          answer: 0,
          why: "After 'a' we need a noun: 'a willingness to do something'. 'Willing' is an adjective."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 15: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "On Friday evening, the lift in Maple House stopped between the third and the fourth floor with six neighbours inside. ______ By the time the engineer arrived, they had planned a garden party, exchanged phone numbers and discovered that two of them had gone to the same school."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "As a result, the lift had been repaired twice in the previous month.",
            "Until then, they had never said more than 'good morning' to one another.",
            "In addition, Maple House has a large garden and nine floors.",
            "Therefore, they decided to use the stairs for the rest of the week."
          ],
          answer: 1,
          why: "The ending shows that the neighbours became friends, so the missing sentence should show the contrast with the time before. 'They' refers to the six neighbours, who are still inside the lift, so they cannot use the stairs yet."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 16: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "In 1928, the scientist Alexander Fleming went on holiday and left some dishes of bacteria on his desk.",
          "a. Around it, all the bacteria had died.",
          "b. This lucky accident led to penicillin, which has saved millions of lives.",
          "c. When he returned, he noticed that a strange mould was growing in one of them."
        ]
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: [
            "a – c – b",
            "c – a – b",
            "c – b – a",
            "b – c – a"
          ],
          answer: 1,
          why: "'One of them' (c) refers to the dishes in the first sentence. 'Around it' (a) means around the mould in (c). 'This lucky accident' (b) sums up the whole event."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 17–22: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Colours from the Kitchen",
        paras: [
          "Before factories began to produce chemical dyes in the 1850s, every colour in a person's clothes (17) ______ from nature. Onion skins gave yellow, certain roots gave red, and blue was made from the leaves of a plant (18) ______ indigo. Purple was so difficult to obtain that only kings and queens could afford it: about ten thousand sea snails (19) ______ for a single coat.",
          "Chemical dyes are cheap and bright, but the waste water from factories has poisoned rivers in many countries. (20) ______ this reason, some young designers are returning to the old methods. They collect vegetable waste from restaurants and use (21) ______ to colour cotton and silk.",
          "Natural colours are not perfect. They may change slightly in strong sunlight, and no two shirts are exactly (22) ______. However, this is precisely what many customers love about them."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "has come",
            "was come",
            "had been coming",
            "came"
          ],
          answer: 3,
          why: "A finished period in the past ('before … the 1850s') takes the past simple, and 'come' has no passive form."
        },
        {
          q: "",
          options: [
            "calling",
            "which called",
            "is called",
            "called"
          ],
          answer: 3,
          why: "'A plant called indigo' = a plant which is called indigo. This is a reduced relative clause with a past participle."
        },
        {
          q: "",
          options: [
            "were needed",
            "needed",
            "were needing",
            "have needed"
          ],
          answer: 0,
          why: "People needed the snails, so the verb is passive; the time is past."
        },
        {
          q: "",
          options: [
            "By",
            "For",
            "On",
            "In"
          ],
          answer: 1,
          why: "'For this reason' is a fixed phrase."
        },
        {
          q: "",
          options: [
            "them",
            "its",
            "it",
            "one"
          ],
          answer: 2,
          why: "'Vegetable waste' is uncountable, so the pronoun is 'it'. 'Restaurants' is plural, but designers do not use restaurants to colour cloth."
        },
        {
          q: "",
          options: [
            "same",
            "like",
            "alike",
            "similarly"
          ],
          answer: 2,
          why: "'Alike' is an adjective used after 'be' without a noun. 'Same' needs 'the', and 'like' needs an object."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 23–30: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "Only when he lost his voice ______ how important it was.",
          options: [
            "he realised",
            "he did realise",
            "does he realise",
            "did he realise"
          ],
          answer: 3,
          why: "When 'Only when …' begins the sentence, the main clause has the order of a question. The time is past."
        },
        {
          q: "I'd rather you ______ anyone about my plan.",
          options: [
            "don't tell",
            "didn't tell",
            "not tell",
            "wouldn't tell"
          ],
          answer: 1,
          why: "'Would rather' + another person + past simple shows what we want that person to do now or in the future."
        },
        {
          q: "The singer, together with her musicians, ______ on tour at the moment.",
          options: [
            "are",
            "were",
            "is",
            "have been"
          ],
          answer: 2,
          why: "With 'together with', the verb agrees with the first subject: 'the singer' is singular."
        },
        {
          q: "We were all ______ away by the beauty of the waterfall.",
          options: [
            "taken",
            "blown",
            "thrown",
            "given"
          ],
          answer: 1,
          why: "'Be blown away by something' means be very impressed. 'Take away', 'throw away' and 'give away' have different meanings."
        },
        {
          q: "The instructions were ______, so I had to read them three times.",
          options: [
            "confused",
            "confusing",
            "confuse",
            "confusion"
          ],
          answer: 1,
          why: "The instructions cause the feeling: confusing. 'Confused' describes the person who has the feeling."
        },
        {
          q: "By next June, we ______ in this town for ten years.",
          options: [
            "will live",
            "have lived",
            "are living",
            "will have lived"
          ],
          answer: 3,
          why: "'By + future time' with 'for ten years' needs the future perfect: will have + past participle."
        },
        {
          q: "He doesn't earn much, but he can always ______ ends meet.",
          options: [
            "do",
            "get",
            "make",
            "let"
          ],
          answer: 2,
          why: "'Make ends meet' is an idiom: have just enough money for the things you need."
        },
        {
          q: "Receptionist: \"Would you like a room with a view?\" – Guest: \"______\"",
          options: [
            "Yes, if it isn't too expensive.",
            "Yes, I like watching the news.",
            "I have a different view.",
            "It depends on the weather."
          ],
          answer: 0,
          why: "The question is an offer about a hotel room, so the guest accepts with a condition. 'A different view' means another opinion."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "It / be / kind / you / help / me / move / these boxes.",
          options: [
            "It was kind of you to help me move these boxes.",
            "It was kind for you to help me move these boxes.",
            "It was kind of you helping me move these boxes.",
            "It was kind of you to help me moving these boxes."
          ],
          answer: 0,
          why: "It is + adjective about a person's character + of + person + to-infinitive. 'Help someone (to) do something'."
        },
        {
          q: "The more / you / practise / the more confident / you / become.",
          options: [
            "The more you practise, the more you become confident.",
            "More you practise, more confident you become.",
            "The more you practise, the more confident you become.",
            "The more you practise, the most confident you become."
          ],
          answer: 2,
          why: "the + comparative …, the + comparative …. The adjective stays directly after 'the more': the more confident."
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
            "h^^u^^rry",
            "b^^u^^ry",
            "c^^u^^t",
            "s^^u^^nny"
          ],
          answer: 1,
          why: "In 'bury', the letter u is /e/ (it sounds like 'berry'); in 'hurry', 'cut' and 'sunny' it is /ʌ/."
        },
        {
          q: "",
          options: [
            "^^th^^ank",
            "^^th^^eatre",
            "^^th^^ough",
            "^^th^^ree"
          ],
          answer: 2,
          why: "In 'though', th is the voiced sound /ð/; in the other words it is the voiceless /θ/."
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
            "culture",
            "effort",
            "delay",
            "distance"
          ],
          answer: 2,
          why: "de-LAY has the stress on the second syllable; CUL-ture, EF-fort and DIS-tance have it on the first."
        },
        {
          q: "",
          options: [
            "disappear",
            "electric",
            "opinion",
            "equipment"
          ],
          answer: 0,
          why: "dis-ap-PEAR has the stress on the third syllable; e-LEC-tric, o-PIN-ion and e-QUIP-ment have it on the second."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 37–40: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "Feeling the Beat",
        paras: [
          "When Nadia told her teacher that she wanted to join the school band, he thought that he had misunderstood her. Nadia had been deaf since she was two. She explained, in sign language and then on paper, that she (37) ______ through the floor and through her own body.",
          "He let her try. She took off her shoes, put one hand on the side of the piano and nodded. Then she sat down at the drums. Her rhythm was not only correct, he says, but (38) ______. The other players had to watch her carefully, and for the first time they stopped rushing.",
          "Not everything was simple. At the first concert, the stage was made of thick stone, (39) ______. Halfway through the second song, Nadia lost the beat. She stopped, bowed to the audience and left. Most people expected that she would never return.",
          "Instead, she came back the next day with a plan. Together with her uncle, a carpenter, she built a wooden platform that carries every sound to her feet. She takes it to all her concerts, and several other deaf musicians have asked for a copy. Now twenty, Nadia teaches drumming to children, both deaf and hearing. In the first lesson, she asks all of them to cover their ears. 'Most people listen only with their ears,' she writes on the board. '(40) ______.'"
        ]
      },
      items: [
        {
          q: "",
          options: [
            "could be felt the music",
            "could feel the music",
            "feeling the music",
            "can feels the music"
          ],
          answer: 1,
          why: "Reported speech after 'explained' (past): 'can' becomes 'could'. She does the feeling, so the verb is active."
        },
        {
          q: "",
          options: [
            "also more steady than anyone else",
            "also the steadier of everyone",
            "also steadier than anyone else's",
            "it was also steady than anyone else's"
          ],
          answer: 2,
          why: "'Not only correct but also steadier'. We compare her rhythm with other people's rhythm, so we need the possessive 'anyone else's'."
        },
        {
          q: "",
          options: [
            "so that she felt every sound clearly",
            "but she could hardly feel anything",
            "because she could not feel anything",
            "so she could hardly feel anything"
          ],
          answer: 3,
          why: "Stone does not carry the sound to her feet as wood does, and the result was that she 'lost the beat'. 'So' introduces this result."
        },
        {
          q: "",
          options: [
            "Today we are going to learn how to sing",
            "That is why deaf people cannot play the drums",
            "Using the rest of our body instead of our ears",
            "Today we are going to use the rest of our body"
          ],
          answer: 3,
          why: "She wants the children to feel the rhythm, as she does, and 'cover their ears' prepares this idea. The last words must form a full sentence."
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
  vnTip: "Câu đảo ngữ (Hardly, No sooner, Only when, Not until đứng đầu câu): vế chính đảo trợ động từ lên trước chủ ngữ. Thấy các từ này ở đầu câu là tìm ngay đáp án có đảo ngữ."
};
