/** Grade 10 Entrance English, Unit 12, "Career choices". Original material for the Hà Nội Grade 10 entrance exam course. */
import type { CourseUnit } from "../types";

export const G9_12: CourseUnit = {
  level: "G9",
  no: 12,
  code: "G9-12",
  title: "Career choices",
  theme: "Careers and the future of work",
  topic: "work",
  ielts: "Reading comprehension: the whole text · Closest meaning: linking words · Passage completion",
  goals: [
    "read an article about how technology changes jobs and answer questions on the whole text",
    "link ideas with although, despite, because, because of, so, therefore, so … that and such … that",
    "use career collocations such as set a goal, pursue a dream and achieve results",
    "follow a careers talk and note the key details",
    "stress four-syllable words such as experience, technology and engineering correctly",
    "talk and write about the job you would like to do in the future",
  ],

  warmup: {
    intro: "Work with a partner. Make a list of five jobs that people in your town do.",
    questions: [
      "Which of these jobs could a robot or a computer do one day?",
      "Which jobs do you think will always need people? Why?",
      "What job would you like to do, and what skills does it need?",
    ],
  },

  reading: {
    title: "Will a robot take your job?",
    lead: "Machines learn to do more of our work every year. What does that mean for teenagers who are choosing a career today?",
    paras: [
      "Walk into a modern warehouse and you may see more robots than people. Machines lift boxes, check stock and even pack orders. This kind of automation is not new. Two hundred years ago, machines began to replace workers in factories, and jobs such as lamplighter and switchboard operator became obsolete. What is new is the speed of change: today things move so fast that a skill you learn at fifteen may be out of date at thirty.",
      "Experts expect computers to take over many tasks that follow clear rules, such as typing data. Although this sounds worrying, they also predict that millions of new jobs will appear. Some will be in areas we already know, such as health care and renewable energy. Others, like drone pilot or app designer, hardly existed when today's teachers were at school.",
      "Employers say they want young people who can solve problems, think creatively and collaborate with others. These are such human skills that machines still find them hard. \"A robot can follow instructions perfectly,\" says Dr Olivia Grant, a careers researcher in Edinburgh. \"However, it can't comfort a worried patient or persuade a team to try a new idea. People can.\"",
      "Dr Grant also points out that a career path is no longer a straight line. Because of new technology, many of today's students will change jobs several times. Therefore, they need to keep learning after they leave school. \"Set a goal, but be flexible,\" she advises. \"If one door closes, try opening another.\"",
      "This does not mean that everyone must become a computer engineer. Despite all the new machines, some of the most demanding jobs, such as nursing and teaching, will still need a human touch. Hands-on jobs like plumbing are safe too, because no robot can yet fix a leaking pipe in a small, dark kitchen. The best plan, Dr Grant says, is to pursue a job you enjoy.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Exam-style reading questions",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          {
            q: "The word 'obsolete' in paragraph 1 is OPPOSITE in meaning to ______.",
            options: ["out of date", "still in use", "badly paid", "dangerous"],
            answer: 1,
            why: "Obsolete jobs are no longer needed or used, so the opposite is 'still in use'. 'Out of date' has almost the same meaning.",
          },
          {
            q: "The word 'Others' in paragraph 2 refers to other ______.",
            options: ["experts", "computers", "new jobs", "teachers"],
            answer: 2,
            why: "'Some will be in areas we already know … Others, like drone pilot or app designer …' Both sentences describe the millions of new jobs.",
          },
          {
            q: "Which of the following is TRUE according to the passage?",
            options: [
              "Automation started only a few years ago.",
              "Dr Grant thinks students can stop learning when they leave school.",
              "Robots will soon replace plumbers in most homes.",
              "Experts believe that millions of new jobs will appear.",
            ],
            answer: 3,
            why: "Paragraph 2: 'they also predict that millions of new jobs will appear'. Automation began two hundred years ago, Dr Grant says to keep learning, and no robot can yet fix a leaking pipe.",
          },
          {
            q: "What is the passage mainly about?",
            options: [
              "how technology is changing jobs and which skills people will need",
              "why robots are better workers than people",
              "how to become a computer engineer",
              "the history of factories and warehouses",
            ],
            answer: 0,
            why: "Every paragraph is about jobs changing because of machines and what young people should do about it. The other answers cover one small detail or are not in the text.",
          },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the article again. Write TRUE if the statement agrees with the text or FALSE if it does not.",
        items: [
          { q: "Machines began to replace factory workers about two hundred years ago.", answer: "TRUE" },
          { q: "Employers want young people who can work well with others.", answer: "TRUE" },
          { q: "Dr Grant believes that a career path today is a straight line.", answer: "FALSE" },
          { q: "Dr Grant says that everyone should become a computer engineer.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete each sentence with words from the article (no more than two words).",
        items: [
          "In a modern warehouse, machines lift boxes, check stock and pack [[orders]].",
          "Two jobs that became obsolete long ago are lamplighter and [[switchboard operator]].",
          "Dr Grant is a careers researcher in [[Edinburgh]].",
          "No robot can yet fix a leaking [[pipe]] in a small, dark kitchen.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["automation", "noun", "the use of machines and computers to do work that people used to do", "Automation has made car factories much faster."],
      ["obsolete", "adj", "no longer used because something newer and better exists", "Video shops became obsolete when people started watching films online."],
      ["take over", "phrasal verb", "start doing a job or task that someone or something else did before", "When the manager retired, her assistant took over the shop."],
      ["predict", "verb", "say what you think will happen in the future", "Scientists predict that summers will get hotter."],
      ["employer", "noun", "a person or company that pays people to work for them", "The hospital is the biggest employer in our town."],
      ["collaborate", "verb", "work together with other people to make or achieve something", "Students from three schools collaborated on the science project."],
      ["career path", "noun", "the jobs a person does, one after another, during their working life", "Sam's career path took him from waiter to restaurant owner."],
      ["flexible", "adj", "able to change your plans or ideas easily when things change", "A good team leader is flexible when a project goes wrong."],
      ["hands-on", "adj", "learning or working by doing things yourself, not just reading or watching", "The cooking course is very hands-on: you make a meal every lesson."],
      ["demanding", "adj", "needing a lot of time, energy or skill", "Being a doctor is a demanding job, but it is very rewarding."],
      ["pursue", "verb", "try to achieve something over a long time, such as a career or a dream", "Olivia wants to pursue a career in marine biology."],
      ["apprenticeship", "noun", "a period of training in which you work for a company and learn a skilled job", "My cousin is doing an apprenticeship with an electrician."],
      ["decisive", "adj", "able to make decisions quickly and with confidence", "In an emergency, a nurse has to be calm and decisive."],
      ["achieve", "verb", "succeed in doing or getting something after a lot of effort", "Grace achieved her goal of running five kilometres without stopping."],
    ],
    vn: "\"Pursue a career / a dream\" là theo đuổi sự nghiệp / ước mơ, cụm rất hay gặp trong đề. Phân biệt employer (người/công ty thuê) và employee (người làm thuê); decisive (quyết đoán) là tính từ của decide, danh từ là decision.",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Being a nurse is very [[demanding]]: the shifts are long and you are on your feet all day.",
          "Many old jobs have become [[obsolete]] because of new technology.",
          "Chloe hopes to [[pursue]] a career in medicine.",
          "The designers and engineers [[collaborate|collaborated]] closely to build the new robot.",
          "After two years of training, Noah finished his [[apprenticeship]] and got a full-time job.",
          "A football captain has to be [[decisive]]: there is no time to think for ten minutes.",
          "I prefer [[hands-on]] lessons where we build and test things ourselves.",
        ],
      },
      {
        kind: "choice",
        title: "B. Career collocations",
        instruction: "Choose the verb that goes with the noun after the gap.",
        items: [
          { q: "At the start of the year, Mia decided to ______ a goal: to read one book a month.", options: ["do", "set", "take", "put"], answer: 1 },
          { q: "Daniel left his office job to ______ his dream of becoming a chef.", options: ["pursue", "make", "run", "win"], answer: 0 },
          { q: "Hard work and good planning helped the team ______ excellent results.", options: ["make", "reach up", "do", "achieve"], answer: 3 },
          { q: "Chloe works in a café at weekends to ______ some experience of the real world of work.", options: ["gain", "win", "earn up", "take on"], answer: 0 },
          { q: "Choosing a university is a big decision, so don't ______ it in a hurry.", options: ["do", "give", "make", "have"], answer: 2 },
          { q: "Many musicians find it hard to ______ a living from their music.", options: ["win", "gain", "get up", "earn"], answer: 3 },
        ],
      },
    ],
  },

  grammar: {
    title: "Linking ideas: concession, reason and result",
    notice:
      "Find these sentences in the article and the talk. Which ones show a contrast (concession)? Which ones give a reason, and which ones show a result? Although this sounds worrying, they also predict … / These are such human skills that machines still find them hard. / Because of new technology, many of today's students will change jobs … / Despite all the new machines, some of the most demanding jobs … will still need a human touch.",
    rules: [
      [
        "although / even though + clause; despite / in spite of + noun or -ing",
        "Although this sounds worrying, experts predict new jobs. / Despite all the new machines, nursing still needs people.",
        "Concession: a surprising contrast. Although needs a subject and verb; despite is followed by a noun or an -ing form, never by a clause.",
      ],
      [
        "because / as + clause; because of + noun",
        "Because of new technology, many students will change jobs several times.",
        "Reason. Because is followed by a clause (because technology changes); because of is followed by a noun phrase (because of new technology).",
      ],
      [
        "…, so + clause; therefore / as a result (new sentence or after a semicolon)",
        "Many students will change jobs. Therefore, they need to keep learning.",
        "Result. So joins two clauses after a comma; therefore is more formal and usually starts a new sentence, followed by a comma.",
      ],
      [
        "so + adjective / adverb + that; such (a / an) + adjective + noun + that",
        "The machines were so big that I felt nervous. / These are such human skills that machines find them hard.",
        "Result. Use so with an adjective or adverb alone; use such when there is a noun. Singular countable nouns need a / an: such a patient teacher.",
      ],
      [
        "career collocations: set a goal, pursue a dream / a career, achieve results / a goal, gain experience, make a decision, earn a living",
        "Set a goal, but be flexible.",
        "Learn the verb and the noun together: pursue a dream, achieve a goal, make a decision (not do a decision), earn a living (not win a living).",
      ],
    ],
    signals: {
      head: ["Concession (contrast)", "Reason", "Result"],
      rows: [
        ["although / even though + clause", "because / as + clause", ", so + clause; so … that; such … that"],
        ["despite / in spite of + noun or -ing", "because of + noun", "Therefore, … / As a result, … (new sentence)"],
      ],
    },
    vn: "Tiếng Việt nói \"Tuy … nhưng …\" và \"Vì … nên …\", nhưng tiếng Anh KHÔNG dùng \"although … but\" hay \"because … so\" trong cùng một câu. Chọn một từ nối thôi. Nhớ: despite / because of + danh từ hoặc V-ing; although / because + mệnh đề (có chủ ngữ và động từ).",
    trap: [
      { wrong: "Although the job is demanding, but I enjoy it.", right: "Although the job is demanding, I enjoy it.", why: "Use although or but, not both in one sentence." },
      { wrong: "Despite he had no experience, he got the job.", right: "Despite having no experience, he got the job.", why: "Despite is followed by a noun or an -ing form, not by a clause. With a clause, use although." },
      { wrong: "It was so useful talk that we took notes.", right: "It was such a useful talk that we took notes.", why: "Use such (a / an) before an adjective + noun; so goes with an adjective alone: The talk was so useful that …" },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the word or phrase that best completes each sentence.",
        items: [
          { q: "______ she had no experience, Chloe got the job at the animal hospital.", options: ["Although", "Despite", "Because of", "Therefore"], answer: 0 },
          { q: "Leo was offered a place on the course ______ his excellent results.", options: ["although", "despite", "because of", "so"], answer: 2 },
          { q: "Noah is ______ a hard-working trainee that his manager trusts him completely.", options: ["so", "such", "too", "very"], answer: 1 },
          { q: "Many factories now use robots. ______, they need fewer workers.", options: ["Although", "Despite", "Because", "Therefore"], answer: 3 },
          { q: "The interview was ______ difficult that Mia couldn't answer two of the questions.", options: ["such", "so", "enough", "too"], answer: 1 },
          { q: "Olivia has always wanted to ______ her dream of working in fashion.", options: ["make", "do", "pursue", "take"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete with one linking word",
        instruction: "Complete each sentence with although, despite, because, because of, so or such.",
        items: [
          "[[Despite]] the long hours, Grace loves her job as a chef.",
          "Sam chose engineering [[because]] he loves solving problems.",
          "It was [[such]] a useful talk that we asked Mr Reid to come back next year.",
          "[[Although]] robots are fast, they can't comfort a worried patient.",
          "The careers fair was cancelled [[because of]] the heavy rain.",
          "The course was very popular, [[so]] we booked our places early.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same, beginning with the words given.",
        items: [
          { q: "Although Daniel was tired, he finished the report. → Despite …", answer: "Despite being tired, Daniel finished the report." },
          { q: "The job was very demanding. Few people wanted it. → The job was so …", answer: "The job was so demanding that few people wanted it." },
          { q: "Because the weather was bad, the open day was cancelled. → Because of …", answer: "Because of the bad weather, the open day was cancelled." },
          { q: "Mia is a very talented designer. Every company wants her. → Mia is such …", answer: "Mia is such a talented designer that every company wants her." },
          { q: "Despite his lack of experience, Leo got the job. → Although …", answer: "Although Leo had no experience, he got the job." },
          { q: "Machines are getting cheaper. Therefore, many companies are buying them. → Because …", answer: "Because machines are getting cheaper, many companies are buying them." },
        ],
      },
    ],
  },

  listening: {
    title: "A careers talk: life as a robotics technician",
    context: "You will hear part of a careers talk at Riverside High School. Ms Harper, the careers teacher, introduces a guest, Mr Reid, and a student, Chloe, asks him questions.",
    speakers: {
      "Ms Harper": "female, British, school careers teacher, warm and clear",
      "Mr Reid": "male, Irish, robotics technician in his thirties, relaxed and friendly",
      Chloe: "female, British, Year 10 student, curious",
    },
    script: [
      ["Ms Harper", "Good morning, everyone. Today's talk is about a job that hardly existed when I was your age. Please welcome Mr Reid, a robotics technician at a car factory in Millbrook."],
      ["Mr Reid", "Thanks, Ms Harper. Hi, everyone. My job is to keep about forty robots working. I check them every morning, and I fix them when they break down."],
      ["Chloe", "How did you become a robotics technician?"],
      ["Mr Reid", "Well, I wasn't a top student. I hated sitting still in class, although I loved taking things apart. At sixteen, I decided to do an apprenticeship instead of going to university. For three years, I spent two days a week at college and three days at the factory. The company paid me to learn, so I didn't have any student debt."],
      ["Chloe", "Was it hard?"],
      ["Mr Reid", "It was demanding, honestly. The machines were so big that I felt very nervous on my first day. But my manager let me try things myself, and she was such a patient teacher that I soon felt confident."],
      ["Chloe", "Are you worried that robots will replace you one day?"],
      ["Mr Reid", "Not really. Despite all the automation, robots still need people to look after them. The technology changes all the time, though, so I can't stop learning. Last year I took an online course in programming, and now I'm hoping to become a team leader."],
      ["Ms Harper", "What do you need to be good at your job?"],
      ["Mr Reid", "You have to be decisive. When one robot stops, the whole line stops, so I must decide quickly what to do. And you have to collaborate. I work with engineers and safety officers every day. Nobody works alone. My advice? Set yourself a goal, work hard, and you'll achieve it."],
      ["Ms Harper", "Thank you, Mr Reid. That was really useful."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "What was Mr Reid like at school?", options: ["He was a top student in every subject.", "He preferred practical work to sitting in class.", "He wanted to go to university."], answer: 1 },
          { q: "Why did Mr Reid feel nervous on his first day?", options: ["The machines were very big.", "His manager was very strict.", "He didn't know anyone at the factory."], answer: 0 },
          { q: "Why does Mr Reid need to be decisive?", options: ["He has to choose which robots to buy.", "He is in charge of the safety officers.", "When one robot stops, the whole line stops."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the notes",
        instruction: "Listen again. Complete the notes with words from the talk.",
        items: [
          "Mr Reid keeps about [[forty|40]] robots working.",
          "At sixteen, he decided to do an [[apprenticeship]].",
          "He spent two days a week at [[college]] and three days at the factory.",
          "Last year he took an online course in [[programming]].",
          "He is hoping to become a [[team leader]].",
        ],
      },
    ],
  },

  pron: {
    title: "Stress in four-syllable words",
    explain: [
      "A four-syllable word has one strong syllable. Say it louder and longer, and say the other syllables quickly and lightly: ex-PE-ri-ence, pho-TOG-ra-pher, au-to-MA-tion.",
      "Endings help. With -tion, -ic, -ity, -ical, -ian, -graphy and -ology, the stress falls on the syllable just before the ending: ap-pli-CA-tion, a-BIL-i-ty, me-CHAN-i-cal, e-lec-TRI-cian, tech-NOL-o-gy.",
      "Words ending in -eer or -eering are stressed on that ending (en-gi-NEER-ing), but many compound nouns and words ending in -ator are stressed at the start: SU-per-mar-ket, CAL-cu-la-tor.",
    ],
    drill: [
      "au-to-MA-tion, ap-pli-CA-tion, in-for-MA-tion",
      "tech-NOL-o-gy, pho-TOG-ra-pher, a-BIL-i-ty",
      "e-lec-TRI-cian, en-gi-NEER-ing, in-de-PEN-dent",
      "SU-per-mar-ket, CAL-cu-la-tor, KIN-der-gar-ten",
      "The photographer has a lot of experience.",
      "Engineering is a good career for independent thinkers.",
      "Automation is changing technology and education.",
    ],
    vn: "Người Việt hay đọc đều mọi âm tiết, nên từ dài nghe như đọc từng chữ. Hãy nói âm tiết được nhấn to hơn, dài hơn và lướt nhẹ các âm còn lại. Mẹo thi: từ có đuôi -tion, -ic, -ity, -ical, -graphy, -ology thì nhấn vào âm tiết ngay trước đuôi.",
    practice: [
      {
        kind: "choice",
        title: "A. Exam practice: word stress",
        instruction: "Choose the word that has its main stress on a different syllable from the other three.",
        items: [
          { q: "", options: ["technology", "photographer", "engineering", "ability"], answer: 2, why: "en-gi-NEER-ing: 3rd syllable. tech-NOL-o-gy, pho-TOG-ra-pher, a-BIL-i-ty: 2nd." },
          { q: "", options: ["application", "information", "education", "experience"], answer: 3, why: "ex-PE-ri-ence: 2nd syllable. ap-pli-CA-tion, in-for-MA-tion, ed-u-CA-tion: 3rd." },
          { q: "", options: ["electrician", "mechanical", "responsible", "community"], answer: 0, why: "e-lec-TRI-cian: 3rd syllable. me-CHAN-i-cal, re-SPON-si-ble, com-MU-ni-ty: 2nd." },
          { q: "", options: ["calculator", "supermarket", "architecture", "biology"], answer: 3, why: "bi-OL-o-gy: 2nd syllable. CAL-cu-la-tor, SU-per-mar-ket, AR-chi-tec-ture: 1st." },
          { q: "", options: ["collaborate", "automation", "photography", "activity"], answer: 1, why: "au-to-MA-tion: 3rd syllable. col-LAB-o-rate, pho-TOG-ra-phy, ac-TIV-i-ty: 2nd." },
        ],
      },
      {
        kind: "choice",
        title: "B. Find the stress",
        instruction: "Which syllable is stressed? Choose the answer.",
        items: [
          { q: "automation", options: ["1st syllable", "2nd syllable", "3rd syllable", "4th syllable"], answer: 2 },
          { q: "photographer", options: ["1st syllable", "2nd syllable", "3rd syllable", "4th syllable"], answer: 1 },
          { q: "kindergarten", options: ["1st syllable", "2nd syllable", "3rd syllable", "4th syllable"], answer: 0 },
          { q: "engineering", options: ["1st syllable", "2nd syllable", "3rd syllable", "4th syllable"], answer: 2 },
          { q: "experience", options: ["1st syllable", "2nd syllable", "3rd syllable", "4th syllable"], answer: 1 },
          { q: "independent", options: ["1st syllable", "2nd syllable", "3rd syllable", "4th syllable"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "What job would you like to do in the future?",
      "Do you enjoy working in a team, or do you prefer working on your own?",
      "Have you ever helped in a family business or done any hands-on work?",
      "Which school subject do you think will be most useful for your future?",
    ],
    card: {
      cue: "Talk for one minute about a job you would like to pursue in the future.",
      points: ["what the job is", "why you became interested in it", "what you need to do to achieve your goal"],
      explain: "and explain whether a machine could ever do this job.",
    },
    notes: [
      "job: physiotherapist, helps people move after an injury",
      "why: hurt my knee badly last year, a physiotherapist helped me",
      "goal: biology, a university degree, top marks in science",
      "machines: can measure a leg, can't encourage a nervous patient",
      "enjoy: help someone every day, no two days the same",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to become a physiotherapist, someone who helps people to move again after an injury. I chose this career path because of my own experience. Last year I hurt my knee so badly that I couldn't walk properly for weeks, and a physiotherapist helped me to get better. To do this job, I need to study biology and get a university degree, so I've set myself a goal of getting top marks in science. Although a machine can measure how a leg moves, it can't encourage a nervous patient to keep trying. That's why I'd enjoy this job: every day I could help someone feel better, and no two days would be the same.",
    },
    part3: [
      "Which jobs do you think will become obsolete in the next twenty years?",
      "Is it better to choose a job you enjoy or a job with a high salary?",
      "Should schools give students more hands-on work experience? Why or why not?",
    ],
    phrases: [
      "I'd like to become a …",
      "I chose this career path because of …",
      "… so badly / so much that …",
      "I've set myself a goal of …",
      "Although a machine can …, it can't …",
      "That's why I'd enjoy …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email: career advice for a friend",
        task: 2,
        prompt:
          "Your friend Leo has written to you. Leo enjoys fixing computers and phones but doesn't know which career to pursue. Write an email to Leo. In your email, suggest one or two jobs, say how Leo can find out more about them, and encourage Leo.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Thank Leo and react", develop: ["Thanks for your email.", "It's great that you enjoy …, because …"] },
          { role: "Jobs", idea: "One or two ideas and why", develop: ["Have you thought about becoming …?", "Although it can be …, it's …"] },
          { role: "Finding out more", idea: "Practical steps", develop: ["To find out more, talk to …", "Despite being busy, …"] },
          { role: "Close", idea: "Encourage and sign off", develop: ["Set yourself a goal …", "Good luck! / Best wishes,"] },
        ],
        model:
          "Hi Leo,\n\nThanks for your email. It's great that you enjoy fixing computers, because people with those skills will always be needed.\n\nHave you thought about becoming an IT technician? Schools, hospitals and offices all need someone to keep their computers working. Although it can be a demanding job, it's never boring. Another idea is to do an apprenticeship with a repair company, so you can earn money while you learn.\n\nTo find out more, talk to Mr Collins in the computer room. He used to work for a tech company. Despite being busy, he's always happy to help students.\n\nSet yourself a goal and go for it. I'm sure you'll achieve it!\n\nGood luck,\nMia",
        trap: "Check each linking word: although + clause (not although … but), despite + -ing or a noun, so + clause after a comma. Don't write \"despite he is busy\".",
      },
      {
        label: "Writing B · Paragraph: my future job",
        task: 2,
        prompt: "Write a paragraph about the job you would like to do in the future. Say what the job is, why you have chosen it, and what you will do to achieve your goal.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Name the job", develop: ["In the future, I would like to be a … who …"] },
          { role: "Reason", idea: "Why you have chosen it, with an example", develop: ["I have chosen this career because …", "… made such a difference that …"] },
          { role: "Plan", idea: "How you will achieve your goal", develop: ["To achieve my goal, I am going to …", "Although …, …"] },
          { role: "Conclusion", idea: "Look ahead", develop: ["Some people say … However, I believe …"] },
        ],
        model:
          "In the future, I would like to be a software engineer who designs apps for hospitals. I have chosen this career because I want to use technology to help people. When my grandfather was ill, a simple app reminded him to take his medicine, and it made such a difference that I decided to learn coding. To achieve my goal, I am going to study maths and computer science at university. I will also try to gain some hands-on experience during the summer holidays. Although the job is demanding, I enjoy solving problems and working in a team. Some people say that computers will soon write their own programs. However, I believe people will still be needed to understand what patients really want.",
        trap: "Give a real reason and an example, not just a list. Show how your ideas connect with because, such … that, although and however, and use a career collocation such as achieve my goal.",
      },
    ],
  },

  study: {
    grammar: [
      ["although + clause (concession)", "Although this sounds worrying, they also predict that millions of new jobs will appear", "although + subject + verb; no 'but' in the same sentence"],
      ["such + adjective + noun + that (result)", "These are such human skills that machines still find them hard", "such (a / an) + adjective + noun + that"],
      ["because of + noun (reason)", "Because of new technology, many of today's students will change jobs several times", "because of + noun phrase; because + clause"],
      ["so + adjective + that (result)", "The machines were so big that I felt very nervous on my first day", "so + adjective or adverb alone + that"],
    ],
    vocab: [
      ["automation", "machines and computers doing work people used to do"],
      ["obsolete", "no longer used"],
      ["career path", "the jobs you do, one after another, in your working life"],
      ["decisive", "able to make decisions quickly"],
      ["demanding", "needing a lot of time, energy or skill"],
      ["pursue", "try to achieve something over a long time"],
    ],
    phrases: [
      "pursue a job you enjoy",
      "set a goal",
      "achieve your goal",
      "take over tasks",
      "follow clear rules",
      "collaborate with others",
      "do an apprenticeship",
      "gain hands-on experience",
    ],
    sentences: [
      "What is new is the speed of change.",
      "If one door closes, try opening another.",
      "Nobody works alone.",
    ],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "Finding the right career path",
        paras: [
          "When adults ask teenagers what they want to be, many feel under pressure to give a quick answer. In fact, very few people know at fifteen exactly which job they will do. According to Mr Collins, a careers adviser at Westfield High School, that is perfectly normal. \"Choosing a career is not a single decision,\" he says. \"It is a journey with many small steps.\"",
          "The first step, Mr Collins explains, is to look at yourself. What do you enjoy doing in your free time? Which subjects make you forget about the clock? Some students love hands-on work, such as building or repairing things, while others prefer working with numbers, words or people. Your answers can point you towards a whole group of jobs rather than just one.",
          "The second step is to find out about the real world of work. Mr Collins encourages students to talk to adults about their jobs and to try short work placements. \"A job can look exciting on television but turn out to be rather dull,\" he warns. \"Equally, a job that sounds boring may be surprisingly rewarding.\" Last year, one of his students spent a week in a hospital laboratory and found it so fascinating that she has decided to study chemistry.",
          "Finally, Mr Collins reminds students that plans can change. Because of new technology, jobs are appearing and disappearing faster than ever. Therefore, the most valuable things you can develop are the skills that every employer needs: communication, teamwork and a willingness to learn. \"Keep your options open,\" he says. \"Your first job will probably not be your last.\"",
        ],
      },
      items: [
        {
          q: "The word 'dull' in paragraph 3 is OPPOSITE in meaning to ______.",
          options: ["boring", "interesting", "difficult", "short"],
          answer: 1,
          why: "A job that looks exciting on television can 'turn out to be rather dull', so dull means boring; its opposite is interesting.",
        },
        {
          q: "The word 'others' in paragraph 2 refers to other ______.",
          options: ["adults", "subjects", "jobs", "students"],
          answer: 3,
          why: "'Some students love hands-on work …, while others prefer working with numbers' compares two groups of students.",
        },
        {
          q: "The word 'rewarding' in paragraph 3 is CLOSEST in meaning to ______.",
          options: ["satisfying", "well paid", "tiring", "popular"],
          answer: 0,
          why: "It is contrasted with 'sounds boring': the job turns out to give you a good feeling, so rewarding means satisfying here. Nothing in the text is about pay.",
        },
        {
          q: "Which of the following is TRUE according to the passage?",
          options: [
            "Most fifteen-year-olds know exactly which job they will do.",
            "Mr Collins thinks students should choose one job as early as possible.",
            "Mr Collins advises students to try short work placements.",
            "Mr Collins says jobs on television are always more exciting than real jobs.",
          ],
          answer: 2,
          why: "Paragraph 3: he 'encourages students … to try short work placements'. Paragraph 1 says very few people know at fifteen, and he says plans can change.",
        },
        {
          q: "Why has one of Mr Collins's students decided to study chemistry?",
          options: [
            "Her parents both work in a laboratory.",
            "She found her week in a hospital laboratory fascinating.",
            "Mr Collins told her that chemistry jobs are well paid.",
            "She saw a television programme about chemists.",
          ],
          answer: 1,
          why: "Paragraph 3: she 'found it so fascinating that she has decided to study chemistry'. The result (so … that) gives the reason.",
        },
        {
          q: "What is the passage mainly about?",
          options: [
            "how teenagers can choose a career step by step",
            "why teenagers should find a part-time job",
            "which jobs will be best paid in the future",
            "how to do well in a job interview",
          ],
          answer: 0,
          why: "The text describes 'many small steps': looking at yourself, finding out about work and staying flexible. The other topics are not discussed.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "Although Grace had little experience, she was offered the job.",
          options: [
            "Because Grace had little experience, she was offered the job.",
            "Grace had little experience, so she was offered the job.",
            "Despite Grace had little experience, she was offered the job.",
            "Despite having little experience, Grace was offered the job.",
          ],
          answer: 3,
          why: "The meaning is contrast. Despite + -ing keeps it. 'Because' and 'so' change it to reason and result, and despite cannot be followed by a clause.",
        },
        {
          q: "The training course was so useful that I recommended it to my friends.",
          options: [
            "The training course was too useful for me to recommend to my friends.",
            "It was such useful training course that I recommended it to my friends.",
            "It was such a useful training course that I recommended it to my friends.",
            "The training course wasn't useful, so I recommended it to my friends.",
          ],
          answer: 2,
          why: "so + adjective + that = such + a + adjective + noun + that. 'Course' is a singular countable noun, so it needs 'a'.",
        },
        {
          q: "Many shops now use self-service tills, so they need fewer cashiers.",
          options: [
            "Because of self-service tills, many shops now need fewer cashiers.",
            "Despite self-service tills, many shops now need fewer cashiers.",
            "Although many shops use self-service tills, they need fewer cashiers.",
            "Because self-service tills, many shops now need fewer cashiers.",
          ],
          answer: 0,
          why: "The tills are the reason, so use because of + noun. 'Despite' and 'although' show contrast, and 'because' needs a clause.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        {
          q: "Noah has always wanted to ______ a career in medicine, so he studies biology every evening.",
          options: ["win", "pursue", "take", "do"],
          answer: 1,
          why: "The collocation is 'pursue a career': try to achieve it over a long time.",
        },
        {
          q: "______ the heavy rain, more than two hundred students came to the careers fair.",
          options: ["Although", "Because of", "Despite", "Therefore"],
          answer: 2,
          why: "The gap is followed by a noun phrase and the meaning is contrast, so use despite. 'Although' needs a clause, and 'because of' gives the wrong meaning.",
        },
        {
          q: "Leo: \"I've just been offered an apprenticeship at the robot factory!\" – Chloe: \"______\"",
          options: ["Never mind. Better luck next time.", "You're welcome.", "I'm afraid I can't.", "That's fantastic news! Well done!"],
          answer: 3,
          why: "Leo shares good news, so Chloe congratulates him. 'Never mind' answers bad news and 'You're welcome' answers thanks.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Passage completion",
      instruction: "Read the passage and choose the phrase or clause that best fits each numbered gap.",
      passage: {
        title: "A dream worth working for",
        paras: [
          "Ever since she was a little girl, Grace Miller has loved animals. At the age of twelve, she set herself a goal: to become a vet. However, (13) ______. Vets have to study for at least five years at university, and the competition for places is very strong. Her parents were worried that the course would be long and expensive, but Grace was determined.",
          "Grace knew that good marks alone would not be enough. Therefore, (14) ______. Every Saturday morning, she cleaned cages, fed the animals and watched the vets at work. The work was so tiring that she often fell asleep on the bus home, (15) ______. In the evenings, she read every book about animal care that she could find in the local library.",
          "Last spring, Grace finally heard from the university in Edinburgh. Despite her nerves at the interview, (16) ______. She starts her course in September, and she has some advice for younger students: \"Find something you really love, and don't give up when it gets hard.\"",
        ],
      },
      items: [
        {
          q: "",
          options: ["because she had never owned a pet", "so studying was very easy for her", "she soon realised that the path would not be easy", "she decided to become a pilot instead"],
          answer: 2,
          why: "After 'However,' we need a full clause that contrasts with her goal, and the next sentence explains why the path is hard. The pilot idea contradicts the rest of the story.",
        },
        {
          q: "",
          options: ["she found a weekend job at an animal hospital", "she stopped visiting the animal hospital", "although she had no free time at weekends", "because of her excellent marks"],
          answer: 0,
          why: "'Therefore' introduces a result: marks were not enough, so she got practical experience. The next sentence ('Every Saturday morning …') describes this job.",
        },
        {
          q: "",
          options: ["so she gave up after a week", "because she didn't like animals", "and therefore she stopped going there", "but she never thought of giving up"],
          answer: 3,
          why: "The work was tiring, but the story goes on: she kept working and got a place. Only 'but she never thought of giving up' fits the meaning.",
        },
        {
          q: "",
          options: ["she was too nervous to say anything", "she was offered a place to study veterinary medicine", "she failed to get a place", "because of the long journey"],
          answer: 1,
          why: "'Despite her nerves' needs a positive result in a full clause, and the next sentence says she starts her course in September.",
        },
      ],
    },
  ],

  vnTip:
    "Dạng điền mệnh đề vào đoạn văn (passage completion): đọc câu trước và câu sau chỗ trống, rồi nhìn từ nối ngay trước nó. \"However\" cần ý trái ngược, \"Therefore\" cần kết quả, \"Despite …\" cần một mệnh đề đầy đủ mang ý tích cực bất ngờ. Loại ngay phương án mâu thuẫn với nội dung phía sau hoặc không có chủ ngữ và động từ.",
};
