import type { CourseCheck } from "../types";

/** Grade 10 Entrance English, mock exam 8: a full 40-question paper in the order and question types of the 2026 Hà Nội paper. All texts and questions are original. */
export const G9_M8: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M8",
  title: "Mock exam 8",
  covers: "The whole paper",
  minutes: 60,
  intro: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes, in the order of the 2026 paper. Its texts are about protecting dark night skies, a school cooking competition, a street of painted doors, the history of chocolate and a boy who found his voice on the school radio.",
  exercises: [
    {
      kind: "choice",
      title: "Questions 1–6: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "Turning Off the Lights to See the Stars",
        paras: [
          "In the village of Arkdale, people walk home at night with small red torches. There are only a few street lamps, and every one of them points straight down. Visitors sometimes find it strange, but the villagers are proud of their darkness. On a clear night, they can see thousands of stars.",
          "Ten years ago, Arkdale was as bright as any other village. Then a local teacher, Grace Palmer, asked her students to count the stars above the school. They counted fewer than fifty. When the class repeated the activity on a hill far from any houses, they gave up after eight hundred. The students were so amazed that they wrote to the village council and asked for a change.",
          "At first, some residents objected. They were worried that darker streets would lead to accidents or crime. The council therefore tried the idea on two streets for six months. Nothing bad happened, and the electricity bill fell by almost half. Soon every street had the new lamps, which shine only where light is needed.",
          "The change has helped more than people. Moths and bats, which are easily confused by bright light, have returned to the gardens. Birds that used to sing at midnight are quiet again. Arkdale has also become popular with visitors who come to watch the sky, and two families have opened guest houses for them. 'We didn't buy anything special,' says Grace, who still teaches at the school. 'We simply stopped wasting light, and the sky came back.'"
        ]
      },
      items: [
        {
          q: "The word 'proud' in paragraph 1 is OPPOSITE in meaning to ______.",
          options: [
            "pleased",
            "ashamed",
            "afraid",
            "certain"
          ],
          answer: 1,
          why: "'Proud' means feeling good about something you have or do; the opposite is 'ashamed'. 'Pleased' is similar to 'proud', and 'afraid' is about fear."
        },
        {
          q: "The word 'They' at the beginning of 'They were worried' (paragraph 3) refers to ______.",
          options: [
            "the students",
            "some residents",
            "two streets",
            "the new lamps"
          ],
          answer: 1,
          why: "The sentence before is 'At first, some residents objected.' The same people were worried. The students wanted the change, so they would not object."
        },
        {
          q: "The word 'objected' in paragraph 3 is CLOSEST in meaning to ______.",
          options: [
            "suggested",
            "disagreed",
            "helped",
            "waited"
          ],
          answer: 1,
          why: "They were worried about accidents and crime, so they said they were against the idea: 'disagreed'. The other verbs do not show a negative opinion."
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "Accidents increased during the first six months.",
            "The students counted more stars above the school than on the hill.",
            "All the street lamps in Arkdale have been taken away.",
            "The council tested the idea on two streets before changing the others."
          ],
          answer: 3,
          why: "Paragraph 3: the council 'tried the idea on two streets for six months'. 'Nothing bad happened', the hill had far more stars, and the village still has 'a few street lamps'."
        },
        {
          q: "According to the passage, why have some animals come back to the gardens?",
          options: [
            "The villagers put out food for them at night.",
            "There is less bright light to confuse them.",
            "Two families built small houses for them.",
            "There are fewer visitors in the village."
          ],
          answer: 1,
          why: "Paragraph 4 says moths and bats 'are easily confused by bright light'. The houses were for visitors, and visitors have increased, not decreased."
        },
        {
          q: "What would be the best title for the passage?",
          options: [
            "A Village That Won Back Its Night Sky",
            "How to Count the Stars in Your Garden",
            "Why Street Lamps Are Dangerous",
            "The Life of Moths and Bats"
          ],
          answer: 0,
          why: "The whole text tells how the village became dark again and what it gained. Counting stars and the animals are details, and the lamps are called wasteful, not dangerous."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 7–8: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "NOTICE: \"Library books may be kept for up to three weeks.\"",
          options: [
            "You must keep each book for at least three weeks.",
            "Three weeks is the longest time you can keep a book.",
            "The library will be closed for three weeks.",
            "You may borrow up to three books each week."
          ],
          answer: 1,
          why: "'Up to three weeks' gives the maximum time. 'At least' would be the minimum, and the sign is about time, not the number of books."
        },
        {
          q: "SIGN IN A SHOP: \"Breakages must be paid for.\"",
          options: [
            "Things that are broken are sold at a low price.",
            "You must pay before you touch anything.",
            "If you break something, you have to pay for it.",
            "The shop will pay you for broken objects."
          ],
          answer: 2,
          why: "'Breakages' are things that someone has broken. The sign says the person who breaks them must pay."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 9–10: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "I last saw Daniel two years ago.",
          options: [
            "I haven't seen Daniel for two years.",
            "I didn't see Daniel for two years ago.",
            "I have seen Daniel for two years.",
            "I haven't seen Daniel since two years."
          ],
          answer: 0,
          why: "'Last + past simple … ago' = 'haven't + past participle + for + length of time'. 'Since' needs a point in time, and 'for … ago' is not possible."
        },
        {
          q: "Unless you leave now, you will miss the bus.",
          options: [
            "If you leave now, you will miss the bus.",
            "If you didn't leave now, you would catch the bus.",
            "If you don't leave now, you will miss the bus.",
            "You will miss the bus because you are leaving now."
          ],
          answer: 2,
          why: "'Unless' = 'if … not'. Leaving now is the way to catch the bus, so 'If you leave now, you will miss the bus' says the opposite."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 11–14: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "YOUNG CHEFS COMPETITION",
        paras: [
          "Can you cook a healthy lunch for less than three pounds? Then this competition is (11) ______ you!",
          "Ten teams will cook in the school kitchen on Friday 9 May. Each team has one hour to prepare a meal and ten minutes to clean (12) ______.",
          "We will provide pans, plates and basic ingredients such as oil, salt and rice. Please bring (13) ______ other food you need.",
          "The winning meal will be (14) ______ the menu in the canteen for a whole week. Give your team's name to Ms Lopez by 30 April."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "to",
            "with",
            "for",
            "of"
          ],
          answer: 2,
          why: "'Something is for you' means it is right for you or meant for you. The other prepositions do not give this meaning."
        },
        {
          q: "",
          options: [
            "up",
            "off",
            "away",
            "down"
          ],
          answer: 0,
          why: "'Clean up' means to make a place tidy after an activity. We can 'put away' things or 'wipe down' a table, but 'clean up' needs no object here."
        },
        {
          q: "",
          options: [
            "many",
            "a",
            "every",
            "any"
          ],
          answer: 3,
          why: "'Any other food you need' = all the other food, it does not matter which. 'Food' is uncountable here, so 'many', 'a' and 'every' are impossible."
        },
        {
          q: "",
          options: [
            "on",
            "in",
            "at",
            "from"
          ],
          answer: 0,
          why: "The fixed phrase is 'on the menu'."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 15: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "______ One has a blue whale on it, another shows a fisherman and his dog, and the door of the old bakery is covered with painted bread. The artists, who were all under twenty, asked each family what they wanted before they started."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "Every front door in Harbour Street tells a different story.",
            "Paint can be harmful if you breathe it in for a long time.",
            "The bakery in Harbour Street opens at six in the morning.",
            "Many young artists find it hard to sell their work."
          ],
          answer: 0,
          why: "'One … another … the door of the old bakery' are examples of painted doors, so the first sentence must introduce the doors. The time when the bakery opens has nothing to do with pictures."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 16: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "Noah wanted to grow tomatoes on his balcony.",
          "a. Within two months, the plants were taller than he was.",
          "b. So he moved them to the sunny side and watered them every morning.",
          "c. His first plants died because they did not get enough light."
        ]
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: [
            "b – c – a",
            "a – c – b",
            "c – b – a",
            "c – a – b"
          ],
          answer: 2,
          why: "The problem comes first (c). 'So he moved them' is the answer to the problem (b), and the tall plants are the result (a)."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 17–22: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "From Bitter Drink to Sweet Bar",
        paras: [
          "Today we think of chocolate as something sweet, but for most of its history it was a bitter drink. People in Central America were growing cacao trees more than three thousand years ago. They crushed the beans, mixed them with water and spices and poured the liquid from one cup to (17) ______ to make a thick foam. The beans were so valuable (18) ______ they were also used as money.",
          "When cacao arrived in Europe, people added sugar and drank it hot. For a long time, only rich families could afford (19) ______ it. This changed in the nineteenth century, when new machines made it possible to produce solid bars (20) ______ a low price.",
          "Now chocolate is enjoyed all over the world. However, many of the farmers (21) ______ grow cacao earn very little. Some companies have started to pay them a fairer price, and shoppers can help by reading the label (22) ______ before they buy."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "other",
            "others",
            "another",
            "the others"
          ],
          answer: 2,
          why: "One cup to a second one = 'from one cup to another'. 'Other' needs a noun after it, and 'others' is plural."
        },
        {
          q: "",
          options: [
            "as",
            "than",
            "because",
            "that"
          ],
          answer: 3,
          why: "'So + adjective + that + result': so valuable that they were used as money."
        },
        {
          q: "",
          options: [
            "buying",
            "buy",
            "bought",
            "to buy"
          ],
          answer: 3,
          why: "'Afford' is followed by a to-infinitive: afford to buy."
        },
        {
          q: "",
          options: [
            "in",
            "at",
            "with",
            "on"
          ],
          answer: 1,
          why: "We say 'at a low price', 'at a high price'."
        },
        {
          q: "",
          options: [
            "who",
            "which",
            "whose",
            "whom"
          ],
          answer: 0,
          why: "'Who' refers to people (farmers) and is the subject of 'grow'. 'Whom' is used only as an object."
        },
        {
          q: "",
          options: [
            "careful",
            "care",
            "carefully",
            "careless"
          ],
          answer: 2,
          why: "An adverb describes the verb 'reading'. 'Careful' and 'careless' are adjectives, and 'care' is a noun or verb."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 23–30: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "If you want to sleep better, ______ your phone outside the bedroom.",
          options: [
            "will leave",
            "leaving",
            "leave",
            "left"
          ],
          answer: 2,
          why: "An if-clause in the present can be followed by an imperative that gives advice: leave your phone outside."
        },
        {
          q: "The film was ______ boring that half the audience fell asleep.",
          options: [
            "so",
            "such",
            "too",
            "very"
          ],
          answer: 0,
          why: "so + adjective + that …. 'Such' needs a noun (such a boring film), and 'too' and 'very' do not go with 'that'."
        },
        {
          q: "I wish our school ______ a bigger sports hall.",
          options: [
            "has",
            "will have",
            "have",
            "had"
          ],
          answer: 3,
          why: "A wish about the present uses the past simple: I wish it had (but it doesn't)."
        },
        {
          q: "Would you mind ______ the window? It's cold in here.",
          options: [
            "to close",
            "closing",
            "close",
            "closed"
          ],
          answer: 1,
          why: "'Would you mind' is always followed by an -ing form."
        },
        {
          q: "The report must be finished by Friday. That is the ______.",
          options: [
            "deadline",
            "headline",
            "guideline",
            "timetable"
          ],
          answer: 0,
          why: "A 'deadline' is the latest time for finishing something. A 'headline' is a newspaper title, and a 'guideline' is advice."
        },
        {
          q: "Olivia asked me where I ______ my school bag.",
          options: [
            "have bought",
            "did buy",
            "buy",
            "had bought"
          ],
          answer: 3,
          why: "In reported speech, 'Where did you buy …?' becomes 'where I had bought': past perfect and no question order."
        },
        {
          q: "The village ______ my mother was born is famous for its apples.",
          options: [
            "which",
            "that",
            "where",
            "when"
          ],
          answer: 2,
          why: "'Where' = in that village. 'Which' or 'that' would need the preposition 'in': the village which my mother was born in."
        },
        {
          q: "Jack: \"Shall we meet at six outside the cinema?\" – Mia: \"______\"",
          options: [
            "It was nothing. Don't worry.",
            "I'm sorry to hear that.",
            "Yes, I have met him before.",
            "That suits me. See you there."
          ],
          answer: 3,
          why: "Jack makes a suggestion about a time and a place, and 'That suits me' accepts it. The other replies answer thanks, bad news and a question about a person."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "This bridge / build / more than / hundred years ago.",
          options: [
            "This bridge built more than a hundred years ago.",
            "This bridge was built more than hundred years ago.",
            "This bridge has been built more than a hundred years ago.",
            "This bridge was built more than a hundred years ago."
          ],
          answer: 3,
          why: "A bridge does not build itself, so we need the passive; with 'ago' it is the past simple: was built. We also say 'a hundred'."
        },
        {
          q: "I / look forward / hear / you / soon.",
          options: [
            "I look forward to hear from you soon.",
            "I look forward to hearing from you soon.",
            "I look forward hearing from you soon.",
            "I look forward to hearing you from soon."
          ],
          answer: 1,
          why: "'To' in 'look forward to' is a preposition, so it is followed by an -ing form. We 'hear from' a person who writes to us."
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
            "^^k^^ing",
            "^^k^^nee",
            "^^k^^ey",
            "^^k^^itchen"
          ],
          answer: 1,
          why: "The k in 'knee' is silent; in 'king', 'key' and 'kitchen' it is pronounced /k/."
        },
        {
          q: "",
          options: [
            "s^^ou^^p",
            "h^^ou^^se",
            "cl^^ou^^d",
            "m^^ou^^th"
          ],
          answer: 0,
          why: "'Soup' has /uː/; 'house', 'cloud' and 'mouth' have /aʊ/."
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
            "listen",
            "happen",
            "forget",
            "finish"
          ],
          answer: 2,
          why: "for-GET has the stress on the second syllable; LIS-ten, HAP-pen and FIN-ish have it on the first."
        },
        {
          q: "",
          options: [
            "beautiful",
            "popular",
            "dangerous",
            "expensive"
          ],
          answer: 3,
          why: "ex-PEN-sive has the stress on the second syllable; BEAU-ti-ful, POP-u-lar and DAN-ger-ous have it on the first."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 37–40: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "The Boy Behind the Microphone",
        paras: [
          "Leo never spoke in class if he could avoid it. His voice shook, his face turned red, and (37) ______. His teachers wrote the same comment on every report: 'A clever student who should speak more.'",
          "One day, Ms Harper, who ran the school radio club, asked him to help with the sound equipment. She knew that he liked computers, and the job did not involve (38) ______. Leo spent two happy months behind the glass, checking the sound and playing music between the programmes.",
          "Then, ten minutes before a Friday show, the presenter lost her voice. Everyone in the room looked at Leo. He wanted to run away, but there was nobody else (39) ______. He sat down, closed his eyes and began to read. Without an audience in front of him, he discovered, his voice did not shake at all.",
          "Leo now presents his own weekly programme about science. Little by little, the confidence he found in the small studio has followed him into the classroom. Last week, he gave a talk to the whole year group. His hands were cold, but (40) ______. Afterwards, a younger boy asked him how he had become so good at speaking. 'By starting in a room where no one could see me,' Leo answered."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "forgetting every word he wanted to say",
            "he was happy to answer first",
            "he forgot every word he wanted to say",
            "which made his voice louder"
          ],
          answer: 2,
          why: "'And' joins a third clause with a subject and a verb to the list of problems. 'Forgetting …' has no subject, and 'happy to answer' contradicts the text."
        },
        {
          q: "",
          options: [
            "to talk to anyone",
            "talking to anyone",
            "using a computer",
            "he talked to people"
          ],
          answer: 1,
          why: "'Involve' is followed by an -ing form, and this job suited a shy boy because he did not have to speak. It did involve computers."
        },
        {
          q: "",
          options: [
            "which knew the programme",
            "knew the programme well",
            "to be knowing the programme",
            "who knew the programme"
          ],
          answer: 3,
          why: "'Nobody else' is about people, so the clause begins with 'who'. 'Knew' alone cannot follow 'there was nobody else' without 'who'."
        },
        {
          q: "",
          options: [
            "his words came out clearly",
            "he could not say a single word",
            "because he was still very shy",
            "his voice was shaking again"
          ],
          answer: 0,
          why: "'But' shows a contrast with 'cold hands', and the younger boy says he was 'so good at speaking'. So the talk went well."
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
  vnTip: "Câu hỏi \"refers to\": đáp án gần như luôn là danh từ đứng ngay trước đại từ. Thay thử danh từ đó vào câu, nếu câu vẫn hợp nghĩa thì đó là đáp án."
};
