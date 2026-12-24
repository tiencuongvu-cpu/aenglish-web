/** Academic IELTS Band 5–7, Unit 4, "Jobs in a changing world". Original material. The survey, the companies, the people, the province and all data are invented. */
import type { CourseUnit } from "../types";

export const I5_04: CourseUnit = {
  level: "I5",
  no: 4,
  code: "I5-04",
  title: "Jobs in a changing world",
  theme: "Work",
  topic: "work",
  ielts: "Reading multiple choice · Listening Part 3 · Task 1 line graph with a forecast · Speaking Part 3",
  goals: [
    "answer multiple-choice questions by checking every option against the passage",
    "make predictions with will, be likely to, be set to and be expected to",
    "follow a Listening Part 3 discussion between a tutor and two students",
    "stress the key words in a sentence so that long answers are easy to follow",
    "give longer Part 3 answers about jobs and the future, with reasons and examples",
    "write a Task 1 report on a line graph with a forecast and a Task 2 essay on automation",
  ],

  warmup: {
    intro: "Work in small groups. Think about the jobs that people in your family do or did.",
    questions: [
      "Which jobs did your grandparents do? Do those jobs still exist?",
      "Name one job that did not exist when you were born.",
      "Which job would you never want a robot to do? Why?",
    ],
  },

  reading: {
    title: "Ready for jobs that don't exist yet?",
    lead: "Machines are taking over routine tasks in factories and offices across Vietnam. A new survey of employers suggests that most jobs will change rather than disappear, but workers will need new skills to keep up.",
    paras: [
      "When Trần Văn Bảo joined a car parts factory in Hải Dương in 2009, his job was to check every finished part by hand. He measured each one with a metal tool, wrote the results on a sheet of paper and gave the sheet to his supervisor at the end of the day. Today, a camera checks the same parts in less than a second, and a computer records every result automatically. Bảo has not lost his job, but it is completely different. He now supervises six machines, fixes problems when they stop and trains new staff to do the same. \"I never expected to work with computers,\" he says. \"But I'm glad I learned. Most of the people who refused to retrain have left.\"",
      "Stories like Bảo's are becoming common. A survey of 400 employers in northern Vietnam, carried out by an independent employment research group, found that six out of ten expect the skills they need to change significantly within the next five years. Demand is set to grow fastest in four sectors: information technology, healthcare, renewable energy and logistics, the business of storing and moving goods. Healthcare is likely to face a shortage of nurses and carers in particular, as the population ages. At the other end of the scale, jobs that consist mainly of routine tasks, such as data entry, some kinds of factory work and checkout work in supermarkets, are expected to decline.",
      "However, the researchers warn against the popular idea that robots will simply replace people. In most of the companies they studied, automation removed some tasks from a job rather than the whole job. Accountants are a good example. Software now does many of the calculations that used to fill their days, but the firms in the survey still plan to hire more accountants, not fewer. What has changed is how accountants spend their time: explaining figures to clients, spotting risks and giving advice. \"Most jobs will change rather than disappear,\" says the survey's lead author, Dr Hoàng Bích Ngọc. \"The danger is not that your job vanishes overnight, but that it slowly moves away from you if you stop learning.\"",
      "When employers were asked which skills were hardest to find, the answers were surprising. Technical knowledge came fourth. The top three were communication, solving problems and the ability to adapt to change, often called soft skills. English was mentioned by more than half of the companies, especially those that work with foreign partners. \"We can teach someone to use our software in two weeks,\" one human resources manager told the researchers. \"Teaching them to work well in a team, or to explain a problem clearly to a customer, takes far longer. And in the end, those are the skills that decide who gets a promotion.\"",
      "The changes are unlikely to affect everyone equally. Workers over forty-five and those without a formal qualification are the most at risk, because they often have fewer chances to retrain. Only a quarter of the companies in the survey offered regular training to their whole workforce, and most of that training went to managers. The researchers argue that this needs to change, and that employers and the government should share the cost. Several provinces have announced plans to open training centres for factory workers, and the first of these is set to open next year.",
      "For young people, the message is different but just as important. Today's graduates are likely to change careers several times during their working lives, so a degree is a starting point rather than a guarantee. Students who combine their main subject with practical experience, such as internships or volunteer work, tend to find jobs faster. Many of the employers in the survey also said that they valued candidates who could show that they were adaptable, for example by learning a new skill on their own.",
      "Of course, forecasts about work are often wrong. Twenty years ago, few people predicted that thousands of young Vietnamese would earn a living by making online videos or delivering food ordered through apps. The jobs of 2040 may be just as hard to imagine. That is perhaps the strongest argument for the researchers' main recommendation: rather than training for one particular job, workers of every age should learn how to keep learning. As Bảo puts it, \"The machines will keep changing. The question is whether we'll change with them.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction:
          "Choose the correct letter, A, B or C. First find the part of the passage the question is about. Then check every option: wrong options often repeat words from the passage but change the meaning. The right option usually uses different words.",
        items: [
          { q: "What does the writer say about Bảo's job?", options: ["It has been taken over by a camera and a computer.", "It now involves different tasks from the ones he started with.", "It is less well paid than it used to be."], answer: 1 },
          { q: "According to the survey, more nurses and carers will be needed because", options: ["there will be more older people", "many nurses are moving abroad", "hospitals are being automated"], answer: 0 },
          { q: "What point does the writer make with the example of accountants?", options: ["Software has caused many accountants to lose their jobs.", "Accountants need to learn how to use new software.", "Automation can change a job without removing it."], answer: 2 },
          { q: "What did the human resources manager say?", options: ["Soft skills take longer to teach than technical skills.", "Technical skills are the most important for new staff.", "Most new staff already have good communication skills."], answer: 0 },
          { q: "Why does the writer mention online videos and food delivery?", options: ["to show that many new jobs are badly paid", "to show that future jobs are hard to predict", "to show that young people prefer flexible work"], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction: "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Most of the companies in the survey trained all of their staff regularly.", answer: "FALSE" },
          { q: "Workers over forty-five face a greater risk from the changes than many other workers.", answer: "TRUE" },
          { q: "The first of the new training centres will open in Hải Dương.", answer: "NOT GIVEN" },
          { q: "Students with practical experience generally find work more quickly.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary. Choose ONE WORD ONLY from the passage for each answer.",
        items: [
          "The skills that employers found hardest to find included the ability to [[adapt]] to change.",
          "Technical knowledge came [[fourth]] in the list of hard-to-find skills.",
          "More than half of the companies mentioned [[English]], especially those with foreign partners.",
          "The researchers' main recommendation is that workers should learn how to keep [[learning]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["automation", "noun", "the use of machines and computers to do work that people used to do", "Automation has reduced the number of workers on the production line."],
      ["routine", "adj", "done regularly in the same way; not new or interesting", "Software can now do most routine office tasks."],
      ["sector", "noun", "one part of a country's economy, such as healthcare or tourism", "The tourism sector employs thousands of young people in Đà Nẵng."],
      ["demand (for)", "noun", "the need or wish of people to have or buy something", "There is a growing demand for engineers who speak English."],
      ["decline", "verb", "become smaller in number or less important", "The number of people working on farms has declined steadily."],
      ["shortage", "noun", "a situation in which there is not enough of something", "Many rural hospitals have a shortage of doctors."],
      ["workforce", "noun", "all the people who work for a company or in a country", "Women make up half of the company's workforce."],
      ["qualification", "noun", "an exam you have passed or a course you have finished, which shows your skills", "You need a teaching qualification to work at a state school."],
      ["retrain", "verb", "learn new skills so that you can do a different job", "After the factory closed, she retrained as a computer technician."],
      ["soft skills", "noun", "personal skills such as communication, teamwork and solving problems", "Employers often value soft skills as much as technical knowledge."],
      ["adaptable", "adj", "able to change your behaviour or ideas to deal with new situations", "Small companies need adaptable staff who can do many different jobs."],
      ["supervise", "verb", "watch a person or an activity to make sure it is done correctly", "Two engineers supervise the night shift."],
      ["career", "noun", "the series of jobs that a person does during their working life", "He started his career as a waiter and now owns three restaurants."],
      ["promotion", "noun", "a move to a more important job in the same company", "She got a promotion after only two years."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Many older workers will need to [[retrain]] if their jobs are automated.",
          "There is a serious [[shortage]] of nurses in many countries.",
          "The number of supermarket checkout jobs is expected to [[decline]].",
          "Employers want staff who are [[adaptable]] and can learn quickly.",
          "Teamwork and communication are examples of [[soft skills]].",
          "She has had a long [[career]] in banking.",
          "A machine now does the [[routine]] checks, so workers can focus on problems.",
          "Healthcare is one of the fastest-growing [[sectors]] of the economy.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "There is high ___ for IT specialists in Hà Nội.", options: ["demand", "request", "need of"], answer: 0 },
          { q: "He was ___ to manager after three years.", options: ["promotion", "promoted", "promoting"], answer: 1 },
          { q: "The company wants to ___ its workforce in new technology.", options: ["learn", "study", "train"], answer: 2 },
          { q: "Being able to adapt is important; employers value ___.", options: ["adaptable", "adaptability", "adapt"], answer: 1 },
          { q: "Automation is likely to ___ some jobs, but it will create others.", options: ["replace", "exchange", "return"], answer: 0 },
        ],
      },
    ],
  },

  grammar: {
    title: "Future forms and predictions",
    notice:
      "Find these phrases in the passage. Which one is the most certain? Which ones are less certain? Which one sounds like a plan that has already been made? Most jobs will change rather than disappear / is likely to face a shortage / is set to open next year / are expected to decline / may be just as hard to imagine",
    rules: [
      ["will / won't + verb", "The machines will keep changing.", "A prediction you feel sure about, or a general fact about the future. Add probably for less certainty: will probably grow; probably won't grow."],
      ["be likely / unlikely to + verb", "Today's graduates are likely to change careers several times during their working lives", "A probable prediction. Very useful in Task 2 and Part 3, because it sounds careful, not too certain."],
      ["be set to + verb", "the first of these is set to open next year", "Something that is planned or very likely to happen soon. Common in news and in Task 1 forecasts."],
      ["be expected / predicted / forecast to + verb", "jobs that consist mainly of routine tasks are expected to decline", "A forecast made by experts. The best choice for Task 1 graphs with future figures: is predicted to rise to …"],
      ["may / might / could + verb", "The jobs of 2040 may be just as hard to imagine.", "Something possible but uncertain. could is common for possible problems in Task 2: whole communities could suffer."],
    ],
    signals: {
      head: ["How sure?", "Useful forms"],
      rows: [
        ["almost certain", "will, is set to, will certainly"],
        ["probable", "is likely to, will probably, is expected to"],
        ["possible", "may, might, could"],
        ["improbable", "is unlikely to, probably won't"],
      ],
    },
    vn: "Tiếng Việt chỉ có \"sẽ\", nên người học hay dùng will cho mọi dự đoán và viết \"will can\" hoặc \"is likely increase\". Trong Task 1, với số liệu dự báo, hãy dùng \"is expected to / is predicted to + động từ\". Nhớ: will be able to (không phải will can), và likely luôn đi với to.",
    trap: [
      { wrong: "In the future, people will can work from home every day.", right: "In the future, people will be able to work from home every day.", why: "Two modal verbs cannot go together. After will, use be able to instead of can." },
      { wrong: "The number of IT jobs is likely increase by 2035.", right: "The number of IT jobs is likely to increase by 2035.", why: "be likely, be set and be expected all need to + verb." },
      { wrong: "Robots probably will replace many factory workers.", right: "Robots will probably replace many factory workers.", why: "probably goes after will in positive sentences but before won't in negative ones: they probably won't replace nurses." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best form",
        instruction: "Choose the best answer.",
        items: [
          { q: "According to the forecast, the number of nurses ___ by 2030.", options: ["is expected to rise", "is rising", "rises"], answer: 0 },
          { q: "The new training centre ___ open next March; the date has been announced.", options: ["might", "is set to", "is unlikely to"], answer: 1 },
          { q: "I think robots ___ replace teachers. Children need people.", options: ["probably won't", "won't probably", "will probably not to"], answer: 0 },
          { q: "Older workers ___ find it harder to retrain.", options: ["are likely", "likely to", "are likely to"], answer: 2 },
          { q: "In ten years, most people ___ work from home some of the time.", options: ["will can", "will be able to", "can will"], answer: 1 },
          { q: "Nobody knows exactly; some new jobs ___ appear that we can't imagine today.", options: ["are set to", "will certainly", "may"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Make predictions",
        instruction: "Complete each sentence with one word.",
        items: [
          "Demand for nurses is [[set|likely|expected]] to grow fastest of all.",
          "Checkout jobs are [[expected|likely|set|predicted|forecast]] to decline as more people pay by phone.",
          "I don't think machines [[will]] ever replace carers completely.",
          "The changes are [[unlikely]] to affect everyone equally: older workers will feel them most.",
          "Without training, some workers [[could|may|might]] lose their jobs.",
          "Employment in IT is forecast [[to]] more than double by 2035.",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from students' Task 1 reports and Part 3 answers. Each has one mistake with a future form. Write the correct sentence.",
        items: [
          { q: "The number of factory workers is predicted fall to 120,000 in 2035.", answer: "The number of factory workers is predicted to fall to 120,000 in 2035." },
          { q: "I think in the future robots will can do most jobs in factories.", answer: "I think in the future robots will be able to do most jobs in factories." },
          { q: "Healthcare jobs are likely growing in the next ten years.", answer: "Healthcare jobs are likely to grow in the next ten years." },
          { q: "In 2030, IT will overtaken manufacturing.", answer: "In 2030, IT will overtake manufacturing. (or: By 2030, IT will have overtaken manufacturing.)" },
          { q: "Robots probably will not replace nurses.", answer: "Robots probably won't (will probably not) replace nurses." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 3: planning a presentation on future jobs",
    context: "You will hear two students, Ashley and Tom, talking to their tutor, Dr Morgan, about a presentation they are preparing on how automation will affect jobs.",
    speakers: {
      "Dr Morgan": "female, British, university tutor, calm and encouraging",
      Ashley: "female, American accent, international student",
      Tom: "male, Australian, university student",
    },
    script: [
      ["Dr Morgan", "So, Ashley, Tom, you're presenting next week on how automation will affect jobs. How's the planning going?"],
      ["Ashley", "Quite well, I think. We've decided to focus on three industries rather than trying to cover everything."],
      ["Tom", "Yeah, at first we wanted to look at the whole economy, but there was far too much material. So we've chosen banking, logistics and nursing."],
      ["Dr Morgan", "Good choice. Why those three?"],
      ["Ashley", "Mainly because they're changing in very different ways. In banking, a lot of routine jobs are likely to disappear. Bank tellers, for example, are set to decline quite sharply, because most people already do their banking on their phones."],
      ["Tom", "But it's not all bad news in banking. The number of people working in cyber security is expected to grow, so some jobs are moving rather than vanishing."],
      ["Dr Morgan", "And logistics?"],
      ["Tom", "That's the interesting one. You'd expect warehouses to be full of robots by now, and some are. But the companies we read about are still hiring. The jobs are just changing. Instead of carrying boxes, people are supervising machines and planning deliveries."],
      ["Ashley", "So we'd put logistics in the changing, not disappearing group."],
      ["Dr Morgan", "And nursing?"],
      ["Ashley", "Nursing is set to grow, probably more than any other job we looked at. Populations are ageing in most countries, including the UK, so there'll be a shortage of nurses for years. Machines might help with the paperwork, but they won't replace the person at the bedside."],
      ["Tom", "We also looked at teachers, actually, but the research was very mixed, so we decided to leave them out."],
      ["Dr Morgan", "That's probably wise. You could mention them briefly at the end as an area where the experts really don't agree."],
      ["Dr Morgan", "That all sounds sensible. Now, where's your data coming from?"],
      ["Tom", "We were going to use a big international report, but it's six years old, so it's a bit out of date. Ashley found a recent survey of employers, so we're using that instead."],
      ["Dr Morgan", "Good. Always check the date. And how are you going to present the figures?"],
      ["Ashley", "We thought about a table, but tables are hard to read on a slide. So we're going to use a line graph, with the forecast shown as a dotted line."],
      ["Dr Morgan", "Excellent. One thing I'd add: don't present the forecasts as if they're certain. Use language like is likely to or is expected to, and tell the audience where each prediction comes from."],
      ["Tom", "That's a good point. I think I was saying will for everything."],
      ["Dr Morgan", "It's an easy habit to fall into. Even the newspapers do it. A forecast is only as good as the assumptions behind it, so it's worth saying what those are, too."],
      ["Dr Morgan", "Most people do. How are you dividing the work?"],
      ["Tom", "Ashley's doing the introduction and nursing, and I'm doing banking and logistics. And we'll both answer questions at the end."],
      ["Dr Morgan", "I'd suggest that one of you takes the conclusion as well, so it doesn't feel like two separate talks."],
      ["Ashley", "I could do it, if that's OK with Tom."],
      ["Tom", "Fine by me. She's a much better speaker than I am, honestly."],
      ["Dr Morgan", "Then practise the handover as well. The moment when one speaker passes to the other is where a lot of presentations lose their rhythm."],
      ["Dr Morgan", "Good. And finally, how long is it at the moment?"],
      ["Ashley", "When we practised yesterday, it took twenty-five minutes."],
      ["Dr Morgan", "That's too long. You've got fifteen minutes, plus five for questions."],
      ["Tom", "Right. Then we'll cut some of the logistics examples. That section's the longest."],
      ["Ashley", "We could also speak a bit faster. We were quite slow yesterday."],
      ["Dr Morgan", "I wouldn't do that. Speaking faster just makes it harder for the audience to follow. Cutting material is always the better choice. Nobody in the audience will miss an example they never heard."],
      ["Dr Morgan", "Sounds like a plan. I'm looking forward to it."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Matching",
        instruction: "What do the students say about each kind of job? Choose A (likely to decline), B (likely to grow) or C (changing rather than disappearing).",
        items: [
          { q: "bank tellers", options: ["likely to decline", "likely to grow", "changing rather than disappearing"], answer: 0 },
          { q: "cyber security staff", options: ["likely to decline", "likely to grow", "changing rather than disappearing"], answer: 1 },
          { q: "warehouse and logistics workers", options: ["likely to decline", "likely to grow", "changing rather than disappearing"], answer: 2 },
          { q: "nurses", options: ["likely to decline", "likely to grow", "changing rather than disappearing"], answer: 1 },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Multiple choice",
        instruction:
          "Choose the correct letter, A, B or C. In Part 3, the speakers often mention all three options, so listen for the final decision, not the first idea (at first we wanted…, we were going to…, instead).",
        items: [
                    { q: "Where will most of their data come from?", options: ["a recent survey of employers", "a large international report", "interviews with bank staff"], answer: 0 },
          { q: "How will they show the figures?", options: ["in a table", "in a bar chart", "in a line graph"], answer: 2 },
          { q: "What does the tutor advise about forecasts?", options: ["Avoid giving exact numbers.", "Show that they are not certain.", "Use only forecasts from governments."], answer: 1 },
          { q: "Who will answer questions from the audience?", options: ["Ashley", "Tom", "both students"], answer: 2 },
          { q: "Who will give the conclusion?", options: ["Ashley", "Tom", "both students"], answer: 0 },
          { q: "How will the students make the presentation shorter?", options: ["by removing the banking section", "by answering fewer questions", "by cutting some logistics examples"], answer: 2 },
        ],
      },
    ],
    pause: 13,
  },

  pron: {
    title: "Sentence stress on key words",
    explain: [
      "In English, we stress the words that carry the meaning: nouns, main verbs, adjectives, adverbs, numbers and negatives (won't, can't, never). Small grammar words such as to, the, a, of, be and will are usually weak and quick.",
      "In a forecast, the key words are usually the subject, the direction, the number and the time: NURSing is SET to GROW by THIRty per CENT by 2030.",
      "In Part 3, stress the words that show your opinion or a contrast: I DON'T think robots will REPLACE nurses, but they'll CHANGE the job. Clear stress makes a long answer much easier to follow, which helps your Fluency and Coherence score too.",
    ],
    drill: [
      "MOST JOBS will CHANGE rather than disapPEAR.",
      "DEmand is SET to GROW in HEALTHcare.",
      "CHECKout JOBS are exPECTed to deCLINE.",
      "OLDer WORKers are the MOST at RISK.",
      "We can TEACH the SOFTware in TWO WEEKS.",
      "I DON'T think ROBots will rePLACE NURses.",
      "It's NOT the JOB that disapPEARS, it's the TASKS.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Which word carries the main stress?",
        instruction: "Read each sentence aloud. Choose the word that should carry the strongest stress.",
        items: [
          { q: "A: Will robots replace teachers? B: I don't think they will.", options: ["I", "don't", "they"], answer: 1 },
          { q: "The number of IT jobs is expected to double.", options: ["is", "to", "double"], answer: 2 },
          { q: "A: Is nursing likely to decline? B: No, it's likely to grow.", options: ["it's", "likely", "grow"], answer: 2 },
          { q: "Most of the training went to managers, not to factory workers.", options: ["managers", "the", "went"], answer: 0 },
          { q: "A: So technical skills were the hardest to find? B: No, soft skills were.", options: ["soft", "skills", "were"], answer: 0 },
          { q: "The centre is set to open next year.", options: ["The", "is", "year"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you work or are you a student?",
      "What do you like most about your job or your studies?",
      "Have you ever had a part-time job? What was it like?",
      "Would you like to work in an office in the future? Why or why not?",
    ],
    card: {
      cue: "Describe a job you would like to do in the future.",
      points: ["what the job is", "what skills it needs", "how you are going to prepare for it"],
      explain:
        "and explain why you would like to do it. In your minute, note the job, two skills and one concrete step you are going to take. This unit's main focus is Part 3: there, give a direct answer, explain it, add an example, and if you can, say what is likely to happen in the future (is likely to, will probably, could).",
    },
    notes: [
      "environmental engineer: solar and wind projects, central Vietnam",
      "skills: maths, technical drawing, English, teamwork",
      "now: second-year engineering; IELTS 6.5 → master's abroad",
      "summer internship at a solar company in Ninh Thuận",
      "useful for the country + grandparents' farm affected by drought",
    ],
    model: {
      band: "around Band 7",
      text:
        "The job I'd like to do in the future is environmental engineer, and more specifically, I'd love to work on solar and wind power projects in central Vietnam.\n\nIt's quite a technical job. You need to be good at maths and physics, of course, and you have to be able to read and produce technical drawings. But from what I've read, the soft skills are just as important, because engineers work in big teams, often with foreign partners, so communication and English are essential.\n\nAt the moment I'm in the second year of an engineering degree, so I've already got some of the basic knowledge. My plan is to get 6.5 in IELTS by next summer, and then I'm going to apply for a master's course abroad, probably in Australia or the Netherlands, because they're very strong in renewable energy. I've also applied for a summer internship at a solar company in Ninh Thuận. I haven't heard back yet, but I'm keeping my fingers crossed.\n\nAs for why I want to do it, there are two main reasons. Firstly, demand for engineers in this field is likely to grow a lot, because the government wants much more clean energy over the next twenty years, so I think it'll be a secure career. But the more personal reason is my grandparents' farm. In the last few years, the droughts there have got worse, and I've seen how hard it is for them. So I'd really like to do something that will help to slow down climate change, even in a small way.",
    },
    part3: [
      "Which jobs do you think will disappear in the next twenty years? Why?",
      "Is it better to stay in one job for a long time or to change jobs often?",
      "Should schools teach practical skills for work or focus on academic subjects?",
      "How is technology likely to change the way people work in offices?",
    ],
    phrases: [
      "I'd say that … is likely to …, mainly because …",
      "Take … for example.",
      "In the long run, I think …",
      "It depends on the kind of job. For instance, …",
      "That's probably true for …, but not for …",
      "I don't think … will ever completely replace …",
      "What's more likely, in my view, is that …",
      "So overall, I'd expect …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 1 · Line graph with a forecast",
        task: 1,
        prompt:
          "The graph below shows the number of people employed in three sectors in a Vietnamese province between 2010 and 2025, with forecasts for 2030 and 2035 (practice data; the figures are given in the table). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Number of people employed (thousands)",
          head: ["Sector", "2010", "2015", "2020", "2025", "2030 (forecast)", "2035 (forecast)"],
          rows: [
            ["Manufacturing", "120", "145", "160", "152", "138", "120"],
            ["Information technology", "8", "15", "30", "48", "75", "110"],
            ["Healthcare", "25", "30", "38", "46", "56", "68"],
          ],
        },
        target: "170–190 words",
        plan: [
          { role: "Intro", idea: "Paraphrase: three sectors, 2010–2025, forecasts to 2035", develop: ["shows → how many people worked in", "say clearly that part of the data is a forecast"] },
          { role: "Overview", idea: "Manufacturing largest throughout but falling since 2020; IT and healthcare rising, IT fastest", develop: ["no figures in the overview"] },
          { role: "Body 1", idea: "Manufacturing", develop: ["120 → peak 160 (2020) → 152 (2025)", "forecast: 120 by 2035, same as 2010"] },
          { role: "Body 2", idea: "IT and healthcare", develop: ["IT 8 → 48, overtook healthcare between 2020 and 2025; forecast 110", "healthcare 46 → 68 (forecast)"] },
        ],
        model:
          "The line graph shows how many people worked in manufacturing, information technology (IT) and healthcare in a Vietnamese province from 2010 to 2025, and how these numbers are expected to change by 2035.\n\nOverall, manufacturing employed by far the most people throughout the period, but its workforce has been falling since 2020 and is predicted to continue declining. By contrast, employment in IT and healthcare has risen steadily, and IT is set to grow the fastest of all.\n\nIn 2010, 120,000 people worked in manufacturing. This figure increased to a peak of 160,000 in 2020, before falling to 152,000 in 2025. It is expected to drop further, to 120,000 by 2035, which would be the same level as in 2010.\n\nIT started from a very low base of just 8,000 workers in 2010, but it overtook healthcare between 2020 and 2025, reaching 48,000. It is forecast to more than double over the next ten years, to 110,000. Healthcare is also likely to keep growing, although more slowly, from 46,000 in 2025 to 68,000 in 2035.",
        trap: "Change your tenses with the time. Use the past simple for finished years (increased, reached), and future forms for the forecast (is expected to drop, is forecast to double, is likely to). Never describe 2030 and 2035 as if they have already happened, and say in the introduction that part of the data is a prediction.",
      },
      {
        label: "Writing Task 2 · Positive or negative development",
        task: 2,
        prompt:
          "In the future, machines and computers are likely to do many of the jobs that people do today. Is this a positive or a negative development? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–290 words",
        plan: [
          { role: "Intro", idea: "Paraphrase; position: largely positive, if workers can retrain", develop: ["give the position in the first paragraph"] },
          { role: "Body 1", idea: "Why it is positive", develop: ["machines take dangerous, repetitive work", "people move to tasks that need judgement and care"] },
          { role: "Body 2 + conclusion", idea: "The risk and how to manage it", develop: ["older and less qualified workers could suffer", "retraining paid by governments and employers", "restate: positive if no group is left behind"] },
        ],
        model:
          "Many experts predict that, in the coming decades, machines and computer programs will take over a large number of jobs that are currently done by people. In my view, this is largely a positive development, provided that workers are given the chance to learn new skills.\n\nThe main benefit of automation is that it removes work that is dangerous, dirty or extremely repetitive. Machines can lift heavy loads, work in intense heat and check thousands of products without getting tired, which means fewer injuries and fewer mistakes. In addition, when computers handle routine calculations and paperwork, people are free to focus on tasks that need human judgement, such as advising customers, solving unexpected problems or caring for patients. In many cases, these jobs are more interesting and better paid.\n\nOn the other hand, the change is likely to be painful for some groups. Older workers and people without formal qualifications may find it difficult to move into new roles, and if large numbers of them lose their jobs at the same time, whole communities could suffer. This is a real danger, but it is a reason to manage automation carefully rather than to resist it. Governments and employers should share the cost of retraining programmes, and schools should prepare young people to keep learning throughout their careers.\n\nIn conclusion, I believe that the growing use of machines at work will bring more benefits than drawbacks, because it will make work safer and allow people to do more meaningful tasks. However, this will only be true if no group of workers is left behind.",
      },
    ],
  },

  study: {
    grammar: [
      ["will for a confident prediction", "Most jobs will change rather than disappear", "the speaker feels sure"],
      ["be likely to", "Today's graduates are likely to change careers several times during their working lives", "a careful, probable prediction"],
      ["be set to", "Demand is set to grow fastest in four sectors", "planned or very likely soon"],
      ["be forecast to (Task 1)", "It is forecast to more than double over the next ten years, to 110,000", "a forecast on a graph"],
    ],
    vocab: [
      ["automation", "machines doing work that people used to do"],
      ["routine", "done in the same way every time"],
      ["shortage", "not enough of something"],
      ["workforce", "all the people who work somewhere"],
      ["retrain", "learn skills for a different job"],
      ["soft skills", "communication, teamwork and problem solving"],
      ["adaptable", "able to deal with new situations"],
      ["career", "the jobs you do during your working life"],
    ],
    phrases: [
      "keep up with",
      "a shortage of nurses and carers",
      "at the other end of the scale",
      "the ability to adapt to change",
      "the most at risk",
      "earn a living",
      "a starting point rather than a guarantee",
      "from a very low base",
    ],
    sentences: [
      "The danger is not that your job vanishes overnight, but that it slowly moves away from you if you stop learning.",
      "Today's graduates are likely to change careers several times during their working lives, so a degree is a starting point rather than a guarantee.",
      "This is a real danger, but it is a reason to manage automation carefully rather than to resist it.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "Demand for nurses is set [[to]] grow over the next ten years.",
        "Older workers are [[likely]] to find the changes hardest.",
        "In the future, people will be [[able]] to work from almost anywhere.",
        "The number of checkout jobs is expected to [[decline]].",
        "Many hospitals already face a [[shortage]] of nurses.",
        "If your job is automated, you may need to [[retrain]].",
        "Employers value soft [[skills]] such as teamwork and communication.",
        "Machines now do most of the [[routine]] tasks in the factory.",
        "IT is forecast to more than [[double]] by 2035.",
        "She got a [[promotion]] after two years in the company.",
      ],
    },
  ],

  vnTip:
    "Với câu hỏi trắc nghiệm (Reading và Listening), phương án sai thường lặp lại đúng từ trong bài nhưng đổi ý. Hãy đọc kỹ cả ba phương án và loại trừ từng cái. Trong Speaking Part 3, đừng trả lời \"Yes, I think so\" rồi dừng: nêu ý kiến, giải thích, cho ví dụ, và nếu được thì dự đoán tương lai bằng \"is likely to\" hoặc \"will probably\".",
};
