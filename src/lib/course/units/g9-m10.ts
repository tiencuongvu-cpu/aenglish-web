import type { CourseCheck } from "../types";

/** Grade 10 Entrance English, mock exam 10: a full 40-question paper in the order and question types of the 2026 Hà Nội paper. All texts and questions are original. */
export const G9_M10: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M10",
  title: "Mock exam 10",
  covers: "The whole paper",
  minutes: 60,
  intro: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes, in the order of the 2026 paper. Its texts are about a newspaper run by teenagers, an exam-skills workshop, a mountain hut, the history of tea and a man who started walking after an illness.",
  exercises: [
    {
      kind: "choice",
      title: "Questions 1–6: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "News Written by Teenagers",
        paras: [
          "Every Friday, two thousand copies of The Westbrook Voice are delivered to shops, cafés and bus stations. At first glance, it looks like any other local newspaper. Then you notice the photos of the reporters at the bottom of the page. The oldest of them is seventeen.",
          "The paper began four years ago, after the town's only newspaper closed. Hannah Price, then a Year 10 student, was annoyed when a popular playground was shut and nobody could explain why. She and five friends interviewed council members, discovered that the ground was unsafe, and printed the story on the school copier. All two hundred copies were gone by lunchtime.",
          "Running a real newspaper has taught the team some hard lessons. In the first year, they printed the wrong date for a concert, and dozens of disappointed people turned up a day late. Since then, at least two reporters have had to check every fact. They have also learned to ask awkward questions politely. 'Adults sometimes expect us to write only about school sports,' says Ben, the current editor. 'They are surprised when we ask about money.'",
          "The money for printing comes from local advertisements, and no one on the team is paid. Most members say that they have gained something more useful than pocket money. They can write clearly, meet deadlines and talk to strangers. Hannah, who is now studying journalism at university, still reads every issue. 'People say that teenagers aren't interested in the news,' she says. 'I think we just want news that is about our own lives.'"
        ]
      },
      items: [
        {
          q: "The word 'unsafe' in paragraph 2 is OPPOSITE in meaning to ______.",
          options: [
            "risky",
            "secure",
            "crowded",
            "modern"
          ],
          answer: 1,
          why: "'Unsafe' means dangerous, so its opposite is 'secure' (free from danger). 'Risky' has nearly the same meaning as 'unsafe'; 'crowded' and 'modern' are not about danger."
        },
        {
          q: "The word 'them' in 'The oldest of them is seventeen' (paragraph 1) refers to ______.",
          options: [
            "the copies",
            "the photos",
            "the cafés",
            "the reporters"
          ],
          answer: 3,
          why: "The sentence before mentions 'the photos of the reporters'. Only people can be seventeen in this context, so 'them' means the reporters, not the photos."
        },
        {
          q: "The phrase 'turned up' in paragraph 3 is CLOSEST in meaning to ______.",
          options: [
            "complained",
            "performed",
            "paid",
            "arrived"
          ],
          answer: 3,
          why: "The newspaper gave the wrong date, so people 'turned up a day late': they came to the concert on the wrong day. 'Complained' is possible in real life, but it is not what the phrase means."
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "The reporters receive a small payment for each story.",
            "The newspaper writes only about school sports.",
            "Each fact in the newspaper is now checked by two or more reporters.",
            "Hannah Price is still the editor of the newspaper."
          ],
          answer: 2,
          why: "Paragraph 3: 'at least two reporters have had to check every fact'. Nobody on the team is paid, Ben is the current editor, and they also write about subjects such as money."
        },
        {
          q: "What was the first story that Hannah and her friends printed about?",
          options: [
            "the reason why a playground had been closed",
            "the closing of the town's only newspaper",
            "a concert that took place on the wrong day",
            "the money that the council spent on schools"
          ],
          answer: 0,
          why: "Paragraph 2: a playground 'was shut and nobody could explain why', so they found out and printed the story. The old newspaper had closed earlier, and the concert mistake came later."
        },
        {
          q: "What is the passage mainly about?",
          options: [
            "why local newspapers all over the country are closing",
            "how a group of teenagers runs a newspaper for their town",
            "how to get a job as a journalist after university",
            "what teenagers think about school sports"
          ],
          answer: 1,
          why: "Every paragraph is about The Westbrook Voice: what it is, how it began, what the team learned and gained. Hannah's studies, sports and the closed paper are only details."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 7–8: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "SIGN IN A MUSEUM SHOP: \"Students: 10% off on weekdays. Please show your card.\"",
          options: [
            "Students can enter the museum free on weekdays.",
            "Students must pay with a bank card on weekdays.",
            "Students get a lower price every day of the week.",
            "With a student card, you pay less from Monday to Friday."
          ],
          answer: 3,
          why: "'10% off' means the price is ten per cent lower, and 'weekdays' are Monday to Friday. The card proves that you are a student; it is not for paying."
        },
        {
          q: "NOTICE ON A GATE: \"Keep this gate closed at all times. Sheep on the hill!\"",
          options: [
            "Do not walk on the hill because the sheep are dangerous.",
            "The gate is closed, so you have to use another path.",
            "Open the gate when you see sheep on the hill.",
            "Always shut the gate so that the sheep cannot get out."
          ],
          answer: 3,
          why: "'At all times' means always. People may go through, but they must shut the gate after them because of the sheep. Nothing says that the animals are dangerous."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 9–10: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "No student in our class runs faster than Ella.",
          options: [
            "Ella runs as fast as the other students in our class.",
            "Some students in our class run faster than Ella.",
            "Ella is the fastest runner in our class.",
            "Ella is not the fastest runner in our class."
          ],
          answer: 2,
          why: "'No one … faster than Ella' = Ella is the fastest. 'As fast as the others' would mean that they are equal."
        },
        {
          q: "\"Where do you live, Tom?\" asked the officer.",
          options: [
            "The officer asked Tom where did he live.",
            "The officer asked Tom where he lived.",
            "The officer asked Tom where does he live.",
            "The officer asked where Tom had lived in."
          ],
          answer: 1,
          why: "In a reported question the word order is subject + verb (he lived), with no 'do' or 'did', and the present simple becomes the past simple."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 11–14: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "EXAM SKILLS WORKSHOP",
        paras: [
          "Do you feel nervous before every exam? You are not (11) ______! Join our free workshop in Room 12 next Wednesday at 4 p.m.",
          "You will find (12) ______ how to plan your revision and how to stay calm when a question looks difficult.",
          "The workshop (13) ______ by Dr Ellis, who has helped students for more than fifteen years.",
          "Only thirty seats are (14) ______, so please write your name on the list outside the library."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "lonely",
            "only",
            "single",
            "alone"
          ],
          answer: 3,
          why: "'You are not alone' means other people have the same problem. 'Lonely' means sad because you have no company, which is not the idea here."
        },
        {
          q: "",
          options: [
            "up",
            "out",
            "off",
            "on"
          ],
          answer: 1,
          why: "'Find out' means to learn information. 'Find up', 'find off' and 'find on' are not phrasal verbs."
        },
        {
          q: "",
          options: [
            "will be led",
            "will lead",
            "is leading",
            "leads"
          ],
          answer: 0,
          why: "Dr Ellis does the action and comes after 'by', so the sentence is passive: be + past participle. The other three forms are active."
        },
        {
          q: "",
          options: [
            "valuable",
            "probable",
            "comfortable",
            "available"
          ],
          answer: 3,
          why: "'Available' means free for people to use. 'Valuable' means worth a lot of money, and the other words do not explain why people should sign the list."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 15: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "There is no road to Alder Hut, so everything the visitors eat must be carried up the mountain. ______ The journey takes them five hours, and they stop only once, beside a small waterfall, to drink and rest."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "The hut was painted green so that it matched the trees.",
            "Many visitors prefer hotels that have a swimming pool.",
            "Twice a week, two donkeys bring bread, milk and vegetables from the valley.",
            "Vegetables contain vitamins that our bodies need."
          ],
          answer: 2,
          why: "The next sentence says 'The journey takes them five hours … to drink and rest', so 'them' must be somebody or something travelling up: the two donkeys. They also explain how the food is carried."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 16: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "Ryan had always been afraid of speaking in front of other people.",
          "a. To his surprise, the audience laughed at his jokes and clapped loudly.",
          "b. He practised his speech every evening in front of his dog.",
          "c. Then his best friend asked him to give a speech at her birthday party."
        ]
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: [
            "c – b – a",
            "a – c – b",
            "b – a – c",
            "c – a – b"
          ],
          answer: 0,
          why: "First comes the request (c). He can practise only after there is a speech to give (b), and the audience hears it at the end (a)."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 17–22: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "A Cup of History",
        paras: [
          "After water, tea is the most popular drink in the world. According to an old story, it (17) ______ by accident when some leaves fell into an emperor's pot of hot water. Nobody can prove that the story is true, but people in China have certainly been drinking tea (18) ______ thousands of years.",
          "At first, tea was used as a medicine. Later, traders carried it over mountains and across deserts, and each country developed its (19) ______ way of preparing it. In Morocco it is served with mint and sugar, (20) ______ in Tibet people add butter and salt.",
          "Tea also brings people together. In many homes, a guest is offered a cup before anyone asks about the reason (21) ______ the visit. Perhaps this is why tea has remained so popular in the age of fast coffee: it gives us an excuse (22) ______ and talk."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "discovered",
            "has discovered",
            "was discovered",
            "was discovering"
          ],
          answer: 2,
          why: "Tea did not discover anything; somebody discovered it. So we need the past passive: was discovered."
        },
        {
          q: "",
          options: [
            "for",
            "since",
            "during",
            "from"
          ],
          answer: 0,
          why: "'For' goes with a length of time (thousands of years) after the present perfect continuous. 'Since' needs a starting point."
        },
        {
          q: "",
          options: [
            "self",
            "own",
            "only",
            "alone"
          ],
          answer: 1,
          why: "'Its own way' means a way that belongs to that country. 'Self' and 'alone' cannot stand between 'its' and a noun."
        },
        {
          q: "",
          options: [
            "because",
            "unless",
            "so that",
            "while"
          ],
          answer: 3,
          why: "The writer compares two different habits, in Morocco and in Tibet. 'While' shows this contrast; 'because' would give a reason."
        },
        {
          q: "",
          options: [
            "of",
            "to",
            "with",
            "for"
          ],
          answer: 3,
          why: "We say 'the reason for something'."
        },
        {
          q: "",
          options: [
            "to slow down",
            "slowing down",
            "slow down",
            "slowed down"
          ],
          answer: 0,
          why: "'An excuse to do something': the noun is followed by a to-infinitive."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 23–30: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "By the time we got to the station, the train ______.",
          options: [
            "has already left",
            "already leaves",
            "had already left",
            "was already leaving it"
          ],
          answer: 2,
          why: "Two past actions: the earlier one (the train left) is in the past perfect, and the later one (we got there) in the past simple."
        },
        {
          q: "The teacher was pleased ______ our project on rivers.",
          options: [
            "with",
            "of",
            "for",
            "to"
          ],
          answer: 0,
          why: "'Pleased with something' is a fixed combination. Compare 'proud of' and 'sorry for'."
        },
        {
          q: "It was ______ of you to carry my heavy bags.",
          options: [
            "thoughtless",
            "thought",
            "thoughtful",
            "thinking"
          ],
          answer: 2,
          why: "Carrying someone's bags is kind, so we need the positive adjective 'thoughtful'. 'Thoughtless' means not caring about other people."
        },
        {
          q: "There is ______ milk in the fridge, so we can't make pancakes.",
          options: [
            "hardly any",
            "plenty of",
            "a few",
            "too many"
          ],
          answer: 0,
          why: "The result 'we can't make pancakes' shows that there is almost no milk. 'A few' and 'too many' are used with countable nouns."
        },
        {
          q: "If I ______ you, I would talk to the teacher about it.",
          options: [
            "am",
            "were",
            "will be",
            "have been"
          ],
          answer: 1,
          why: "'If I were you, I would …' is the second conditional and is used to give advice."
        },
        {
          q: "Neither Max nor his sisters ______ seafood.",
          options: [
            "likes",
            "like",
            "is liking",
            "has liked"
          ],
          answer: 1,
          why: "With 'neither … nor', the verb agrees with the nearer subject: 'his sisters' is plural, so 'like'."
        },
        {
          q: "We were late because we got ______ in a traffic jam.",
          options: [
            "kept",
            "held",
            "stuck",
            "fixed"
          ],
          answer: 2,
          why: "'Get stuck in a traffic jam' means be unable to move because of the cars. The other participles do not make this phrase."
        },
        {
          q: "Nora: \"Do you mind if I sit here?\" – Alex: \"______\"",
          options: [
            "Yes, please. Sit down.",
            "You're welcome. Any time.",
            "I don't think it's yours.",
            "Of course not. Go ahead."
          ],
          answer: 3,
          why: "'Do you mind …?' asks 'Is it a problem?', so the friendly answer is negative: 'Of course not.' 'Yes, please' would mix up yes and no, and 'You're welcome' answers thanks."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "My sister / spend / two hours / practise / piano / every day.",
          options: [
            "My sister spends two hours to practise the piano every day.",
            "My sister spends two hours practising the piano every day.",
            "My sister spends two hours practise the piano every day.",
            "My sister spending two hours practising the piano every day."
          ],
          answer: 1,
          why: "spend + time + -ing form. The subject is singular and the action is a habit, so the verb is 'spends'."
        },
        {
          q: "It / be / ten years / since / they / move / this town.",
          options: [
            "It is ten years since they have moved to this town.",
            "It was ten years since they move to this town.",
            "It is ten years since they moved to this town.",
            "It is ten years for they moved to this town."
          ],
          answer: 2,
          why: "'It is + length of time + since + past simple' tells how long ago something happened. We also say 'move to' a place."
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
            "alth^^ough^^",
            "d^^ough^^",
            "th^^ough^^t",
            "th^^ough^^"
          ],
          answer: 2,
          why: "'Thought' has /ɔː/; 'although', 'dough' and 'though' have /əʊ/."
        },
        {
          q: "",
          options: [
            "^^ch^^emist",
            "^^ch^^air",
            "^^ch^^eese",
            "^^ch^^urch"
          ],
          answer: 0,
          why: "In 'chemist', ch is /k/; in 'chair', 'cheese' and 'church' it is /tʃ/."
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
            "answer",
            "offer",
            "visit",
            "prefer"
          ],
          answer: 3,
          why: "pre-FER has the stress on the second syllable; AN-swer, OF-fer and VIS-it have it on the first."
        },
        {
          q: "",
          options: [
            "entertain",
            "develop",
            "imagine",
            "consider"
          ],
          answer: 0,
          why: "en-ter-TAIN has the stress on the third syllable; de-VEL-op, i-MAG-ine and con-SID-er have it on the second."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 37–40: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "One Lamp Post at a Time",
        paras: [
          "Three years ago, Martin Shaw could not climb the stairs to his own bedroom. He had spent two months in hospital, and his doctor told him that he would need (37) ______. Martin, who had once been a keen runner, was deeply discouraged.",
          "On his first morning at home, he walked to the lamp post outside his gate and back again. It took him ten minutes. The next day he did the same. At the end of the week, he decided to try the second lamp post. 'I stopped thinking about how far I had to go,' he remembers. 'I only thought about (38) ______.'",
          "His neighbours noticed him. First, a lady with a small dog began to walk beside him, and then two brothers joined them. They talked as they walked, and Martin found that the time passed more quickly. By the summer, there were fourteen people in the group, some of (39) ______.",
          "Last month, the Lamp Post Walkers, as they now call themselves, completed a charity walk of twenty-one kilometres. Martin was the last to cross the line, and he was smiling. 'People ask me how I walked so far,' he says. 'The truth is that I have never walked twenty-one kilometres. (40) ______.'"
        ]
      },
      items: [
        {
          q: "",
          options: [
            "learning to walk properly again",
            "to learn to walk properly again",
            "learn walking properly again",
            "that he walked properly again"
          ],
          answer: 1,
          why: "'Need' (active, with a person as subject) is followed by a to-infinitive: he would need to learn. He could not even climb the stairs, so the meaning fits."
        },
        {
          q: "",
          options: [
            "running a race again",
            "the next lamp post",
            "what my doctor was called",
            "how long the whole street was"
          ],
          answer: 1,
          why: "He had stopped thinking about the whole distance and took small steps, so the next small goal fits. 'How long the whole street was' is exactly what he stopped thinking about."
        },
        {
          q: "",
          options: [
            "whom had not exercised for years",
            "them had not exercised for years",
            "who had not exercised for years",
            "which had never walked before"
          ],
          answer: 0,
          why: "After a preposition we use 'whom' for people: 'some of whom'. 'Them' would start a new sentence and needs 'and', and 'which' is for things."
        },
        {
          q: "",
          options: [
            "I have decided to stay at home from now on",
            "Because I have always been a good runner",
            "I have just walked to the next lamp post, again and again",
            "I took the bus for most of the way"
          ],
          answer: 2,
          why: "The ending returns to the main idea of the story: small steps. 'Because …' alone is not a full answer here, and the other two do not match a man who completed the walk smiling."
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
  vnTip: "Phần sắp xếp câu: tìm các từ nối như So, Then, As a result và các đại từ như it, they, this. Câu chứa chúng không thể đứng trước câu có ý mà chúng nhắc đến."
};
