/** B2 Unit 4, "The future of work". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_04: CourseUnit = {
  level: "B2",
  no: 4,
  code: "B2-04",
  title: "The future of work",
  theme: "Work",
  topic: "work",
  ielts: "Writing Task 2: problem and solution essays; future forms for predictions",
  goals: [
    "read an article about automation and find information in its paragraphs",
    "use the future continuous and the future perfect to talk about plans and predictions",
    "follow a podcast about careers and complete notes",
    "say will have and will be in their weak forms in fast speech",
    "talk about jobs and the future in IELTS Speaking Parts 2 and 3",
    "write a Task 1 report on employment data and a Task 2 problem and solution essay",
  ],

  warmup: {
    intro: "Work with a partner. Think about the jobs people do in your family and in your town.",
    questions: [
      "Which jobs did your grandparents do? Do those jobs still exist today?",
      "Name two jobs that machines or computers do now instead of people.",
      "What job do you think you will be doing in ten years' time?",
    ],
  },

  reading: {
    title: "When the robots clock in",
    lead: "Machines are taking over more and more tasks at work. What will be left for people to do, and how can they prepare?",
    paras: [
      "At six o'clock every morning, the lights come on in a large warehouse outside Bắc Ninh, but very few people walk through the doors. Most of the work of moving boxes from the trucks to the shelves is now done by small orange robots that follow lines on the floor. Ten years ago, the same building employed nearly four hundred workers. Today it employs ninety. The manager, Mr Đức, is proud of the change, but he admits that it raises a question many companies around the world are now asking: what will people be doing at work in twenty years' time?",
      "Predictions about the future of work tend to fall into two groups. Pessimists argue that machines and artificial intelligence will have replaced a large share of jobs by the 2040s, leaving millions of people without work. Optimists point out that similar fears have been expressed many times before. When computers first arrived in offices, many people expected secretaries and bank clerks to disappear. Some of those jobs did disappear, but new ones, such as web designer and data analyst, were created, and overall employment kept growing.",
      "Most researchers now agree that it is more useful to think about tasks than about whole jobs. A job is usually a bundle of different tasks, and only some of them can be automated easily. Routine tasks that follow clear rules, such as checking forms, sorting goods or answering simple questions, are the easiest for machines to take over. Tasks that involve judgement, creativity or caring for people are far harder. A nurse, for example, may soon be using software to record patients' information, but no machine will be comforting a frightened child any time soon.",
      "In Mr Đức's warehouse, this is exactly what has happened. Of the ninety people who still work there, about a third are new kinds of employees: technicians who repair the robots, staff who plan delivery routes and a small team who manage the software. Several of them used to carry boxes themselves. \"We paid for training for anyone who wanted it,\" he explains. \"By the end of next year, forty of our original workers will have completed a two-year course in maintenance.\" Those who did not want to retrain, however, had to look for work elsewhere.",
      "This points to the real challenge. Automation may create as many jobs as it destroys, but the new jobs are not always in the same places or open to the same people. A forty-five-year-old factory worker cannot easily become a software engineer, and a new technology centre in Hà Nội does not help a family in a rural province where the local factory has closed. Without support, economists warn, the gap between those who benefit from technology and those who lose out is likely to grow.",
      "Several solutions have been suggested. The most common is lifelong learning: instead of finishing their education at twenty-two, workers would return to study several times during their careers, with the costs shared by governments and employers. Others argue that schools should spend less time on memorising facts and more on skills that machines find hard, such as communication, teamwork and problem-solving. Some countries are also experimenting with shorter working weeks, so that the time saved by machines is shared more fairly.",
      "None of these ideas is simple, and none will work on its own. Yet the young people who are starting secondary school today will still be working in the 2070s, possibly in jobs that do not exist yet. By the time they retire, most of them will probably have changed careers several times. Preparing them for that world, rather than for the world their parents knew, may be the most important task of all.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "IELTS Reading: Matching information",
        instruction: "The text has seven paragraphs, A to G. Which paragraph contains the following information? Choose the correct letter.",
        items: [
          { q: "an example of an earlier technology that led to new kinds of jobs", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 1 },
          { q: "the suggestion that people should keep studying throughout their working lives", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 5 },
          { q: "figures showing how many fewer people a business needs today", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 0 },
          { q: "a reason why new jobs may not help everyone who loses work", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 4 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "The warehouse now employs fewer than one hundred people.", answer: "TRUE" },
          { q: "When computers arrived in offices, no jobs were lost.", answer: "FALSE" },
          { q: "The robots in the warehouse were made in Vietnam.", answer: "NOT GIVEN" },
          { q: "All of the warehouse's original workers chose to retrain.", answer: "FALSE" },
          { q: "Some countries are testing a shorter working week.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "Researchers say it is more useful to think about [[tasks]] than about whole jobs.",
          "Machines find it hard to do tasks that involve judgement, creativity or [[caring]] for people.",
          "Forty of the original workers will soon finish a two-year course in [[maintenance]].",
          "Some people believe schools should spend less time on [[memorising facts]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["automate", "verb", "make a machine or computer do work that people used to do", "The bank has automated most of its payments."],
      ["artificial intelligence", "noun", "computer systems that can do tasks which usually need human thinking", "The app uses artificial intelligence to translate menus."],
      ["routine", "adj", "ordinary and done in the same way every time", "Checking invoices is a routine part of her job."],
      ["replace", "verb", "take the place of someone or something", "Self-service machines have replaced many cashiers."],
      ["retrain", "verb", "learn the skills for a new job", "After the factory closed, he retrained as an electrician."],
      ["technician", "noun", "a worker who looks after and repairs machines or equipment", "A technician came to fix the photocopier."],
      ["employer", "noun", "a person or company that pays people to work for them", "Her employer pays for an English course every year."],
      ["judgement", "noun", "the ability to make good decisions", "Doctors must use their judgement in difficult cases."],
      ["lifelong learning", "noun", "continuing to study and learn new skills during your whole life", "The city library supports lifelong learning with free evening classes."],
      ["career", "noun", "the series of jobs a person does during their working life", "She started her career as a teacher and later became a journalist."],
      ["lose out", "phrasal verb", "not get an advantage that other people get", "Small shops often lose out when a big supermarket opens nearby."],
      ["workforce", "noun", "all the people who work in a company, industry or country", "Women make up half of the company's workforce."],
      ["skills shortage", "noun", "a situation in which there are not enough workers with the right skills", "There is a skills shortage in the building industry."],
      ["flexible", "adj", "able to change easily; not fixed", "My new job has flexible hours, so I can start late on Mondays."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Many supermarkets have [[automated]] their checkouts, so customers scan their own shopping.",
          "When the mine closed, hundreds of miners had to [[retrain]] for new jobs.",
          "There is a [[skills shortage]] in nursing, so hospitals are recruiting from abroad.",
          "Answering the same questions every day is a very [[routine]] task.",
          "People without internet access often [[lose out]] on online job offers.",
          "My [[employer]] lets staff work from home on Fridays.",
        ],
      },
    ],
  },

  grammar: {
    title: "The future continuous and the future perfect",
    notice:
      "Find these phrases in the text: what will people be doing at work / will have replaced a large share of jobs by the 2040s / no machine will be comforting a frightened child / forty of our original workers will have completed / will still be working in the 2070s / will probably have changed careers. Which ones describe an action in progress at a future time, and which describe an action finished before a future time?",
    rules: [
      ["Future continuous: will be + -ing", "what will people be doing at work in twenty years' time?", "an action in progress at a particular time in the future"],
      ["Future continuous for a long future situation", "the young people who are starting secondary school today will still be working in the 2070s", "a situation that is happening around or during a future time; often with still"],
      ["Future perfect: will have + past participle", "forty of our original workers will have completed a two-year course in maintenance", "an action that will be finished before a particular time in the future"],
      ["by + time / by the time + present simple", "By the time they retire, most of them will probably have changed careers several times.", "by = not later than; after by the time, use the present simple, not will"],
      ["Modal + be + -ing / have + past participle", "A nurse, for example, may soon be using software", "may, might or could make the prediction less certain"],
    ],
    signals: {
      head: ["Future continuous", "Future perfect"],
      rows: [
        ["this time next year / at 9 a.m. tomorrow", "by 2030 / by the end of the year"],
        ["in twenty years' time (in progress)", "by the time + present simple"],
        ["still", "already / not … yet"],
      ],
    },
    vn: "Tiếng Việt chỉ cần thêm \"sẽ\" hoặc \"đã\", nên người học hay viết \"By 2030 I will finish my degree\". Khi có \"by + thời điểm\" và hành động xong trước lúc đó, tiếng Anh cần \"will have finished\". Sau \"by the time\" dùng hiện tại đơn, không dùng \"will\".",
    trap: [
      { wrong: "By 2030, I will finish my degree.", right: "By 2030, I will have finished my degree.", why: "With by + a future time, use the future perfect for an action completed before that time." },
      { wrong: "This time tomorrow I will fly to Đà Nẵng.", right: "This time tomorrow I will be flying to Đà Nẵng.", why: "An action in progress at a future moment needs will be + -ing." },
      { wrong: "By the time I will retire, robots will do most jobs.", right: "By the time I retire, robots will be doing most jobs.", why: "After by the time, when, before and after, use the present simple for the future." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "Don't phone me at eight. I ___ dinner with my family then.", options: ["will have", "will be having", "will have had"], answer: 1 },
          { q: "By the end of this month, we ___ the new software.", options: ["will have installed", "will be installing", "install"], answer: 0 },
          { q: "In ten years' time, many people ___ from home.", options: ["will have worked", "are working", "will be working"], answer: 2 },
          { q: "By the time you ___ this email, I will have left the office.", options: ["will read", "read", "will have read"], answer: 1 },
          { q: "She ___ for the company for twenty years by next June.", options: ["will have worked", "will be worked", "will work"], answer: 0 },
          { q: "Robots ___ most of the heavy lifting in factories by 2035.", options: ["might be doing", "might do doing", "might have be doing"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the sentences",
        instruction: "Put the verb in brackets into the future continuous or the future perfect.",
        items: [
          "At ten o'clock tomorrow, Lan [[will be giving]] her presentation to the managers. (give)",
          "By Friday, the technicians [[will have repaired]] all the machines. (repair)",
          "Next year, my brother [[will be studying]] engineering in Đà Nẵng. (study)",
          "By the time the new factory opens, it [[will have cost]] over ten million dollars. (cost)",
          "Don't worry about the report. I [[will have finished]] it before you arrive. (finish)",
        ],
      },
      {
        kind: "gaps",
        title: "C. Talk about your future",
        instruction: "Complete the sentences with will, be, have or a verb in the present simple.",
        items: [
          "By the time I [[am]] thirty, I hope I will have bought a flat.",
          "This time next year, I will [[be]] working in a bigger company.",
          "By 2030, more than half of all shopping will [[have]] moved online.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "By next summer, I will save enough money for a new laptop.", answer: "By next summer, I will have saved enough money for a new laptop." },
          { q: "When you arrive, I will waiting for you at the station.", answer: "When you arrive, I will be waiting for you at the station." },
          { q: "By the time the meeting will end, we will have made a decision.", answer: "By the time the meeting ends, we will have made a decision." },
        ],
      },
    ],
  },

  listening: {
    title: "Working Futures: a careers podcast",
    context: "You will hear part of a podcast in which a presenter talks to a careers adviser about how young people can prepare for the future job market.",
    speakers: {
      Presenter: "male, British, podcast presenter, relaxed and curious",
      Mai: "female, Vietnamese, careers adviser, confident and warm",
    },
    script: [
      ["Presenter", "Welcome back to Working Futures. Today I'm talking to Mai Phương, who's a careers adviser at a university in Hà Nội. Mai, thanks for joining us."],
      ["Mai", "Thanks for having me."],
      ["Presenter", "So, let's start with the big question. Students hear a lot about robots and artificial intelligence. Are they right to be worried?"],
      ["Mai", "I'd say they're right to be prepared, rather than worried. Every year we survey about two thousand of our graduates, and last year around sixty per cent of them said they were anxious about automation. But when we looked at what had actually happened to them, most were doing fine. The jobs that are disappearing are mainly the routine ones."],
      ["Presenter", "So which skills will employers be looking for in, say, ten years' time?"],
      ["Mai", "Well, the employers we talk to keep mentioning the same three things. First, being able to work with data. Not everyone needs to be a programmer, but you'll need to understand numbers. Second, communication, especially in English, because so much work is international now. And the third one surprises people. It's the ability to learn quickly. One manager told me, \"I don't care what they know today. I care how fast they'll have learned something new by next month.\""],
      ["Presenter", "That's interesting. And is there a skills shortage in any particular area?"],
      ["Mai", "Yes, a big one in what we call green jobs. Things like installing solar panels and managing energy in buildings. Companies simply can't find enough technicians, and they're offering good salaries. Healthcare is another area. As the population gets older, we'll be needing far more nurses and carers."],
      ["Presenter", "What about the workforce as a whole? Will people still have one job for life?"],
      ["Mai", "Hardly anyone will, I think. Our research suggests that a student who graduates this year will have worked for at least five different employers by the age of forty. Many people will also be doing two kinds of work at the same time, a main job plus some freelance projects. So you need to be flexible."],
      ["Presenter", "So what's your one piece of advice for a student listening right now?"],
      ["Mai", "Get real experience as early as you can. An internship, a part-time job, even volunteering at a local charity. Employers tell us that experience matters more to them than the name of your university. And keep a simple record of what you've learned from each job. In an interview, that record is gold."],
      ["Presenter", "Mai Phương, thank you."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Choose the correct letter, a, b or c.",
        items: [
          { q: "What does Mai say about the graduates her university surveyed?", options: ["Most of them had lost their jobs to automation.", "Many were anxious, but most were doing well.", "Very few of them were worried about the future."], answer: 1 },
          { q: "Which skill does Mai say surprises people?", options: ["the ability to learn quickly", "working with data", "speaking English"], answer: 0 },
          { q: "Why will more nurses and carers be needed?", options: ["Many nurses are retiring early.", "Hospitals are using fewer machines.", "The population is getting older."], answer: 2 },
          { q: "According to employers, what matters more than the name of your university?", options: ["your English level", "real work experience", "your grades"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        items: [
          "Graduates surveyed each year: about [[2,000|2000|two thousand]]",
          "Graduates worried about automation: around [[60%|60 per cent|sixty per cent|60 percent]]",
          "Area with a big skills shortage: [[green jobs]]",
          "Example: installing [[solar panels]]",
          "By age 40, a graduate will have worked for at least [[five|5]] employers",
          "Advice: keep a simple [[record]] of what you learn from each job",
        ],
      },
    ],
  },

  pron: {
    title: "Weak forms: will have and will be",
    explain: [
      "In fast, natural speech, will have is usually said as one short weak sound: I'll have /aɪləv/, she'll have /ʃiːləv/, it'll have /ɪtləv/. The h in have is often lost.",
      "Will be is also short: we'll be /wiːlbi/. The main stress falls on the important verb that comes next, not on will, have or be.",
      "Use the weak forms when you speak, but write the full forms will have and will be in formal writing.",
    ],
    drill: [
      "By Friday, I'll have FINished the REport.",
      "She'll have LEFT by the time you ARrive.",
      "We'll be WORKing from HOME next week.",
      "They'll have MOVED to Đà Nẵng by JUNE.",
      "This time next year, I'll be STUDying in SEOUL.",
      "It'll have STOPPED RAINing by the evening.",
      "By 2040, robots will have rePLACED many routine jobs.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Which word has the main stress?",
        instruction: "Say each sentence aloud. Choose the word that has the main stress.",
        items: [
          { q: "By June, I'll have finished.", options: ["I'll", "have", "finished"], answer: 2 },
          { q: "We'll be travelling all day.", options: ["We'll", "be", "travelling"], answer: 2 },
          { q: "She'll have heard the news.", options: ["She'll", "heard", "have"], answer: 1 },
          { q: "They'll be waiting outside.", options: ["waiting", "be", "They'll"], answer: 0 },
          { q: "It'll have closed by then.", options: ["have", "closed", "It'll"], answer: 1 },
          { q: "I'll be working late tonight.", options: ["I'll", "working", "be"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you work or are you a student?",
      "What kind of job did you want to do when you were a child?",
      "Would you prefer to work for a large company or a small one? Why?",
      "Do you think you will be doing the same job in ten years' time?",
    ],
    card: {
      cue: "Describe a job you would like to do in the future.",
      points: ["what the job is", "what a person in this job does", "what you need to do to get this job"],
      explain: "and explain why you would like to do this job.",
    },
    notes: [
      "renewable energy engineer, solar power",
      "designs and checks solar systems for factories, works outside and in the office",
      "plan: finish degree in 2 years, internship at energy company, a certificate",
      "uncle installs solar panels in Ninh Thuận, visited his work last summer",
      "why: useful for the environment, growing area, not easy to automate",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'd like to talk about a job I'm really interested in, which is working as an engineer in renewable energy, especially solar power.\n\nBasically, a solar engineer designs systems that turn sunlight into electricity, for example for factories or office buildings. They visit the site, check how much sun the roof gets, plan where the panels should go and then make sure everything is working safely. So it's a mix of office work and being outside, which really suits me.\n\nI first became interested in it because my uncle installs solar panels in Ninh Thuận, which is one of the sunniest provinces in Vietnam. Last summer I spent a week with him, and I was amazed by how many new projects there were.\n\nAs for how to get the job, I'm studying electrical engineering at the moment, and I'll have finished my degree in about two years. Before that, I'm hoping to do an internship at an energy company, because employers say experience matters a lot. I'll probably also need a certificate in solar installation.\n\nThe main reason I'd like this job is that it's genuinely useful. Vietnam needs more clean energy, so I'd feel I was doing something good for the environment. It's also a growing industry, and it isn't the kind of job that a robot can easily do, because every building is different. I imagine that in ten years' time I'll be working on much bigger projects, maybe even offshore wind farms.",
    },
    part3: [
      "What kinds of jobs do you think will disappear in the future?",
      "Should schools teach practical job skills or general knowledge?",
      "Is it a good thing for people to change careers several times? Why?",
    ],
    phrases: [
      "I'd like to talk about …",
      "Basically, a … is someone who …",
      "I first became interested in it because …",
      "As for how to get the job, …",
      "The main reason I'd like this job is that …",
      "I imagine that in ten years' time I'll be …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (table)",
        task: 1,
        prompt:
          "The table below shows the percentage of workers employed in three sectors in a country in 1995, 2010 and 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Share of workers by sector (%)",
          head: ["Sector", "1995", "2010", "2025"],
          rows: [
            ["Agriculture", "68", "48", "27"],
            ["Industry", "12", "22", "33"],
            ["Services", "20", "30", "40"],
          ],
        },
        target: "160–190 words (at least 150 in the test)",
        plan: [
          { role: "Intro", idea: "Say what the table shows, in your own words", develop: ["the percentage of workers employed → the proportion of the workforce in each sector"] },
          { role: "Overview", idea: "Two main features", develop: ["agriculture fell sharply; industry and services both grew", "by 2025 services were the largest sector"] },
          { role: "Body 1", idea: "Agriculture", develop: ["68 → 48 → 27: a fall of 41 points", "over two thirds → just over a quarter"] },
          { role: "Body 2", idea: "Industry and services", develop: ["industry 12 → 22 → 33, almost tripled", "services 20 → 30 → 40, doubled; largest in 2025"] },
        ],
        model:
          "The table shows what proportion of the workforce was employed in agriculture, industry and services in a country in 1995, 2010 and 2025.\n\nOverall, there was a dramatic shift away from farming over the thirty-year period. The share of workers in agriculture fell steadily, while the other two sectors both grew, and by 2025 services had become the largest employer.\n\nIn 1995, agriculture was by far the most important sector, employing more than two thirds of all workers (68%). This figure dropped to 48% in 2010 and then to just 27% in 2025, a fall of 41 percentage points.\n\nIn contrast, the proportion of people working in industry almost tripled, rising from 12% in 1995 to 22% in 2010 and 33% in 2025. The services sector also grew steadily, from a fifth of the workforce in 1995 to 30% in 2010. By 2025, it accounted for 40% of all jobs, which was double its original share and more than either of the other two sectors.",
        trap: "Do not describe every number in the same way. Group the two sectors that grew together, and use different verbs: fell, dropped, rose, grew, almost tripled, doubled.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (problem and solution)",
        task: 2,
        prompt:
          "In many countries, machines and computers are now doing jobs that people used to do. What problems does this cause? What can be done to solve these problems? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–300 words (at least 250 in the test)",
        plan: [
          { role: "Introduction", idea: "Paraphrase; say the essay covers problems and solutions", develop: ["automation brings benefits, but also serious problems"] },
          { role: "Body 1", idea: "Problems", develop: ["routine workers lose jobs; older workers find it hard to retrain", "new jobs are in cities; rural areas lose out → inequality"] },
          { role: "Body 2", idea: "Solutions", develop: ["government and employers pay for retraining, short courses", "schools teach skills machines find hard; support for new businesses in rural areas"] },
          { role: "Conclusion", idea: "Summary and final view", develop: ["problems are real but can be managed if acted on early"] },
        ],
        model:
          "In recent decades, machines and computers have taken over many tasks that were once done by people, from sorting goods in warehouses to answering customers' questions. Although this brings clear benefits, such as lower costs and safer working conditions, it also creates serious problems that need to be addressed.\n\nThe most obvious problem is unemployment among people who do routine work. When a factory installs robots, many of its workers may lose their jobs, and those who are older or less educated often find it very hard to retrain. A second problem is inequality. New jobs in technology tend to be created in large cities, so people in rural areas, where traditional factories are closing, may lose out completely. If nothing is done, the gap between rich and poor regions will grow.\n\nThere are, however, several practical solutions. Firstly, governments and employers should share the cost of retraining. Short, practical courses, for example in machine maintenance or customer service, can help workers move into new roles within the same company, as some manufacturers in Vietnam have already shown. Secondly, schools should place more emphasis on skills that machines find hard, such as communication, problem-solving and teamwork, so that the next generation is better prepared. Finally, governments could offer tax benefits to companies that open offices and training centres outside the big cities, which would spread new opportunities more fairly.\n\nIn conclusion, automation can lead to job losses and growing inequality, but these problems are not impossible to manage. If governments, businesses and schools act early, most workers will be able to benefit from new technology rather than suffer because of it.",
        trap: "A problem and solution essay needs each solution to match a problem you described. Do not list solutions that answer a problem you never mentioned.",
      },
    ],
  },

  study: {
    grammar: [
      ["future continuous", "what will people be doing at work in twenty years' time?", "an action in progress at a future time"],
      ["future perfect", "forty of our original workers will have completed a two-year course in maintenance", "an action finished before a future time"],
      ["by the time + present simple", "By the time they retire, most of them will probably have changed careers several times.", "no will after by the time"],
      ["modal + be + -ing", "A nurse, for example, may soon be using software", "a less certain prediction"],
    ],
    vocab: [
      ["automate", "make a machine do work that people used to do"],
      ["retrain", "learn the skills for a new job"],
      ["lose out", "not get an advantage that others get"],
      ["skills shortage", "not enough workers with the right skills"],
      ["lifelong learning", "studying throughout your whole life"],
      ["flexible", "able to change easily"],
    ],
    phrases: ["the future of work", "take over routine tasks", "a bundle of different tasks", "pay for training", "look for work elsewhere", "benefit from technology", "share the cost of retraining", "get real experience"],
    sentences: ["This points to the real challenge.", "None of these ideas is simple, and none will work on its own.", "I'd say they're right to be prepared, rather than worried."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "By the end of the course, you will [[have]] learned how to repair the robots.",
        "This time next month, we will [[be]] living in our new flat.",
        "By the time she [[retires|finishes|stops]], she will have worked here for thirty years.",
        "Many routine jobs have already been [[automated]].",
        "After the factory closed, he decided to [[retrain]] as a technician.",
        "Rural areas often lose [[out]] when new jobs are created in big cities.",
      ],
    },
  ],

  vnTip: "Khi viết bài Task 2 dạng vấn đề và giải pháp, hãy kẻ hai cột: mỗi vấn đề bên trái phải có một giải pháp tương ứng bên phải. Khi nói, luyện đọc nhanh \"I'll have\" thành /aɪləv/, nhưng khi viết luôn dùng đầy đủ \"will have\".",
};
