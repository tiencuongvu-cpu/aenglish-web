import type { CourseCheck } from "../types";

/** Grade 10 Entrance English, mock exam 15: a full 40-question paper in the order and question types of the 2026 Hà Nội paper. All texts and questions are original. */
export const G9_M15: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M15",
  title: "Mock exam 15",
  covers: "The whole paper",
  minutes: 60,
  intro: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes, in the order of the 2026 paper. Its texts are about online shopping, a first-aid course, a street named after a cat, the way animals sleep and a village that saved its school.",
  exercises: [
    {
      kind: "choice",
      title: "Questions 1–6: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "The Hidden Cost of a Click",
        paras: [
          "It has never been easier to shop. You choose a pair of shoes on your phone, press a button, and the next day they are at your door. If they do not fit, you simply send them back. Every year, however, this simple process fills thousands of lorries and uses mountains of cardboard.",
          "The biggest problem is not what people buy but what they return. In some countries, about one third of all clothes bought online are sent back. Many shoppers order the same shirt in three sizes and keep only one. What happens to the other two? Checking, cleaning and packing them again costs money, so some companies find it cheaper to throw returned goods away, even when they are perfectly new.",
          "Fortunately, there are signs of change. Some shops now charge a small amount for returns, and the number of parcels has dropped quickly. Others show their clothes on people of different heights, which helps customers to choose the right size the first time. In several cities, parcels are delivered by bicycle to a shop on the corner instead of to each front door.",
          "Shoppers can help as well. Experts suggest waiting one day before you press the button. They also recommend choosing slower delivery, because a lorry that leaves when it is full makes fewer trips than one that leaves half empty. None of this means that shopping online is always worse than driving to a store. It means that a click is not as light as it looks."
        ]
      },
      items: [
        {
          q: "The word 'cheaper' in paragraph 2 is OPPOSITE in meaning to ______.",
          options: [
            "less expensive",
            "more expensive",
            "more useful",
            "less difficult"
          ],
          answer: 1,
          why: "'Cheap' means low in price, so the opposite of 'cheaper' is 'more expensive'. 'Less expensive' means the same as 'cheaper'."
        },
        {
          q: "The word 'them' in 'packing them again' (paragraph 2) refers to ______.",
          options: [
            "the shoppers",
            "the companies",
            "the returned shirts",
            "the lorries"
          ],
          answer: 2,
          why: "The question before asks what happens to 'the other two', that is, the two shirts that are sent back. These are checked, cleaned and packed."
        },
        {
          q: "The word 'dropped' in paragraph 3 is CLOSEST in meaning to ______.",
          options: [
            "broken",
            "grown",
            "stayed the same",
            "fallen"
          ],
          answer: 3,
          why: "When people must pay for returns, they return less, so the number has become smaller: 'fallen'. The parcels were not dropped on the floor."
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "One third of online shoppers never return anything.",
            "Some companies throw away returned goods that are still new.",
            "All shops now ask customers to pay for returns.",
            "Shopping online is always worse than going to a store."
          ],
          answer: 1,
          why: "Paragraph 2 says some companies throw returned goods away, 'even when they are perfectly new'. One third of the clothes are returned, only 'some shops' charge, and the last paragraph says online shopping is not always worse."
        },
        {
          q: "Why do experts recommend slower delivery?",
          options: [
            "Customers have more time to choose the right size.",
            "Bicycles are always slower than lorries.",
            "It costs companies less to clean the goods.",
            "The lorries can wait until they are full."
          ],
          answer: 3,
          why: "Paragraph 4: 'a lorry that leaves when it is full makes fewer trips'. So fewer journeys are needed for the same number of parcels."
        },
        {
          q: "What is the passage mainly about?",
          options: [
            "how to find the cheapest clothes on the internet",
            "the effects of online shopping and ways to make it less harmful",
            "why people should stop buying things online",
            "the history of shopping from stores to phones"
          ],
          answer: 1,
          why: "The first half describes the problems (lorries, cardboard, returns) and the second half the solutions. The writer does not tell people to stop, and there is no advice on prices or history."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 7–8: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "NOTICE IN A LIBRARY: \"Food and hot drinks are not permitted. Water is fine.\"",
          options: [
            "You may bring food if it is not hot.",
            "You may drink water here, but you may not eat.",
            "The water in this library is good for you.",
            "You have to pay a fine for water."
          ],
          answer: 1,
          why: "'Not permitted' means not allowed. 'Fine' means acceptable here; it is not the money that you pay as a punishment, and all food is forbidden."
        },
        {
          q: "SIGN ON A BUS: \"Please have the exact fare ready.\"",
          options: [
            "The bus will be ready in exactly one minute.",
            "The driver will give you change for a large note.",
            "Prepare the right amount of money before you pay.",
            "Travelling on this bus is free today."
          ],
          answer: 2,
          why: "'Fare' is the price of a journey, and 'exact' means that the driver does not need to give you change."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 9–10: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "The last time it snowed here was in 2019.",
          options: [
            "It has snowed here since 2019.",
            "It hasn't snowed here since 2019.",
            "It didn't snow here in 2019.",
            "It hasn't snowed here for 2019."
          ],
          answer: 1,
          why: "'The last time … was in 2019' = it has not happened since that year. 'For' goes with a length of time, not a year."
        },
        {
          q: "They are going to open a new library in our town.",
          options: [
            "A new library is going to open by our town.",
            "A new library is going to being opened in our town.",
            "A new library was going to be opened in our town.",
            "A new library is going to be opened in our town."
          ],
          answer: 3,
          why: "Passive with 'be going to': is going to + be + past participle. 'Was going to' would mean that the plan has changed."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 11–14: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "LEARN FIRST AID IN ONE DAY",
        paras: [
          "Would you know what to do if somebody (11) ______ hurt in front of you? Most people would not.",
          "Our one-day course teaches you how to stop bleeding, treat a burn and call (12) ______ help.",
          "The course is open to everybody (13) ______ the age of 14. No experience is needed.",
          "You will practise on plastic models, so wear (14) ______ clothes. Book your place at the fire station before Sunday."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "gets",
            "will get",
            "has got",
            "got"
          ],
          answer: 3,
          why: "'Would you know' belongs to the second conditional, so the if-clause is in the past simple: if somebody got hurt."
        },
        {
          q: "",
          options: [
            "to",
            "for",
            "at",
            "of"
          ],
          answer: 1,
          why: "'Call for help' means ask people to come and help you."
        },
        {
          q: "",
          options: [
            "up",
            "on",
            "over",
            "more"
          ],
          answer: 2,
          why: "'Over the age of 14' means older than 14. 'More' would need 'than'."
        },
        {
          q: "",
          options: [
            "comfort",
            "comfortably",
            "uncomfortable",
            "comfortable"
          ],
          answer: 3,
          why: "We need an adjective before 'clothes', and for practical work the clothes should be easy to move in. 'Comfort' is a noun and 'comfortably' an adverb."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 15: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "There is a short road in the town of Ferndale called Whisker Lane. ______ For eleven years, he waited at the crossing each morning with the schoolchildren, and drivers learned to slow down when they saw his orange tail."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "Most roads in Ferndale are named after trees.",
            "Orange cats are more often male than female.",
            "It was named after a cat who lived there.",
            "The school on this road is going to be rebuilt."
          ],
          answer: 2,
          why: "'He waited … his orange tail' needs an animal that has just been introduced. Only the sentence about the cat who gave the road its name does this."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 16: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "Amy's new trainers were too small, so she took them back to the shop.",
          "a. Unfortunately, there were none left in a bigger size.",
          "b. She chose the second, and a parcel came three days later.",
          "c. The assistant offered to return her money or to order another pair."
        ]
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: [
            "a – c – b",
            "c – b – a",
            "b – a – c",
            "c – a – b"
          ],
          answer: 0,
          why: "First she learns that there is no bigger size (a). Because of this, the assistant gives her two possibilities (c). 'The second' (b) is the second possibility, ordering a pair."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 17–22: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "How Animals Sleep",
        paras: [
          "All animals need rest, (17) ______ they do not all sleep as we do. A giraffe sleeps for less than two hours a day, usually for only a few minutes (18) ______ a time. A brown bat, on the other hand, may sleep for twenty.",
          "Animals that live in danger have to be careful. Ducks often sleep in a row, and the ones at the two ends keep one eye (19) ______. Half of the brain sleeps while the other half watches for enemies. Dolphins do something (20) ______, because they must come up to breathe.",
          "Sleep seems to help animals to learn, too. In one study, young birds that had heard a new song repeated it (21) ______ accurately after a night's sleep. Scientists still do not know everything about sleep. But if so many animals take the risk of closing their eyes, it (22) ______ be very important indeed."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "but",
            "or",
            "so",
            "because"
          ],
          answer: 0,
          why: "The two ideas contrast: all animals need rest, but in different ways."
        },
        {
          q: "",
          options: [
            "in",
            "at",
            "on",
            "by"
          ],
          answer: 1,
          why: "'For a few minutes at a time' means in separate short periods. 'In time' means early enough."
        },
        {
          q: "",
          options: [
            "open",
            "opening",
            "to open",
            "opens"
          ],
          answer: 0,
          why: "keep + object + adjective: keep one eye open."
        },
        {
          q: "",
          options: [
            "same",
            "similar",
            "alike",
            "like"
          ],
          answer: 1,
          why: "'Something similar' is right: an adjective follows 'something'. 'Same' needs 'the', and 'like' needs an object after it."
        },
        {
          q: "",
          options: [
            "most",
            "much",
            "many",
            "more"
          ],
          answer: 3,
          why: "The singing after sleep is compared with the singing before sleep, so we need the comparative: more accurately."
        },
        {
          q: "",
          options: [
            "can't",
            "would rather",
            "needn't",
            "must"
          ],
          answer: 3,
          why: "The writer draws a logical conclusion from the facts: it must be important. 'Can't' would be the opposite conclusion."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 23–30: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "The dog ______ tail is white belongs to Mr Hill.",
          options: [
            "which",
            "who",
            "whose",
            "its"
          ],
          answer: 2,
          why: "The tail belongs to the dog, so we need the possessive pronoun 'whose'. 'Its' cannot join two clauses."
        },
        {
          q: "I'm really looking forward to ______ my cousins again.",
          options: [
            "seeing",
            "see",
            "saw",
            "have seen"
          ],
          answer: 0,
          why: "'To' in 'look forward to' is a preposition, so an -ing form follows."
        },
        {
          q: "How about ______ a cake for Grandma's birthday?",
          options: [
            "to bake",
            "bake",
            "we bake",
            "baking"
          ],
          answer: 3,
          why: "'How about' makes a suggestion and is followed by an -ing form."
        },
        {
          q: "He is a very ______ worker. He never arrives late or forgets a task.",
          options: [
            "reliable",
            "careless",
            "forgetful",
            "nervous"
          ],
          answer: 0,
          why: "Someone you can trust to do things well and on time is 'reliable'. 'Careless' and 'forgetful' are the opposite of the description."
        },
        {
          q: "My keys aren't in my bag. I ______ them at school.",
          options: [
            "must have left",
            "must leave",
            "should leave",
            "can't have left"
          ],
          answer: 0,
          why: "'Must have + past participle' shows that we are almost sure about something in the past. 'Can't have left' would mean that it is impossible."
        },
        {
          q: "______ of the two films was good, so we were disappointed.",
          options: [
            "Both",
            "None",
            "Either",
            "Neither"
          ],
          answer: 3,
          why: "For two things with a negative meaning we use 'neither'. 'None' is for three or more, and 'both' would need 'were'."
        },
        {
          q: "The plane took ______ an hour late because of the fog.",
          options: [
            "up",
            "out",
            "off",
            "over"
          ],
          answer: 2,
          why: "'Take off' means leave the ground. 'Take up' means start a hobby, and 'take over' means get control of something."
        },
        {
          q: "Mum: \"You look pale. What's the matter?\" – Theo: \"______\"",
          options: [
            "I've got a terrible headache.",
            "It's a matter of time.",
            "I look like my father.",
            "Nothing matters to me."
          ],
          answer: 0,
          why: "'What's the matter?' asks what is wrong with you, so Theo describes his health problem."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "If / I / be / you / I / not buy / such / expensive phone.",
          options: [
            "If I were you, I wouldn't buy such an expensive phone.",
            "If I were you, I wouldn't buy such expensive phone.",
            "If I were you, I won't buy such an expensive phone.",
            "If I am you, I wouldn't buy such an expensive phone."
          ],
          answer: 0,
          why: "Second conditional for advice: If I were you, I would(n't) + verb. 'Phone' is countable and singular: such an expensive phone."
        },
        {
          q: "He / be / interested / learn / how / robots / work.",
          options: [
            "He is interested in learning how do robots work.",
            "He is interested in learning how robots work.",
            "He is interesting in learning how robots work.",
            "He is interested to learning how robots work."
          ],
          answer: 1,
          why: "interested in + -ing form. After a question word inside a sentence we use normal word order, without 'do'."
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
            "^^b^^ook",
            "clim^^b^^",
            "ta^^b^^le",
            "jo^^b^^"
          ],
          answer: 1,
          why: "The b in 'climb' is silent; in 'book', 'table' and 'job' it is pronounced /b/."
        },
        {
          q: "",
          options: [
            "plann^^ed^^",
            "call^^ed^^",
            "enjoy^^ed^^",
            "miss^^ed^^"
          ],
          answer: 3,
          why: "After the voiceless sound /s/, the ending is /t/: missed. After /n/, /l/ and /ɔɪ/ it is /d/."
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
            "problem",
            "member",
            "mistake",
            "lesson"
          ],
          answer: 2,
          why: "mis-TAKE has the stress on the second syllable; PROB-lem, MEM-ber and LES-son have it on the first."
        },
        {
          q: "",
          options: [
            "relax",
            "finish",
            "open",
            "borrow"
          ],
          answer: 0,
          why: "re-LAX has the stress on the second syllable; FIN-ish, O-pen and BOR-row have it on the first."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 37–40: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "The School with Six Students",
        paras: [
          "Two years ago, the primary school in the mountain village of Tolva had only six students. In March, a letter arrived from the regional office. It said that the school would close in the summer, and that the children (37) ______ to a town forty kilometres away.",
          "The villagers were sad, but they did not waste time complaining. At a meeting in the school hall, somebody pointed out that the village had eleven empty houses. 'We don't have too many schools,' said the baker. 'We have (38) ______.' That evening, they decided to invite new families.",
          "They repaired three of the houses themselves and put an advertisement on the internet: a home with a low rent, clean air, and a school (39) ______. They expected a few answers. Within two weeks, they had received more than nine hundred, some of them from the other side of the world.",
          "Today, seven new families live in Tolva. There is a computer engineer, a potter and a couple who make cheese. The school has nineteen students, and the regional office has promised to keep it open. Of course, mountain life does not suit everybody, and one family left after the first winter. But on weekdays at half past ten, (40) ______. 'It's the noisiest time of the day,' says the baker, standing at the door of his shop. 'I wouldn't miss it for anything.'"
        ]
      },
      items: [
        {
          q: "",
          options: [
            "will take by bus",
            "would take the bus driver",
            "would be taken by bus",
            "to be taken by bus"
          ],
          answer: 2,
          why: "In reported speech 'will' becomes 'would', and somebody else takes the children: would be taken. 'To be taken' cannot be the main verb after 'the children'."
        },
        {
          q: "",
          options: [
            "too little families",
            "too many children",
            "too few families",
            "not enough empty houses"
          ],
          answer: 2,
          why: "The baker corrects the idea: the problem is the small number of families. 'Families' is countable, so 'too few', not 'too little'. Empty houses are plentiful: there are eleven."
        },
        {
          q: "",
          options: [
            "where every child is known by name",
            "which every child is known by name",
            "where nobody knows the children",
            "that it is known by every child"
          ],
          answer: 0,
          why: "'Where' = in that school. The advertisement wants to attract families, so the information must be positive. 'Which' would need 'in'."
        },
        {
          q: "",
          options: [
            "the village is completely silent again",
            "the whole village can hear children to play",
            "the whole village can hear children playing",
            "hearing children playing in the whole village"
          ],
          answer: 2,
          why: "The baker talks about 'the noisiest time of the day', so there is noise from the school break. After 'hear + object' we use an -ing form, and the clause needs a full verb."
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
  vnTip: "Phần phát âm: nhớ nhóm đuôi -ed (/t/, /d/, /ɪd/) và đuôi -s/-es (/s/, /z/, /ɪz/), các chữ câm như k trong knee, b trong climb. Đọc thầm cả bốn từ rồi mới chọn."
};
