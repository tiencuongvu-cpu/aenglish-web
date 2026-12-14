/** B1 Unit 5, "Work and careers". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B1_05: CourseUnit = {
  level: "B1",
  no: 5,
  code: "B1-05",
  title: "Work and careers",
  theme: "Work",
  topic: "work",
  ielts: "Writing Task 1: describing a bar chart",
  goals: [
    "read an article about young people's career plans and find specific information",
    "talk about the future with will, going to and the present continuous",
    "understand a talk at a careers fair and complete notes",
    "say the short form of will ('ll) and won't clearly",
    "talk about a job you would like to do for one to two minutes",
    "write an email comparing two jobs and a short report on a bar chart",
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
    lead: "Choosing a career is one of the biggest decisions in life. We spoke to three young people in Vietnam about their plans, and asked a careers adviser what work will look like in the future.",
    paras: [
      "Twenty years ago, many young Vietnamese people chose a job for life. They studied one subject, found a job in a big company or a government office, and stayed there until they retired. Today, the picture is very different. Young people change jobs more often, many of them work for themselves, and some jobs that are popular now did not exist when their parents were at school.",
      "Nguyễn Minh Anh, 21, is in her final year of a computer science degree in Đà Nẵng. She has already decided what she is going to do next. \"I'm going to apply for jobs in software testing,\" she says. \"It's a good career path, and companies always need people who can find problems before customers do.\" She has a job interview with a technology company next Tuesday. \"I'm meeting the manager at ten o'clock. I'm nervous, but I've prepared a lot.\"",
      "Trần Quang, 19, chose a different path. He didn't go to university. He left school at eighteen and is now training to be a chef in a hotel kitchen in Hội An. The hours are long and the pay is low, but he is gaining experience every day. \"In five years, I'm going to open my own small restaurant,\" he says. \"I've already got a name for it. I won't tell you what it is, though. It's a secret!\"",
      "For Phạm Thu Lan, 23, the next step is abroad. Lan is a nurse, and she is moving to Japan next month to work in a hospital in Osaka. She has studied Japanese for two years, and her flight is already booked. \"My salary will be much higher there, and I'll learn a lot about new equipment,\" she explains. \"But I'm definitely coming back one day. I want to use my skills here, at home.\"",
      "So what will work look like in the future? Careers adviser Mr Robert Lee, who has worked with students in Hà Nội for ten years, believes that some things will change quickly. \"Computers and robots will do more of the repetitive jobs,\" he says. \"But they won't replace people who can solve problems, work in a team and communicate well. Those skills will be more important than ever.\"",
      "His advice to students is simple: keep learning. \"Most people will probably have several different jobs in their working lives,\" he says. \"So don't worry if you don't know your perfect job yet. Choose something you enjoy, learn as much as you can, and be ready to change.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Check your understanding",
        instruction: "Choose the best answer.",
        items: [
          { q: "What is the main idea of paragraph A?", options: ["Young people now do the same jobs as their parents.", "Careers today are less fixed than in the past.", "Most young people want to work in a government office."], answer: 1 },
          { q: "What is happening next Tuesday?", options: ["Minh Anh has a job interview.", "Quang is opening his restaurant.", "Lan is flying to Japan."], answer: 0 },
          { q: "According to Mr Lee, which people will computers NOT replace?", options: ["people who do the same task again and again", "people who work in hotel kitchens", "people who can solve problems and communicate well"], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Minh Anh is studying in Đà Nẵng.", answer: "TRUE" },
          { q: "Quang went to university before he started training as a chef.", answer: "FALSE" },
          { q: "Quang has already chosen a name for his restaurant.", answer: "TRUE" },
          { q: "Lan's hospital is the largest hospital in Osaka.", answer: "NOT GIVEN" },
          { q: "Lan plans to stay in Japan for the rest of her life.", answer: "FALSE" },
        ],
      },
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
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
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "Minh Anh is going to apply for jobs in [[software testing]].",
          "Quang is training to be a chef in a [[hotel kitchen]] in Hội An.",
          "Lan has studied Japanese for [[two years|2 years]].",
          "Mr Lee has worked with students in Hà Nội for [[ten years|10 years]].",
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
      ["abroad", "adv", "in or to another country", "Many Vietnamese students study abroad every year."],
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
          { q: "I've booked the tickets. We ___ to Đà Lạt on Friday morning.", options: ["will fly", "are flying"], answer: 1 },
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
      Student: "male, Vietnamese, university student, polite",
    },
    script: [
      ["Ms Clarke", "Good afternoon, everyone, and thanks for coming to our stand. My name's Helen Clarke, and I'm the training manager at Lotus Bay Hotels. We've got four hotels in Vietnam at the moment, and we're opening a fifth one in Quy Nhơn next year. So we're going to need a lot of new staff!"],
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
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Who is Helen Clarke?", options: ["a university teacher", "a hotel training manager", "a hotel guest"], answer: 1 },
          { q: "What does the hotel group care about most?", options: ["a degree in hotel management", "experience in other hotels", "personal qualities, such as being friendly and calm"], answer: 2 },
          { q: "What will happen in the interview?", options: ["Candidates will solve a problem.", "Candidates will take a written test.", "Candidates will cook a meal."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Listen again. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "New hotel next year: in [[Quy Nhơn|Quy Nhon]]",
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
    part1: [
      "What job would you like to do in the future?",
      "What are you going to do after you finish your studies?",
      "Is it better to work for a big company or a small one?",
      "Have you ever had a part-time job?",
    ],
    card: {
      cue: "Describe a job you would like to do in the future.",
      points: ["what the job is", "what you are going to do to get it", "what skills you will need"],
      explain: "and explain why you would like to do this job.",
    },
    notes: ["architect: designs houses, offices, schools", "now: 2nd year, architecture", "plan: internship next summer (meeting manager next week); learn 3D software", "skills: drawing, maths, teamwork, listening to clients", "why: loved buildings since a child; better village schools"],
    model: {
      band: "around Band 6",
      text:
        "I'd like to talk about the job I want to do in the future, which is being an architect. An architect designs buildings, like houses, offices and schools.\n\nAt the moment I'm in my second year at university, and I'm studying architecture. I've already made a plan. Next summer, I'm going to do an internship at a small design company in Hà Nội. Actually, I'm meeting the manager next week to talk about it. I'm also going to learn some 3D design software, because almost every company uses it now.\n\nI think I'll need a lot of different skills. Of course, I need to be good at drawing and maths. But I'll also have to work in a team and listen carefully to clients, because they always have their own ideas.\n\nThe main reason I want this job is that I've loved buildings since I was a child. My grandparents live in a village in Thanh Hoá, and the school there is very old. One day, I'd like to design better schools for children in the countryside.",
    },
    part3: [
      "What do young people think about when they choose a career?",
      "Will robots and computers do most jobs in the future?",
      "Is it a good idea to stay in the same job for your whole life?",
    ],
    phrases: [
      "I'm going to …",
      "I'm … next week, so …",
      "I think I'll probably …",
      "In the future, I'd like to …",
      "The main reason is that …",
      "One skill I'll definitely need is …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · Email comparing two jobs",
        task: 2,
        prompt:
          "You have been offered two summer jobs: one at a beach hotel in Đà Nẵng and one at an English centre in your home town. Write an email to your friend Jack. In your email, describe the two jobs, say which one you are going to choose and why, and tell him your plans for the summer.",
        target: "100–150 words",
        plan: [
          { role: "Opening", idea: "Your news", develop: ["I've got some exciting news."] },
          { role: "The two jobs", idea: "One good point and one bad point for each", develop: ["The first one is …, However, …", "The second job is …, The pay is lower, but …"] },
          { role: "Your decision", idea: "Which one and why; your plans", develop: ["going to for your decision: I'm going to choose …", "present continuous for arrangements: I'm starting on …"] },
          { role: "Close", idea: "Invite Jack; sign off", develop: ["Why don't you come and visit?", "Best,"] },
        ],
        model:
          "Hi Jack,\n\nI've got some exciting news. I've had two offers of summer jobs, and I have to decide by Friday!\n\nThe first one is at a beach hotel in Đà Nẵng. I'd work at the front desk, so I'd practise my English every day, and the salary is quite good. However, the hours are long, and I'd have to live away from home.\n\nThe second job is at an English centre in my home town. I'd help the teachers with children's classes. The pay is lower, but I could live with my family.\n\nIn the end, I'm going to choose the hotel. I want to work in tourism after university, so it'll be great experience. I'm starting on 1st July, and I'm flying to Đà Nẵng the day before.\n\nWhy don't you come and visit?\n\nBest,\nVy",
        trap: "Use going to for a decision you have already made (I'm going to choose the hotel) and the present continuous for something booked (I'm flying on 30th June). Do not write \"I will start on 1st July\" for a fixed arrangement.",
      },
      {
        label: "Writing 2 · IELTS Task 1 (short version): bar chart",
        task: 1,
        prompt:
          "The bar chart shows what final-year students at a university in Hà Nội planned to do after graduation, in 2015 and 2025 (practice data; the table gives the figures shown in the chart). Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
        table: {
          caption: "Plans after graduation, final-year students (% of students)",
          head: ["Plan", "2015", "2025"],
          rows: [
            ["Work for a large company", "45", "30"],
            ["Work for a small company", "20", "25"],
            ["Work for themselves", "5", "20"],
            ["Further study", "15", "10"],
            ["Work abroad", "10", "12"],
            ["Not decided", "5", "3"],
          ],
        },
        target: "120–150 words at B1 (the real test asks for at least 150 words)",
        plan: [
          { role: "Intro", idea: "Say what the chart shows, in your own words", develop: ["shows → what final-year students … planned to do after graduation"] },
          { role: "Overview", idea: "The two main features", develop: ["large company: most popular in both years, but fell", "work for themselves: the biggest rise"] },
          { role: "Body 1", idea: "What fell", develop: ["large company 45 → 30, further study 15 → 10", "not decided 5 → 3"] },
          { role: "Body 2", idea: "What rose", develop: ["work for themselves 5 → 20", "small company 20 → 25, abroad 10 → 12"] },
        ],
        model:
          "The bar chart shows what final-year students at a university in Hà Nội planned to do after graduation in 2015 and 2025.\n\nOverall, working for a large company was the most popular plan in both years, but it became much less popular. The biggest increase was in the number of students who wanted to work for themselves.\n\nIn 2015, 45% of students planned to join a large company, but this figure fell to 30% in 2025. Further study also became less popular, dropping from 15% to 10%, and the share of students who had not decided fell slightly, from 5% to 3%.\n\nBy contrast, the percentage of students who wanted to work for themselves rose sharply, from only 5% to 20%. Small companies became a little more popular, rising from 20% to 25%, and working abroad went up slightly, from 10% to 12%.",
        trap: "The chart is about 2015 and 2025, which are finished times, so use the past simple (fell, rose, planned). Do not use will or going to to describe the data: \"students will work for themselves\" changes the meaning.",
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
