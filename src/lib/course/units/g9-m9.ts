import type { CourseCheck } from "../types";

/** Grade 10 Entrance English, mock exam 9: a full 40-question paper in the order and question types of the 2026 Hà Nội paper. All texts and questions are original. */
export const G9_M9: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M9",
  title: "Mock exam 9",
  covers: "The whole paper",
  minutes: 60,
  intro: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes, in the order of the 2026 paper. Its texts are about tourism in a small fishing village, a summer camp, a busy weekend market, smartwatches and volunteers who protect sea turtles.",
  exercises: [
    {
      kind: "choice",
      title: "Questions 1–6: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "When the Visitors Came to Port Ellis",
        paras: [
          "Fifteen years ago, hardly anyone had heard of Port Ellis. It was a quiet fishing village with two shops and one café. Then a travel writer described its white beach as 'the best-kept secret on the coast', and within two summers the secret was out. Coaches began to arrive every morning, and by lunchtime it was difficult to find a place to sit.",
          "Tourism brought money, and many villagers were grateful. Young people who had planned to leave found work as guides, cooks and drivers. But there were problems too. Rubbish covered the beach on Sunday evenings, the price of houses doubled, and the fishermen could no longer reach their boats because of the parked cars. 'We were becoming guests in our own home,' says Ana Duarte, who runs the café.",
          "The villagers decided to act. They met every week for a whole winter and agreed on three rules. Only four coaches may enter the village each day. Visitors pay a small charge, which is spent on cleaning the beach and repairing the harbour. And half of all new houses must be sold to local families.",
          "Some hotel owners warned that these rules would drive tourists away. In fact, the number of visitors has fallen only slightly, and those who come now stay longer and spend more. They take cooking lessons, go out with the fishermen at dawn and learn a few words of the local language. Ana is satisfied with the result. 'We are still happy to welcome people,' she says. 'But now we are the ones who open the door.'"
        ]
      },
      items: [
        {
          q: "The word 'quiet' in paragraph 1 is OPPOSITE in meaning to ______.",
          options: [
            "peaceful",
            "busy",
            "poor",
            "distant"
          ],
          answer: 1,
          why: "A 'quiet' village has few people and little activity; the opposite is 'busy'. 'Peaceful' has nearly the same meaning."
        },
        {
          q: "The word 'which' in paragraph 3 refers to ______.",
          options: [
            "the village",
            "a small charge",
            "the beach",
            "the harbour"
          ],
          answer: 1,
          why: "'Visitors pay a small charge, which is spent on cleaning …': money is spent, so 'which' is the charge. The beach and harbour come after the pronoun."
        },
        {
          q: "The phrase 'hardly anyone' in paragraph 1 is CLOSEST in meaning to ______.",
          options: [
            "almost nobody",
            "nearly everybody",
            "only the fishermen",
            "many hard workers"
          ],
          answer: 0,
          why: "'Hardly' means 'almost not', so 'hardly anyone' = almost nobody. It is not connected with the adjective 'hard'."
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "No coaches are allowed to enter Port Ellis now.",
            "All new houses must be sold to local families.",
            "Tourists now leave the village sooner than before.",
            "Part of the money from visitors is used to repair the harbour."
          ],
          answer: 3,
          why: "Paragraph 3 says the charge pays for 'cleaning the beach and repairing the harbour'. Four coaches may enter, only half of the new houses are for locals, and visitors 'stay longer'."
        },
        {
          q: "Why were the fishermen unhappy about tourism at first?",
          options: [
            "Tourists wanted to go out with them at dawn.",
            "There were not enough fish left in the sea.",
            "Parked cars stopped them from getting to their boats.",
            "They had to work as guides and drivers instead."
          ],
          answer: 2,
          why: "Paragraph 2: they 'could no longer reach their boats because of the parked cars'. Going out at dawn with visitors is a good result described later."
        },
        {
          q: "What is the passage mainly about?",
          options: [
            "how a village learned to manage tourism in its own way",
            "how to plan a cheap holiday by the sea",
            "why tourism is always bad for small villages",
            "how a travel writer became famous"
          ],
          answer: 0,
          why: "The text goes from sudden tourism to problems, rules and a good result. It does not say tourism is always bad: villagers are 'still happy to welcome people'."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 7–8: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "NOTICE: \"Lift for staff only. Visitors, please use the main stairs.\"",
          options: [
            "Visitors are not allowed to use this lift.",
            "Only visitors may use this lift.",
            "Staff must use the main stairs.",
            "The lift will take you to the staff room."
          ],
          answer: 0,
          why: "'For staff only' means nobody except the people who work there may use it. Visitors must take the stairs."
        },
        {
          q: "LABEL: \"Keep in a cool place. Eat within two days of opening.\"",
          options: [
            "Do not open it for the first two days.",
            "Once it is open, finish it in two days or less.",
            "It will stay fresh for two days if you keep it warm.",
            "You should eat it two days after you buy it."
          ],
          answer: 1,
          why: "'Within two days of opening' means not later than two days after you open it. It does not matter when you bought it, and it must be kept cool."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 9–10: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "The coffee was too hot for me to drink.",
          options: [
            "The coffee was hot enough for me to drink.",
            "The coffee was so hot that I could drink it.",
            "The coffee wasn't hot, so I didn't drink it.",
            "The coffee was so hot that I couldn't drink it."
          ],
          answer: 3,
          why: "'Too + adjective + to do' = 'so + adjective + that + can't/couldn't'. 'Hot enough to drink' and 'so hot that I could drink it' mean that drinking was possible."
        },
        {
          q: "It's a pity I don't speak Spanish.",
          options: [
            "I wish I speak Spanish.",
            "I wish I spoke Spanish.",
            "I wish I didn't speak Spanish.",
            "I hope I spoke Spanish."
          ],
          answer: 1,
          why: "'It's a pity + present' = 'I wish + past simple'. The negative becomes positive in the wish: I don't speak → I wish I spoke."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 11–14: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "LAKE ARDEN SUMMER CAMP",
        paras: [
          "Are you aged 12 to 16? Spend a week (11) ______ the shore of beautiful Lake Arden this July!",
          "You will learn to sail, climb and cook outdoors, and you will (12) ______ new friends from many different schools.",
          "Our trained leaders (13) ______ care of every group day and night, and no group has more than ten campers.",
          "Places are limited, so don't put (14) ______ your booking! Visit our website before 31 May for a lower price."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "in",
            "to",
            "on",
            "under"
          ],
          answer: 2,
          why: "We say 'on the shore', 'on the coast', 'on the beach'. 'In the shore' is not correct."
        },
        {
          q: "",
          options: [
            "do",
            "take",
            "get on",
            "make"
          ],
          answer: 3,
          why: "The collocation is 'make friends'. 'Get on' would need 'with': get on with new friends."
        },
        {
          q: "",
          options: [
            "make",
            "take",
            "give",
            "bring"
          ],
          answer: 1,
          why: "'Take care of someone' means look after them."
        },
        {
          q: "",
          options: [
            "off",
            "on",
            "up",
            "away"
          ],
          answer: 0,
          why: "'Put off' means delay something until later, which fits 'places are limited'. 'Put on' is for clothes and 'put away' means to return something to its place."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 15: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "By seven o'clock on Saturday morning, the square in Oldbridge is already full of colour. Farmers arrange their fruit in neat rows, a baker sells warm bread from the back of a van, and somebody is always playing the violin. ______"
        ]
      },
      items: [
        {
          q: "",
          options: [
            "Playing the violin well takes many years of practice and patience.",
            "Most people in Oldbridge work in an office from Monday to Friday.",
            "By early afternoon, however, every stall has gone and the square is silent again.",
            "Warm bread should not be kept in a plastic bag."
          ],
          answer: 2,
          why: "The paragraph describes the market in time order, starting at seven o'clock. 'By early afternoon, however' continues the time line and ends the description. The others pick up one small detail or a new subject."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 16: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "Our school used to throw away hundreds of plastic bottles every week.",
          "a. These machines let students fill their own bottles for free.",
          "b. As a result, plastic waste has fallen by eighty per cent.",
          "c. Last year, the student council asked for three water machines."
        ]
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: [
            "a – c – b",
            "b – a – c",
            "c – b – a",
            "c – a – b"
          ],
          answer: 3,
          why: "'Three water machines' (c) must come before 'These machines' (a). 'As a result' (b) gives the effect at the end."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 17–22: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "A Doctor on Your Wrist?",
        paras: [
          "A few years ago, a watch could only tell you the time. Now millions of people wear a small computer (17) ______ counts their steps, checks their heart and even measures their sleep. Some smartwatches can call for help if the person wearing them (18) ______ and does not move.",
          "Many users say that the numbers encourage them (19) ______ more. Seeing that you have walked only two thousand steps by the evening can be a good reason to go out. Doctors, too, sometimes find the (20) ______ useful, because it shows what happens between two visits.",
          "Nevertheless, a watch is not a doctor. The measurements are not always exact, and some people become so worried about them that they sleep worse (21) ______ before. Experts suggest (22) ______ the watch as a friendly reminder, not as a judge."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "who",
            "that",
            "what",
            "where"
          ],
          answer: 1,
          why: "A relative pronoun for a thing (computer) that is the subject of 'counts' is 'that' or 'which'. 'What' cannot follow a noun."
        },
        {
          q: "",
          options: [
            "will fall",
            "fell",
            "fall",
            "falls"
          ],
          answer: 3,
          why: "After 'if' we use the present simple, and 'the person' is singular: falls."
        },
        {
          q: "",
          options: [
            "exercising",
            "exercise",
            "to exercise",
            "exercised"
          ],
          answer: 2,
          why: "'Encourage someone to do something'."
        },
        {
          q: "",
          options: [
            "inform",
            "informative",
            "informed",
            "information"
          ],
          answer: 3,
          why: "After 'the' and before the adjective 'useful' we need a noun: find the information useful."
        },
        {
          q: "",
          options: [
            "than",
            "as",
            "then",
            "that"
          ],
          answer: 0,
          why: "'Worse' is a comparative, so it goes with 'than'. 'Then' is about time."
        },
        {
          q: "",
          options: [
            "using",
            "to use",
            "use",
            "used"
          ],
          answer: 0,
          why: "'Suggest' is followed by an -ing form."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 23–30: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "Mr Collins ______ in this school for twenty years, and he still loves his job.",
          options: [
            "taught",
            "teaches",
            "is teaching",
            "has taught"
          ],
          answer: 3,
          why: "The action began in the past and continues now ('still'), with 'for twenty years': present perfect."
        },
        {
          q: "______ it was very late, Chloe finished her science report.",
          options: [
            "Despite",
            "Although",
            "Because",
            "However"
          ],
          answer: 1,
          why: "'Although' + clause shows contrast. 'Despite' needs a noun, and 'However' needs a comma and a new sentence."
        },
        {
          q: "We don't know ______ to travel by train or by bus.",
          options: [
            "what",
            "whether",
            "which",
            "if"
          ],
          answer: 1,
          why: "Before a to-infinitive we can use 'whether', but not 'if'. 'What' and 'which' do not offer a choice between two ways."
        },
        {
          q: "My parents never let me ______ my bike on the main road.",
          options: [
            "ride",
            "to ride",
            "riding",
            "rode"
          ],
          answer: 0,
          why: "let + person + verb without 'to'."
        },
        {
          q: "The old theatre was ______ down last year to build a car park.",
          options: [
            "turned",
            "pulled",
            "broken",
            "put"
          ],
          answer: 1,
          why: "'Pull down a building' means destroy it. 'Turn down' means refuse or make quieter, and 'break down' is used for machines that stop."
        },
        {
          q: "This is the girl ______ brother won the chess competition.",
          options: [
            "who",
            "whose",
            "which",
            "whom"
          ],
          answer: 1,
          why: "'Whose' shows possession: her brother. It stands directly before the noun."
        },
        {
          q: "You ______ use your phone during the exam. It is against the rules.",
          options: [
            "mustn't",
            "needn't",
            "don't have to",
            "couldn't"
          ],
          answer: 0,
          why: "'Against the rules' means forbidden: mustn't. 'Needn't' and 'don't have to' mean only that it isn't necessary."
        },
        {
          q: "Shop assistant: \"Can I help you?\" – Emma: \"______\"",
          options: [
            "Yes, you can do it yourself.",
            "I'm glad you like it.",
            "Help yourself to some tea.",
            "No, thanks. I'm just looking."
          ],
          answer: 3,
          why: "In a shop, 'I'm just looking' politely says that you don't need help now. 'Help yourself' is an invitation to take food or drink."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "They / let / us / take photos / inside / museum / yesterday.",
          options: [
            "They let us to take photos inside the museum yesterday.",
            "They let us taking photos inside the museum yesterday.",
            "They let us take photos inside the museum yesterday.",
            "They were let us take photos inside the museum yesterday."
          ],
          answer: 2,
          why: "let + person + verb without 'to'. 'Let' does not change in the past simple."
        },
        {
          q: "He / be / old enough / drive / a car.",
          options: [
            "He is enough old to drive a car.",
            "He is old enough driving a car.",
            "He is old enough for drive a car.",
            "He is old enough to drive a car."
          ],
          answer: 3,
          why: "Word order: adjective + enough + to-infinitive."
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
            "watch^^ed^^",
            "need^^ed^^",
            "decid^^ed^^",
            "start^^ed^^"
          ],
          answer: 0,
          why: "After /tʃ/ the ending is /t/: watched. After /d/ and /t/ (need, decide, start) it is /ɪd/."
        },
        {
          q: "",
          options: [
            "m^^ea^^t",
            "t^^ea^^ch",
            "h^^ea^^rt",
            "cl^^ea^^n"
          ],
          answer: 2,
          why: "'Heart' has /ɑː/; 'meat', 'teach' and 'clean' have /iː/."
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
            "hotel",
            "police",
            "village",
            "arrive"
          ],
          answer: 2,
          why: "VIL-lage has the stress on the first syllable; ho-TEL, po-LICE and ar-RIVE have it on the second."
        },
        {
          q: "",
          options: [
            "volunteer",
            "remember",
            "discover",
            "museum"
          ],
          answer: 0,
          why: "vol-un-TEER has the stress on the third syllable; re-MEM-ber, dis-COV-er and mu-SE-um have it on the second."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 37–40: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "Night Watch on the Beach",
        paras: [
          "It is two o'clock in the morning, and Mia is lying on the sand without moving. A few metres away, a turtle as heavy as a grown man is digging a hole with her back legs. Mia holds her breath, because (37) ______.",
          "Mia is one of twelve young volunteers on Santa Rosa Beach. Each year, hundreds of sea turtles return to the same beach (38) ______ to lay their eggs. Not long ago, very few of those eggs survived. Dogs dug them up, people collected them, and the lights of the hotels confused the baby turtles, which crawled towards the road instead of the sea.",
          "The volunteers walk along the beach every night. When they find a nest in a dangerous place, they (39) ______. They have also persuaded the hotels to switch off their garden lights during the season.",
          "It is tiring work, and much of it is simply waiting. But early one morning, Mia saw sixty tiny turtles climb out of the sand and hurry towards the waves. Only a few of them will live long enough to come back as adults. Even so, she says, (40) ______. 'Without us, it might have been none.'"
        ]
      },
      items: [
        {
          q: "",
          options: [
            "of any sudden noise near the animal",
            "she wants the turtle to hear her",
            "any sudden noise could frighten the animal away",
            "turtles are not interested in people"
          ],
          answer: 2,
          why: "'Because' needs a clause that explains why she stays so still. 'Because of' needs only a noun, and she certainly does not want the turtle to hear her."
        },
        {
          q: "",
          options: [
            "which they were born",
            "when they were born",
            "that was born there",
            "where they were born"
          ],
          answer: 3,
          why: "'Where' = on that beach. 'Which' would need a preposition ('on which'), and 'when' refers to time, not place."
        },
        {
          q: "",
          options: [
            "moving the eggs to a safer part of the beach",
            "leave the eggs there for the dogs",
            "move the eggs to a safer part of the beach",
            "moved the eggs to a hotel garden"
          ],
          answer: 2,
          why: "After 'they' we need a present simple verb, as in 'When they find'. The volunteers protect the eggs, so they would not leave them in danger."
        },
        {
          q: "",
          options: [
            "it is a waste of time to help them",
            "although only a few will come back",
            "every single one is worth the sleepless nights",
            "she will never return to the beach"
          ],
          answer: 2,
          why: "'Even so' means 'in spite of this': few survive, but the work is still worth it. Her last words support this."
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
  vnTip: "Phần biển báo: chú ý các từ nhỏ như only, unless, up to, until. Chỉ một từ này cũng đổi hẳn nghĩa của biển báo."
};
