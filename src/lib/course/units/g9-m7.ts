import type { CourseCheck } from "../types";

/** Grade 10 Entrance English, mock exam 7: a full 40-question paper in the order and question types of the 2026 Hà Nội paper. All texts and questions are original. */
export const G9_M7: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M7",
  title: "Mock exam 7",
  covers: "The whole paper",
  minutes: 60,
  intro: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes, in the order of the 2026 paper. Its texts are about a repair café, a school science fair, a mobile library, bees on city roofs and a girl who learned to swim at fourteen.",
  exercises: [
    {
      kind: "choice",
      title: "Questions 1–6: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "The Repair Café",
        paras: [
          "On the first Saturday of every month, the old post office in Brookfield fills with people carrying broken things: lamps that no longer light up, jackets with torn pockets, radios that have gone silent. They have come to the Repair Café, where volunteers mend objects free of charge while the owners watch, ask questions and drink tea.",
          "The idea came from Daniel Reed, a retired engineer. He was shocked to see how many usable objects ended up in the rubbish simply because one small part had failed. 'Most people aren't careless,' he says. 'They just don't know how to fix things, and a new one is often cheaper than a repair.' He invited a few friends with practical skills, and they opened the café with six chairs and a box of tools.",
          "Today there are more than thirty volunteers, and about a third of them are teenagers. Older members teach them to sew, solder and use tools safely. In return, the young volunteers help visitors with phones and computers, which many of the older ones find confusing. Both groups say that they have gained confidence as well as skills.",
          "Not everything can be saved. About one object in four is beyond repair, and the volunteers are honest about it. Even then, they remove any useful parts and keep them for later. In three years, the café has kept nearly two tonnes of waste out of the ground. More importantly, Daniel believes, it has changed the way people think. 'Visitors used to ask where they could buy another one,' he says. 'Now they ask what is wrong with the one they have.'"
        ]
      },
      items: [
        {
          q: "The word 'silent' in paragraph 1 is OPPOSITE in meaning to ______.",
          options: [
            "quiet",
            "noisy",
            "broken",
            "heavy"
          ],
          answer: 1,
          why: "'Silent' means making no sound, so its opposite is 'noisy'. 'Quiet' is close to 'silent' in meaning, and 'broken' or 'heavy' are not about sound."
        },
        {
          q: "The word 'them' in 'about a third of them are teenagers' (paragraph 3) refers to ______.",
          options: [
            "the visitors",
            "the volunteers",
            "the tools",
            "the chairs"
          ],
          answer: 1,
          why: "Look back at the words just before: 'there are more than thirty volunteers, and about a third of them'. 'Them' replaces 'volunteers'. The visitors come later in the paragraph."
        },
        {
          q: "The phrase 'beyond repair' in paragraph 4 is CLOSEST in meaning to ______.",
          options: [
            "too cheap to keep",
            "easy to put right",
            "impossible to mend",
            "ready to be sold"
          ],
          answer: 2,
          why: "The sentence before says 'Not everything can be saved', so 'beyond repair' means it cannot be mended. 'Easy to put right' is the opposite, and price or selling is not mentioned here."
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "Visitors must pay a small amount for each repair.",
            "The volunteers throw away every part of an object they cannot fix.",
            "Young volunteers help some visitors with phones and computers.",
            "The café is open every Saturday of the month."
          ],
          answer: 2,
          why: "Paragraph 3 says the teenagers 'help visitors with phones and computers'. Repairs are 'free of charge', useful parts are kept, and the café opens only on the first Saturday."
        },
        {
          q: "Why did Daniel Reed start the Repair Café?",
          options: [
            "He saw that many objects were thrown away because of one small fault.",
            "He wanted to sell the old tools that he had used as an engineer.",
            "He thought that most people in Brookfield were careless with their things.",
            "He needed somewhere to drink tea with other retired engineers."
          ],
          answer: 0,
          why: "Paragraph 2: he was shocked that usable objects became rubbish 'simply because one small part had failed'. He does not think that people are careless: he says 'Most people aren't careless'."
        },
        {
          q: "What is the passage mainly about?",
          options: [
            "how to repair radios, lamps and jackets safely at home",
            "why new objects are usually cheaper than repaired ones",
            "how an old post office was turned into a computer shop",
            "how a community project gives broken objects and skills a second life"
          ],
          answer: 3,
          why: "All four paragraphs describe the café: its start, the skills people share and its results. The price of new things is only one detail, and the passage does not teach repairs or describe a shop."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 7–8: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "NOTICE: \"Please do not feed the ducks. Bread makes them ill.\"",
          options: [
            "You may feed the ducks with anything except bread.",
            "The ducks are ill, so you should keep away from them.",
            "Bread for the ducks is sold near the lake.",
            "Giving bread to the ducks is bad for their health."
          ],
          answer: 3,
          why: "'Do not feed' forbids giving any food, and the second sentence gives the reason: bread makes them ill. So no food is allowed, and nothing says that the ducks are ill now."
        },
        {
          q: "SIGN ON A LIFT: \"Out of order. Please use the stairs.\"",
          options: [
            "The lift is for people who cannot use the stairs.",
            "The lift is not working, so you have to walk up or down.",
            "You should wait in order before you use the lift.",
            "The stairs are closed while the lift is being cleaned."
          ],
          answer: 1,
          why: "'Out of order' means 'not working'. It has nothing to do with waiting in order, and the stairs are open."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 9–10: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "This is the most interesting book I have ever read.",
          options: [
            "I have read many books as interesting as this one.",
            "This book is not as interesting as the others I have read.",
            "I have never read a more interesting book than this.",
            "I have never read this interesting book before."
          ],
          answer: 2,
          why: "Superlative + 'I have ever read' = 'never … a more interesting … than this'. 'As interesting as' makes the books equal, 'not as interesting as' makes this one worse, and I have certainly read it."
        },
        {
          q: "\"Don't touch the wet paint,\" Ms Harper said to us.",
          options: [
            "Ms Harper told us to not touched the wet paint.",
            "Ms Harper said us not to touch the wet paint.",
            "Ms Harper told us not to touch the wet paint.",
            "Ms Harper asked us if we touched the wet paint."
          ],
          answer: 2,
          why: "A negative order becomes 'told + person + not to + verb'. 'Said' cannot be followed directly by 'us', 'to not touched' is not a correct form, and 'asked us if' reports a question, not an order."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 11–14: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "RIVERSIDE SCIENCE FAIR",
        paras: [
          "Do you have a clever idea? Show it to the whole school! The Riverside Science Fair will be held in the main hall (11) ______ 20 April, from 9 a.m. to 3 p.m.",
          "You can work alone or in (12) ______ team of up to four students. Each team will have a table and a board for its posters.",
          "Judges from the local college will (13) ______ questions about your project, so make sure that you can explain it clearly.",
          "To enter, please fill (14) ______ the form on the school website before 5 April. Every project will receive a certificate."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "in",
            "at",
            "by",
            "on"
          ],
          answer: 3,
          why: "We use 'on' with a date: on 20 April. 'In' goes with months or years and 'at' with clock times; 'by' means 'not later than'."
        },
        {
          q: "",
          options: [
            "a",
            "an",
            "the",
            "no article"
          ],
          answer: 0,
          why: "'Team' is a singular countable noun mentioned for the first time, so it needs 'a'. 'An' goes before a vowel sound, and 'the' would mean one particular team."
        },
        {
          q: "",
          options: [
            "say",
            "make",
            "ask",
            "tell"
          ],
          answer: 2,
          why: "The collocation is 'ask (someone) questions'. We do not say 'say', 'make' or 'tell' questions."
        },
        {
          q: "",
          options: [
            "up",
            "out of",
            "off",
            "in"
          ],
          answer: 3,
          why: "'Fill in a form' means to write the information needed. 'Fill up' is for a tank or a glass, and 'fill off' does not exist."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 15: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "People in the villages around Stone Hill have not had a library since 2015. ______ It stops for an hour in each village, and readers of all ages climb on board to choose books, return old ones and chat with the driver, who knows everyone by name."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "The nearest cinema is only ten minutes away by train.",
            "Now a bright yellow bus full of books visits them every Tuesday.",
            "Reading for pleasure is less popular with teenagers today.",
            "The old library was designed by a famous architect."
          ],
          answer: 1,
          why: "The next sentence begins 'It stops for an hour' and mentions a driver, so the gap must introduce a vehicle: the bus. Nothing in the other options can 'stop in each village'."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 16: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "Chloe left her umbrella on the train last Monday.",
          "a. Two days later, they called to say that a passenger had handed it in.",
          "b. As soon as she noticed, she phoned the lost property office.",
          "c. She collected it that afternoon and wrote a thank-you note for the kind stranger."
        ]
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: [
            "b – a – c",
            "a – b – c",
            "b – c – a",
            "c – a – b"
          ],
          answer: 0,
          why: "She first notices and phones (b). 'They' and 'Two days later' refer to the office and the call (a). She can collect it only after that (c, 'that afternoon')."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 17–22: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Bees on the Roof",
        paras: [
          "From the street, the Grand Hotel in Kingsport looks like any other. On its roof, however, live about two hundred thousand bees. The hotel is one of many city buildings (17) ______ now keep bees, and its honey is served to guests at breakfast.",
          "You may wonder (18) ______ bees can find food among so many buildings. In fact, cities are full of parks, gardens and balconies with (19) ______, so there is something to eat from spring to autumn. In some farming areas, there is only one crop, and it flowers for just a few weeks.",
          "Looking after bees is not easy, though. Beekeepers must check the hives regularly and protect the insects (20) ______ disease. They also need to choose quiet places, because a bee will usually sting only (21) ______ it feels threatened.",
          "City bees cannot solve every problem that nature faces. Still, they make people more (22) ______ of how much we depend on tiny creatures for our food."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "who",
            "which",
            "where",
            "whose"
          ],
          answer: 1,
          why: "The pronoun refers to 'buildings' (things) and is the subject of 'keep', so we need 'which'. 'Who' is for people, and 'where' cannot be a subject."
        },
        {
          q: "",
          options: [
            "what",
            "who",
            "which",
            "how"
          ],
          answer: 3,
          why: "'Wonder how' asks about the way bees find food. After the gap there is a full clause (bees can find food), so 'what', 'who' and 'which' have no place in it."
        },
        {
          q: "",
          options: [
            "different many flowers",
            "many different flowers",
            "flowers many different",
            "many flowers different"
          ],
          answer: 1,
          why: "Word order in a noun phrase: quantity (many) + adjective (different) + noun (flowers)."
        },
        {
          q: "",
          options: [
            "with",
            "from",
            "of",
            "for"
          ],
          answer: 1,
          why: "We say 'protect someone from something'. The other prepositions do not show danger."
        },
        {
          q: "",
          options: [
            "unless",
            "although",
            "so that",
            "if"
          ],
          answer: 3,
          why: "A bee stings on one condition: it feels threatened. 'Unless' would mean the opposite, 'although' shows contrast, and 'so that' shows purpose."
        },
        {
          q: "",
          options: [
            "aware",
            "awareness",
            "unaware",
            "awaken"
          ],
          answer: 0,
          why: "'Make people + adjective', and the fixed phrase is 'aware of'. 'Awareness' is a noun, and 'unaware' gives the wrong meaning."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 23–30: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "Could you show me ______ this washing machine?",
          options: [
            "how to use",
            "how use",
            "what to use",
            "how using"
          ],
          answer: 0,
          why: "Question word + to-infinitive: show someone how to use something. 'What to use this machine' has two objects and does not make sense."
        },
        {
          q: "The more carefully you plan your time, ______ you will feel before the exam.",
          options: [
            "the least stressed",
            "the less stressed",
            "less stressed",
            "the less stress"
          ],
          answer: 1,
          why: "Double comparative: the + comparative …, the + comparative …. After 'feel' we need an adjective (stressed), not the noun 'stress'."
        },
        {
          q: "My grandfather ______ walk five miles to school when he was a boy.",
          options: [
            "is used to",
            "uses to",
            "used to",
            "was used to"
          ],
          answer: 2,
          why: "'Used to + verb' describes a past habit. 'Be used to' means 'be familiar with' and is followed by a noun or -ing form."
        },
        {
          q: "Mia has decided to ______ a career in medicine.",
          options: [
            "chase",
            "catch",
            "hunt",
            "pursue"
          ],
          answer: 3,
          why: "'Pursue a career' is a fixed collocation: work to have that career. The other verbs are for running after people or animals."
        },
        {
          q: "You ______ wear a uniform on Friday because it is a free-clothes day.",
          options: [
            "mustn't",
            "have to",
            "should",
            "don't have to"
          ],
          answer: 3,
          why: "On a free-clothes day a uniform is not necessary: 'don't have to'. 'Mustn't' means it is forbidden, which is too strong here."
        },
        {
          q: "We haven't heard from Leo ______ he moved to Edinburgh.",
          options: [
            "since",
            "for",
            "until",
            "during"
          ],
          answer: 0,
          why: "Present perfect + 'since' + the moment it started (he moved). 'For' needs a length of time, and 'during' needs a noun."
        },
        {
          q: "The guide advised us ______ plenty of water on the walk.",
          options: [
            "taking",
            "take",
            "took",
            "to take"
          ],
          answer: 3,
          why: "'Advise someone to do something'. The -ing form is used only when there is no person: 'advised taking'."
        },
        {
          q: "Grace: \"I've passed my piano exam!\" – Sam: \"______\"",
          options: [
            "Never mind. Better luck next time.",
            "Congratulations! You worked really hard.",
            "Not at all. It was my pleasure.",
            "Yes, please. That would be lovely."
          ],
          answer: 1,
          why: "Good news needs 'Congratulations!'. 'Never mind' answers bad news, 'Not at all' answers thanks, and 'Yes, please' answers an offer."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "She / suggest / go / the museum / instead of / stay / home.",
          options: [
            "She suggested going to the museum instead of staying at home.",
            "She suggested to go to the museum instead of staying at home.",
            "She suggested going to the museum instead of to stay at home.",
            "She suggested going the museum instead of staying home at."
          ],
          answer: 0,
          why: "'Suggest' takes an -ing form, and so does a verb after a preposition ('instead of staying'). We also say 'go to the museum' and 'at home'."
        },
        {
          q: "It / be / such / cold day / that / we / stay / indoors.",
          options: [
            "It was such cold day that we stayed indoors.",
            "It was so a cold day that we stayed indoors.",
            "It was such a cold day that we stayed indoors.",
            "It was such a cold day so we stayed indoors that."
          ],
          answer: 2,
          why: "such + a/an + adjective + singular noun + that …. 'So' goes with an adjective alone (so cold that)."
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
            "k^^i^^nd",
            "f^^i^^sh",
            "m^^i^^lk",
            "w^^i^^nter"
          ],
          answer: 0,
          why: "'Kind' has /aɪ/; 'fish', 'milk' and 'winter' all have the short /ɪ/."
        },
        {
          q: "",
          options: [
            "play^^s^^",
            "read^^s^^",
            "help^^s^^",
            "open^^s^^"
          ],
          answer: 2,
          why: "After the voiceless sound /p/, the ending is /s/: helps. After voiced sounds (/eɪ/, /d/, /n/) it is /z/."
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
            "machine",
            "market",
            "letter",
            "window"
          ],
          answer: 0,
          why: "ma-CHINE has the stress on the second syllable; MAR-ket, LET-ter and WIN-dow have it on the first."
        },
        {
          q: "",
          options: [
            "holiday",
            "difficult",
            "hospital",
            "important"
          ],
          answer: 3,
          why: "im-POR-tant has the stress on the second syllable; HOL-i-day, DIF-fi-cult and HOS-pi-tal have it on the first."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 37–40: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "Learning to Swim at Fourteen",
        paras: [
          "Emma had a secret that she hated. At fourteen, she was the only person in her class (37) ______. When her friends went to the lake in summer, she always said that she had a headache or too much homework.",
          "Everything changed when her little cousin fell into a garden pond. The water was not deep, and an uncle pulled him out at once. Emma, however, had been standing much closer, and she (38) ______. That night she could not sleep. She promised herself that it would never happen again.",
          "The next week, she joined a beginners' class at the local pool. Most of the other learners were six or seven years old, and at first she felt so embarrassed that (39) ______. Her teacher, Mr Collins, did not laugh. He told her that his oldest student was seventy-two and had started for exactly the same reason.",
          "Emma kept going, twice a week, through autumn and winter. By spring she could swim ten lengths without stopping. Last month, she began a course for young lifeguards. She still gets nervous before she jumps in, but (40) ______. 'Being afraid isn't the problem,' she says. 'Letting fear decide for you is.'"
        ]
      },
      items: [
        {
          q: "",
          options: [
            "which could not swim",
            "whose swimming was the best",
            "who could not swim",
            "who wanted to swim in the lake"
          ],
          answer: 2,
          why: "We need a relative clause about a person that explains her 'secret': she could not swim. 'Which' is for things, and the other two do not fit a secret she hated."
        },
        {
          q: "",
          options: [
            "had been too afraid to move",
            "had jumped in without thinking",
            "was too far away to see him",
            "being afraid to go near the water"
          ],
          answer: 0,
          why: "'However' and 'she promised herself that it would never happen again' show that she did nothing because of fear. She was 'much closer', so she was not far away. After 'she' we need a full verb, not 'being'."
        },
        {
          q: "",
          options: [
            "to almost go home",
            "she almost went home",
            "she enjoyed every minute",
            "her teacher was very old"
          ],
          answer: 1,
          why: "'So … that' needs a clause giving the result of feeling embarrassed: she nearly left. 'Enjoyed every minute' does not follow from embarrassment."
        },
        {
          q: "",
          options: [
            "she has given up the course",
            "because she cannot swim very well",
            "she no longer lets that stop her",
            "she has never been afraid of water"
          ],
          answer: 2,
          why: "'But' needs a contrast with 'she still gets nervous': she continues anyway. Her last words say the same. She is still on the course, and she was afraid before."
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
  vnTip: "Câu hỏi từ trái nghĩa và đồng nghĩa: đọc cả câu chứa từ đó trước, tự đoán nghĩa, rồi mới nhìn đáp án. Khoanh chữ OPPOSITE hoặc CLOSEST để không chọn nhầm."
};
