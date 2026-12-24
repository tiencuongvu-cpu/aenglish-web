/** Grade 10 Entrance English, Unit 5, "Jobs of the future". Original material for the Hà Nội Grade 10 entrance exam course. */
import type { CourseUnit } from "../types";

export const G9_05: CourseUnit = {
  level: "G9",
  no: 5,
  code: "G9-05",
  title: "Jobs of the future",
  theme: "Careers and automation",
  topic: "work",
  ielts: "Reading comprehension: detail, reference and words in context · Cloze passage: verb patterns",
  goals: [
    "read an article about automation and future jobs and answer detail, reference and word-in-context questions",
    "use verbs followed by -ing or a to-infinitive (enjoy doing, decide to do, allow someone to do)",
    "understand the difference between stop, remember and try + -ing and + to-infinitive",
    "follow a careers talk and note key details",
    "stress words ending in -tion, -sion, -ic, -ity and -ian correctly",
    "talk and write about a job you would like to pursue",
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
    lead: "Machines are learning to do more of our work every year. What does that mean for teenagers who are choosing a career today?",
    paras: [
      "Walk into a modern warehouse and you may see more robots than people. Machines lift boxes, check stock and even pack orders. This kind of automation is not new. Two hundred years ago, machines began to replace workers in factories, and jobs such as lamplighter and switchboard operator became obsolete long ago. What is new is the speed of change.",
      "Experts expect computers to take over many tasks that follow clear rules, like typing data, checking documents or answering simple questions. However, they also predict that millions of new jobs will appear. Some will be in areas we already know, such as health care and renewable energy. Others, like drone pilot or app designer, hardly existed when today's teachers were at school.",
      "So which skills will matter most? Most employers say they want young people to be able to solve problems, think creatively and collaborate with others. These are skills that machines still find hard. \"A robot can follow instructions perfectly,\" says Dr Olivia Grant, a careers researcher in Edinburgh. \"But it can't comfort a worried patient or persuade a team to try a new idea. People can.\"",
      "Dr Grant also advises students to keep learning after they leave school. \"Many of you will change jobs several times,\" she says. \"Don't stop asking questions, and remember to update your skills. If one door closes, try opening another.\"",
      "This does not mean that everyone must become a computer engineer. Some of the most demanding jobs of the future, such as nursing, teaching and caring for older people, will still need a human touch. The best plan, Dr Grant says, is to pursue something you enjoy doing and to be ready to learn new things along the way.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Exam-style reading questions",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          {
            q: "According to paragraph B, which tasks will computers probably take over?",
            options: ["tasks that follow clear rules", "tasks in health care", "tasks that need creative ideas", "tasks in renewable energy"],
            answer: 0,
            why: "Paragraph B says computers will 'take over many tasks that follow clear rules, like typing data'. Health care and renewable energy are areas with new jobs.",
          },
          {
            q: "The word 'Others' in paragraph B refers to other ______.",
            options: ["experts", "new jobs", "computers", "teachers"],
            answer: 1,
            why: "'Some will be in areas we already know … Others, like drone pilot or app designer …' Both sentences are about the millions of new jobs.",
          },
          {
            q: "The word 'obsolete' in paragraph A is closest in meaning to ______.",
            options: ["very modern", "badly paid", "no longer used", "dangerous"],
            answer: 2,
            why: "Machines replaced these workers, so jobs like lamplighter are not needed or used any more.",
          },
          {
            q: "Which skill is NOT mentioned as one that employers want?",
            options: ["solving problems", "thinking creatively", "collaborating with others", "speaking several languages"],
            answer: 3,
            why: "Paragraph C lists solving problems, thinking creatively and collaborating. Languages are not mentioned.",
          },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the article again. Write TRUE if the statement agrees with the text or FALSE if it does not.",
        items: [
          { q: "Automation began only a few years ago.", answer: "FALSE" },
          { q: "Experts believe that many new jobs will appear.", answer: "TRUE" },
          { q: "Dr Grant thinks students can stop learning once they leave school.", answer: "FALSE" },
          { q: "According to Dr Grant, jobs such as nursing will still need people.", answer: "TRUE" },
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
          "Nursing, teaching and caring for older people will still need a [[human touch]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["automation", "noun", "the use of machines and computers to do work that people used to do", "Automation has made car factories much faster."],
      ["obsolete", "adj", "no longer used because something newer and better exists", "Video shops became obsolete when people started watching films online."],
      ["replace", "verb", "take the place of someone or something", "In some supermarkets, self-service tills have replaced cashiers."],
      ["take over", "phrasal verb", "start doing a job or task that someone or something else did before", "When the manager retired, her assistant took over the shop."],
      ["predict", "verb", "say what you think will happen in the future", "Scientists predict that summers will get hotter."],
      ["employer", "noun", "a person or company that pays people to work for them", "The hospital is the biggest employer in our town."],
      ["collaborate", "verb", "work together with other people to make or achieve something", "Students from three schools collaborated on the science project."],
      ["persuade", "verb", "make someone agree to do or believe something by giving good reasons", "I persuaded my parents to let me join the coding club."],
      ["demanding", "adj", "needing a lot of time, energy or skill", "Being a doctor is a demanding job, but it is very rewarding."],
      ["pursue", "verb", "try to achieve something over a long time, such as a career or a goal", "Olivia wants to pursue a career in marine biology."],
      ["apprenticeship", "noun", "a period of training in which you work for a company and learn a skilled job", "My cousin is doing an apprenticeship with an electrician."],
      ["technician", "noun", "a worker whose job is to keep machines or equipment working", "The lab technician checked all the microscopes."],
      ["update", "verb", "make something more modern by adding new information or skills", "You should update your CV every year."],
      ["break down", "phrasal verb", "(of a machine) stop working", "Our school bus broke down on the way to the museum."],
    ],
    vn: "\"Pursue a career\" là theo đuổi sự nghiệp, cụm hay gặp nhất trong đề thi (\"follow a career\" cũng đúng nhưng ít gặp hơn). Phân biệt employer (người/công ty thuê) và employee (người làm thuê); technician (kỹ thuật viên) khác technique (kỹ thuật, cách làm).",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Being a nurse is very [[demanding]]: the shifts are long and you are on your feet all day.",
          "Our photocopier has [[broken down]] again, so we can't print the worksheets.",
          "Many old jobs have become [[obsolete]] because of new technology.",
          "Chloe hopes to [[pursue]] a career in medicine.",
          "The designers and engineers [[collaborate|collaborated]] closely to build the new robot.",
          "After two years of training, Noah finished his [[apprenticeship]] and got a full-time job.",
          "Nobody can [[predict]] exactly which jobs will exist in thirty years.",
        ],
      },
      {
        kind: "choice",
        title: "B. Word families",
        instruction: "Choose the correct form of the word.",
        items: [
          { q: "Some people are worried that ______ will cause job losses.", options: ["automate", "automatic", "automation", "automatically"], answer: 2 },
          { q: "The factory is the largest ______ in the area; it has two thousand workers.", options: ["employer", "employee", "employ", "employment"], answer: 0 },
          { q: "The project was a ______ between two schools.", options: ["collaborate", "collaboration", "collaborative", "collaborator"], answer: 1 },
          { q: "Her ______ that robots would work in hospitals came true.", options: ["predict", "predictable", "predicted", "prediction"], answer: 3 },
          { q: "Machines cannot think as ______ as people.", options: ["creative", "creatively", "creation", "create"], answer: 1 },
          { q: "Nursing is one of the most ______ jobs, but also one of the most important.", options: ["demand", "demanded", "demanding", "demands"], answer: 2 },
        ],
      },
    ],
  },

  grammar: {
    title: "Verb patterns: -ing or to-infinitive",
    notice:
      "Find these phrases in the article and the talk. What comes after the first verb in each one: -ing, to + verb, or an object + to + verb? Experts expect computers to take over … / Dr Grant also advises students to keep learning … / Don't stop asking questions, and remember to update your skills. / I decided to do an apprenticeship …",
    rules: [
      ["verb + -ing: enjoy, avoid, finish, keep, mind, practise, give up, can't stand", "pursue something you enjoy doing", "After these verbs (and after prepositions such as instead of), use the -ing form."],
      ["verb + to-infinitive: decide, hope, want, plan, learn, agree, refuse, manage", "When I was sixteen, I decided to do an apprenticeship.", "After these verbs, use to + the base form."],
      ["verb + object + to-infinitive: allow, ask, tell, encourage, advise, expect, want", "My manager allowed me to try things myself.", "The object (me, students, computers) comes between the two verbs."],
      ["make / let + object + base form (no to)", "She never made me feel stupid.", "After make and let, the second verb has no to."],
      ["stop / remember / try: the meaning changes", "Don't stop asking questions, and remember to update your skills.", "stop doing = not do any more; stop to do = stop in order to do. remember to do = not forget a future job; remember doing = have a memory of the past. try to do = make an effort; try doing = do it as a test to see if it works."],
    ],
    signals: {
      head: ["+ -ing", "+ to-infinitive", "+ object + to-infinitive", "+ object + base form"],
      rows: [
        ["enjoy, avoid, finish, keep, mind, practise", "decide, hope, want, plan, learn, agree", "allow, ask, tell, encourage, advise, expect", "make, let"],
        ["I enjoy fixing things.", "I hope to become a nurse.", "They allowed us to leave early.", "Let me help you."],
      ],
    },
    vn: "stop to do (dừng lại để làm việc khác) ≠ stop doing (thôi, ngừng làm); remember to do (nhớ phải làm, việc chưa làm) ≠ remember doing (nhớ là đã làm); try to do (cố gắng làm) ≠ try doing (thử làm xem có hiệu quả không). Sau make và let không có \"to\".",
    trap: [
      { wrong: "I enjoy to work with my hands.", right: "I enjoy working with my hands.", why: "Enjoy is always followed by the -ing form." },
      { wrong: "My parents let me to choose my own career.", right: "My parents let me choose my own career.", why: "Let and make are followed by an object and the base form, without to." },
      { wrong: "The teacher suggested me to study engineering.", right: "The teacher suggested studying engineering.", why: "Suggest is not followed by object + to-infinitive. Use -ing or a that-clause (suggested that I study)." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the word or phrase that best completes each sentence.",
        items: [
          { q: "My brother enjoys ______ robots in his free time.", options: ["build", "to build", "building", "built"], answer: 2 },
          { q: "Chloe has decided ______ a career in nursing.", options: ["pursuing", "to pursue", "pursue", "pursued"], answer: 1 },
          { q: "The manager allowed the trainees ______ the new machine.", options: ["using", "use", "used", "to use"], answer: 3 },
          { q: "Please remember ______ your CV before Friday. The deadline is close.", options: ["to send", "sending", "send", "sent"], answer: 0 },
          { q: "I still remember ______ my first computer. It was huge and very slow!", options: ["use", "to use", "using", "used"], answer: 2 },
          { q: "Our teacher made us ______ the instructions twice.", options: ["read", "to read", "reading", "reads"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. -ing or to-infinitive?",
        instruction: "Write the verb in brackets in the correct form.",
        items: [
          "Many young people hope (find) [[to find]] a job that they really enjoy.",
          "Would you mind (help) [[helping]] me with this application form?",
          "The driver stopped (check) [[to check]] the map, and then drove on.",
          "If the printer doesn't work, try (turn) [[turning]] it off and on again.",
          "Our school encourages students (take) [[to take]] part in work experience.",
          "He gave up (apply) [[applying]] for jobs in the city and started his own business.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same. Use the word in brackets.",
        items: [
          { q: "My parents said I could choose my own career. (allowed)", answer: "My parents allowed me to choose my own career." },
          { q: "I played video games until three months ago, but I don't play them now. (stopped)", answer: "I stopped playing video games three months ago." },
          { q: "Don't forget to lock the workshop door. (remember)", answer: "Remember to lock the workshop door." },
          { q: "\"You should learn programming,\" the teacher said to us. (advised)", answer: "The teacher advised us to learn programming." },
          { q: "Designing websites is fun for Chloe. (enjoys)", answer: "Chloe enjoys designing websites." },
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
      ["Ms Harper", "Good morning, everyone. Today's careers talk is about a job that hardly existed when I was your age. Please welcome Mr Reid, a robotics technician at a car factory in Millbrook."],
      ["Mr Reid", "Thanks, Ms Harper. Hi, everyone. My job is to keep about forty robots working. I check them every morning, I fix them when they break down, and sometimes I teach them new movements."],
      ["Chloe", "How did you become a robotics technician?"],
      ["Mr Reid", "Well, I wasn't a top student. I hated sitting still in class, but I loved taking things apart. When I was sixteen, I decided to do an apprenticeship instead of going to university. For three years, I spent two days a week at college and three days at the factory. The company paid me to learn, which was great."],
      ["Chloe", "Did you enjoy it?"],
      ["Mr Reid", "Most of the time. It was demanding, honestly. I remember feeling very nervous on my first day, because the machines were so big. But my manager allowed me to try things myself, and she never made me feel stupid when I got something wrong."],
      ["Chloe", "Are you worried that robots will replace you one day?"],
      ["Mr Reid", "Not really. Robots still need people to look after them. But the technology changes all the time, so I can't stop learning. Last year I took an online course in programming, and now I'm hoping to become a team leader."],
      ["Ms Harper", "What advice would you give to the students here?"],
      ["Mr Reid", "Find out what you're good at, and don't be afraid to try different things. And practise working with others. In my job, I collaborate with engineers, designers and safety officers every day. Nobody works alone."],
      ["Ms Harper", "Thank you, Mr Reid. That was really useful."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "What was Mr Reid like at school?", options: ["He was a top student in every subject.", "He preferred practical work to sitting in class.", "He wanted to go to university."], answer: 1 },
          { q: "How did Mr Reid feel on his first day at the factory?", options: ["bored", "confident", "nervous"], answer: 2 },
          { q: "Why does Mr Reid say \"Nobody works alone\"?", options: ["He works with many different people every day.", "Robots do most of the work in his factory.", "His manager checks everything he does."], answer: 0 },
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
    title: "Word stress with -tion, -sion, -ic, -ity and -ian",
    explain: [
      "With the endings -tion, -sion, -ic, -ity and -ian, the main stress falls on the syllable just before the ending: autoMAtion, deCIsion, scienTIFic, aBILity, techNIcian.",
      "So the stress often moves when you add one of these endings: eLECtric → elecTRIcity → elecTRIcian; eCOnomy → ecoNOMic; MUsic → muSIcian.",
      "One common exception: in British English, television is stressed on the first syllable (TELevision).",
    ],
    drill: [
      "autoMAtion, inforMAtion, eduCAtion",
      "deCIsion, perMIssion, proFEssion",
      "scienTIFic, realIStic, enerGEtic",
      "aBIlity, comMUnity, creaTIvity",
      "techNIcian, muSIcian, elecTRIcian",
      "The electrician fixed the electricity in the community centre.",
      "Automation is a big decision for any company.",
    ],
    vn: "Quy tắc nhanh cho bài thi: từ có đuôi -tion, -sion, -ic, -ity, -ian thì trọng âm rơi vào âm tiết ngay trước đuôi. Đếm ngược từ cuối: bỏ đuôi, âm tiết liền trước là âm được nhấn.",
    practice: [
      {
        kind: "choice",
        title: "A. Exam practice: word stress",
        instruction: "Choose the word that has its main stress on a different syllable from the other three.",
        items: [
          { q: "", options: ["ability", "community", "activity", "creativity"], answer: 3 },
          { q: "", options: ["education", "promotion", "information", "competition"], answer: 1 },
          { q: "", options: ["energetic", "realistic", "historic", "economic"], answer: 2 },
          { q: "", options: ["vegetarian", "librarian", "historian", "comedian"], answer: 0 },
          { q: "", options: ["permission", "discussion", "television", "profession"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Make the word and say it",
        instruction: "Add the ending to make a new word. Then say it aloud, stressing the syllable before the ending.",
        items: [
          "decide + -sion → [[decision]]",
          "possible + -ity → [[possibility]]",
          "music + -ian → [[musician]]",
          "economy + -ic → [[economic]]",
          "electric + -ian → [[electrician]]",
          "collaborate + -ion → [[collaboration]]",
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "What job would you like to do in the future?",
      "Do you enjoy working in a team, or do you prefer working on your own?",
      "Have you ever tried doing a part-time job or helping in a family business?",
      "Which school subject do you think will be most useful for your future?",
    ],
    card: {
      cue: "Talk for one minute about a job you would like to pursue in the future.",
      points: ["what the job is", "what you need to learn to do it", "whether a machine could do this job"],
      explain: "and explain why you would enjoy it.",
    },
    notes: [
      "job: physiotherapist, helps people move after an injury",
      "my story: hurt my knee last year, learnt to walk normally again",
      "learn: biology, a university degree, talk to patients calmly",
      "machines: can measure, can't encourage a nervous patient",
      "why: help someone every day, no two days the same",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to become a physiotherapist, someone who helps people to move again after an injury. I've always enjoyed playing sport, and when I hurt my knee last year, a physiotherapist helped me to walk normally again. To do this job, I need to study biology and get a university degree. I also want to practise talking to people calmly, because patients are often worried. I don't think machines will replace physiotherapists. A robot can measure how a leg moves, but it can't encourage a nervous patient to keep trying. That's why I'd enjoy this job: every day I could help someone feel better, and no two days would be the same.",
    },
    part3: [
      "Which jobs do you think will become obsolete in the next twenty years?",
      "Should schools teach students how to work with robots and computers?",
      "Is it better to choose a job you enjoy or a job with a high salary?",
    ],
    phrases: [
      "I'd like to become a …",
      "I've always enjoyed …",
      "To do this job, I need to …",
      "I want to practise …",
      "A robot can …, but it can't …",
      "That's why I'd enjoy …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email: career advice for a friend",
        task: 2,
        prompt:
          "Your friend Leo has written to you. Leo enjoys fixing computers and phones but doesn't know which career to pursue. Write an email to Leo. In your email, suggest one or two jobs, say how Leo can find out more about them, and wish Leo luck.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Thank Leo and react", develop: ["Thanks for your email.", "It's great that you enjoy …"] },
          { role: "Jobs", idea: "One or two ideas and why", develop: ["Have you thought about becoming …?", "verb patterns: enjoy doing, hope to do"] },
          { role: "Finding out more", idea: "Practical steps", develop: ["I'd advise you to …", "Why not try asking …?"] },
          { role: "Close", idea: "Encourage and sign off", develop: ["Don't stop …", "Good luck! / Best wishes,"] },
        ],
        model:
          "Hi Leo,\n\nThanks for your email. It's great that you enjoy fixing computers, because people with those skills will always be needed.\n\nHave you thought about becoming an IT technician? Schools, hospitals and offices all need someone to keep their computers working. Another idea is to train as a phone repair specialist and open your own shop one day.\n\nTo find out more, I'd advise you to talk to Mr Collins in the computer room. He used to work for a tech company. You could also try asking a local repair shop to let you help there at weekends. That way, you'll learn a lot and decide if you really like it.\n\nDon't stop learning, and remember to tell me what you decide!\n\nGood luck,\nMia",
        trap: "Check each verb pattern: advise you to talk, let you help (no to), try asking, stop learning, remember to tell. Do not write \"suggest you to\" or \"let you to\".",
      },
      {
        label: "Writing B · Opinion paragraph: robots and jobs",
        task: 2,
        prompt: "Some people say that robots will take most of our jobs in the future. Do you agree? Write a paragraph giving your opinion, with reasons and examples.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Your opinion", develop: ["I don't think robots will take most of our jobs, although …"] },
          { role: "Reason 1", idea: "What machines will do", develop: ["Machines will probably take over tasks that …", "For example, …"] },
          { role: "Reason 2", idea: "What people do better", develop: ["However, robots cannot …", "Jobs such as … still need …"] },
          { role: "Conclusion", idea: "Advice for young people", develop: ["So young people should keep learning and …"] },
        ],
        model:
          "I don't think robots will take most of our jobs, although they will certainly change the way we work. Machines will probably take over tasks that are repetitive or follow clear rules. For example, many shops already use self-service tills, and some factories need far fewer workers than before. However, robots cannot understand feelings or come up with truly new ideas. Teachers, nurses and designers need to listen to people, solve unexpected problems and collaborate with others, and machines still find this hard. New jobs will also appear, just as app designers appeared twenty years ago. So young people should not be afraid of automation. Instead, they should keep learning, practise working in teams and be ready to update their skills.",
        trap: "Give reasons with examples, not just a list of opinions. Use linking words (However, For example, So) to show how your ideas connect.",
      },
    ],
  },

  study: {
    grammar: [
      ["verb + to-infinitive", "I decided to do an apprenticeship instead of going to university", "decide, hope, plan, want + to do"],
      ["verb + object + to-infinitive", "my manager allowed me to try things myself", "allow, advise, encourage, expect someone to do"],
      ["stop + -ing / remember + to-infinitive", "Don't stop asking questions, and remember to update your skills", "the meaning changes with -ing or to"],
      ["verb + -ing", "pursue something you enjoy doing", "enjoy, avoid, finish, practise + -ing"],
    ],
    vocab: [
      ["automation", "machines and computers doing work people used to do"],
      ["obsolete", "no longer used"],
      ["collaborate", "work together with others"],
      ["demanding", "needing a lot of time, energy or skill"],
      ["pursue", "try to achieve something over a long time"],
      ["apprenticeship", "training while working for a company"],
    ],
    phrases: [
      "pursue a career",
      "take over tasks",
      "follow clear rules",
      "solve problems",
      "think creatively",
      "collaborate with others",
      "update your skills",
      "do an apprenticeship",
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
      title: "Exam practice A: Word stress",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        { q: "", options: ["automation", "electrician", "possibility", "technician"], answer: 3, why: "'Technician' is stressed on the second syllable (techNIcian); the others are stressed on the third: autoMAtion, elecTRIcian, possiBIlity." },
        { q: "", options: ["decision", "musician", "scientific", "mechanic"], answer: 2, why: "'Scientific' is stressed on the third syllable (scienTIFic); the others on the second: deCIsion, muSIcian, meCHAnic." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        { q: "The new app allows customers ______ their orders online.", options: ["to track", "track", "tracking", "tracked"], answer: 0, why: "The pattern is allow + someone + to-infinitive: allows customers to track." },
        { q: "Many factory jobs have become ______ because machines now do them faster and more cheaply.", options: ["demanding", "obsolete", "popular", "creative"], answer: 1, why: "Jobs that machines now do are no longer needed, so they are obsolete." },
        { q: "Do you remember ______ the robot museum when we were in Year 6? It was amazing.", options: ["visit", "to visit", "visited", "visiting"], answer: 3, why: "'When we were in Year 6' is a memory of the past, so use remember + -ing. 'Remember to do' is about a future task." },
        { q: "Chloe: \"I've got an interview for a summer job at the science museum!\" – Daniel: \"______\"", options: ["That's great news! Good luck!", "Never mind. Better luck next time.", "Yes, I'd love to.", "It doesn't matter."], answer: 0, why: "Chloe shares good news, so Daniel congratulates her and wishes her luck. 'Never mind' answers bad news." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Reading comprehension",
      instruction: "Read the passage and choose the best answer to each question.",
      passage: {
        title: "A day with a drone pilot",
        paras: [
          "Every morning at seven, Sam Fletcher drives to a large farm outside Westfield, opens a case and takes out his drone. Sam is a drone pilot, and his job is to check crops from the air. \"Ten years ago, farmers walked through their fields to look for problems,\" he explains. \"Now my drone does it in twenty minutes. Its camera can spot thirsty plants before the farmer notices them.\"",
          "Sam did not plan to work with farms. He studied photography at college and first used drones to film weddings and sports events. Then a farmer asked him to take photos of her fields, and he realised there was a bigger market. He took a course in plant science and started his own business three years ago.",
          "The work is not always easy. Strong wind and rain can stop the drone from flying, and Sam has to follow strict safety rules. However, he enjoys being outdoors and solving problems. \"People think it's a job for robots,\" he laughs. \"But the drone only collects the pictures. Someone still has to understand them.\"",
        ],
      },
      items: [
        { q: "What does Sam's drone do on the farm?", options: ["It waters the plants.", "It checks the crops from above.", "It carries the crops to market.", "It drives the farmer around the fields."], answer: 1, why: "Paragraph 1: 'his job is to check crops from the air' with the drone." },
        { q: "The word 'them' in paragraph 1 refers to ______.", options: ["the farmers", "the fields", "thirsty plants", "problems"], answer: 2, why: "'Its camera can spot thirsty plants before the farmer notices them': the farmer notices the plants." },
        { q: "The word 'spot' in paragraph 1 is closest in meaning to ______.", options: ["clean", "grow", "photograph", "notice"], answer: 3, why: "The camera can see or find thirsty plants 'before the farmer notices them', so 'spot' means notice." },
        { q: "Why did Sam start working with farms?", options: ["He grew up on a farm.", "A farmer asked him to photograph her fields.", "He could not find work filming weddings.", "His college course was about farming."], answer: 1, why: "Paragraph 2: a farmer asked him to take photos of her fields, and he saw a bigger market. He studied photography, not farming." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "A week in the world of work",
        paras: [
          "Last June, every student in Year 10 at Riverside High School spent a week at a real workplace. The aim was to help them see what different jobs are really like. Mia Turner chose (11) ______ at a small company that designs mobile games. \"At first I was nervous,\" she says. \"But the team let me (12) ______ in their meetings, and the designers encouraged me (13) ______ my own ideas.\"",
          "By Wednesday, Mia was helping to test a new puzzle game. She noticed that some levels were too difficult and suggested (14) ______ the timer longer. The team liked her idea and used it in the final version of the game, which made Mia very proud.",
          "Mia says the week changed the way she thinks about her future. \"I used to want a job (15) ______ I could work alone. Now I know I really enjoy (16) ______ with other people. I'm going to study computer science and design.\"",
        ],
      },
      items: [
        { q: "", options: ["work", "working", "to work", "worked"], answer: 2, why: "Choose is followed by a to-infinitive: chose to work." },
        { q: "", options: ["sit", "to sit", "sitting", "sat"], answer: 0, why: "Let + object + base form, without to: let me sit." },
        { q: "", options: ["share", "sharing", "shared", "to share"], answer: 3, why: "Encourage + object + to-infinitive: encouraged me to share." },
        { q: "", options: ["make", "making", "to make", "made"], answer: 1, why: "Suggest is followed by the -ing form: suggested making." },
        { q: "", options: ["who", "which", "where", "whose"], answer: 2, why: "The gap needs a word for a place or situation followed by a full clause (I could work alone): a job where I could work alone." },
        { q: "", options: ["collaborating", "collaborate", "to collaborate", "collaboration"], answer: 0, why: "Enjoy is followed by the -ing form: enjoy collaborating." },
      ],
    },
  ],

  vnTip:
    "Với câu điền từ vào đoạn văn (cloze), đọc cả câu và nhìn ngay động từ đứng trước chỗ trống: enjoy, avoid, finish, suggest → V-ing; decide, hope, choose, want → to V; allow, encourage, advise + tân ngữ → to V; let, make + tân ngữ → V nguyên mẫu. Học thuộc theo nhóm sẽ nhanh và chắc hơn học từng từ riêng lẻ.",
};
