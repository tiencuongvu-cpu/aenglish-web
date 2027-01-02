import type { CourseCheck } from "../types";

/** Grade 10 Entrance English, mock exam 13: a full 40-question paper in the order and question types of the 2026 Hà Nội paper. All texts and questions are original. */
export const G9_M13: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M13",
  title: "Mock exam 13",
  covers: "The whole paper",
  minutes: 60,
  intro: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes, in the order of the 2026 paper. Its texts are about a housing project that brings students and older people together, a photo competition, a talking bench, electric buses and a dog that works in the mountains.",
  exercises: [
    {
      kind: "choice",
      title: "Questions 1–6: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "Two Generations, One Front Door",
        paras: [
          "When Lena Fischer started university, she could not find a room that she could afford. At the same time, 81-year-old Walter Brandt had three empty bedrooms and nobody to talk to at breakfast. A project called Shared Keys introduced them. Lena now lives in Walter's house and pays almost nothing. In exchange, she spends ten hours a week helping him.",
          "The help is usually simple. Lena does the heavy shopping, changes light bulbs and explains letters from the bank. She does not give medicine or medical care, which is the job of a nurse. In fact, Walter often helps her. He used to teach mathematics, and he has saved her, she says, from failing her first statistics exam.",
          "Before two people share a home, the project's staff interview both of them and arrange several meetings. They also write down clear rules about noise, guests and cooking. Even so, living together is not always easy. Walter likes silence after nine, whereas Lena is most awake at midnight. They solved this problem with a pair of headphones and a sense of humour.",
          "Since the project began, more than two hundred pairs have shared a front door. Only one in ten has decided to stop early. Researchers who followed some of the older people for a year found that they went out more often and felt less lonely. The students, for their part, said that they worried less about money. 'I came here for a cheap room,' says Lena. 'I didn't expect to find a grandfather.'"
        ]
      },
      items: [
        {
          q: "The word 'empty' in paragraph 1 is OPPOSITE in meaning to ______.",
          options: [
            "spare",
            "tidy",
            "expensive",
            "occupied"
          ],
          answer: 3,
          why: "An 'empty' bedroom is one that nobody uses; the opposite is 'occupied' (being used by somebody). 'Spare' has nearly the same meaning as 'empty' here."
        },
        {
          q: "The word 'them' in 'interview both of them' (paragraph 3) refers to ______.",
          options: [
            "the project's staff",
            "several meetings",
            "the two people who will share a home",
            "clear rules"
          ],
          answer: 2,
          why: "The sentence begins 'Before two people share a home', and the staff interview 'both of them'. The staff ask the questions, and the meetings and rules come later."
        },
        {
          q: "The word 'whereas' in paragraph 3 is CLOSEST in meaning to ______.",
          options: [
            "because",
            "while",
            "so",
            "if"
          ],
          answer: 1,
          why: "The sentence compares two opposite habits: Walter likes silence and Lena is awake at midnight. 'While' can also show this contrast. 'Because' and 'so' would show cause or result."
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "Lena gives Walter his medicine every morning.",
            "One in ten pairs stays together to the end.",
            "Walter has helped Lena with her studies.",
            "Lena lives in the house without paying anything at all."
          ],
          answer: 2,
          why: "Paragraph 2: Walter taught mathematics and saved her 'from failing her first statistics exam'. Medicine is a nurse's job, one in ten pairs stopped early, and Lena pays 'almost nothing', which is not the same as nothing."
        },
        {
          q: "How did Lena and Walter solve the problem of noise at night?",
          options: [
            "Walter agreed to go to bed after midnight.",
            "The staff found Lena another room.",
            "Lena promised to go to sleep at nine.",
            "Lena began to listen through headphones."
          ],
          answer: 3,
          why: "Paragraph 3: 'They solved this problem with a pair of headphones.' Neither of them changed their hours, and Lena still lives there."
        },
        {
          q: "What would be the best title for the passage?",
          options: [
            "How to Pass a Statistics Exam",
            "The High Cost of Going to University",
            "Caring for Older People in Hospital",
            "A Home That Helps Both Young and Old"
          ],
          answer: 3,
          why: "The passage shows how sharing a house is good for students (money) and for older people (company). The exam and the high rents are only details, and there is no hospital in the text."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 7–8: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "SIGN IN A CAFÉ: \"Customers are kindly asked to order at the bar.\"",
          options: [
            "Wait at your table until somebody takes your order.",
            "Only kind customers are served at the bar.",
            "Go to the bar to say what you would like to have.",
            "Customers are not allowed to sit at the bar."
          ],
          answer: 2,
          why: "'Order at the bar' tells customers to go there and ask for food or drink. 'Kindly' only makes the request more polite."
        },
        {
          q: "LABEL ON A TOY: \"Not suitable for children under three. Contains small parts.\"",
          options: [
            "Very young children should not play with this toy.",
            "This toy is made for children who are two years old.",
            "Three children can play with this toy together.",
            "Some small parts of this toy are missing."
          ],
          answer: 0,
          why: "'Not suitable for' means not right or safe for. Small parts are dangerous for very young children. 'Contains' means that the parts are there, not missing."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 9–10: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "The film was less interesting than the book.",
          options: [
            "The film was as interesting as the book.",
            "The film was more interesting than the book.",
            "The book was more interesting than the film.",
            "The book was less interesting than the film."
          ],
          answer: 2,
          why: "If A is less interesting than B, then B is more interesting than A. The sentence with 'as … as' would make them equal."
        },
        {
          q: "He started learning the violin when he was six, and he still learns it.",
          options: [
            "He learned the violin for six years.",
            "He has been learning the violin for six years.",
            "He had learned the violin before he was six.",
            "He has been learning the violin since he was six."
          ],
          answer: 3,
          why: "An action that began in the past and is still going on takes the present perfect continuous. 'Since he was six' gives the start; 'for six years' gives a length that we do not know."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 11–14: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "YOUNG PHOTOGRAPHERS WANTED",
        paras: [
          "The city library is looking for photos on the theme 'My Street'. Anyone (11) ______ 11 and 18 can take part.",
          "Take a photo that shows something special about the place (12) ______ you live. It can be in colour or in black and white.",
          "Send (13) ______ more than three photos to the library by 15 June, and remember to write your name and age.",
          "The best twenty photos will be on (14) ______ in the library all summer."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "from",
            "among",
            "over",
            "between"
          ],
          answer: 3,
          why: "'Between 11 and 18' gives both limits of the age. 'From' would need 'to' (from 11 to 18)."
        },
        {
          q: "",
          options: [
            "where",
            "which",
            "when",
            "what"
          ],
          answer: 0,
          why: "'The place where you live' = the place in which you live. 'Which' alone would need the preposition 'in'."
        },
        {
          q: "",
          options: [
            "nothing",
            "none",
            "no",
            "any"
          ],
          answer: 2,
          why: "'No more than three photos' means that three is the maximum. 'None' stands alone without a noun, and 'any more than' is used after a negative."
        },
        {
          q: "",
          options: [
            "picture",
            "sight",
            "look",
            "display"
          ],
          answer: 3,
          why: "'On display' is a fixed phrase: placed where people can look at it. 'On' does not form such a phrase with 'picture', 'sight' or 'look'."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 15: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "A wooden bench in Rosewood Park has a small green sign on it. ______ Since it was put there, people who used to walk past one another have begun to stop for a chat, and some of them now meet there every week."
        ]
      },
      items: [
        {
          q: "",
          options: [
            "Wooden benches need to be painted every two or three years.",
            "The sign says, 'Sit here if you don't mind talking to a stranger.'",
            "The park closes at eight o'clock in winter and at ten in summer.",
            "Dogs must be kept on a lead in every part of the park."
          ],
          answer: 1,
          why: "The first sentence mentions a sign, and the next one says strangers now stop to chat. So the gap must give the words of the sign that started this. The other rules and facts do not lead to conversations."
        }
      ]
    },
    {
      kind: "choice",
      title: "Question 16: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "Ethan found a small bird under a tree in his garden.",
          "a. By the end of the week, it was strong enough to fly away.",
          "b. Its wing was hurt, so he put it gently in a box with some soft cloth.",
          "c. A vet then showed him how to feed it every few hours."
        ]
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: [
            "a – b – c",
            "b – c – a",
            "c – b – a",
            "b – a – c"
          ],
          answer: 1,
          why: "He first helps the bird where he found it (b). 'Then' the vet shows him what to do (c). Finally, 'by the end of the week', it can fly (a)."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 17–22: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "The Quiet Bus",
        paras: [
          "Passengers in the city of Marlow sometimes miss their bus because they do not hear it (17) ______. All ninety of the city's buses now run on electricity, and they are so quiet that a soft bell had to (18) ______ for safety.",
          "Changing from diesel was not cheap. An electric bus costs almost twice as (19) ______ as an ordinary one. On the other hand, it has fewer moving parts, so it breaks down less often, and electricity is cheaper (20) ______ fuel. The city expects to get its money back within nine years.",
          "People who live beside the main roads have noticed the difference. They can open their windows at night, and the air (21) ______ cleaner. Drivers are happier as well. 'I used to go home with a headache,' says one of them. 'Now the only noise (22) ______ bothers me is the passengers' music.'"
        ]
      },
      items: [
        {
          q: "",
          options: [
            "coming",
            "to come",
            "came",
            "comes"
          ],
          answer: 0,
          why: "'Hear something + -ing' means hear an action in progress: hear it coming. 'Hear' is not followed by a to-infinitive in the active."
        },
        {
          q: "",
          options: [
            "add",
            "be added",
            "adding",
            "added"
          ],
          answer: 1,
          why: "People added the bell, so the infinitive after 'had to' must be passive: be + past participle."
        },
        {
          q: "",
          options: [
            "many",
            "much",
            "more",
            "most"
          ],
          answer: 1,
          why: "'Twice as much as' compares prices, and money is uncountable. Between 'as' and 'as' we never use 'more' or 'most'."
        },
        {
          q: "",
          options: [
            "than",
            "as",
            "from",
            "to"
          ],
          answer: 0,
          why: "The comparative 'cheaper' is followed by 'than'."
        },
        {
          q: "",
          options: [
            "is smelling",
            "smell",
            "smells",
            "is smelled"
          ],
          answer: 2,
          why: "Here 'smell' is a state verb (have a smell), so we use the present simple, and 'air' is singular."
        },
        {
          q: "",
          options: [
            "that",
            "who",
            "where",
            "whose"
          ],
          answer: 0,
          why: "The pronoun refers to 'noise' (a thing) and is the subject of 'bothers'. 'Who' is only for people."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 23–30: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "My brother is keen ______ collecting old coins.",
          options: [
            "in",
            "at",
            "on",
            "of"
          ],
          answer: 2,
          why: "'Keen on' means very interested in. Compare 'interested in' and 'good at'."
        },
        {
          q: "It's raining heavily. Take an umbrella, ______ you will get wet.",
          options: [
            "so",
            "or",
            "and",
            "but"
          ],
          answer: 1,
          why: "'Or' here means 'if you don't do it': if you don't take one, you will get wet."
        },
        {
          q: "She asked me ______ I had seen her glasses.",
          options: [
            "that",
            "if",
            "what",
            "unless"
          ],
          answer: 1,
          why: "A yes/no question (Have you seen …?) is reported with 'if' or 'whether'."
        },
        {
          q: "The museum has a large ______ of ancient coins.",
          options: [
            "collection",
            "collect",
            "collector",
            "collective"
          ],
          answer: 0,
          why: "After 'a large' we need a noun for the group of coins. A 'collector' is a person."
        },
        {
          q: "You had better ______ a doctor about that cough.",
          options: [
            "to see",
            "seeing",
            "saw",
            "see"
          ],
          answer: 3,
          why: "'Had better' is followed by the verb without 'to' and gives strong advice."
        },
        {
          q: "We haven't got ______ chairs for everybody.",
          options: [
            "too much",
            "a lot",
            "enough",
            "plenty"
          ],
          answer: 2,
          why: "'Enough + plural noun' gives the number needed. 'Too much' goes with uncountable nouns, and 'a lot' and 'plenty' need 'of'."
        },
        {
          q: "The match was ______ because of the snow. It will be played next Sunday.",
          options: [
            "postponed",
            "cancelled",
            "finished",
            "repeated"
          ],
          answer: 0,
          why: "'Postponed' means moved to a later date, and the match 'will be played next Sunday'. 'Cancelled' would mean that it will not take place at all."
        },
        {
          q: "Ruby: \"Your drawing is amazing!\" – Finn: \"______\"",
          options: [
            "Thanks. It's nice of you to say so.",
            "I agree. You draw very well.",
            "It doesn't matter. Try again.",
            "Sorry, I can't draw."
          ],
          answer: 0,
          why: "A compliment is answered with thanks. Ruby praises Finn's drawing, so 'You draw very well' is about the wrong person."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "We / spend / a lot / money / repair / this old car / last year.",
          options: [
            "We spent a lot of money to repairing this old car last year.",
            "We spent a lot money repairing this old car last year.",
            "We spent a lot of money repairing this old car last year.",
            "We spend a lot of money repairing this old car last year."
          ],
          answer: 2,
          why: "spend + money + -ing form; 'last year' needs the past simple; and we say 'a lot of' before a noun."
        },
        {
          q: "The boy / break / window / apologise / our neighbour.",
          options: [
            "The boy broke the window apologised to our neighbour.",
            "The boy who broke the window apologised our neighbour.",
            "The boy which broke the window apologised to our neighbour.",
            "The boy who broke the window apologised to our neighbour."
          ],
          answer: 3,
          why: "Two verbs need a relative clause: 'who broke the window' tells us which boy. 'Apologise' is followed by 'to' + person."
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
            "w^^o^^man",
            "l^^o^^cal",
            "h^^o^^tel",
            "ph^^o^^to"
          ],
          answer: 0,
          why: "'Woman' has /ʊ/; 'local', 'hotel' and 'photo' have /əʊ/."
        },
        {
          q: "",
          options: [
            "ni^^gh^^t",
            "lau^^gh^^",
            "hi^^gh^^",
            "dau^^gh^^ter"
          ],
          answer: 1,
          why: "In 'laugh', gh is pronounced /f/; in 'night', 'high' and 'daughter' it is silent."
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
            "teacher",
            "student",
            "career",
            "doctor"
          ],
          answer: 2,
          why: "ca-REER has the stress on the second syllable; TEACH-er, STU-dent and DOC-tor have it on the first."
        },
        {
          q: "",
          options: [
            "pollution",
            "solution",
            "tradition",
            "energy"
          ],
          answer: 3,
          why: "EN-er-gy has the stress on the first syllable; words ending in -tion have it on the syllable just before the ending: pol-LU-tion, so-LU-tion, tra-DI-tion."
        }
      ]
    },
    {
      kind: "choice",
      title: "Questions 37–40: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "Finding Jasper",
        paras: [
          "Bella is four years old, loves cheese and is afraid of balloons. She is also one of the best mountain rescue dogs in the region. When a walker is lost in fog, Bella can find (37) ______, because she follows the smell that every person leaves in the air.",
          "Her owner, Karen Wood, began to train her at the age of ten weeks. At first it was only a game: Karen's son hid behind a tree, and Bella looked for him. Little by little, the hiding places became (38) ______. After two years of practice, Bella passed a difficult three-day test.",
          "Her most famous search took place last January. An eleven-year-old boy called Jasper had become separated from his family just before dark. Thirty volunteers looked for him for hours, but the snow (39) ______. At two in the morning, Bella suddenly lifted her nose, left the path and ran up a steep hill. She came back barking and led Karen to a small cave. Jasper was sitting inside, cold and frightened but safe.",
          "Jasper sends Bella a piece of cheese every month. Karen, however, says that the dog does not know she is a hero. 'For Bella, it's still the same game,' she explains. 'She doesn't think that she is saving lives. She thinks that (40) ______.'"
        ]
      },
      items: [
        {
          q: "",
          options: [
            "much faster than a group of people finds him or her can",
            "which is much faster than a group of people",
            "finding him or her faster than people",
            "him or her much faster than a group of people can"
          ],
          answer: 3,
          why: "'Find' needs an object: 'him or her' (the walker). Then comes the comparison 'much faster than … can'. The other choices leave the verb without a proper object."
        },
        {
          q: "",
          options: [
            "far away and the hardest finding",
            "farther away and harder to find",
            "more easier for her to find",
            "farther away and hardly to find"
          ],
          answer: 1,
          why: "'Became' is followed by adjectives, and 'little by little' suits comparatives: farther and harder. 'More easier' is a double comparative, and 'hardly' means 'almost not'."
        },
        {
          q: "",
          options: [
            "covering all his footprints",
            "had covered all his footprints",
            "had been covered his footprints",
            "had made his footprints clearer"
          ],
          answer: 1,
          why: "After 'the snow' we need a full active verb; it happened before the search. 'But' shows a problem, so the footprints were hidden, not clearer."
        },
        {
          q: "",
          options: [
            "somebody is very good at hiding",
            "she should get more money for her work",
            "somebody very good at hiding",
            "she has saved many people"
          ],
          answer: 0,
          why: "For Bella it is a game of hide-and-seek, as in paragraph 2. 'Somebody very good at hiding' has no verb, and 'She doesn't think that she is saving lives' rules out the idea of saving people."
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
  vnTip: "Câu hỏi TRUE/NOT TRUE: đối chiếu từng lựa chọn với đúng câu trong bài. Lựa chọn sai thường đúng gần hết, chỉ sai một chi tiết như số lượng, thời gian hoặc từ all, only, always."
};
