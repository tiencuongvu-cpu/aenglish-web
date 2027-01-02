import type { CourseCheck } from "../types";

/** Grade 10 Entrance English, mock exam 14: a full 40-question paper in the order and question types of the 2026 Hà Nội paper. All texts and questions are original. */
export const G9_M14: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M14",
  title: "Mock exam 14",
  covers: "The whole paper",
  minutes: 60,
  intro: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes, in the order of the 2026 paper. Its texts are about villages that catch water from fog, a language evening, a small cinema, a night in a museum and a student who invented a safer cooker.",
  exercises: [
    {
      kind: "choice",
      title: "Questions 1–6: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "Catching the Fog",
        paras: [
          "In the dry hills above the town of Chandra, it may not rain for eight months. Yet on many mornings the hills disappear in thick fog, which rolls in from the sea. For centuries, people walked through the fog to fetch water from a river two hours away. Nobody realised that they were walking through water.",
          "The idea of catching fog is surprisingly simple. Large nets are hung between two poles on top of a hill. As the wind blows the fog through them, tiny drops of water stick to the threads, join together and run down into a pipe. No electricity is needed. On a good day, one net can collect two hundred litres, which is enough for about ten people.",
          "The first nets in Chandra were put up by engineers from the city, and they were torn by a storm within a month. The engineers had chosen the windiest place without asking anyone. The second time, they listened to the local women, who knew exactly where the fog was thickest and where the wind was gentle. Those women now look after all forty nets and decide how the water is shared.",
          "The water has changed daily life in many ways. Girls who used to spend their mornings at the river can now go to school. Families grow beans and tomatoes beside their houses. The nets cannot help every dry place, of course, because they work only where fog is common. But in Chandra, people have stopped complaining when they wake up to a grey morning. 'We used to call it bad weather,' says one grandmother. 'Now we call it breakfast, lunch and dinner.'"
        ]
      },
      items: [
        {
          q: "The word 'thick' in paragraph 1 is OPPOSITE in meaning to ______.",
          options: [
            "heavy",
            "warm",
            "thin",
            "wet"
          ],
          answer: 2,
          why: "'Thick fog' is fog that is hard to see through; the opposite is 'thin'. 'Heavy' has a similar meaning to 'thick' when we talk about fog."
        },
        {
          q: "The word 'them' in 'blows the fog through them' (paragraph 2) refers to ______.",
          options: [
            "two poles",
            "tiny drops",
            "large nets",
            "the threads"
          ],
          answer: 2,
          why: "The wind blows the fog through the things that 'are hung between two poles': the nets. The drops and threads are mentioned after the pronoun."
        },
        {
          q: "The phrase 'look after' in paragraph 3 is CLOSEST in meaning to ______.",
          options: [
            "search for",
            "take care of",
            "look forward to",
            "pay for"
          ],
          answer: 1,
          why: "The women keep the nets in good condition and decide about the water: they take care of them. 'Search for' is the meaning of 'look for'."
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "The first nets lasted for eight months.",
            "It rains in Chandra almost every morning.",
            "Fog nets can be used in every dry place.",
            "The nets work without any electricity."
          ],
          answer: 3,
          why: "Paragraph 2: 'No electricity is needed.' The first nets were torn 'within a month', it is fog and not rain that comes in the morning, and the nets work 'only where fog is common'."
        },
        {
          q: "Why were the second nets more successful than the first ones?",
          options: [
            "The engineers chose the windiest place for them.",
            "The engineers used what the local women knew about the hills.",
            "They were made of a much stronger material.",
            "They were put closer to the river."
          ],
          answer: 1,
          why: "Paragraph 3: the second time, 'they listened to the local women', who knew where the fog was thick and the wind gentle. The windiest place was the mistake made the first time."
        },
        {
          q: "What would be the best title for the passage?",
          options: [
            "Water from the Morning Fog",
            "The Dangers of Driving in Fog",
            "A River That Disappeared",
            "How to Make a Fishing Net"
          ],
          answer: 0,
          why: "All four paragraphs are about collecting water from fog and what it changed. There is nothing about driving or fishing, and the river is still there, two hours away."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 7–8: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "NOTICE ON A DOOR: \"Push hard. This door is heavy.\"",
          options: [
            "You need to use some strength to open this door.",
            "You should not open this door because it is broken.",
            "It is hard to find this door.",
            "You should pull the door slowly."
          ],
          answer: 0,
          why: "'Hard' is an adverb here: push with a lot of force, because the door is heavy. It does not mean 'difficult', and 'pull' is the opposite of 'push'."
        },
        {
          q: "SIGN AT A FARM SHOP: \"Eggs: take one box, leave £2 in the tin.\"",
          options: [
            "There are two boxes of eggs in the tin.",
            "Take the eggs and put the money in the tin yourself.",
            "You will get £2 if you take a box of eggs.",
            "Take the tin if you need to carry eggs."
          ],
          answer: 1,
          why: "Nobody is there to serve you, so you help yourself and leave the price, £2. You pay the money; you do not receive it."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 9–10: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "I spent two hours reading the report.",
          options: [
            "It took me two hours reading the report.",
            "I read the report two hours ago.",
            "It took me two hours to read the report.",
            "It took two hours for the report read."
          ],
          answer: 2,
          why: "'Spend time + -ing' = 'It takes + person + time + to-infinitive'. 'Two hours ago' tells when, not how long."
        },
        {
          q: "\"I will call you tomorrow,\" Jack said to Emma.",
          options: [
            "Jack told Emma that he would call her the next day.",
            "Jack told Emma that he will call her tomorrow.",
            "Jack told Emma that she would call him the next day.",
            "Jack said Emma that he would call her the next day."
          ],
          answer: 0,
          why: "In reported speech, will → would, I → he, you → her and tomorrow → the next day. 'Say' cannot be followed directly by a person."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 11–14: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "LANGUAGE EXCHANGE EVENING",
        paras: [
          "Would you like to practise a foreign language (11) ______ paying for lessons? Come to Café Mondo on the first Tuesday of each month.",
          "Sit at a table with a flag on it and talk to people who speak (12) ______ language. Every fifteen minutes, a bell rings and you change tables.",
          "Beginners are very welcome. Nobody will laugh (13) ______ your mistakes!",
          "The evening is free, but we ask each visitor to buy at (14) ______ one drink."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "without",
            "with",
            "by",
            "instead"
          ],
          answer: 0,
          why: "The evening is free, so you practise 'without paying'. 'Instead' would need 'of': instead of paying."
        },
        {
          q: "",
          options: [
            "those",
            "these",
            "some",
            "that"
          ],
          answer: 3,
          why: "'That language' is the language shown by the flag on the table. The noun is singular, so 'those' and 'these' are impossible."
        },
        {
          q: "",
          options: [
            "with",
            "at",
            "for",
            "on"
          ],
          answer: 1,
          why: "We 'laugh at' somebody or something that we find funny."
        },
        {
          q: "",
          options: [
            "last",
            "less",
            "most",
            "least"
          ],
          answer: 3,
          why: "'At least one' means one or more. 'At last' means finally, and 'at most one' would mean that two drinks are not allowed."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 15: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "______ It has only forty seats, the screen is hardly bigger than a bed sheet, and the owner sells the tickets, makes the popcorn and starts the film herself. Even so, people drive for an hour to spend an evening there."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "Most people nowadays prefer to watch films on their phones.",
            "Popcorn became popular in cinemas about a hundred years ago.",
            "The owner of the cinema has two children and a cat.",
            "The Little Star may be the smallest cinema in the country."
          ],
          answer: 3,
          why: "'It has only forty seats' needs a singular place that the writer has just introduced, and all the details show how small it is. So the topic sentence names the smallest cinema."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 16: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "Ella's school bag was so heavy that her back began to hurt.",
          "a. Three of them, she found, were not even on her timetable that day.",
          "b. Now she packs her bag each evening and takes only what she needs.",
          "c. One evening, she took everything out and counted eleven books."
        ]
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: [
            "c – a – b",
            "a – b – c",
            "b – c – a",
            "c – b – a"
          ],
          answer: 0,
          why: "'Three of them' (a) means three of the eleven books in (c), so (c) comes first. 'Now' (b) introduces the new habit at the end."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 17–22: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "A Night at the Museum",
        paras: [
          "On the last Friday of every month, sixty children bring their sleeping bags to the Natural History Museum in Larkfield. After the doors (17) ______ to the public, they explore the dark halls with torches and look for clues. Somewhere in the building, a dinosaur tooth (18) ______, and the first team to find it wins a book.",
          "At ten o'clock, they lie down under the skeleton of a huge whale and listen to a story. Some children are (19) ______ excited to sleep. Others say that it is the (20) ______ night of their lives.",
          "The museum began these evenings because fewer and fewer families were visiting it. The idea worked better than anyone (21) ______. Many children come back the next weekend and bring their parents (22) ______ them, so that they can show them everything they discovered in the dark."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "are closing",
            "are closed",
            "have closed by",
            "closed"
          ],
          answer: 1,
          why: "Somebody closes the doors, and the action happens every month: present simple passive. 'Closed' would put it in the past, but the rest of the paragraph is in the present."
        },
        {
          q: "",
          options: [
            "has hidden",
            "is hiding",
            "has been hidden",
            "hides"
          ],
          answer: 2,
          why: "A tooth cannot hide itself. Someone hid it earlier and it is still there: present perfect passive."
        },
        {
          q: "",
          options: [
            "so",
            "too",
            "enough",
            "very"
          ],
          answer: 1,
          why: "too + adjective + to-infinitive means that they cannot sleep. 'So' would need 'that', and 'enough' comes after the adjective."
        },
        {
          q: "",
          options: [
            "better",
            "good",
            "best",
            "well"
          ],
          answer: 2,
          why: "'The … of their lives' compares one night with all others, so we use the superlative."
        },
        {
          q: "",
          options: [
            "has expected",
            "expects",
            "is expecting",
            "had expected"
          ],
          answer: 3,
          why: "People expected something before the idea 'worked' (past), so the earlier action is in the past perfect."
        },
        {
          q: "",
          options: [
            "to",
            "with",
            "by",
            "for"
          ],
          answer: 1,
          why: "'Bring someone with you' is the usual phrase."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 23–30: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "I can't stand ______ in long queues.",
          options: [
            "to waiting",
            "waited",
            "wait",
            "waiting"
          ],
          answer: 3,
          why: "'Can't stand' means hate, and it is followed by an -ing form."
        },
        {
          q: "He was absent yesterday ______ he had a bad cold.",
          options: [
            "because of",
            "although",
            "because",
            "so"
          ],
          answer: 2,
          why: "'Because' + clause gives the reason. 'Because of' needs a noun: because of a bad cold."
        },
        {
          q: "Turn ______ the music, please. I can't hear you.",
          options: [
            "up",
            "on",
            "down",
            "over"
          ],
          answer: 2,
          why: "'Turn down' means make quieter, and this is what the speaker needs. 'Turn up' means make louder."
        },
        {
          q: "Water ______ at 100 degrees Celsius at sea level.",
          options: [
            "is boiling",
            "boils",
            "boiled",
            "has boiled"
          ],
          answer: 1,
          why: "The present simple is used for facts that are always true."
        },
        {
          q: "If she had a car, she ______ to work.",
          options: [
            "would drive",
            "will drive",
            "drives",
            "drove"
          ],
          answer: 0,
          why: "Second conditional: if + past simple, would + verb. It describes something unreal now: she has no car."
        },
        {
          q: "My parents are going to have our kitchen ______ next month.",
          options: [
            "painted",
            "paint",
            "painting",
            "to paint"
          ],
          answer: 0,
          why: "'Have something done' (have + object + past participle) means that another person does the work for you."
        },
        {
          q: "This phone is not ______ as the one I had before.",
          options: [
            "lighter",
            "so lighter",
            "the lightest",
            "as light"
          ],
          answer: 3,
          why: "'Not as + adjective + as' compares two things. 'Lighter' is followed by 'than', not 'as'."
        },
        {
          q: "Teacher: \"Could you open the window, please?\" – Dan: \"______\"",
          options: [
            "Yes, it is open now.",
            "I'm afraid of windows.",
            "No, I couldn't last year.",
            "Certainly. Just a moment."
          ],
          answer: 3,
          why: "'Could you …?' is a polite request, not a question about ability. 'Certainly' accepts it."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "It / be / important / protect / sea / from / plastic waste.",
          options: [
            "It is important to protect the sea from plastic waste.",
            "It is important protect the sea from plastic waste.",
            "It is important to protect the sea of plastic waste.",
            "It is important protecting to the sea from plastic waste."
          ],
          answer: 0,
          why: "It is + adjective + to-infinitive, and we 'protect something from something'."
        },
        {
          q: "My father / stop / smoke / five years ago / and / feel / much healthier / now.",
          options: [
            "My father stopped to smoke five years ago and feels much healthier now.",
            "My father has stopped smoking five years ago and feels much healthier now.",
            "My father stopped smoking five years ago and feels much healthier now.",
            "My father stopped smoking five years ago and feels much more healthier now."
          ],
          answer: 2,
          why: "'Stop doing' means give up an activity, while 'stop to do' means pause in order to do it. 'Five years ago' needs the past simple, and 'much healthier' is already a comparative."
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
            "^^g^^iant",
            "^^g^^ame",
            "^^g^^ift",
            "^^g^^oal"
          ],
          answer: 0,
          why: "In 'giant', g is /dʒ/; in 'game', 'gift' and 'goal' it is /ɡ/."
        },
        {
          q: "",
          options: [
            "m^^o^^nth",
            "cl^^o^^ck",
            "sh^^o^^p",
            "b^^o^^ttle"
          ],
          answer: 0,
          why: "'Month' has /ʌ/; 'clock', 'shop' and 'bottle' have /ɒ/."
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
            "travel",
            "enter",
            "invite",
            "study"
          ],
          answer: 2,
          why: "in-VITE has the stress on the second syllable; TRAV-el, EN-ter and STUD-y have it on the first."
        },
        {
          q: "",
          options: [
            "musician",
            "engineer",
            "assistant",
            "inventor"
          ],
          answer: 1,
          why: "en-gi-NEER has the stress on the third syllable, like other words ending in -eer; mu-SI-cian, as-SIS-tant and in-VEN-tor have it on the second."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 37–40: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "The Cooker in the Shed",
        paras: [
          "When Amina was twelve, her aunt spent a week in hospital. The doctors said that her lungs were damaged by smoke (37) ______. Like millions of people, she cooked every meal over an open fire inside a small kitchen.",
          "Amina could not stop thinking about it. In a library book, she read that a curved mirror can collect sunlight in one point and make it very hot. She had no money for materials, so she asked her neighbours (38) ______: an old satellite dish, kitchen foil and part of a broken bicycle.",
          "Her first cooker warmed a cup of water in two hours. Her brothers laughed, but (39) ______. She changed the angle, covered the dish more smoothly and wrote every result in a notebook. The ninth model boiled a pot of rice in twenty-five minutes, without any smoke at all.",
          "At sixteen, Amina won first prize at a national competition for young inventors. She used the money to teach other girls in her village how to build the same cooker. More than a hundred families now use one. Her aunt, (40) ______, no longer coughs at night. When a journalist asked Amina what an inventor needs most, she did not mention mathematics or money. 'Somebody you want to help,' she said, 'and a shed.'"
        ]
      },
      items: [
        {
          q: "",
          options: [
            "which her cooking fire",
            "because her cooking fire",
            "of cooking a fire",
            "from her cooking fire"
          ],
          answer: 3,
          why: "The noun 'smoke' is described by a phrase with a preposition: smoke from her fire. 'Which' and 'because' need a clause with a verb."
        },
        {
          q: "",
          options: [
            "things for that they no longer needed",
            "for things that they no longer needed",
            "to buy her some expensive materials",
            "what did they no longer need"
          ],
          answer: 1,
          why: "'Ask someone for something'. The list that follows shows old and broken objects, so nothing was bought."
        },
        {
          q: "",
          options: [
            "she agreed to stop",
            "refusing to give up",
            "she refused to give up",
            "her brothers built a better one"
          ],
          answer: 2,
          why: "'But' shows a contrast with the laughing, and the next sentence describes more work on the cooker. After 'but' we need a subject and a verb."
        },
        {
          q: "",
          options: [
            "was the first to receive one",
            "that was the first to receive one",
            "whose was the first to receive",
            "who was the first to receive one"
          ],
          answer: 3,
          why: "Extra information between commas about a person begins with 'who'. 'That' is not used after a comma, and without a pronoun the sentence would have two main verbs."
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
  vnTip: "Với câu điều kiện và câu ước, hãy nhìn động từ trong vế đã cho để biết loại câu, rồi mới chọn động từ cho vế còn lại. Đừng chọn theo cảm giác."
};
