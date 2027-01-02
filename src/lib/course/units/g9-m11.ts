import type { CourseCheck } from "../types";

/** Grade 10 Entrance English, mock exam 11: a full 40-question paper in the order and question types of the 2026 Hà Nội paper. All texts and questions are original. */
export const G9_M11: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M11",
  title: "Mock exam 11",
  covers: "The whole paper",
  minutes: 60,
  intro: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes, in the order of the 2026 paper. Its texts are about food waste in a school canteen, a trip to a transport museum, a lighthouse, words that travel between languages and a girl who wrote to her great-aunt.",
  exercises: [
    {
      kind: "choice",
      title: "Questions 1–6: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "What the Bins Told Us",
        paras: [
          "In September, the students of Hillview School did something rather unpleasant. For one week, they weighed all the food that was thrown away in the canteen. The total was 412 kilos, which is about as heavy as a large horse. Nearly half of it had not been touched.",
          "The science teacher, Mr Okoro, expected the students to blame the cooks. Instead, they investigated. They asked 300 classmates why they left food on their plates, and the answers were surprising. Only a few said that the meals tasted bad. Most explained that the portions were too large, or that lunch break was so short that they could not finish.",
          "The student council presented its findings to the head teacher together with three simple suggestions. Lunch break was made ten minutes longer. Students can now choose a small, medium or large plate. Finally, any fruit that has not been eaten is put in a basket by the door, where hungry students can help themselves on the way home.",
          "When the bins were weighed again in January, the total had fallen to 150 kilos. Peelings and other scraps, which cannot be avoided, now go to the school garden. There they turn into compost for the vegetables that the youngest classes grow. Some of those vegetables have already returned to the canteen as soup. Mr Okoro believes that the numbers made the difference. 'If I had given a talk about waste, they would have forgotten it by Friday,' he says. 'But nobody forgets a horse.'"
        ]
      },
      items: [
        {
          q: "The word 'unpleasant' in paragraph 1 is OPPOSITE in meaning to ______.",
          options: [
            "disgusting",
            "unusual",
            "serious",
            "enjoyable"
          ],
          answer: 3,
          why: "'Unpleasant' means not nice, so its opposite is 'enjoyable'. 'Disgusting' is even stronger than 'unpleasant', and the other two words do not show whether something is nice."
        },
        {
          q: "The word 'There' in paragraph 4 refers to ______.",
          options: [
            "in the canteen",
            "in the school garden",
            "in the bins",
            "in the basket by the door"
          ],
          answer: 1,
          why: "The sentence before says that the scraps 'now go to the school garden', and compost is made there. The basket by the door is only for fruit."
        },
        {
          q: "The word 'blame' in paragraph 2 is CLOSEST in meaning to ______.",
          options: [
            "thank somebody for doing a difficult job",
            "say that somebody is responsible for a problem",
            "ask somebody to give a reason",
            "pay somebody for their work"
          ],
          answer: 1,
          why: "Mr Okoro thought the students would say that the waste was the cooks' fault. 'Instead, they investigated' shows that they did not accuse anybody."
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "Most students said that the meals tasted bad.",
            "Lunch break is now ten minutes long.",
            "Students can decide how much food they want on their plate.",
            "The school no longer throws away any food."
          ],
          answer: 2,
          why: "Paragraph 3: students 'can now choose a small, medium or large plate'. Only a few complained about the taste, the break was made ten minutes longer (not ten minutes in total), and 150 kilos were still thrown away in January."
        },
        {
          q: "Why did many students leave food on their plates?",
          options: [
            "They were given too much or did not have enough time.",
            "They wanted to keep some food for the school garden.",
            "They preferred to eat fruit on the way home.",
            "They did not like the cooks who prepared it."
          ],
          answer: 0,
          why: "Paragraph 2: 'the portions were too large, or … lunch break was so short that they could not finish'. The garden and the fruit basket came later."
        },
        {
          q: "What is the passage mainly about?",
          options: [
            "how to keep a large horse at school",
            "why the cooks at a school were changed",
            "how students found out why food was wasted and reduced it",
            "what to grow in a small school garden"
          ],
          answer: 2,
          why: "The text follows one project from the first weighing to the results in January. The horse is only a comparison for the weight, the garden is one detail, and the cooks were not changed."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 7–8: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "NOTICE AT A POOL: \"Children under 8 must be with an adult.\"",
          options: [
            "Adults cannot swim here without a child.",
            "Children who are eight may not use the pool.",
            "A seven-year-old cannot swim here without an adult.",
            "Eight children can come with one adult."
          ],
          answer: 2,
          why: "'Under 8' means seven or younger, and 'must be with an adult' means they cannot come alone. Children of eight or more may come by themselves."
        },
        {
          q: "LABEL ON A JACKET: \"Wash separately in cold water.\"",
          options: [
            "Wash the two parts of this jacket one after the other.",
            "Do not wash this jacket together with other clothes.",
            "Do not use water to clean this jacket.",
            "Wash this jacket only when the weather is cold."
          ],
          answer: 1,
          why: "'Separately' means not together with other things. 'Cold' describes the water, not the weather."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 9–10: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "Although he was tired, Adam went on working.",
          options: [
            "Because he was tired, Adam stopped working.",
            "Despite Adam was tired, he went on working.",
            "In spite of his tiredness, Adam went on working.",
            "Adam went on working, so he was tired."
          ],
          answer: 2,
          why: "'Although + clause' = 'in spite of + noun'. 'Despite' cannot be followed by a clause, and the other two change the meaning into cause and result."
        },
        {
          q: "Somebody cleans this office every evening.",
          options: [
            "This office cleans every evening.",
            "This office is cleaned every evening.",
            "This office was cleaned every evening.",
            "This office is cleaning every evening."
          ],
          answer: 1,
          why: "Passive of the present simple: am/is/are + past participle. 'Was cleaned' changes the time, and an office cannot clean."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 11–14: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "SCHOOL TRIP TO THE TRANSPORT MUSEUM",
        paras: [
          "Year 9 will visit the Transport Museum on Thursday 12 March. The coach will leave the school gate (11) ______ 8.15 a.m., so please arrive early.",
          "Bring a packed lunch and a pencil, but leave (12) ______ things such as jewellery and tablets at home.",
          "At the museum, you can climb into an old train and learn how to drive (13) ______ electric tram.",
          "If you are (14) ______ in joining the trip, return the signed letter to your class teacher by Friday."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "on",
            "at",
            "in",
            "to"
          ],
          answer: 1,
          why: "We use 'at' with a clock time: at 8.15 a.m. 'On' goes with days and dates."
        },
        {
          q: "",
          options: [
            "valuable",
            "value",
            "available",
            "worthless"
          ],
          answer: 0,
          why: "An adjective is needed before 'things'. Jewellery and tablets cost a lot, so they are 'valuable'. 'Worthless' is the opposite, and 'value' is a noun."
        },
        {
          q: "",
          options: [
            "a",
            "the",
            "any",
            "an"
          ],
          answer: 3,
          why: "'Electric' begins with a vowel sound, and the tram is mentioned for the first time: an electric tram."
        },
        {
          q: "",
          options: [
            "interesting",
            "interest",
            "interested",
            "interestingly"
          ],
          answer: 2,
          why: "'Be interested in' describes how a person feels. 'Interesting' describes the thing that causes the feeling."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 15: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "For almost a hundred years, a keeper lived alone in the Cape Rowan lighthouse and lit the lamp each evening. ______ The keeper's small rooms at the bottom are now a museum, where you can see his bed, his radio and the books he read on stormy nights."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "Ships are much faster than they were a hundred years ago.",
            "He did not like visitors who came without an invitation.",
            "Storms are usually stronger in winter than in summer.",
            "Today the lamp switches itself on, and nobody has to live there."
          ],
          answer: 3,
          why: "The text moves from the past ('for almost a hundred years') to the present ('are now a museum'). The missing sentence must explain the change: the lamp is automatic, so the rooms are empty."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 16: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "My grandmother decided to learn how to use a video call.",
          "a. After a few attempts, she pressed the right button and my face appeared.",
          "b. I wrote the steps in large letters and stuck them next to her computer.",
          "c. Now she calls me every Sunday and shows me her flowers."
        ]
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: [
            "a – b – c",
            "c – b – a",
            "b – c – a",
            "b – a – c"
          ],
          answer: 3,
          why: "She needs the steps first (b), then tries until it works (a). 'Now she calls me every Sunday' (c) is the situation at the end."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 17–22: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Words That Travel",
        paras: [
          "If you drink coffee in your pyjamas or put ketchup on your chips, you are using words that English (17) ______ from other languages. 'Coffee' comes from Arabic, 'pyjamas' from Hindi and 'ketchup' probably from a Chinese word for fish sauce. Experts believe that more than half of all English words (18) ______ somewhere else.",
          "There are several reasons for this. Armies, traders and travellers brought new words home, often (19) ______ new objects. When people first saw a strange fruit or an unknown animal, it was (20) ______ to keep the local name than to invent a new one.",
          "Words travel in the other direction, too. English words like 'internet' and 'weekend' (21) ______ in dozens of languages today. Some people worry about this, but others see it as a sign of friendship. After all, a word is one of the few things that you can take from your neighbour (22) ______ leaving them with less."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "is borrowed",
            "was borrowed",
            "has borrowed",
            "borrowing"
          ],
          answer: 2,
          why: "English took the words, so the verb is active, and the result is still true now: present perfect. 'Borrowing' alone is not a full verb."
        },
        {
          q: "",
          options: [
            "come from",
            "comes from",
            "are come from",
            "coming from"
          ],
          answer: 0,
          why: "'More than half of all English words' is plural, so 'come'. This verb has no passive form."
        },
        {
          q: "",
          options: [
            "instead of",
            "because",
            "in order to",
            "together with"
          ],
          answer: 3,
          why: "The new words arrived at the same time as the new objects: together with them. 'Instead of' would mean the objects did not come, and the other two need a clause or a verb."
        },
        {
          q: "",
          options: [
            "easiest",
            "more easy",
            "easily",
            "easier"
          ],
          answer: 3,
          why: "'Than' follows, so we need the comparative. The comparative of 'easy' is 'easier', not 'more easy'."
        },
        {
          q: "",
          options: [
            "are used",
            "use",
            "are using",
            "used"
          ],
          answer: 0,
          why: "People use the words, so the words 'are used'. The time word 'today' shows the present."
        },
        {
          q: "",
          options: [
            "by",
            "with",
            "before",
            "without"
          ],
          answer: 3,
          why: "'Without leaving them with less': your neighbour does not lose the word when you take it. The phrase 'after all … few things' prepares this positive idea."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 23–30: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "I'm not used to ______ up so early on Sundays.",
          options: [
            "getting",
            "get",
            "got",
            "have got"
          ],
          answer: 0,
          why: "'Be used to' means 'be familiar with', and 'to' is a preposition here, so an -ing form follows."
        },
        {
          q: "The book is so funny that I can't help ______.",
          options: [
            "to laugh",
            "laughing",
            "laugh",
            "laughed"
          ],
          answer: 1,
          why: "'Can't help + -ing' means cannot stop yourself from doing something."
        },
        {
          q: "We ran ______ of sugar, so Dad went to the shop.",
          options: [
            "away",
            "off",
            "over",
            "out"
          ],
          answer: 3,
          why: "'Run out of something' means have none left. 'Run away' means escape, and 'run over' means hit with a car."
        },
        {
          q: "Lucy plays the guitar ______ than her brother does.",
          options: [
            "better",
            "gooder",
            "more well",
            "best"
          ],
          answer: 0,
          why: "'Plays' needs an adverb, and the comparative of 'well' is 'better'. 'Best' is the superlative and does not go with 'than'."
        },
        {
          q: "The scientists made an important ______ about the moon.",
          options: [
            "discover",
            "discovery",
            "discoverer",
            "discovered"
          ],
          answer: 1,
          why: "After 'an important' we need a noun for the thing they found: discovery. 'Discoverer' is the person."
        },
        {
          q: "The new shopping centre ______ at the moment, so the street is noisy.",
          options: [
            "is building",
            "has built",
            "was built",
            "is being built"
          ],
          answer: 3,
          why: "The action is happening now and the centre does not do it: present continuous passive, is being + past participle."
        },
        {
          q: "I'd rather ______ at home than go out in this rain.",
          options: [
            "stay",
            "to stay",
            "staying",
            "stayed"
          ],
          answer: 0,
          why: "'Would rather' is followed by the verb without 'to': I'd rather stay … than go."
        },
        {
          q: "Lily: \"I'm sorry I forgot your book.\" – Oscar: \"______\"",
          options: [
            "You're right. I forgot it.",
            "With pleasure. Here you are.",
            "No problem. Bring it tomorrow.",
            "Thank you. I like books."
          ],
          answer: 2,
          why: "Lily apologises, so a friendly answer is 'No problem'. 'With pleasure' answers a request, and it was Lily who forgot the book, not Oscar."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "This / be / first time / she / travel / by plane.",
          options: [
            "This is the first time she travels by plane.",
            "This is the first time she is travelling by plane.",
            "This is the first time she has travelled by plane.",
            "This was the first time she has travelled by plane."
          ],
          answer: 2,
          why: "'This is the first time' is followed by the present perfect. After 'This was the first time' we would use the past perfect."
        },
        {
          q: "Children / should / encourage / read / more books.",
          options: [
            "Children should encourage to read more books.",
            "Children should be encouraged to read more books.",
            "Children should be encouraged reading more books.",
            "Children should be encourage to read more books."
          ],
          answer: 1,
          why: "Other people encourage the children, so we need a passive after the modal: should be + past participle. Then comes a to-infinitive."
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
            "br^^ea^^k",
            "gr^^ea^^t",
            "br^^ea^^d",
            "st^^ea^^k"
          ],
          answer: 2,
          why: "'Bread' has the short /e/; 'break', 'great' and 'steak' have /eɪ/."
        },
        {
          q: "",
          options: [
            "wash^^es^^",
            "liv^^es^^",
            "com^^es^^",
            "giv^^es^^"
          ],
          answer: 0,
          why: "After /ʃ/ the ending is an extra syllable, /ɪz/: washes. In 'lives', 'comes' and 'gives' it is only /z/."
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
            "orange",
            "advice",
            "picture",
            "kitchen"
          ],
          answer: 1,
          why: "ad-VICE has the stress on the second syllable; OR-ange, PIC-ture and KITCH-en have it on the first."
        },
        {
          q: "",
          options: [
            "attractive",
            "excellent",
            "decision",
            "exciting"
          ],
          answer: 1,
          why: "EX-cel-lent has the stress on the first syllable; at-TRAC-tive, de-CI-sion and ex-CIT-ing have it on the second."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 37–40: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "Letters to Great-Aunt Rose",
        paras: [
          "When her teacher told the class to write to an older relative, Sophie groaned. She had not written a letter by hand for years, and she hardly knew her great-aunt Rose, (37) ______. Still, homework was homework. She wrote one page about school and the weather and posted it.",
          "Ten days later, an envelope arrived. Inside were six pages in tidy blue handwriting. Rose described how she had driven an ambulance at the age of nineteen, and how she had once (38) ______. Sophie read the letter three times. She had always thought of Rose as a quiet old lady who sent socks at New Year.",
          "Sophie wrote back the same evening, and this time she had a hundred questions. Soon a letter was travelling between them every fortnight. Rose told stories that nobody else in the family had ever heard, because, as she said, (39) ______.",
          "Last summer, Sophie put all the letters in order, typed them and printed a small book for Rose's ninetieth birthday. The whole family sat round the table and took turns to read it aloud. At the end, Rose was silent for a moment. Then she said that (40) ______. 'But the next chapter,' she added, looking at Sophie, 'will have to be yours.'"
        ]
      },
      items: [
        {
          q: "",
          options: [
            "who lived three hundred miles away",
            "that lived three hundred miles away",
            "which lived three hundred miles away",
            "she lived three hundred miles away"
          ],
          answer: 0,
          why: "After a comma, extra information about a named person begins with 'who'. 'That' is not used after a comma, 'which' is for things, and 'she lived …' would join two sentences with only a comma."
        },
        {
          q: "",
          options: [
            "delivering a baby during a snowstorm",
            "was delivered a baby in a snowstorm",
            "delivered a baby during a snowstorm",
            "been sent a pair of socks at New Year"
          ],
          answer: 2,
          why: "'Had once' needs a past participle with an active meaning: she delivered the baby. It is an exciting story, which explains why Sophie read the letter three times; socks are what Rose sent to others."
        },
        {
          q: "",
          options: [
            "she had forgotten all of them",
            "everyone already knew them",
            "of her quiet life at home",
            "nobody had ever asked"
          ],
          answer: 3,
          why: "'Because' gives the reason why no one had heard the stories. If everyone knew them or she had forgotten them, the sentence would make no sense, and 'because … of' cannot be split here."
        },
        {
          q: "",
          options: [
            "it was the best present she had ever had",
            "she had never liked reading aloud",
            "the letters should be thrown away",
            "was the best present she had ever had"
          ],
          answer: 0,
          why: "Rose is moved by the book, so she praises it. After 'said that' we need a subject, which 'was the best present …' does not have."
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
  vnTip: "Phần điền câu vào đoạn: đọc câu ngay sau chỗ trống trước. Nếu nó có từ it, they, this hoặc such thì câu cần điền phải có danh từ mà từ đó thay thế."
};
