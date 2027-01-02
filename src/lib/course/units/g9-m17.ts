import type { CourseCheck } from "../types";

/** Grade 10 Entrance English, mock exam 17: a full 40-question paper in the order and question types of the 2026 Hà Nội paper. All texts and questions are original. */
export const G9_M17: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M17",
  title: "Mock exam 17",
  covers: "The whole paper",
  minutes: 60,
  intro: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes, in the order of the 2026 paper. Its texts are about jobs in the space industry, tree planting, a street piano, sign languages and a farmer who found an ancient floor. This paper is a little harder than the real one.",
  exercises: [
    {
      kind: "choice",
      title: "Questions 1–6: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "You Don't Have to Be an Astronaut",
        paras: [
          "Ask a child about working in space, and he or she will probably imagine an astronaut floating above the Earth. In reality, astronauts make up a tiny part of the space industry. For every person who leaves the planet, thousands stay firmly on the ground, and many of them have never studied rocket science.",
          "Consider Priya Nair, who designs meals for space crews. Food loses much of its taste in space, and crumbs can damage equipment, so bread is replaced by flat wraps. Her colleague Tom Becker is a tailor. He spent eleven months sewing a single glove, because astronauts must be able to hold a screwdriver while protected from extreme cold. Elsewhere, lawyers argue about who is responsible when an old satellite falls on a farm.",
          "The industry is growing rapidly, mainly because launching a satellite has become far less expensive. Small companies can now afford to send up their own, and the pictures are used to predict harvests, follow storms and find illegal fishing boats. All this information has to be studied by people who understand farming, weather or the sea rather than engines.",
          "Employers say that they are often disappointed by applications that list only school marks. They would rather meet someone who has finished a project, however modest, and can explain what went wrong. 'Curiosity is the one thing we cannot teach,' says Priya, who originally trained as a school cook. She applied for her job because of an advertisement that everyone else in her kitchen had laughed at."
        ]
      },
      items: [
        {
          q: "The word 'rapidly' in paragraph 3 is OPPOSITE in meaning to ______.",
          options: [
            "slowly",
            "quickly",
            "safely",
            "secretly"
          ],
          answer: 0,
          why: "'Rapidly' means very fast, so the opposite is 'slowly'. 'Quickly' is a synonym."
        },
        {
          q: "The word 'them' in 'many of them have never studied rocket science' (paragraph 1) refers to ______.",
          options: [
            "astronauts",
            "the people who stay on the ground",
            "children",
            "planets"
          ],
          answer: 1,
          why: "The sentence contrasts one person who leaves the planet with 'thousands' who 'stay firmly on the ground'. 'Many of them' continues with these thousands."
        },
        {
          q: "The word 'modest' in paragraph 4 is CLOSEST in meaning to ______.",
          options: [
            "expensive",
            "perfect",
            "small",
            "dangerous"
          ],
          answer: 2,
          why: "'However modest' means 'even if it is small or simple'. Employers want a finished project, and its size is not important."
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "Most people in the space industry have been to space.",
            "Astronauts eat bread in space because it is easy to store.",
            "Sending a satellite into space costs much less than it did before.",
            "Priya studied engineering before she got her job."
          ],
          answer: 2,
          why: "Paragraph 3 says launching a satellite 'has become far less expensive'. Astronauts are 'a tiny part' of the industry, bread is replaced because of crumbs, and Priya 'trained as a school cook'."
        },
        {
          q: "What do employers want to see in an application, according to paragraph 4?",
          options: [
            "a list of excellent marks in science subjects",
            "a finished project and what the person learned from its problems",
            "an advertisement that made other people laugh",
            "a long career in a school kitchen"
          ],
          answer: 1,
          why: "They 'would rather meet someone who has finished a project … and can explain what went wrong'. Applications with 'only school marks' disappoint them."
        },
        {
          q: "What is the passage mainly about?",
          options: [
            "the training that astronauts receive before they fly",
            "the reasons why satellites sometimes fall on farms",
            "the best way to cook and eat bread in space",
            "the variety of jobs that the space industry offers on Earth"
          ],
          answer: 3,
          why: "The first paragraph corrects the idea that space work means being an astronaut, and the rest gives examples: food designer, tailor, lawyer, experts on farming and weather."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 7–8: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "NOTICE: \"This entrance is for deliveries only. Visitors should report to reception.\"",
          options: [
            "Visitors should write a report about their visit.",
            "Deliveries must be taken to the reception desk.",
            "If you are a visitor, go to the reception desk.",
            "Visitors can use this entrance if they have a parcel for themselves."
          ],
          answer: 2,
          why: "'Report to reception' means go there and say that you have arrived. It is not about writing a report, and the entrance is only for people who bring goods."
        },
        {
          q: "SIGN ON A BEACH: \"Swim only between the two red flags.\"",
          options: [
            "The area between the flags is the only place for swimming.",
            "You should swim from one flag to the other.",
            "It is dangerous to swim between the flags.",
            "Only two people can swim here at the same time."
          ],
          answer: 0,
          why: "'Only' limits the place: between the flags. It does not describe how to swim or how many people can do it."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 9–10: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "It was careless of you to leave the door open.",
          options: [
            "You should have left the door open.",
            "You needn't have left the door open.",
            "You shouldn't have left the door open.",
            "You can't have left the door open."
          ],
          answer: 2,
          why: "The speaker criticises a past action: 'shouldn't have + past participle' = it was wrong to do it. 'Should have left' would mean it was the right thing to do."
        },
        {
          q: "People say that the old house is haunted.",
          options: [
            "The old house says to be haunted.",
            "The old house is said to be haunted.",
            "The old house is said being haunted.",
            "The old house was said to be haunted."
          ],
          answer: 1,
          why: "'People say that X is …' = 'X is said to be …'. The verb 'say' is in the present, so 'is said', not 'was said'."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 11–14: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "PLANT A TREE WITH US",
        paras: [
          "Last year, a storm destroyed more than three hundred trees in Kingswood. This autumn, we are going to (11) ______ them with young oaks.",
          "We need volunteers on Sunday 15 November. Gloves and tools will be (12) ______, but please wear strong shoes.",
          "Work starts at 9 a.m. and will go (13) ______ until lunch, when hot soup will be served to everybody.",
          "If you would like to take (14) ______, send a message to the Kingswood Friends by Thursday."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "replace",
            "return",
            "repeat",
            "remove"
          ],
          answer: 0,
          why: "New trees will stand where the old ones were: 'replace A with B'. 'Remove' would only take trees away."
        },
        {
          q: "",
          options: [
            "prevented",
            "produced",
            "promised to",
            "provided"
          ],
          answer: 3,
          why: "'Will be provided' means the organisers will give them to you. 'But please wear …' shows what you must bring yourself."
        },
        {
          q: "",
          options: [
            "off",
            "out",
            "on",
            "over"
          ],
          answer: 2,
          why: "'Go on' means continue. 'Go off' is used for alarms and food, and 'go out' means leave home."
        },
        {
          q: "",
          options: [
            "place",
            "part",
            "care",
            "notice"
          ],
          answer: 1,
          why: "'Take part' means join an activity. 'Take place' means happen, and 'take care' means be careful."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 15: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "An old piano stands under the railway bridge in Milton. Its paint is scratched and two of its keys are silent. ______ Office workers stop for a minute on their way home, and last winter a shy boy of nine amazed the whole crowd with his jazz."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "Therefore, it was taken away by the railway company last spring.",
            "Similarly, new pianos can cost more than a family car.",
            "For example, a piano has eighty-eight black and white keys.",
            "Nevertheless, somebody is playing it at almost every hour of the day."
          ],
          answer: 3,
          why: "The piano is in bad condition, but people still play it, so the gap needs a contrast: 'Nevertheless'. If it had been taken away, nobody could stop to play, and the other sentences give facts that do not fit the story."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 16: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "Scientists wanted to find out whether crows can remember human faces.",
          "a. Years later, the birds still shouted at anyone who wore the same mask.",
          "b. People without masks, on the other hand, were completely ignored.",
          "c. To do this, one of them put on a strange mask before catching a few birds."
        ]
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: [
            "a – b – c",
            "c – b – a",
            "b – c – a",
            "c – a – b"
          ],
          answer: 3,
          why: "'To do this' (c) explains how they tested the idea in the first sentence. 'The same mask' (a) needs the mask from (c). 'On the other hand' (b) contrasts with the reaction in (a)."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 17–22: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Languages Without Sound",
        paras: [
          "There is no single sign language that is used all over the world. In fact, there are more than two hundred, and each of them has (17) ______ own grammar and vocabulary. A deaf person from Japan and one from Brazil cannot understand each other straight away, just as a speaker of Japanese (18) ______ understand Portuguese.",
          "Many hearing people believe that signing is simply a way of acting out words. This is far from true. Signers can discuss science, tell jokes and even whisper (19) ______ making very small movements. The face is as important (20) ______ the hands: a raised eyebrow can turn a statement into a question.",
          "Babies (21) ______ parents sign to them begin to 'babble' with their fingers at about the same age as other babies babble with their voices. Discoveries like this have persuaded researchers that our brains are made for language, (22) ______ it is spoken or signed."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "it's",
            "their",
            "its",
            "his"
          ],
          answer: 2,
          why: "'Each of them' is singular and refers to a language, so 'its own'. 'It's' means 'it is'."
        },
        {
          q: "",
          options: [
            "cannot",
            "must not",
            "need not",
            "should not"
          ],
          answer: 0,
          why: "The sentence compares two situations in which people are not able to understand. 'Must not' and 'should not' are about rules and advice."
        },
        {
          q: "",
          options: [
            "with",
            "for",
            "to",
            "by"
          ],
          answer: 3,
          why: "'By + -ing' tells how something is done: whisper by making small movements."
        },
        {
          q: "",
          options: [
            "than",
            "as",
            "like",
            "so"
          ],
          answer: 1,
          why: "as + adjective + as: as important as the hands."
        },
        {
          q: "",
          options: [
            "whose",
            "who",
            "which",
            "whom"
          ],
          answer: 0,
          why: "The parents of the babies sign, so we need the possessive pronoun 'whose' before the noun 'parents'."
        },
        {
          q: "",
          options: [
            "unless",
            "whether",
            "either",
            "because"
          ],
          answer: 1,
          why: "'Whether … or …' means that it does not matter which of the two is true. 'Either' cannot introduce a clause in this way."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 23–30: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "Had I known about the traffic, I ______ earlier.",
          options: [
            "would leave",
            "had left",
            "will have left",
            "would have left"
          ],
          answer: 3,
          why: "'Had I known' = 'If I had known': third conditional, so the main clause has 'would have + past participle'."
        },
        {
          q: "It was not until midnight ______ the rain stopped.",
          options: [
            "when",
            "that",
            "which",
            "than"
          ],
          answer: 1,
          why: "The pattern is 'It was not until … that …', meaning that the rain stopped only at midnight."
        },
        {
          q: "She speaks so fast that I can't ______ what she is saying.",
          options: [
            "make out",
            "make up",
            "make for",
            "make off"
          ],
          answer: 0,
          why: "'Make out' means manage to hear, see or understand. 'Make up' means invent, and 'make for' means go towards."
        },
        {
          q: "The number of visitors ______ every year since the museum opened.",
          options: [
            "has increased",
            "have increased",
            "increased",
            "is increasing"
          ],
          answer: 0,
          why: "'The number of …' takes a singular verb, and 'since' needs the present perfect."
        },
        {
          q: "I regret ______ that your application has not been successful.",
          options: [
            "informing you of",
            "inform you",
            "to inform you",
            "to informing you"
          ],
          answer: 2,
          why: "'Regret to inform/say' is used in formal letters for giving bad news now. 'Regret + -ing' is about something already done in the past."
        },
        {
          q: "He broke a world record, but he is very ______ and never talks about it.",
          options: [
            "proud",
            "selfish",
            "modest",
            "generous"
          ],
          answer: 2,
          why: "A person who does not speak about his or her own success is 'modest'. 'Proud' would be the opposite of 'never talks about it'."
        },
        {
          q: "Hardly ______ the house when the phone rang.",
          options: [
            "she had entered",
            "did she enter",
            "she entered",
            "had she entered"
          ],
          answer: 3,
          why: "When 'Hardly' begins the sentence, the subject and the auxiliary change places; the pattern is 'Hardly had + subject + past participle … when'."
        },
        {
          q: "Eva: \"I'm afraid I can't come to your party.\" – Luke: \"______\"",
          options: [
            "Don't be afraid of parties.",
            "I'm glad you can come.",
            "What a pity! Maybe next time.",
            "Congratulations on your party!"
          ],
          answer: 2,
          why: "'I'm afraid I can't' is a polite way to refuse; it does not mean that Eva feels fear. Luke shows that he is sorry and friendly."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "No sooner / he / sit down / than / doorbell / ring.",
          options: [
            "No sooner he had sat down than the doorbell rang.",
            "No sooner had he sat down than the doorbell rang.",
            "No sooner had he sat down when the doorbell rang.",
            "No sooner did he sat down than the doorbell rang."
          ],
          answer: 1,
          why: "'No sooner' at the beginning needs the question order (had he sat), and it goes with 'than', not 'when'."
        },
        {
          q: "She / accuse / him / take / bicycle / without / permission.",
          options: [
            "She accused him of taking her bicycle without permission.",
            "She accused him taking her bicycle without permission.",
            "She accused him for taking her bicycle without permission.",
            "She accused him to take her bicycle without permission."
          ],
          answer: 0,
          why: "'Accuse someone of doing something' is the only correct pattern."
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
            "ba^^s^^ket",
            "con^^s^^ider",
            "re^^s^^taurant",
            "i^^s^^land"
          ],
          answer: 3,
          why: "The s in 'island' is silent; in the other words it is pronounced /s/."
        },
        {
          q: "",
          options: [
            "surv^^i^^ve",
            "descr^^i^^be",
            "adv^^i^^ce",
            "prom^^i^^se"
          ],
          answer: 3,
          why: "In 'promise' the letter i is the short /ɪ/; in 'survive', 'describe' and 'advice' it is /aɪ/."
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
            "product",
            "control",
            "promise",
            "forest"
          ],
          answer: 1,
          why: "con-TROL has the stress on the second syllable; PROD-uct, PROM-ise and FOR-est have it on the first."
        },
        {
          q: "",
          options: [
            "environment",
            "experience",
            "economic",
            "photography"
          ],
          answer: 2,
          why: "ec-o-NOM-ic has the stress on the syllable before -ic (the third); en-VI-ron-ment, ex-PE-ri-ence and pho-TOG-ra-phy have it on the second."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 37–40: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "The Floor Under the Field",
        paras: [
          "For thirty years, Peter Lang had complained about the same corner of his field. Nothing grew there, and his plough kept hitting something hard. One spring morning, tired of repairing his tools, he decided (37) ______. Half a metre down, he saw the face of a woman looking up at him. She was made of thousands of tiny coloured stones.",
          "Peter covered her with an old blanket and telephoned the university. Within a week, a team of archaeologists had arrived. What they uncovered over the next two summers was the floor of a dining room in a Roman villa, (38) ______. It showed the four seasons as four women, and spring was the one Peter had met first.",
          "The law said that he could not sell it, although a collector offered him a fortune. Peter did not seem to mind. He put up a simple wooden roof to protect the floor, and (39) ______. School groups visit for nothing, on one condition: every child must spend five minutes in silence, just looking.",
          "Professor Alvarez, who led the team, believes that there may be other rooms under the wheat. Peter is in no hurry to find them. 'They have waited for seventeen hundred years,' he says. 'They can wait (40) ______.'"
        ]
      },
      items: [
        {
          q: "",
          options: [
            "finding out what was under the ground",
            "to find out what was under the ground",
            "to find out what was it under the ground",
            "that he find out what was under the ground"
          ],
          answer: 1,
          why: "'Decide' is followed by a to-infinitive, and after 'find out what' we use normal word order, not the order of a question."
        },
        {
          q: "",
          options: [
            "almost completely undamaged",
            "was almost completely undamaged",
            "which almost completely undamaged",
            "it was almost completely undamaged"
          ],
          answer: 0,
          why: "After the comma, a short description is enough: 'almost completely undamaged' (= which was almost …). 'Which' without a verb is not possible, and the other two add a second main verb without a linking word."
        },
        {
          q: "",
          options: [
            "now showing it to visitors himself",
            "is now shown to visitors himself",
            "now keeps it hidden from everybody",
            "now shows it to visitors himself"
          ],
          answer: 3,
          why: "'He put up … and now shows …': a full verb with the same subject. School groups visit, so the floor is not hidden, and it is the floor, not Peter, that is shown."
        },
        {
          q: "",
          options: [
            "until after the harvest",
            "since the last harvest",
            "until the harvest after",
            "by the time of harvesting"
          ],
          answer: 0,
          why: "Peter is a farmer, and the rooms are 'under the wheat', so the work can begin when the wheat has been cut. 'Since' needs a perfect tense, and the other two phrases are not correct here."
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
  vnTip: "Từ đề này, bài đọc khó hơn đề thật một chút. Đừng dịch từng từ: đọc câu đầu mỗi đoạn để nắm ý, rồi mới tìm chi tiết cho từng câu hỏi."
};
