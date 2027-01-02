import type { CourseCheck } from "../types";

/** Grade 10 Entrance English, mock exam 12: a full 40-question paper in the order and question types of the 2026 Hà Nội paper. All texts and questions are original. */
export const G9_M12: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M12",
  title: "Mock exam 12",
  covers: "The whole paper",
  minutes: 60,
  intro: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes, in the order of the 2026 paper. Its texts are about writing by hand, a charity sale of lost property, a talented parrot, scientists who listen to volcanoes and a family that shares the housework.",
  exercises: [
    {
      kind: "choice",
      title: "Questions 1–6: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "Is It Time to Put Down the Pen?",
        paras: [
          "In many classrooms, the sound of pens on paper has been replaced by the soft tapping of keys. Typing is fast, easy to correct and easy to share. So why should anybody still write by hand? Researchers who study how we learn have found several good reasons.",
          "In one experiment, two groups of students listened to the same talk. The first group took notes on laptops, while the second used pens. Those who typed wrote many more words, and often copied whole sentences without thinking. The students with pens could not write everything down. They had to listen, choose the main ideas and put them into their own words. When both groups were asked to explain what they had heard, the second group gave better answers.",
          "Handwriting seems to be useful for younger children, too. To write a letter, a child must plan its shape and control many small muscles. Pressing a key is the same movement for every letter. Scientists believe that this extra effort helps the brain to remember letters and, later, to read them more quickly.",
          "This does not mean that schools should lock their computers away. Typing is an essential skill, and for some students with learning difficulties it makes writing possible for the first time. Most experts recommend a mixture: a pen for notes, plans and first ideas, and a keyboard for long pieces that will be changed many times. The best tool, in other words, depends on the job."
        ]
      },
      items: [
        {
          q: "The word 'essential' in paragraph 4 is OPPOSITE in meaning to ______.",
          options: [
            "unnecessary",
            "important",
            "difficult",
            "modern"
          ],
          answer: 0,
          why: "'Essential' means something you must have, so the opposite is 'unnecessary'. 'Important' is close to 'essential' in meaning."
        },
        {
          q: "The word 'They' in 'They had to listen' (paragraph 2) refers to ______.",
          options: [
            "the students who typed",
            "the students with pens",
            "the main ideas",
            "the researchers"
          ],
          answer: 1,
          why: "The sentence before begins 'The students with pens could not write everything down.' Because of this, they had to choose the main ideas. The ideas come after the pronoun."
        },
        {
          q: "The word 'mixture' in paragraph 4 is CLOSEST in meaning to ______.",
          options: [
            "competition",
            "difference",
            "combination",
            "decision"
          ],
          answer: 2,
          why: "The colon is followed by two tools used together, a pen and a keyboard, so 'mixture' means a combination of both."
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "The students who used laptops wrote more words than the others.",
            "The students who used laptops explained the talk better.",
            "The two groups of students listened to different talks.",
            "Experts believe that schools should stop using computers."
          ],
          answer: 0,
          why: "Paragraph 2: 'Those who typed wrote many more words.' However, the group with pens gave better answers, both groups heard 'the same talk', and paragraph 4 says computers should stay."
        },
        {
          q: "According to paragraph 3, how is writing a letter by hand different from typing it?",
          options: [
            "Each letter needs its own movement of the hand.",
            "It is easier for children with weak muscles.",
            "It makes children forget letters more quickly.",
            "It uses the same movement for all the letters."
          ],
          answer: 0,
          why: "By hand, a child must 'plan its shape and control many small muscles'. One movement for every letter describes pressing a key, so it is the opposite."
        },
        {
          q: "What is the passage mainly about?",
          options: [
            "why typing should replace handwriting in school",
            "how to write down every word of a talk",
            "why handwriting still matters beside the keyboard",
            "how young children learn to use computers"
          ],
          answer: 2,
          why: "The text gives reasons to keep writing by hand and ends with 'a mixture' of both tools. The writer does not want to replace either of them, and copying every word is described as less useful."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 7–8: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "SIGN IN A THEATRE: \"No admission after the performance has begun.\"",
          options: [
            "You cannot go in once the show has started.",
            "You do not have to pay after the show has started.",
            "You may not leave until the show has finished.",
            "The show will not begin until everyone is in."
          ],
          answer: 0,
          why: "'No admission' means nobody is allowed to enter. It does not mean 'free', and it says nothing about leaving."
        },
        {
          q: "NOTICE: \"Cycle path ahead. Walkers, keep left.\"",
          options: [
            "People on bicycles should stay on the left side.",
            "People on foot should stay on the left side.",
            "Walkers are not allowed to go any further.",
            "Walkers should leave their bicycles here."
          ],
          answer: 1,
          why: "The instruction 'keep left' is for 'walkers', that is, people on foot. They may go on, but on one side only."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 9–10: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "I have never been to Iceland before.",
          options: [
            "This is not my first visit to Iceland.",
            "I have been to Iceland once.",
            "I did not go to Iceland last year.",
            "This is my first visit to Iceland."
          ],
          answer: 3,
          why: "If I have never been there before, this visit is the first one. 'I have been once' means there was an earlier visit."
        },
        {
          q: "It isn't necessary for you to finish the work today.",
          options: [
            "You mustn't finish the work today.",
            "You needn't finish the work today.",
            "You can't finish the work today.",
            "You should finish the work today."
          ],
          answer: 1,
          why: "'It isn't necessary' = 'needn't' or 'don't have to'. 'Mustn't' forbids the action, which is different."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 11–14: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "LOST PROPERTY SALE",
        paras: [
          "Have you lost a scarf, a bottle or a calculator this year? It may be (11) ______ our lost property room!",
          "Please come and look for your things (12) ______ Monday and Thursday at lunchtime.",
          "Anything that nobody collects will be sold on Friday. The money we (13) ______ will go to the animal hospital.",
          "Prices start at fifty pence. Bring your own bag, as we do not (14) ______ plastic ones."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "on",
            "at",
            "to",
            "in"
          ],
          answer: 3,
          why: "Objects are inside the room: in our lost property room. 'On' is for surfaces, and 'to' shows movement."
        },
        {
          q: "",
          options: [
            "among",
            "between",
            "during",
            "within"
          ],
          answer: 1,
          why: "'Between … and …' gives the two ends of a period. 'Among' is used with a group of more than two."
        },
        {
          q: "",
          options: [
            "rise",
            "arise",
            "grow",
            "raise"
          ],
          answer: 3,
          why: "'Raise money' means collect it for a good cause. 'Rise' has no object: prices rise."
        },
        {
          q: "",
          options: [
            "provide with",
            "provided",
            "to provide",
            "provide"
          ],
          answer: 3,
          why: "After 'do not' we use the base form, and the object follows directly: provide bags. 'Provide with' needs a person: provide people with bags."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 15: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "Oscar the parrot has lived at the Green Street vet's for twelve years, and he can copy almost any sound. ______ The nurses have stopped running to the desk every time, but new members of staff still fall for it at least twice a day."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "Parrots can live for more than fifty years if they eat well.",
            "The vet's is closed on Sundays and public holidays.",
            "His favourite trick is to ring exactly like the office telephone.",
            "He was brought there in a box by an old sailor."
          ],
          answer: 2,
          why: "'Running to the desk every time' and 'fall for it' show that he makes a sound which makes people come to the desk: a ringing telephone. The other sentences do not explain why anyone would run."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 16: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "Our class wanted to do something for the old people's home near our school.",
          "a. They enjoyed it so much that they asked us to come back every month.",
          "b. Finally, we agreed to put on a concert of songs from the 1960s.",
          "c. We discussed several ideas, such as baking cakes and cleaning the garden."
        ]
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: [
            "c – a – b",
            "b – c – a",
            "c – b – a",
            "a – c – b"
          ],
          answer: 2,
          why: "They discuss ideas (c), 'Finally' choose one (b), and then the old people enjoy the concert (a: 'it' = the concert)."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 17–22: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Listening to a Volcano",
        paras: [
          "Mount Sorel has been quiet for sixty years, but Dr Ines Moreau and her team never stop listening. Day and night, small instruments record (17) ______ movement under the mountain. Before a volcano erupts, melted rock pushes its way up, which (18) ______ the ground to shake very slightly.",
          "The scientists also use satellites to see (19) ______ the mountain is changing shape. A rise of only a few centimetres can be a warning. In addition, they measure the gases that come out of the top, and this is the most (20) ______ part of the job. Nowadays, it is often done by drones instead of people.",
          "Nobody can say exactly when an eruption will happen. However, the signs usually appear days or even weeks (21) ______, which gives families enough time to leave. 'Our aim is not to stop the volcano,' says Dr Moreau. 'It is to make sure that nobody is there (22) ______ it wakes up.'"
        ]
      },
      items: [
        {
          q: "",
          options: [
            "both",
            "every",
            "many",
            "few"
          ],
          answer: 1,
          why: "'Movement' is singular here, so 'every movement' is right. 'Both', 'many' and 'few' all need a plural noun."
        },
        {
          q: "",
          options: [
            "makes",
            "lets",
            "does",
            "causes"
          ],
          answer: 3,
          why: "'Cause something to do' is the only verb here followed by an object + to-infinitive. 'Make' and 'let' are followed by the verb without 'to'."
        },
        {
          q: "",
          options: [
            "that",
            "unless",
            "whether",
            "what"
          ],
          answer: 2,
          why: "They use satellites to answer a yes/no question: Is the mountain changing shape? 'Whether' introduces such a question; 'unless' gives a condition."
        },
        {
          q: "",
          options: [
            "danger",
            "dangerous",
            "dangerously",
            "endanger"
          ],
          answer: 1,
          why: "'The most … part' needs an adjective. 'Danger' is a noun and 'endanger' is a verb."
        },
        {
          q: "",
          options: [
            "in the end",
            "at last",
            "at once",
            "in advance"
          ],
          answer: 3,
          why: "Signs that come before the eruption appear 'in advance'. 'Enough time to leave' confirms this; 'at once' would mean immediately."
        },
        {
          q: "",
          options: [
            "unless",
            "when",
            "during",
            "so that"
          ],
          answer: 1,
          why: "'When it wakes up' names the moment of the eruption. 'During' needs a noun, 'unless' gives a condition, and 'so that' shows purpose."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 23–30: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "The children were excited ______ going to the circus.",
          options: [
            "about",
            "of",
            "with",
            "for"
          ],
          answer: 0,
          why: "'Excited about something' is the usual combination."
        },
        {
          q: "He drives too fast. He ______ have an accident one day.",
          options: [
            "must",
            "should",
            "would rather",
            "might"
          ],
          answer: 3,
          why: "'Might' shows something possible in the future. 'Should' would mean that it is a good idea to have an accident."
        },
        {
          q: "Not only ______ the piano, but she also writes songs.",
          options: [
            "she plays",
            "plays she",
            "she does play",
            "does she play"
          ],
          answer: 3,
          why: "When 'Not only' begins the sentence, the subject and the auxiliary verb change places as in a question."
        },
        {
          q: "We need to ______ a decision before the end of the week.",
          options: [
            "make",
            "do",
            "have",
            "give"
          ],
          answer: 0,
          why: "The collocation is 'make a decision'."
        },
        {
          q: "The boy ______ is talking to the coach is my cousin.",
          options: [
            "which",
            "who",
            "whose",
            "where"
          ],
          answer: 1,
          why: "'Who' refers to a person and is the subject of 'is talking'."
        },
        {
          q: "I've been waiting for you ______ half past seven!",
          options: [
            "for",
            "since",
            "from",
            "by"
          ],
          answer: 1,
          why: "Present perfect continuous + 'since' + the time when the waiting started. 'For' would need a length of time, such as 'for an hour'."
        },
        {
          q: "Please speak ______. The baby is sleeping.",
          options: [
            "quietly",
            "quiet",
            "quietness",
            "quieten"
          ],
          answer: 0,
          why: "An adverb tells how someone speaks. 'Quiet' is an adjective, and 'quieten' is a verb."
        },
        {
          q: "Max: \"Why don't we go skating this afternoon?\" – Zoe: \"______\"",
          options: [
            "Because it is too cold.",
            "No, I didn't go skating.",
            "Yes, it was a lot of fun.",
            "Great idea! What time?"
          ],
          answer: 3,
          why: "'Why don't we …?' makes a suggestion and does not ask for a reason. So we accept or refuse it; the replies in the past do not fit 'this afternoon'."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "She / not / allow / stay out / after ten o'clock.",
          options: [
            "She isn't allowed stay out after ten o'clock.",
            "She isn't allowed to stay out after ten o'clock.",
            "She doesn't allowed to stay out after ten o'clock.",
            "She isn't allowing to stay out after ten o'clock."
          ],
          answer: 1,
          why: "Her parents make the rule, so we use the passive: be allowed to do something."
        },
        {
          q: "If / it / not rain / tomorrow / we / have / picnic.",
          options: [
            "If it won't rain tomorrow, we will have a picnic.",
            "If it doesn't rain tomorrow, we would have a picnic.",
            "If it doesn't rain tomorrow, we will have a picnic.",
            "If it didn't rain tomorrow, we will have a picnic."
          ],
          answer: 2,
          why: "First conditional: if + present simple, will + verb. We do not use 'will' in the if-clause here."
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
            "f^^oo^^t",
            "f^^oo^^d",
            "m^^oo^^n",
            "sch^^oo^^l"
          ],
          answer: 0,
          why: "'Foot' has the short /ʊ/; 'food', 'moon' and 'school' have the long /uː/."
        },
        {
          q: "",
          options: [
            "^^h^^appy",
            "^^h^^ouse",
            "^^h^^undred",
            "^^h^^our"
          ],
          answer: 3,
          why: "The h in 'hour' is silent; in the other words it is pronounced /h/."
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
            "summer",
            "garden",
            "between",
            "yellow"
          ],
          answer: 2,
          why: "be-TWEEN has the stress on the second syllable; SUM-mer, GAR-den and YEL-low have it on the first."
        },
        {
          q: "",
          options: [
            "remember",
            "determine",
            "understand",
            "encourage"
          ],
          answer: 2,
          why: "un-der-STAND has the stress on the third syllable; re-MEM-ber, de-TER-mine and en-COUR-age have it on the second."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 37–40: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "The Jar on the Kitchen Table",
        paras: [
          "For years, housework was the main reason for arguments in the Fletcher family. Mrs Fletcher, a nurse, often came home after a long shift and found the sink full of plates. Her husband cooked, but he never cleaned up. The twins, aged fifteen, promised to help and then (37) ______.",
          "One Sunday, after a particularly loud argument, Mrs Fletcher put an empty glass jar on the kitchen table. She asked everybody (38) ______ on small pieces of paper, one job on each. They were all amazed by the result. There were forty-six pieces, and thirty-one of them were jobs that only she did.",
          "Since then, every Sunday evening, each person has taken the same number of papers from the jar. Nobody can choose, so (39) ______. Jack has learned to iron shirts, his sister Amy has repaired a dripping tap, and their father has finally discovered where the cleaning cloths are kept.",
          "Of course, the system is not perfect. Papers sometimes disappear mysteriously, especially the one about cleaning the bathroom. But the house is calmer now, and the family has gained something unexpected. Because the work is finished earlier, (40) ______. 'We used to argue about the plates,' says Amy. 'Now we argue about who is cheating at cards.'"
        ]
      },
      items: [
        {
          q: "",
          options: [
            "forgot about it",
            "forgetting about it",
            "were forgotten about it",
            "did everything at once"
          ],
          answer: 0,
          why: "'Promised … and then forgot': two past simple verbs with the same subject. Since there were arguments, they did not do the work."
        },
        {
          q: "",
          options: [
            "writing down every job in the house",
            "write down every job in the house",
            "to write down every job in the house",
            "that they write every job in the house"
          ],
          answer: 2,
          why: "'Ask somebody to do something' needs a to-infinitive."
        },
        {
          q: "",
          options: [
            "to get a few unpleasant jobs",
            "their mother still does most of the work",
            "everyone gets a few unpleasant jobs",
            "because some jobs are unpleasant"
          ],
          answer: 2,
          why: "'So' introduces a result with a subject and a verb: if nobody can choose, the bad jobs are shared. Each person takes 'the same number', so the mother no longer does most of them."
        },
        {
          q: "",
          options: [
            "they have time to play a game together",
            "they have to work until midnight",
            "having time to play a game together",
            "they never see one another in the evening"
          ],
          answer: 0,
          why: "The last sentence mentions playing cards, so they now spend free time together. After the 'because' clause we need a main clause, not only an -ing form."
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
  vnTip: "Phần viết câu từ gợi ý: kiểm tra theo thứ tự: thì của động từ, dạng động từ đi sau (to V, V-ing hay V), rồi đến giới từ và mạo từ. Ba lựa chọn sai thường chỉ sai đúng một chỗ."
};
