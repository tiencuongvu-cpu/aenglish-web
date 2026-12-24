/** Grade 10 Entrance English: Review 1 (Units 1–6). Original material. */
import type { CourseCheck } from "../types";

export const G9_R1: CourseCheck = {
  level: "G9",
  kind: "review",
  code: "G9-R1",
  title: "Review 1: Units 1–6",
  covers: "Units 1–6",
  intro:
    "This review brings together the grammar, vocabulary and exam question types of Units 1–6: study habits, local communities, healthy living, saving energy, future jobs and technology. Read the passage, do the three language exercises, then try the exam section in about 25 minutes and check your answers with the explanations.",

  reading: {
    title: "The Saturday Repair Café",
    paras: [
      "Every Saturday morning, a small hall behind Millbrook Library turns into a busy workshop. People arrive carrying broken lamps, radios, toasters and bikes, and they leave with things that work again. This is the Millbrook Repair Café, which was started two years ago by Mr Collins, a retired engineer, and a group of students from Riverside High School.",
      "Before the café opened, most people in the area used to throw broken things away and buy new ones. \"Many of those items only needed a new switch or a few minutes with a screwdriver,\" says Mr Collins. \"It was a waste of money and a waste of energy, because making a new product uses far more energy than repairing an old one.\"",
      "Visitors don't have to pay, but they must stay and watch while their item is repaired. The idea is that everyone learns something. So far, more than 900 items have been fixed, and about a third of them were electronic devices such as phones and speakers.",
      "For the students, the café has been a chance to learn practical skills. Sixteen-year-old Grace Turner, who wants to become an electrician, has volunteered there since it opened. \"I used to think I was bad at technical things,\" she says. \"Now I can repair a lamp in ten minutes. I've also learnt to explain things clearly to older people, which is a skill I'll need in any job.\"",
      "The café is so popular that there is often a queue outside the door before it opens. Next year, the organisers are planning to open on Wednesday evenings as well, and they hope that a local company will donate new tools. \"Repairing things isn't old-fashioned,\" Grace says. \"It's the future.\"",
    ],
    tasks: [
      {
        kind: "choice",
        title: "A. Reading comprehension",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          {
            q: "What is the passage mainly about?",
            options: [
              "how to become an electrician",
              "a free workshop where people learn to repair things",
              "why new products are better than old ones",
              "a library that lends tools to students",
            ],
            answer: 1,
            why: "The whole passage describes the Repair Café: what happens there, why it started and what the students learn.",
          },
          {
            q: "The word \"those\" in paragraph 2 refers to ______.",
            options: ["new products", "people in the area", "broken things that people threw away", "screwdrivers"],
            answer: 2,
            why: "Mr Collins is talking about the broken things people used to throw away: many of them only needed a new switch.",
          },
          {
            q: "According to paragraph 3, visitors to the café ______.",
            options: [
              "must stay while their item is repaired",
              "pay a small amount for each repair",
              "can only bring electronic devices",
              "leave their items and collect them later",
            ],
            answer: 0,
            why: "'They must stay and watch while their item is repaired.' Visitors don't have to pay, and only a third of the items were electronic.",
          },
          {
            q: "The word \"practical\" in paragraph 4 is closest in meaning to ______.",
            options: ["difficult to understand", "learnt from books", "very expensive", "useful in real situations"],
            answer: 3,
            why: "Practical skills are useful for doing real things, like repairing a lamp, not knowledge from books.",
          },
        ],
      },
      {
        kind: "tfng",
        title: "B. True or false?",
        instruction: "Read the passage again. Are these sentences TRUE or FALSE?",
        items: [
          { q: "The Repair Café was started by a retired engineer and some students.", answer: "TRUE" },
          { q: "About a third of the repaired items were electronic devices.", answer: "TRUE" },
          { q: "Grace Turner has always been good at technical things.", answer: "FALSE" },
          { q: "The café already opens on Wednesday evenings.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "C. Complete the sentences",
        instruction: "Complete the sentences with ONE word or a number from the passage.",
        items: [
          "Making a new product uses far more [[energy]] than repairing an old one.",
          "So far, more than [[900]] items have been fixed at the café.",
          "Grace Turner wants to become an [[electrician]].",
          "The organisers hope that a local company will donate new [[tools]].",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "1. Tenses, past habits and modal verbs (Units 1–3)",
      instruction: "Choose the best answer.",
      items: [
        {
          q: "I ______ this book three times so far, and I still love it.",
          options: ["read", "have read", "am reading", "was reading"],
          answer: 1,
          why: "'So far' means up to now, so we use the present perfect: have read.",
        },
        {
          q: "Listen! Someone ______ the piano in the music room.",
          options: ["plays", "played", "is playing", "has played"],
          answer: 2,
          why: "'Listen!' shows the action is happening now: present continuous.",
        },
        {
          q: "When I was younger, I ______ walk to school, but now I take the bus.",
          options: ["used to", "use to", "am used to", "was used to"],
          answer: 0,
          why: "'Used to + verb' describes a past habit that is no longer true. 'Be used to' means be familiar with and is followed by a noun or -ing.",
        },
        {
          q: "I ______ my homework when the lights suddenly went out.",
          options: ["did", "am doing", "have done", "was doing"],
          answer: 3,
          why: "The past continuous (was doing) is the longer action; the past simple (went out) is the short action that interrupts it.",
        },
        {
          q: "You ______ bring food into the computer room. It's against the rules.",
          options: ["don't have to", "mustn't", "should", "needn't"],
          answer: 1,
          why: "'Mustn't' means it is not allowed. 'Don't have to' and 'needn't' mean it is not necessary.",
        },
        {
          q: "You ______ wear a uniform on Fridays. You can wear your own clothes if you like.",
          options: ["mustn't", "have to", "don't have to", "must"],
          answer: 2,
          why: "'You can wear your own clothes if you like' shows there is a choice, so the uniform is not necessary: don't have to.",
        },
        {
          q: "There's ______ milk left. Can you buy some on your way home?",
          options: ["very little", "very few", "a few", "many"],
          answer: 0,
          why: "'Milk' is uncountable, so we use 'little', not 'few' or 'many'. 'Very little' means almost none.",
        },
        {
          q: "You look tired. You ______ go to bed earlier tonight.",
          options: ["mustn't", "would", "don't have to", "should"],
          answer: 3,
          why: "We use 'should' to give advice.",
        },
      ],
    },
    {
      kind: "gaps",
      title: "2. The passive and verb patterns (Units 4–5)",
      instruction: "Complete the sentences with the correct form of the verb in brackets. Write one to four words in each gap.",
      items: [
        "Solar panels (install) [[were installed]] on the school roof last year.",
        "Every evening, the classroom lights (switch) [[are switched]] off by the caretaker at 6 p.m.",
        "A new wind farm (build) [[will be built|is going to be built]] near the coast next year.",
        "Old phones should (recycle) [[be recycled]], not thrown away.",
        "Mia enjoys (work) [[working]] in a team with other people.",
        "Our teacher decided (give) [[to give]] us an extra week for the project.",
        "Please remember (turn) [[to turn]] off the computer before you leave the room.",
        "Robots allow factories (produce) [[to produce]] goods faster and more cheaply.",
      ],
    },
    {
      kind: "open",
      title: "3. Relative clauses and rewriting (Units 2–6)",
      instruction: "Rewrite the sentence so it means the same. Use the word in brackets.",
      items: [
        { q: "This is the app. I use it to learn new words. (which)", answer: "This is the app which I use to learn new words." },
        { q: "Mr Collins started the Repair Café. He is a retired engineer. (who)", answer: "Mr Collins, who started the Repair Café, is a retired engineer." },
        { q: "That's the girl. Her laptop was stolen last week. (whose)", answer: "That's the girl whose laptop was stolen last week." },
        { q: "Someone repaired my bike yesterday. (was)", answer: "My bike was repaired yesterday." },
        { q: "I last used my old phone two years ago. (haven't)", answer: "I haven't used my old phone for two years." },
        { q: "There were no traffic lights in my village in the past. (use)", answer: "There didn't use to be any traffic lights in my village." },
      ],
    },
    {
      kind: "choice",
      title: "Exam section A: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        {
          q: "",
          options: ["t^^ea^^cher", "cl^^ea^^n", "h^^ea^^d", "l^^ea^^ve"],
          answer: 2,
          why: "'Ea' in 'head' is /e/. In 'teacher', 'clean' and 'leave' it is /iː/.",
        },
        {
          q: "",
          options: ["finish^^ed^^", "need^^ed^^", "start^^ed^^", "decid^^ed^^"],
          answer: 0,
          why: "'Finished' ends in /t/ after /ʃ/. 'Needed', 'started' and 'decided' end in /ɪd/ because the verb ends in /d/ or /t/.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section B: Word stress",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        {
          q: "",
          options: ["electric", "computer", "important", "energy"],
          answer: 3,
          why: "'Energy' is stressed on the first syllable (EN-er-gy). 'Electric', 'computer' and 'important' are stressed on the second.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section C: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "Those old computers ______ next week because they are too slow.",
          options: ["will replace", "will be replaced", "replaced", "are replacing"],
          answer: 1,
          why: "The computers do not replace anything; someone replaces them, so we need the future passive: will be replaced.",
        },
        {
          q: "Some jobs that people do today may become ______ because machines will do them instead.",
          options: ["employed", "skilful", "obsolete", "obvious"],
          answer: 2,
          why: "'Obsolete' means no longer needed or used, which is what happens when machines take over a job.",
        },
        {
          q: "Grace is the student ______ helped me fix my laptop.",
          options: ["who", "which", "whose", "where"],
          answer: 0,
          why: "'Who' refers to a person and is the subject of 'helped'.",
        },
        {
          q: "Leo: \"Should I drink coffee to stay awake while I revise?\" – Mia: \"______\"",
          options: [
            "Yes, I'd love some coffee, thanks.",
            "No, I don't drink it at all.",
            "You're welcome. Any time.",
            "I don't think you should. Try getting more sleep instead.",
          ],
          answer: 3,
          why: "Leo asks for advice, so Mia gives advice. The other replies answer an offer, a question about Mia herself, or thanks.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section D: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "SCHOOL OFFICE: \"Closed for lunch 12.00–1.00. Urgent? Please ask at reception.\"",
          options: [
            "The office and reception both close for lunch.",
            "If you need help quickly at lunchtime, you should go to reception.",
            "The office is open only at lunchtime.",
            "You must make an appointment to visit the office.",
          ],
          answer: 1,
          why: "The office is closed from 12 to 1, but for something urgent you can go to reception, which stays open.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section E: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "The boy / who / sit / next to me / speak / three languages.",
          options: [
            "The boy who sit next to me speaks three languages.",
            "The boy which sits next to me speaks three languages.",
            "The boy who sits next to me speaks three languages.",
            "The boy who sits next to me is speaking three languages.",
          ],
          answer: 2,
          why: "'Who' refers to a person, both verbs agree with 'the boy' (sits, speaks), and 'speak a language' is a state, so we use the present simple.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section F: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "People in my region grow a lot of rice.",
          options: [
            "A lot of rice is grown in my region.",
            "A lot of rice grows people in my region.",
            "A lot of rice was grown in my region.",
            "People in my region are grown a lot of rice.",
          ],
          answer: 0,
          why: "The present simple active (grow) becomes the present simple passive (is grown). 'Was grown' changes the tense.",
        },
        {
          q: "I started learning the piano three years ago.",
          options: [
            "I learnt the piano for three years.",
            "I haven't learnt the piano for three years.",
            "I have been learning the piano since three years.",
            "I have been learning the piano for three years.",
          ],
          answer: 3,
          why: "An action that started in the past and continues now uses the present perfect (continuous) with 'for' + a period of time. 'Since' needs a point in time.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section G: Paragraph completion",
      instruction: "Read the paragraph and choose the sentence that best fills the gap.",
      passage: {
        paras: [
          "Many teenagers go to bed after midnight because they are chatting online or playing games. ______ As a result, they often feel tired in class and find it hard to concentrate. Doctors say that students of this age need between eight and ten hours of sleep a night.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "Because of this, they sleep for more than ten hours every night.",
            "However, they still have to get up early for school.",
            "They usually go to bed at nine o'clock.",
            "That is why they always feel full of energy in the morning.",
          ],
          answer: 1,
          why: "Going to bed late and still getting up early explains 'As a result, they often feel tired'. The other sentences contradict the paragraph.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section H: Notice completion",
      instruction: "Read the notice and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "WESTFIELD CRAFT MARKET: HELPERS WANTED",
        paras: [
          "The Westfield Craft Market takes place (35) ______ the first Sunday of every month in the town square. We are looking for young helpers to put (36) ______ the stalls, give out leaflets and help visitors find their way.",
          "You don't need any experience, but you must be (37) ______ least 14 years old. If you are interested, please send (38) ______ email to Ms Harper before 15 May.",
        ],
      },
      items: [
        {
          q: "",
          options: ["on", "in", "at", "by"],
          answer: 0,
          why: "We use 'on' with days: on the first Sunday of every month.",
        },
        {
          q: "",
          options: ["on", "off", "with", "up"],
          answer: 3,
          why: "'Put up' a stall, a tent or a poster means build it or fix it in place.",
        },
        {
          q: "",
          options: ["in", "for", "at", "on"],
          answer: 2,
          why: "The fixed phrase is 'at least' (not less than).",
        },
        {
          q: "",
          options: ["a", "an", "any", "much"],
          answer: 1,
          why: "'Email' is a countable noun that starts with a vowel sound, so we use 'an'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam section I: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "My grandfather's bakery",
        paras: [
          "My grandfather has run a small bakery in Millbrook (39) ______ more than forty years. When he was young, he used to get up at four o'clock every morning to bake bread (40) ______ hand. Today, some of the work (41) ______ by machines, but he still makes his famous apple cake himself. Many customers say it is the most (42) ______ cake in town.",
        ],
      },
      items: [
        {
          q: "",
          options: ["since", "in", "during", "for"],
          answer: 3,
          why: "'For' + a period of time (more than forty years) goes with the present perfect.",
        },
        {
          q: "",
          options: ["by", "with", "on", "from"],
          answer: 0,
          why: "'By hand' means made by a person, not by a machine.",
        },
        {
          q: "",
          options: ["does", "is doing", "is done", "has done"],
          answer: 2,
          why: "The work is done by machines: the subject receives the action, so we need the passive.",
        },
        {
          q: "",
          options: ["popularity", "popular", "popularly", "popularise"],
          answer: 1,
          why: "An adjective is needed after 'the most' and before the noun 'cake': popular. 'Popular' has three syllables, so its superlative is 'the most popular'.",
        },
      ],
    },
  ],

  speaking: [
    "How do you organise your time when you have a lot of homework?",
    "How has your neighbourhood changed since you were a child?",
    "What should teenagers do to stay healthy during the exam season?",
    "Which electronic device could you not live without? Why?",
    "Talk for one minute about a job you would like to do in the future: what it is, what skills it needs and why you would enjoy it.",
  ],

  writing: {
    prompt:
      "Your English friend Jack has written to you: \"I never have enough time to study, because I spend hours on my phone every evening. What should I do?\" Write an email to Jack. Give him two or three pieces of advice and explain why they will help.",
    target: "100–130 words",
    model:
      "Hi Jack,\n\nThanks for your email. I used to have the same problem, so I know how you feel.\n\nFirst, you should make a weekly timetable and write down your deadlines. Then you can prioritise the most important tasks. Second, try putting your phone in another room while you are studying. That way, you won't be distracted by messages every few minutes. Finally, don't put off your homework until late at night. If you start straight after dinner, you will finish earlier and still have time to relax.\n\nSince I started doing these things, my marks have improved a lot, and I don't feel so stressed. I'm sure they will work for you too.\n\nGood luck!\nSam",
  },

  vnTip:
    "Khi ôn Unit 1–6, hãy dò dấu hiệu trước khi chọn: so far, since, for → hiện tại hoàn thành; when + quá khứ đơn chen ngang → quá khứ tiếp diễn; vật không tự làm hành động → bị động (be + V3). Phân biệt mustn't (cấm) với don't have to (không cần), và nhớ allow/decide/remember + to V, còn enjoy + V-ing.",
};
