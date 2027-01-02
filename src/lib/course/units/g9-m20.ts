import type { CourseCheck } from "../types";

/** Grade 10 Entrance English, mock exam 20: a full 40-question paper in the order and question types of the 2026 Hà Nội paper. All texts and questions are original. */
export const G9_M20: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M20",
  title: "Mock exam 20",
  covers: "The whole paper",
  minutes: 60,
  intro: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes, in the order of the 2026 paper. Its texts are about learning from failure, a farewell evening, a beekeeper's shop, ancient ice and two villages that built a bridge. This paper is a little harder than the real one and makes a good last rehearsal.",
  exercises: [
    {
      kind: "choice",
      title: "Questions 1–6: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "The Museum of Mistakes",
        paras: [
          "Most museums display things that worked. In the small town of Helden, there is one that does the opposite. Its rooms are filled with products that nobody wanted to buy: a bicycle with square wheels, a fork that tells you to eat more slowly, a perfume that smelled of smoke. Visitors laugh as they walk round, but many of them leave in a thoughtful mood.",
          "The founder, Dr Karin Holm, spent twenty years giving advice to companies. She noticed that they loved to talk about success and hid their failures like a family secret. 'As a result, they made the same mistakes again and again,' she says. Next to each object, a short text describes what its inventors hoped for, what they overlooked and, whenever possible, what they did next.",
          "That last part is the most surprising. The team behind the smoky perfume later produced one of the best-selling soaps in the country. The engineer who designed a useless umbrella used the same folding system for a tent that now protects families after earthquakes. Failure, the museum suggests, is often only the first half of a story.",
          "Schools have become the museum's most enthusiastic guests. At the end of each visit, students are invited to write down a failure of their own and pin it to a wall. Some notes are funny, and others are painfully honest. Dr Holm reads them all. What strikes her, she says, is how relieved the students look when they discover that everybody else has something to pin up as well. She has added a note of her own. It says: 'My first museum closed after six weeks.'"
        ]
      },
      items: [
        {
          q: "The word 'success' in paragraph 2 is OPPOSITE in meaning to ______.",
          options: [
            "victory",
            "failure",
            "advice",
            "business"
          ],
          answer: 1,
          why: "The same sentence contrasts the two ideas: companies 'loved to talk about success and hid their failures'. 'Victory' is close to 'success' in meaning."
        },
        {
          q: "The word 'it' in 'pin it to a wall' (paragraph 4) refers to ______.",
          options: [
            "the museum",
            "a note about a failure",
            "a wall",
            "the end of each visit"
          ],
          answer: 1,
          why: "Students 'write down a failure of their own and pin it to a wall', so they pin the piece of paper with their failure. The next sentence calls these papers 'notes'."
        },
        {
          q: "The word 'overlooked' in paragraph 2 is CLOSEST in meaning to ______.",
          options: [
            "looked at carefully",
            "wanted to hide",
            "checked twice",
            "failed to notice"
          ],
          answer: 3,
          why: "The products failed because the inventors did not see a problem. 'Overlook' means fail to notice; it does not mean look over something carefully."
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "An idea from an unsuccessful umbrella was later used for a tent.",
            "The perfume that smelled of smoke became a best-seller.",
            "Dr Holm's first museum was a great success.",
            "Companies were happy to talk about their mistakes."
          ],
          answer: 0,
          why: "Paragraph 3: the engineer 'used the same folding system for a tent'. It was a soap that sold well, the first museum 'closed after six weeks', and companies hid their failures."
        },
        {
          q: "Why do the students look relieved?",
          options: [
            "They have reached the end of a long visit.",
            "They see that other people have failed as well.",
            "They do not have to write anything down.",
            "They have won a prize for their notes."
          ],
          answer: 1,
          why: "Paragraph 4: they 'discover that everybody else has something to pin up as well'. So they feel less alone with their own failures."
        },
        {
          q: "What is the passage mainly about?",
          options: [
            "a museum that shows how people can learn from failure",
            "strange products that are on sale in a small town",
            "the best way to open a museum in a small town",
            "the risks that students should never take"
          ],
          answer: 0,
          why: "The museum exists so that mistakes are not hidden and repeated, and the examples show failures that led to success. This is the opposite of telling people not to take risks."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 7–8: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "NOTICE: \"Payment is due within 30 days of the date on this letter.\"",
          options: [
            "You have 30 days from the date of the letter to pay.",
            "You must wait 30 days before you can pay.",
            "You will receive money in 30 days.",
            "You have to pay on the 30th of every month."
          ],
          answer: 0,
          why: "'Due within 30 days' gives the latest time for paying. It does not mean that you must wait, and it is you who pays."
        },
        {
          q: "SIGN: \"Unattended bags will be removed.\"",
          options: [
            "Staff will carry your bags for you.",
            "You must take your things out of your bag.",
            "Do not leave your bag alone here.",
            "Bags may be left here for a short time."
          ],
          answer: 2,
          why: "'Unattended' means that nobody is staying with the bag. Such bags will be taken away, so you must keep yours with you."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 9–10: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "Nobody but Clara knew the answer.",
          options: [
            "Everybody knew the answer except Clara.",
            "Clara didn't know the answer, and nobody else did.",
            "Clara knew nobody who could answer.",
            "Clara was the only person who knew the answer."
          ],
          answer: 3,
          why: "'Nobody but Clara' = nobody except Clara. So she knew it and the others did not."
        },
        {
          q: "It is believed that the painting was stolen in the 1930s.",
          options: [
            "The painting is believed to have been stolen in the 1930s.",
            "The painting is believed to be stolen in the 1930s.",
            "The painting believes to have been stolen in the 1930s.",
            "The painting was believed to steal in the 1930s."
          ],
          answer: 0,
          why: "People believe it now ('is believed'), but the stealing happened earlier and is passive: to have been + past participle."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 11–14: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "YEAR 9 FAREWELL EVENING",
        paras: [
          "Four years have gone (11) ______ quickly! Join us for one last evening together on Friday 26 June in the school garden.",
          "There will be food, music and a short film made (12) ______ of your own photos and videos. Send them to Mr Hughes by 12 June.",
          "You may bring one guest, (13) ______ that you tell us his or her name in advance.",
          "Please do not park in front of the school, as the road has to be kept (14) ______ for the fire service."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "over",
            "on",
            "out",
            "by"
          ],
          answer: 3,
          why: "'Go by' means pass, when we talk about time."
        },
        {
          q: "",
          options: [
            "off",
            "over",
            "up",
            "for"
          ],
          answer: 2,
          why: "'Be made up of' means consist of: the film consists of your photos and videos. 'Made for' and 'made off' do not go with 'of'."
        },
        {
          q: "",
          options: [
            "provided",
            "unless",
            "although",
            "except for"
          ],
          answer: 0,
          why: "'Provided that' means 'only if': you may bring a guest on this condition."
        },
        {
          q: "",
          options: [
            "clearly",
            "clear",
            "clearing",
            "clearance"
          ],
          answer: 1,
          why: "keep + object + adjective; in the passive, 'be kept clear' (free of cars)."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 15: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "Beekeeper Joan Miller sells her honey from a wooden box at the end of her garden. There is no assistant, no camera and no lock, only a price list and a tin for the money. ______ 'In eleven years, the tin has been short only twice,' she says, 'and once it was my own mistake.'"
        ]
      },
      items: [
        {
          q: "",
          options: [
            "Honey should be kept in a dry place, away from sunlight.",
            "She bought her first bees from a farmer in the next valley.",
            "Cameras have become much cheaper over the past eleven years.",
            "People often ask her whether she is worried about thieves."
          ],
          answer: 3,
          why: "Joan's words answer a question about trusting strangers: the right money was almost always in the tin. So the gap must introduce the question about thieves."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 16: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "Few people believed that the old cinema could be saved.",
          "a. Within a year, they had raised enough to buy the building.",
          "b. Tonight, the first film will be shown there, and every seat has been sold.",
          "c. Nevertheless, a group of students set up a website and asked for small gifts of money."
        ]
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: [
            "a – b – c",
            "c – b – a",
            "c – a – b",
            "b – a – c"
          ],
          answer: 2,
          why: "'Nevertheless' (c) contrasts with 'Few people believed'. 'They' (a) means the students, who raised the money. 'Tonight' (b) is the happy end of the story."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 17–22: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Reading the Ice",
        paras: [
          "In a cold room in Copenhagen, long tubes of ice are stored like books in a library. They were drilled out of the ice sheet in Greenland, and the deepest of them (17) ______ from snow that fell more than a hundred thousand years ago.",
          "Every winter, new snow presses down on the old layer, and tiny bubbles of air (18) ______ inside. When scientists melt a small piece, they can measure exactly what the air was like (19) ______ the snow fell. Dark lines show when a volcano erupted, and even the smoke of ancient factories has left its mark.",
          "The ice tells us that the climate has always changed, but seldom (20) ______ quickly as it is changing today. This is why researchers are in a hurry. Many mountain glaciers are melting so fast that their history (21) ______ for ever. An international team is now collecting ice from twenty mountains and taking it to Antarctica, (22) ______ it can be kept safely for scientists who have not yet been born."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "formed by",
            "has formed",
            "was formed",
            "is forming"
          ],
          answer: 2,
          why: "The snow was turned into ice long ago: past simple passive, 'was formed from'. 'The deepest of them' is singular here (one tube)."
        },
        {
          q: "",
          options: [
            "trap",
            "are trapping",
            "trapped by",
            "are trapped"
          ],
          answer: 3,
          why: "The air cannot leave the ice; it is caught there. So the passive is needed, and it happens every winter: present simple."
        },
        {
          q: "",
          options: [
            "in time",
            "at the time",
            "on time",
            "at times"
          ],
          answer: 1,
          why: "'At the time (when) the snow fell' names one moment in the past. 'At times' means sometimes, and 'on time' means not late."
        },
        {
          q: "",
          options: [
            "so",
            "as",
            "more",
            "than"
          ],
          answer: 1,
          why: "'As quickly as': the second 'as' is already in the sentence, so the first one is needed."
        },
        {
          q: "",
          options: [
            "may lose",
            "may have lost",
            "can lose",
            "may be lost"
          ],
          answer: 3,
          why: "The history does not lose anything; people lose it. So we need the passive after the modal."
        },
        {
          q: "",
          options: [
            "where",
            "which",
            "when",
            "there"
          ],
          answer: 0,
          why: "'Where' = in Antarctica. 'Which' would need 'in', and 'there' cannot join two clauses."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 23–30: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "So heavy ______ that we couldn't lift it.",
          options: [
            "the box was",
            "was the box",
            "were the box",
            "did the box be"
          ],
          answer: 1,
          why: "When 'So + adjective' begins the sentence, the verb comes before the subject. 'The box' is singular."
        },
        {
          q: "She insisted ______ for the meal, although it was my birthday.",
          options: [
            "to pay",
            "paying",
            "on paying",
            "for paying"
          ],
          answer: 2,
          why: "'Insist on doing something' is the only correct pattern."
        },
        {
          q: "The thief got ______ with only ten pounds and an old umbrella.",
          options: [
            "over",
            "up",
            "through",
            "away"
          ],
          answer: 3,
          why: "'Get away with' means escape with something. 'Get over' means recover from an illness, and 'get through' means finish or survive."
        },
        {
          q: "If you had listened to me then, you ______ in trouble now.",
          options: [
            "wouldn't have been",
            "won't be",
            "aren't",
            "wouldn't be"
          ],
          answer: 3,
          why: "Mixed conditional: the condition is in the past (had listened), but the result is in the present (now), so 'would + verb'."
        },
        {
          q: "This is one of the songs that ______ always on the radio.",
          options: [
            "are",
            "is",
            "has been",
            "be"
          ],
          answer: 0,
          why: "'That' refers to the plural noun 'songs', so the verb is plural."
        },
        {
          q: "You'd better write the password down in ______ you forget it.",
          options: [
            "case",
            "order",
            "time",
            "fact"
          ],
          answer: 0,
          why: "'In case' + clause means because something might happen. 'In order' needs 'to' or 'that' and shows purpose."
        },
        {
          q: "It was very ______ of Hugo to admit that he was wrong.",
          options: [
            "bravely",
            "bravery",
            "brave",
            "bravest"
          ],
          answer: 2,
          why: "After 'It was very' we need an adjective. 'Bravery' is a noun and 'bravely' an adverb."
        },
        {
          q: "Chris: \"Do you think it will stop raining soon?\" – Meg: \"______\"",
          options: [
            "I hope so. We've got a match at four.",
            "I hope not. I hate the rain.",
            "Yes, it rained yesterday.",
            "I don't think it's raining soon."
          ],
          answer: 0,
          why: "Meg wants the rain to stop because she has a match, so 'I hope so' fits. 'I hope not' would mean that she wants more rain, which contradicts 'I hate the rain'."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "He / speak / as if / he / know / everything / about / art.",
          options: [
            "He speaks as if he had know everything about art.",
            "He speaks as if he knowing everything about art.",
            "He speak as if he knew everything about art.",
            "He speaks as if he knew everything about art."
          ],
          answer: 3,
          why: "'As if' + past simple shows that the idea is not real: he does not know everything. The verb 'speaks' needs -s."
        },
        {
          q: "It / be / my brother / teach / me / ride / bicycle.",
          options: [
            "It was my brother taught me to ride a bicycle.",
            "It was my brother who taught me to ride a bicycle.",
            "It was my brother who taught me riding a bicycle.",
            "It was my brother whom taught me to ride a bicycle."
          ],
          answer: 1,
          why: "'It was … who …' gives emphasis to the person. 'Who' is the subject of 'taught', and 'teach someone to do something' needs a to-infinitive."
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
            "^^w^^inter",
            "^^w^^orld",
            "^^w^^atch",
            "^^w^^rist"
          ],
          answer: 3,
          why: "The w in 'wrist' is silent; in the other words it is pronounced /w/."
        },
        {
          q: "",
          options: [
            "mi^^ss^^ion",
            "pen^^s^^ion",
            "deci^^s^^ion",
            "permi^^ss^^ion"
          ],
          answer: 2,
          why: "In 'decision' the sound is the voiced /ʒ/; in 'mission', 'pension' and 'permission' it is /ʃ/."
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
            "process",
            "access",
            "success",
            "progress"
          ],
          answer: 2,
          why: "suc-CESS has the stress on the second syllable; the nouns PRO-cess, AC-cess and PRO-gress have it on the first."
        },
        {
          q: "",
          options: [
            "education",
            "communicate",
            "population",
            "information"
          ],
          answer: 1,
          why: "com-MU-ni-cate has the stress on the second syllable; words ending in -tion have it just before the ending: ed-u-CA-tion, pop-u-LA-tion, in-for-MA-tion."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 37–40: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "The Bridge Between Two Villages",
        paras: [
          "For as long as anyone could remember, the villages of Upper and Lower Brenn had not been friends. Nobody knew exactly how the quarrel had begun. Some said that it was about a cow, and others blamed a wedding (37) ______. Only the river between them was certain, and it could be crossed only by a path that added an hour to every journey.",
          "Then a storm damaged the road on the lower side, and an eight-year-old girl became seriously ill. The nearest doctor lived in Upper Brenn. He waded through the cold water in the dark, (38) ______. By morning, the girl was out of danger, and something else had changed, too.",
          "The following spring, people from both sides met to build a wooden bridge. At first, each village worked from its own bank, and they hardly spoke. However, two halves of a bridge (39) ______, so sooner or later somebody had to shout a number across the water. By the third week, they were sharing their lunch.",
          "The bridge is only twenty-two metres long. Engineers would not look at it twice. Yet on the first Sunday in May, both villages carry their tables onto it and eat together above the water. The girl who was ill is now the doctor in Upper Brenn. She was asked to write the words for the sign at the entrance. She thought for a long time, and in the end she chose just one line: '(40) ______.'"
        ]
      },
      items: [
        {
          q: "",
          options: [
            "which nobody had been invited",
            "to which nobody had been invited",
            "to that nobody had been invited",
            "where nobody had been invited to"
          ],
          answer: 1,
          why: "'Invite someone to a wedding': the preposition 'to' can stand before 'which', but not before 'that'. With 'where' we do not repeat 'to'."
        },
        {
          q: "",
          options: [
            "carried his bag above his head",
            "he carried his bag above his head",
            "carrying his bag above his head",
            "to carrying his bag above his head"
          ],
          answer: 2,
          why: "An -ing phrase after the comma shows a second action at the same time. 'Carried' would need 'and', and 'he carried' would join two sentences with only a comma."
        },
        {
          q: "",
          options: [
            "have to meet in the middle",
            "having to meet in the middle",
            "have to be met by the engineers",
            "never need to touch each other"
          ],
          answer: 0,
          why: "The clause needs a full verb, and a bridge is useful only if its two halves join. This is why the two groups had to talk to each other."
        },
        {
          q: "",
          options: [
            "The river is too deep for a bridge",
            "Because the river had kept us apart",
            "It was never the river that kept us apart",
            "Please do not walk on this bridge at night"
          ],
          answer: 2,
          why: "The story shows that the old quarrel, not the water, separated the villages. 'Because …' alone is not a full sentence, and a warning or a fact about depth would not end the story."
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
  vnTip: "Đề cuối: làm đúng 60 phút, tắt điện thoại, tô đáp án ra giấy như thi thật. Dành 5 phút cuối soát lại các câu đã đánh dấu, chỉ đổi đáp án khi có lý do rõ ràng."
};
