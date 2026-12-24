/** B1 Unit 5, "Work and careers". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B1_05: CourseUnit = {
  level: "B1",
  no: 5,
  code: "B1-05",
  title: "Work and careers",
  theme: "Work",
  topic: "work",
  ielts: "B1 Preliminary Reading Part 3 and Listening Parts 3–4; Speaking: interview and a photograph; Writing: a Part 1 email and a Part 2 article",
  goals: [
    "read an article about young people's career plans and find specific information",
    "talk about the future with will, going to and the present continuous",
    "understand a talk at a careers fair and complete notes",
    "say the short form of will ('ll) and won't clearly",
    "describe a photograph of people at work and discuss jobs with a partner (B1 Preliminary Speaking Parts 2–3)",
    "write a B1 Preliminary email comparing two jobs and an article about your dream job",
  ],

  warmup: {
    intro: "Work with a partner. Think about the jobs people do in your family and in your street.",
    questions: [
      "What did you want to be when you were a child?",
      "What job would you like to do in ten years' time?",
      "Which is more important to you in a job: the salary, the people or the work itself?",
    ],
  },

  reading: {
    title: "What's next? Three young people and their plans",
    lead: "Choosing a career is one of the biggest decisions in life. We spoke to three young people in Britain about their plans, and asked a careers adviser what work will look like in the future.",
    paras: [
      "Twenty years ago, many young British people chose a job for life. They studied one subject, found a job in a big company or a government office, and stayed there until they retired. Today, the picture is very different. Young people change jobs more often, many of them work for themselves, and some jobs that are popular now did not exist when their parents were at school.",
      "Annie Smith, 21, is in her final year of a computer science degree in Brighton. She has already decided what she is going to do next. \"I'm going to apply for jobs in software testing,\" she says. \"It's a good career path, and companies always need people who can find problems before customers do.\" She has a job interview with a technology company next Tuesday. \"I'm meeting the manager at ten o'clock. I'm nervous, but I've prepared a lot.\"",
      "Greg Taylor, 19, chose a different path. He didn't go to university. He left school at eighteen and is now training to be a chef in a hotel kitchen in Bath. The hours are long and the pay is low, but he is gaining experience every day. \"In five years, I'm going to open my own small restaurant,\" he says. \"I've already got a name for it. I won't tell you what it is, though. It's a secret!\"",
      "For Laura Johnson, 23, the next step is abroad. Laura is a nurse, and she is moving to Japan next month to work in a hospital in Osaka. She has studied Japanese for two years, and her flight is already booked. \"My salary will be much higher there, and I'll learn a lot about new equipment,\" she explains. \"But I'm definitely coming back one day. I want to use my skills here, at home.\"",
      "So what will work look like in the future? Careers adviser Mr Robert Lee, who has worked with students in London for ten years, believes that some things will change quickly. \"Computers and robots will do more of the repetitive jobs,\" he says. \"But they won't replace people who can solve problems, work in a team and communicate well. Those skills will be more important than ever.\"",
      "His advice to students is simple: keep learning. \"Most people will probably have several different jobs in their working lives,\" he says. \"So don't worry if you don't know your perfect job yet. Choose something you enjoy, learn as much as you can, and be ready to change.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "B1 Preliminary Reading Part 3: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "What is the main idea of paragraph A?", options: ["Young people now do the same jobs as their parents.", "Careers today are less fixed than in the past.", "Most young people want to work in a government office.", "Big companies are looking for older workers."], answer: 1 },
          { q: "What is happening next Tuesday?", options: ["Annie has a job interview.", "Greg is opening his restaurant.", "Laura is flying to Japan.", "Mr Lee is visiting a school."], answer: 0 },
          { q: "What does Greg say about his job in the hotel kitchen?", options: ["He earns a lot of money.", "He is learning a lot, although the work is hard.", "He wants to leave it as soon as possible.", "He found it after university."], answer: 1 },
          { q: "Why is Laura moving to Japan?", options: ["She wants to study Japanese.", "Her family lives in Osaka.", "She will earn more and learn new skills.", "She could not find a job at home."], answer: 2 },
          { q: "According to Mr Lee, which people will computers NOT replace?", options: ["people who do the same task again and again", "people who work in hotel kitchens", "people who can solve problems and communicate well", "people who have studied computer science"], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "Reading skills: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Annie is studying in Brighton.", answer: "TRUE" },
          { q: "Greg went to university before he started training as a chef.", answer: "FALSE" },
          { q: "Greg has already chosen a name for his restaurant.", answer: "TRUE" },
          { q: "Laura's hospital is the largest hospital in Osaka.", answer: "NOT GIVEN" },
          { q: "Laura plans to stay in Japan for the rest of her life.", answer: "FALSE" },
        ],
      },
      {
        kind: "headings",
        title: "Reading skills: Matching headings",
        instruction: "Choose the correct heading for paragraphs C, D and E from the list of headings. There are more headings than paragraphs.",
        headings: [
          "Learning in a busy kitchen",
          "A plan to work overseas",
          "Why nurses earn more",
          "Skills that machines can't replace",
          "The end of the job for life",
          "Robots in every hospital",
        ],
        items: [
          { para: "Paragraph C", answer: 0 },
          { para: "Paragraph D", answer: 1 },
          { para: "Paragraph E", answer: 3 },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "Annie is going to apply for jobs in [[software testing]].",
          "Greg is training to be a chef in a [[hotel kitchen]] in Bath.",
          "Laura has studied Japanese for [[two years|2 years]].",
          "Mr Lee has worked with students in London for [[ten years|10 years]].",
          "Mr Lee thinks computers and robots will do more of the [[repetitive]] jobs.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["apply for", "phrasal verb", "ask formally for a job or a place, usually in writing", "My brother is applying for a job at a bank."],
      ["career path", "noun", "the jobs you do, one after another, as you move forward in your working life", "Teaching is a popular career path for language students."],
      ["job interview", "noun", "a meeting where an employer asks you questions to decide whether to give you a job", "Wear smart clothes to a job interview."],
      ["gain experience", "phrase", "learn skills by doing something in real life", "She worked in a café to gain experience before she opened her own."],
      ["salary", "noun", "the money you get every month for your job", "Her salary went up after her first year."],
      ["work for yourself", "phrase", "have your own business; not have a boss", "My uncle works for himself as a photographer."],
      ["abroad", "adv", "in or to another country", "Many British students study abroad every year."],
      ["repetitive", "adj", "doing the same thing again and again", "Packing boxes all day is very repetitive."],
      ["replace", "verb", "take the place of someone or something", "Online shopping is replacing many small shops."],
      ["communicate", "verb", "share information or ideas with other people", "A good manager communicates clearly with the team."],
      ["solve", "verb", "find an answer to a problem", "Can you help me solve this maths problem?"],
      ["CV", "noun", "a document that lists your education, skills and work experience", "Keep your CV short: one or two pages is enough."],
    ],
    vn: "Nói \"apply for a job\", không nói \"apply a job\". \"salary\" là lương tháng (thường cho công việc văn phòng), còn \"wage\" là tiền công trả theo giờ hoặc theo tuần.",
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "I'm going to [[apply for]] a summer job at the new shopping centre.",
          "Doctors usually earn a good [[salary]].",
          "Before you go to a [[job interview]], find out about the company.",
          "My cousin wants to study [[abroad]], maybe in Australia.",
          "Machines can't [[replace]] good teachers.",
          "Volunteering is a great way to [[gain]] experience.",
        ],
      },
    ],
  },

  grammar: {
    title: "Talking about the future: will, going to and the present continuous",
    notice:
      "Find these sentences in the text. Which one is a plan the person has decided on? Which one is a fixed arrangement with a time? Which one is a prediction? I'm going to apply for jobs in software testing. / I'm meeting the manager at ten o'clock. / Computers and robots will do more of the repetitive jobs.",
    rules: [
      ["going to + infinitive: plans and intentions", "In five years, I'm going to open my own small restaurant.", "Something you have already decided to do."],
      ["Present continuous: fixed arrangements", "she is moving to Japan next month", "A plan that is arranged with other people or booked: a meeting, a flight, an appointment. Usually with a time or date."],
      ["will + infinitive: predictions", "Those skills will be more important than ever.", "What you think or believe about the future. Often with I think, probably, definitely."],
      ["will / won't: decisions, offers and promises", "I won't tell you what it is, though.", "A decision you make at the moment of speaking, an offer (I'll help you) or a promise."],
      ["going to: a prediction from what you can see", "Look at those dark clouds. It's going to rain.", "Something we can see now tells us about the future."],
    ],
    signals: {
      head: ["will", "going to", "present continuous"],
      rows: [
        ["I think …, probably, definitely", "I've decided …, my plan is …", "tomorrow at 10, next Tuesday, on Friday"],
        ["predictions, offers, promises", "intentions", "arrangements (in a diary, with tickets)"],
      ],
    },
    vn: "Tiếng Việt dùng \"sẽ\" cho mọi tương lai, nên người học hay nói \"I will meet the manager tomorrow at ten\" cho một cuộc hẹn đã sắp xếp. Với lịch hẹn cụ thể, dùng hiện tại tiếp diễn (I'm meeting…). Với kế hoạch đã quyết định, dùng going to.",
    trap: [
      { wrong: "I will to apply for the job.", right: "I will apply for the job.", why: "After will, use the infinitive without to." },
      { wrong: "What do you do this weekend?", right: "What are you doing this weekend?", why: "To ask about arrangements, use the present continuous, not the present simple." },
      { wrong: "I think it will be rain tomorrow.", right: "I think it will rain tomorrow.", why: "rain is the verb here, so write will rain, without be." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the best answer.",
        items: [
          { q: "A: The phone's ringing. B: Don't worry, I ___ get it.", options: ["'ll", "'m going to"], answer: 0 },
          { q: "I've booked the tickets. We ___ to Harrogate on Friday morning.", options: ["will fly", "are flying"], answer: 1 },
          { q: "My sister has decided. She ___ study medicine.", options: ["is going to", "will to"], answer: 0 },
          { q: "In the future, I think more people ___ from home.", options: ["are working", "will work"], answer: 1 },
          { q: "Look at that dark sky! It ___ rain.", options: ["is going to", "rains"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the verb in the best future form",
        instruction: "Use will, going to or the present continuous with the verb in brackets.",
        items: [
          "I (meet) [[am meeting|'m meeting]] my careers adviser at 3 p.m. tomorrow. It's in my diary.",
          "I'm sure you (pass) [[will pass|'ll pass]] your driving test. You've practised a lot.",
          "We've saved some money. We (buy) [[are going to buy|'re going to buy]] a new laptop.",
          "A: This bag is really heavy. B: Wait, I (help) [[will help|'ll help]] you with it.",
          "My parents (not / come) [[aren't coming|are not coming|aren't going to come|are not going to come]] to the meeting tonight. They've already told the teacher.",
        ],
      },
      {
        kind: "open",
        title: "C. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "I will to call you after the interview.", answer: "I will call you after the interview." },
          { q: "What time do you meet the manager tomorrow?", answer: "What time are you meeting the manager tomorrow?" },
          { q: "She going to work in a bank.", answer: "She is going to work in a bank." },
          { q: "I think it will be rain this afternoon.", answer: "I think it will rain this afternoon." },
        ],
      },
    ],
  },

  listening: {
    title: "At the careers fair: a trainee programme",
    context: "You will hear a talk at a careers fair. Helen Clarke, a training manager for a hotel group, talks about jobs for young people. A student asks some questions.",
    speakers: {
      "Ms Clarke": "female, British, hotel training manager, clear and friendly",
      Student: "male, university student, polite",
    },
    script: [
      ["Ms Clarke", "Good afternoon, everyone, and thanks for coming to our stand. My name's Helen Clarke, and I'm the training manager at Seaview Hotels. We've got four hotels in England at the moment, and we're opening a fifth one in Whitby next year. So we're going to need a lot of new staff!"],
      ["Ms Clarke", "Today I'd like to tell you about our trainee programme. It lasts eighteen months, and you'll work in three different departments: the front desk, the kitchen and events. That way, you'll find out what you really enjoy."],
      ["Ms Clarke", "Now, what are we looking for? You don't need a degree in hotel management. Honestly, we care more about people. We want trainees who are friendly, who can work in a team and who stay calm under pressure. And of course, you'll need good English, because most of our guests are international."],
      ["Student", "Excuse me, sorry. Is the programme paid?"],
      ["Ms Clarke", "Yes, it is. Trainees earn a monthly salary, and we also provide free meals during your shifts. After the programme, most trainees stay with us as full-time staff."],
      ["Student", "And how do we apply?"],
      ["Ms Clarke", "Good question. First, send us your CV and a short letter. The deadline is the thirtieth of April, so you've got about six weeks. Then we'll invite some of you to an interview in May. The interviews are in English, so start practising now!"],
      ["Student", "Will there be a test?"],
      ["Ms Clarke", "Not a written one. But in the interview, we'll ask you to solve a problem, for example, what you'd do if a guest is unhappy with their room. We just want to see how you think."],
      ["Ms Clarke", "Right. I'm giving another talk at four o'clock in Hall B, about jobs in our kitchens. And if you have more questions, I'll be at this stand all afternoon. Please take a leaflet. It's got all the details. Thanks for listening, and good luck!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "B1 Preliminary Listening Part 4: Multiple choice",
        instruction: "For each question, choose the correct answer.",
        items: [
          { q: "Who is Helen Clarke?", options: ["a university teacher", "a hotel training manager", "a hotel guest"], answer: 1 },
          { q: "Why will Seaview Hotels need a lot of new staff?", options: ["Many workers are leaving.", "The company is opening a new hotel.", "The hotels are getting more guests in winter."], answer: 1 },
          { q: "What does the hotel group care about most?", options: ["a degree in hotel management", "experience in other hotels", "personal qualities, such as being friendly and calm"], answer: 2 },
          { q: "Why do trainees need good English?", options: ["Most guests come from other countries.", "The training is in London.", "They have to write reports."], answer: 0 },
          { q: "What will happen in the interview?", options: ["Candidates will solve a problem.", "Candidates will take a written test.", "Candidates will cook a meal."], answer: 0 },
          { q: "What will Helen Clarke talk about at four o'clock?", options: ["how to write a CV", "jobs in the hotel kitchens", "the new hotel"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B1 Preliminary Listening Part 3: Gap fill",
        instruction: "For each question, write the correct answer in the gap. Write one or two words or a number or a date or a time.",
        items: [
          "New hotel next year: in [[Whitby]]",
          "Trainee programme: lasts [[18|eighteen]] months",
          "Three departments: front desk, kitchen and [[events]]",
          "Trainees get a monthly salary and free [[meals]]",
          "Deadline for applications: [[30|30th|thirtieth]] April",
          "Next talk: 4 o'clock in Hall [[B]]",
        ],
      },
    ],
  },

  pron: {
    title: "Contracted will ('ll) and won't",
    explain: [
      "In speech, will is usually short after a pronoun: I'll /aɪl/, you'll /jʊəl/, he'll /hiːl/, she'll /ʃiːl/, we'll /wiːl/, they'll /ðeɪl/, it'll /ˈɪtl/.",
      "The 'll is short, but you must say it. Without it, I'll help you becomes I help you, which has a different meaning.",
      "The negative won't is /wəʊnt/. Do not confuse it with want /wɒnt/: I won't go (I will not go) ≠ I want to go.",
    ],
    drill: [
      "I'll call you tomorrow.",
      "You'll learn a lot there.",
      "She'll be a great nurse.",
      "We'll send you an email.",
      "It'll be more important than ever.",
      "They won't replace people.",
      "I want a good job, but I won't work every weekend.",
    ],
    vn: "Người Việt hay bỏ âm /l/ cuối, nên \"I'll go\" nghe thành \"I go\". Khi nói \"'ll\", hãy để đầu lưỡi chạm nhẹ vào lợi trên. Phân biệt \"won't\" /wəʊnt/ (giống \"âu\") với \"want\" /wɒnt/ (o ngắn).",
    practice: [
      {
        kind: "gaps",
        title: "Say it the short way",
        instruction: "Write the short form. Then say both sentences aloud.",
        items: [
          "I will phone you later. → [[I'll]] phone you later.",
          "She will be late. → [[She'll]] be late.",
          "It will be sunny tomorrow. → [[It'll]] be sunny tomorrow.",
          "They will not come. → They [[won't]] come.",
          "We will help you. → [[We'll]] help you.",
          "You will love it. → [[You'll]] love it.",
        ],
      },
    ],
  },

  speaking: {
    exam: "B1 Preliminary",
    part1: [
      "What's your name? Where do you live?",
      "What job would you like to do in the future?",
      "What are you going to do after you finish your studies?",
      "Is it better to work for a big company or a small one? Why?",
      "Have you ever had a part-time job?",
    ],
    pictures: [
      "A young chef in a white uniform is working in a busy restaurant kitchen. She is putting food on a plate carefully, and another cook is carrying a pan behind her.",
      "A young man in a shirt and tie is sitting at a table in an office, talking to two people. He has a folder of papers in front of him and looks a little nervous.",
    ],
    longTurn: {
      task: "Now, I'd like each of you to talk on your own about something. I'm going to give each of you a photograph and I'd like you to talk about it.",
      question: "Tell us what you can see in your photograph.",
      partner: "",
    },
    collab: {
      task: "A college is planning a careers day for its students. Here are some activities they could have.",
      question: "Talk together about how useful each activity would be for the students.",
      prompts: [
        "talks by people from different jobs",
        "practice job interviews",
        "help with writing a CV",
        "visits to local companies",
        "a meeting with a careers adviser",
      ],
      decide: "Which activity would be the most useful?",
    },
    model: {
      band: "B1 Preliminary: a strong answer (Grade A)",
      text: "In my photograph, I can see a young chef who is working in a restaurant kitchen. She's wearing a white uniform and a hat, and she's putting some food on a plate very carefully. It looks like a fish dish with vegetables.\n\nBehind her, there's another cook. He's carrying a big pan, so I think it's a busy time, maybe lunchtime or dinner time. The kitchen is very clean and modern.\n\nThe chef looks quite serious, because she's concentrating. I think it must be a difficult job, with long hours, but it's probably very creative too.",
    },
    part4: [
      "What do young people think about when they choose a career?",
      "Will robots and computers do most jobs in the future?",
      "Is it a good idea to stay in the same job for your whole life?",
      "Would you like to work in another country? Why?",
    ],
    phrases: ["She's wearing …", "It looks like …", "so I think …", "She looks …, because …", "It must be …", "It's probably …"],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · B1 Preliminary Part 1 (email)",
        task: 2,
        prompt: "Read this email from your English-speaking friend Jack and the notes you have made.\n\nFrom: Jack\n\nHi! I heard you've been offered two summer jobs. That's amazing! (1)\n\nWhat are the jobs? (2)\n\nWhich one are you going to choose? (3)\n\nWhat else are you doing this summer? (4)\n\nJack",
        notes: ["Yes, really happy!", "Describe both", "Say which and why", "Tell Jack"],
        instruction: "Write your email to Jack using all the notes.",
        target: "Write about 100 words.",
        plan: [
          {
            role: "Opening",
            idea: "Answer note 1",
            develop: ["Yes, I'm really happy about it!"],
          },
          {
            role: "Note 2",
            idea: "The two jobs, one sentence each",
            develop: ["The first one is at …", "The second one is …"],
          },
          {
            role: "Note 3",
            idea: "Your choice and reason",
            develop: ["I'm going to choose …, because …"],
          },
          {
            role: "Note 4 and close",
            idea: "Plans with going to / present continuous; sign off",
            develop: ["I'm starting on …", "Best,"],
          },
        ],
        model: "Hi Jack,\n\nYes, I'm really happy about it!\n\nThe first job is at a beach hotel in Brighton. I'd work at the front desk, and the salary is quite good, but the hours are long. The second one is at an English centre in my home town, helping the teachers with children's classes. The pay is lower, but I could live at home.\n\nIn the end, I'm going to choose the hotel, because I want to work in tourism after university.\n\nI'm starting on 1st July, and in August I'm going camping in Wales with my cousins.\n\nWhy don't you come and visit?\n\nBest,\nZoe",
        trap: "Use going to for decisions you have already made (I'm going to choose the hotel) and the present continuous for fixed arrangements (I'm starting on 1st July).",
      },
      {
        label: "Writing 2 · B1 Preliminary Part 2 (article)",
        task: 2,
        prompt: "You see this announcement in your college's English-language magazine.\n\nArticles wanted!\n\nMy dream job\n\nWhat job would you like to do in the future? Why? What will you need to do to get it?\n\nThe best articles will be published in the magazine.\n\nWrite your article.",
        target: "Write about 100 words.",
        plan: [
          {
            role: "Title",
            idea: "A short title",
            develop: ["Why I want to be a nurse"],
          },
          {
            role: "The job",
            idea: "What it is and why you want it",
            develop: ["I'd love to be … because …"],
          },
          {
            role: "How to get it",
            idea: "Plans with going to and will",
            develop: ["First, I'm going to …", "I'll need to …"],
          },
          {
            role: "End",
            idea: "A last thought for the reader",
            develop: ["What's your dream job?"],
          },
        ],
        model: "Why I want to be a nurse\n\nWhen I was twelve, my grandfather spent a month in hospital. The nurses there were kind, calm and always busy, and I decided that one day I would do the same job.\n\nTo become a nurse, I'm going to study biology and chemistry next year, and then I'll apply for a nursing degree. I'll also need to get some experience, so this summer I'm volunteering at a care home near my house.\n\nIt won't be easy, and the hours will be long. But I think helping people is the best job in the world. What's your dream job?",
      },
    ],
  },

  study: {
    grammar: [
      ["going to: a plan", "I'm going to apply for jobs in software testing", "something you have already decided"],
      ["present continuous: an arrangement", "I'm meeting the manager at ten o'clock", "a fixed plan with a time, often with other people"],
      ["will: a prediction", "Computers and robots will do more of the repetitive jobs", "what you think will happen"],
      ["won't: a negative prediction", "they won't replace people who can solve problems, work in a team and communicate well", "won't = will not"],
    ],
    vocab: [
      ["apply for", "ask formally for a job or a place"],
      ["gain experience", "learn skills by doing something"],
      ["salary", "money you get every month for your job"],
      ["abroad", "in or to another country"],
      ["repetitive", "doing the same thing again and again"],
    ],
    phrases: ["apply for a job", "a good career path", "have a job interview", "gain experience", "work for yourself", "solve problems", "work in a team", "send your CV"],
    sentences: ["Those skills will be more important than ever.", "I'm nervous, but I've prepared a lot.", "Choose something you enjoy, learn as much as you can, and be ready to change."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "I've decided. I'm [[going]] to study nursing.",
        "My uncle doesn't have a boss. He works for [[himself]].",
        "I think robots [[will]] do more jobs in the future.",
        "My interview is tomorrow. I'm [[meeting|seeing]] the manager at nine.",
        "She wants to [[apply]] for a job at the bank.",
        "Working in a café is a good way to gain [[experience]].",
      ],
    },
  ],

  vnTip: "Mở lịch của bạn và viết 3 câu về tuần tới: 1 cuộc hẹn (I'm meeting…), 1 kế hoạch (I'm going to…), 1 dự đoán (I think I'll…). Đọc to và nhớ nói rõ âm /l/ trong I'll.",
};
