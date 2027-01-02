import type { CourseCheck } from "../types";

/** Grade 10 Entrance English, mock exam 2: a full 40-question paper at the level of the 2026 Hà Nội paper (meaning in context, collocations). All texts and questions are original. */
export const G9_M2: CourseCheck = {
  level: "G9",
  kind: "mock",
  code: "G9-M2",
  title: "Mock exam 2",
  covers: "The whole paper",
  minutes: 60,
  intro: "A full practice paper in the format of the Hà Nội Grade 10 entrance exam: 40 questions in 60 minutes. The texts are about jobs and automation, a school Green Week, managing your time in the exam year, creating a strong password and a mountain village festival in Peru. This paper is at the level of the 2026 exam, with more questions on meaning in context and collocations.",
  exercises: [
    {
      kind: "choice",
      title: "Questions 1–6: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "Will a Robot Take My Job?",
        paras: [
          "In many factories today, machines do work that once needed dozens of people. Robots weld car parts, computer programs check bank documents, and self-service machines take payments in supermarkets. In some large warehouses, robots even pack customers' orders and load them onto lorries. This process, known as automation, is changing the world of work faster than ever before, and many young people are worried about their future careers.",
          "Experts agree that some jobs will become obsolete. Tasks that are repetitive and follow clear rules, such as sorting parcels or entering data, are the easiest for machines to take over. A recent report from an international employment group estimated that nearly a quarter of today's routine office tasks could be automated within the next ten years.",
          "However, automation also creates new opportunities. Someone has to design, repair and program the machines, and some jobs, such as drone pilot or data analyst, did not even exist a generation ago. In addition, there are skills that computers still find difficult: understanding people's feelings, solving unexpected problems and coming up with original ideas.",
          "For this reason, careers advisers suggest that students should not only study hard for exams but also develop 'human' skills. Learning to collaborate in a team, to communicate clearly and to think creatively will be valuable in almost any job. Being willing to keep learning is equally important, because many workers will need to retrain several times during their working lives. In short, the jobs of the future may look very different from those of today, but people who are flexible and curious will still have plenty of careers to pursue.",
        ],
      },
      items: [
        {
          q: "The word 'repetitive' in paragraph 2 is OPPOSITE in meaning to ______.",
          options: ["boring", "regular", "varied", "simple"],
          answer: 2,
          why: "A repetitive task is done in the same way again and again; a 'varied' task keeps changing, so it is the opposite.",
        },
        {
          q: "The word 'those' in paragraph 4 refers to ______.",
          options: ["people", "jobs", "careers advisers", "skills"],
          answer: 1,
          why: "'The jobs of the future may look very different from those of today': 'those' = the jobs.",
        },
        {
          q: "The word 'obsolete' in paragraph 2 is CLOSEST in meaning to ______.",
          options: ["popular", "dangerous", "well-paid", "no longer needed"],
          answer: 3,
          why: "Something 'obsolete' is out of date and no longer used or needed, which fits jobs that machines take over.",
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "Some of today's jobs did not exist a generation ago.",
            "All routine office tasks will be automated within ten years.",
            "Careers advisers think exams are no longer important.",
            "Most workers will only need to train once in their lives.",
          ],
          answer: 0,
          why: "Paragraph 3 says drone pilot and data analyst 'did not even exist a generation ago'. The report says nearly a quarter, not all, and advisers say 'not only … but also'.",
        },
        {
          q: "According to the passage, why is it important to be willing to keep learning?",
          options: [
            "because exams will become harder in the future",
            "because machines will teach most school subjects",
            "because many workers will need to retrain several times",
            "because human skills will soon be useless",
          ],
          answer: 2,
          why: "Paragraph 4: keep learning 'because many workers will need to retrain several times during their working lives'.",
        },
        {
          q: "What is the passage mainly about?",
          options: [
            "how automation is taking away some jobs but creating new ones",
            "why robots are better workers than people",
            "how factories build and repair robots",
            "why young people should avoid careers in technology",
          ],
          answer: 0,
          why: "The text shows both sides: some jobs will disappear (paragraph 2), but new jobs and skills matter (paragraphs 3–4).",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 7–8: Signs and notices",
      instruction: "Look at the sign or notice. Choose the answer that best explains what it says.",
      items: [
        {
          q: "NOTICE (computer room): \"Do not share your login details. Log out before you leave.\"",
          options: [
            "You may use a friend's login if you forget yours.",
            "You should leave the computer on for the next student.",
            "Keep your login private and sign out when you finish.",
            "You need a password to open the door of the computer room.",
          ],
          answer: 2,
          why: "'Do not share your login details' = keep them private; 'log out' = sign out. Using a friend's login and leaving the computer on are exactly what the notice forbids, and it says nothing about a door.",
        },
        {
          q: "SIGN: \"Quiet study zone. Phones on silent.\"",
          options: [
            "Phones are not allowed in this area at all.",
            "You may bring a phone, but it must not make any sound.",
            "You may make phone calls here if you speak quietly.",
            "This area is only for students who have phones.",
          ],
          answer: 1,
          why: "'Phones on silent' means phones are allowed but must be switched to silent mode. 'On silent' does not mean 'quiet calls': nobody should phone here, but the phone itself can stay with you.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 9–10: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "\"I will finish the report tomorrow,\" said Olivia.",
          options: [
            "Olivia said that she would finish the report the day before.",
            "Olivia said that I would finish the report tomorrow.",
            "Olivia said that she finished the report the next day.",
            "Olivia said that she would finish the report the next day.",
          ],
          answer: 3,
          why: "In reported speech, 'I' → 'she', 'will' → 'would' and 'tomorrow' → 'the next day'. 'The day before' changes the meaning, and 'I' would be the person who reports, not Olivia.",
        },
        {
          q: "It's three years since I last used a paper map.",
          options: [
            "I haven't used a paper map for three years.",
            "I have used a paper map for three years.",
            "I didn't use a paper map three years ago.",
            "I last used a paper map since three years.",
          ],
          answer: 0,
          why: "'It's + time + since I last did' = 'I haven't done it for + time'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 11–14: Notice completion",
      instruction: "Read the announcement and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "GREEN WEEK AT HILLCREST SCHOOL",
        paras: [
          "From Monday 20 April, our school will celebrate Green Week: five days of activities to help us live in a more sustainable way.",
          "Monday: Bring a reusable bottle (11) ______ school. Plastic bottles will not be sold in the canteen this week.",
          "Wednesday: The Eco Club will plant 50 trees in the school garden. Meet the team (12) ______ 2 p.m. by the main gate.",
          "Friday: Swap Shop in the main hall. Bring old clothes and books that are still in good (13) ______ and exchange them for something new to you.",
          "Every student who takes part will receive a Green Certificate. Let's work together to (14) ______ care of our planet!",
        ],
      },
      items: [
        {
          q: "",
          options: ["to", "at", "on", "with"],
          answer: 0,
          why: "'Bring something to a place': bring a bottle to school. 'At' and 'on' show a position, not a movement to a place, and 'with' shows who or what is together with you.",
        },
        {
          q: "",
          options: ["in", "on", "during", "at"],
          answer: 3,
          why: "We use 'at' with clock times: at 2 p.m. 'In' goes with months, years and parts of the day, 'on' with days and dates, and 'during' with a period.",
        },
        {
          q: "",
          options: ["form", "quality", "condition", "status"],
          answer: 2,
          why: "Things that are not damaged are 'in good condition'. 'Form', 'quality' and 'status' do not make this phrase: we say 'of good quality', for example.",
        },
        {
          q: "",
          options: ["make", "take", "have", "do"],
          answer: 1,
          why: "The fixed phrase is 'take care of something'. 'Make', 'have' and 'do' do not go with 'care of'. The phrase means look after something.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Question 15: Paragraph completion",
      instruction: "Read the text and choose the sentence that best completes it.",
      passage: {
        paras: [
          "Many students find the exam year stressful because they have so much to do and so little time. One useful habit is to plan the week ahead every Sunday evening. ______ This way, the most demanding work is done while the mind is fresh, and less important jobs can wait until later in the day.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "Watching a film every evening is the best way to relax.",
            "Write down every task, put the tasks in order of importance and do the most difficult ones first.",
            "Most teachers give far too much homework at the weekend.",
            "Some students prefer studying in a group to studying alone.",
          ],
          answer: 1,
          why: "'This way' needs a method before it, and 'the most demanding work is done while the mind is fresh' matches doing the most difficult tasks first.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Question 16: Sentence order",
      instruction: "Choose the best order of the sentences a–c to complete the text.",
      passage: {
        paras: [
          "Creating a strong password is one of the easiest ways to protect your accounts online.",
          "a. Instead, mix capital letters, numbers and symbols, and make it at least twelve characters long.",
          "b. Finally, never share it with anyone, not even a close friend.",
          "c. First of all, avoid obvious choices such as your name or your date of birth.",
        ],
      },
      items: [
        {
          q: "Choose the best order of the sentences a–c.",
          options: ["a – c – b", "c – b – a", "b – c – a", "c – a – b"],
          answer: 3,
          why: "'First of all' opens the advice (c); 'Instead' offers what to do in place of the obvious choices (a); 'Finally' closes the list (b).",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 17–22: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "Beating the Clock in Year 9",
        paras: [
          "Year 9 can feel like a race against the clock. Between lessons, extra classes and homework, many students say they have no time (17) ______ for themselves. Ms Bennett, a teacher with twenty years of experience, believes the problem is often not a lack of time but poor planning.",
          "'Students who (18) ______ a realistic timetable usually feel much calmer,' she says. 'The key is to break big tasks into smaller steps and to set a deadline for each one.' She also warns against putting things (19) ______: 'If you leave revision until the last week, you will be under enormous pressure.'",
          "Another common problem is distraction. Phones, games and social media can easily take up hours of a student's day. Ms Bennett advises students to keep their phones in another room while they study, (20) ______ helps them concentrate for longer.",
          "Finally, she reminds students that rest is not a waste of time. Getting enough sleep and taking short breaks make the brain more (21) ______. 'Working non-stop may look impressive, (22) ______ it is not the smartest way to succeed.'",
        ],
      },
      items: [
        {
          q: "",
          options: ["leave", "leaving", "leaves", "left"],
          answer: 3,
          why: "'Have no time left' means there is no time remaining; the past participle 'left' follows the noun.",
        },
        {
          q: "",
          options: ["take", "spend", "make", "pay"],
          answer: 2,
          why: "The collocation is 'make a timetable' (or a plan). We 'spend' time and 'pay' attention, but a plan or a timetable is something that we 'make'.",
        },
        {
          q: "",
          options: ["off", "on", "up", "away"],
          answer: 0,
          why: "'Put something off' means delay it; the next sentence about leaving revision until the last week shows this meaning.",
        },
        {
          q: "",
          options: ["that", "which", "who", "what"],
          answer: 1,
          why: "After a comma, 'which' refers back to the whole idea (keeping phones in another room). 'That' cannot follow a comma here.",
        },
        {
          q: "",
          options: ["produce", "production", "productively", "productive"],
          answer: 3,
          why: "'Make + object + adjective': make the brain more productive. 'Produce' is a verb, 'production' is a noun and 'productively' is an adverb, so they cannot describe the noun 'brain' here.",
        },
        {
          q: "",
          options: ["but", "so", "because", "unless"],
          answer: 0,
          why: "The two ideas contrast (it looks impressive / it is not the smartest way), so we need 'but'.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 23–30: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "Many factory jobs ______ by robots over the past twenty years.",
          options: ["replaced", "were replacing", "have been replaced", "are replaced"],
          answer: 2,
          why: "'Over the past twenty years' needs the present perfect, and 'by robots' shows the passive: have been replaced.",
        },
        {
          q: "Emma has decided ______ a career in medicine after she leaves school.",
          options: ["to pursue", "pursuing", "pursue", "pursued"],
          answer: 0,
          why: "'Decide' is followed by the to-infinitive: decide to pursue. An -ing form follows verbs such as 'enjoy' or 'avoid', but not 'decide'.",
        },
        {
          q: "The engineers ______ designed the new delivery drone were invited to speak at our school.",
          options: ["whom", "which", "whose", "who"],
          answer: 3,
          why: "'Who' is the subject relative pronoun for people; 'whom' is an object form and 'which' is for things.",
        },
        {
          q: "If I ______ more free time this term, I would learn to write computer code.",
          options: ["have", "had", "will have", "would have"],
          answer: 1,
          why: "Second conditional (an unreal present): if + past simple, would + verb. The speaker does not have enough time now. 'Would learn' in the main clause is the signal for the past simple in the if-clause.",
        },
        {
          q: "Working as a doctor is very ______: you often work long hours and make difficult decisions.",
          options: ["demanding", "demanded", "demand", "demandingly"],
          answer: 0,
          why: "We need an adjective after 'very'. A 'demanding' job needs a lot of time, effort and skill.",
        },
        {
          q: "Our teacher encouraged us to ______ with students from other classes and share our ideas on the science project.",
          options: ["compete", "complain", "collaborate", "compare"],
          answer: 2,
          why: "'Collaborate with' means work together with, which matches 'share our ideas'. 'Compete' means try to win against others, and 'complain' and 'compare' do not fit with sharing ideas.",
        },
        {
          q: "The more you practise speaking English, ______ you will become.",
          options: ["the most confident", "more confident", "most confident", "the more confident"],
          answer: 3,
          why: "The pattern is 'the + comparative …, the + comparative …': the more confident. Both halves need 'the' and a comparative; 'the most' is a superlative and cannot be used here.",
        },
        {
          q: "Jack: \"Do you mind if I open the window? It's quite hot in here.\" – Grace: \"______\"",
          options: ["Yes, I'd like it.", "Not at all. Go ahead.", "No, thanks. I'm fine.", "Of course I do. Open it."],
          answer: 1,
          why: "'Do you mind if …?' asks for permission; 'Not at all' means 'I don't mind', so it gives permission.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 31–32: Sentences from cues",
      instruction: "Choose the sentence that is correctly made from the cues given.",
      items: [
        {
          q: "It / be / important / students / learn / how / manage / their time / well.",
          options: [
            "It is important for students learn how to manage their time well.",
            "It is important that students learning how managing their time well.",
            "It is important for students to learn how to manage their time well.",
            "It is important to students to learn how manage their time well.",
          ],
          answer: 2,
          why: "The pattern is 'It is important for somebody to do something', and 'how' is followed by a to-infinitive.",
        },
        {
          q: "Tom / spend / two hours / every evening / revise / for / his exams.",
          options: [
            "Tom spends two hours every evening to revise for his exams.",
            "Tom spends two hours every evening revising for his exams.",
            "Tom spend two hours every evening revising for his exams.",
            "Tom is spent two hours every evening revising for his exams.",
          ],
          answer: 1,
          why: "'Spend time doing something' (+ -ing), and the present simple with 'Tom' needs -s: spends. The to-infinitive 'to revise' is not used after 'spend time', and the passive 'is spent' needs time as its subject.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 33–34: Pronunciation",
      instruction: "Choose the word whose underlined part is pronounced differently from the other three.",
      items: [
        {
          q: "",
          options: ["^^ch^^emist", "s^^ch^^ool", "te^^ch^^nology", "^^ch^^allenge"],
          answer: 3,
          why: "'Challenge' has /tʃ/; chemist, school and technology have /k/. Words from Greek, such as chemist, school and technology, often have /k/ for ch.",
        },
        {
          q: "",
          options: ["chang^^es^^", "robot^^s^^", "task^^s^^", "laptop^^s^^"],
          answer: 0,
          why: "'Changes' ends in /ɪz/ after the /dʒ/ sound; robots, tasks and laptops end in /s/. The extra syllable /ɪz/ comes only after hissing sounds: /s/, /z/, /ʃ/, /tʃ/ and /dʒ/.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 35–36: Word stress",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        {
          q: "",
          options: ["computer", "employment", "manager", "position"],
          answer: 2,
          why: "'Manager' is stressed on the first syllable (MAN-a-ger); the others on the second. com-PU-ter, em-PLOY-ment and po-SI-tion all have the strong second syllable.",
        },
        {
          q: "",
          options: ["automation", "technology", "information", "education"],
          answer: 1,
          why: "'Technology' is stressed on the second syllable (tech-NOL-o-gy); words ending in -tion are stressed just before it, on the third syllable here.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Questions 37–40: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "A Festival Above the Clouds",
        paras: [
          "Every July, the small village of San Lorenzo, nearly 4,000 metres up in the Andes of Peru, holds a festival (37) ______. For three days, the quiet streets are filled with music, dancing and the smell of roasted corn.",
          "Preparations begin months in advance. Women weave colourful costumes by hand, using wool from their own alpacas, while older men teach teenagers the steps of traditional dances and (38) ______. In this way, skills and stories pass from one generation to the next.",
          "In recent years, the festival has faced a challenge. Many young people have moved to big cities to study or find work, (39) ______. To solve this, the village council now invites former residents to return each July and take part.",
          "The plan seems to be working. Last year, more than two hundred people came back, some travelling for two days by bus, because for many of them the festival was a chance (40) ______. 'The festival reminds us who we are,' says Rosa, a seventeen-year-old dancer. 'Wherever we live, this is still home.'",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "which was cancelled many years ago",
            "for give thanks for the harvest",
            "to give thanks for the harvest",
            "although nobody lives in the village any more",
          ],
          answer: 2,
          why: "A to-infinitive gives the purpose of the festival: to give thanks. 'For give' is wrong grammar, and the festival still takes place every July with villagers.",
        },
        {
          q: "",
          options: [
            "tell them the old stories behind each dance",
            "telling them the old stories behind each dance",
            "buy the costumes cheaply in the city",
            "refuse to let them join in",
          ],
          answer: 0,
          why: "'And' joins two present simple verbs (teach … and tell), and 'skills and stories pass' needs the stories. The costumes are woven by hand, not bought.",
        },
        {
          q: "",
          options: [
            "because the festival has become bigger every year",
            "which is why the council built a new airport",
            "but the village now has more young dancers than ever",
            "so there are sometimes not enough dancers and musicians to keep the festival going",
          ],
          answer: 3,
          why: "'So' gives the result of young people leaving, and 'To solve this' after the gap needs a problem.",
        },
        {
          q: "",
          options: [
            "of reconnect with their roots",
            "to reconnect with their roots and their heritage",
            "to stay away from the village for ever",
            "to find a job in a big city",
          ],
          answer: 1,
          why: "We say 'a chance to do something', and Rosa's words about home show that coming back meant a lot to them. 'A chance of' needs an -ing form.",
        },
      ],
    },
  ],
  speaking: [],
  writing: {
    prompt: "",
    target: "",
    model: "",
  },
  vnTip: "Với câu hỏi tìm từ gần nghĩa nhất trong bài đọc, hãy thay từng đáp án vào câu gốc và đọc lại cả câu trước và câu sau: đáp án đúng phải giữ nguyên ý của tác giả, không chỉ là nghĩa thường gặp nhất của từ đó.",
};
