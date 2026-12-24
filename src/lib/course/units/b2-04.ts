/** B2 Unit 4, "The future of work". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_04: CourseUnit = {
  level: "B2",
  no: 4,
  code: "B2-04",
  title: "The future of work",
  theme: "Work",
  topic: "work",
  ielts: "B2 First Writing: essay and letter of application; B2 First Speaking: long turn and collaborative task",
  goals: [
    "read an article about automation and find information in its paragraphs",
    "use the future continuous and the future perfect to talk about plans and predictions",
    "follow a podcast about careers and complete notes",
    "say will have and will be in their weak forms in fast speech",
    "compare photographs of people working or training for work, and discuss with a partner what will help people find good jobs (B2 First Speaking)",
    "write a B2 First essay on how technology is changing work and a letter of application for a summer job",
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
        title: "Reading skills: Matching information",
        instruction: "The text has seven paragraphs, A to G. Which paragraph contains the following information? Choose the correct letter.",
        items: [
          { q: "an example of an earlier technology that led to new kinds of jobs", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 1 },
          { q: "the suggestion that people should keep studying throughout their working lives", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 5 },
          { q: "figures showing how many fewer people a business needs today", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 0 },
          { q: "a reason why new jobs may not help everyone who loses work", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 4 },
        ],
      },
      {
        kind: "match",
        title: "B2 First Reading Part 7: Multiple matching",
        instruction: "For questions 1–6, choose from the paragraphs (A–G). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        items: [
          {
            q: "In which paragraph does the writer give figures showing how many workers a building once needed?",
            answer: 0,
          },
          {
            q: "describe two opposing views about the future?",
            answer: 1,
          },
          {
            q: "explain which kinds of work are hardest for machines to take over?",
            answer: 2,
          },
          {
            q: "say that a company offered training to its staff?",
            answer: 3,
          },
          {
            q: "point out that new jobs may appear far from where old jobs were lost?",
            answer: 4,
          },
          {
            q: "mention a change to how many hours people work?",
            answer: 5,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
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
        title: "B2 First Listening Part 4: Multiple choice",
        instruction: "For each question, choose the best answer (A, B or C).",
        items: [
          { q: "What does Mai say about the graduates her university surveyed?", options: ["Most of them had lost their jobs to automation.", "Many were anxious, but most were doing well.", "Very few of them were worried about the future."], answer: 1 },
          { q: "Which skill does Mai say surprises people?", options: ["the ability to learn quickly", "working with data", "speaking English"], answer: 0 },
          { q: "Why will more nurses and carers be needed?", options: ["Many nurses are retiring early.", "Hospitals are using fewer machines.", "The population is getting older."], answer: 2 },
          { q: "According to employers, what matters more than the name of your university?", options: ["your English level", "real work experience", "your grades"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B2 First Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence. Write ONE WORD AND/OR A NUMBER, or a short phrase, as you hear it.",
        items: [
          "The survey covers about [[2,000|2000|two thousand]] graduates each year.",
          "Around [[60%|60 per cent|sixty per cent|60 percent]] of graduates are worried about automation.",
          "There is a big skills shortage in what the speaker calls [[green jobs]].",
          "One example of this work is installing [[solar panels]].",
          "By the age of 40, a graduate will have worked for at least [[five|5]] employers.",
          "The speaker advises keeping a simple [[record]] of what you learn from each job.",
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
    exam: "B2 First",
    part1: [
      "Do you work or are you a student?",
      "What kind of job did you want to do when you were a child?",
      "Would you prefer to work for a large company or a small one? Why?",
      "Do you think you will be doing the same job in ten years' time?",
    ],
    pictures: [
      "A man in his fifties is sitting at a computer in a training room, learning to use new software. A younger trainer is standing next to him.",
      "A young woman is working on a laptop in a café. She is wearing headphones and has a coffee next to her.",
    ],
    longTurn: {
      task: "Your photographs show people working or learning for work in different places. Compare the photographs, and say what might be difficult for the people in these situations.",
      question: "What might be difficult for the people in these situations?",
      partner: "Would you like to work in a café? Why or why not?",
    },
    collab: {
      task: "Here are some things that people think will help them find a good job in the future, and a question for you to discuss.",
      question: "How useful will these things be for finding a good job in the future?",
      prompts: ["a university degree", "speaking another language", "computer skills", "work experience", "being good with people"],
      decide: "Which one will be the most useful in twenty years' time?",
    },
    model: {
      band: "B2 First: a strong answer (Grade A)",
      text:
        "Both photographs show people working with computers, but in quite different situations. In the first one, an older man is being trained to use new software, while the second shows a young woman working on her own in a café.\n\nFor the man, it might be difficult to learn something completely new at his age. Perhaps his job has changed, and he has to retrain. He looks a bit worried, so maybe he's afraid of making mistakes in front of a much younger trainer.\n\nThe woman seems more relaxed, but working in a café has its own problems. It can be noisy, the internet might be unreliable, and it's hard to concentrate when people are coming and going. She's wearing headphones, so I imagine she's trying to block out the noise.\n\nI think the man's situation is harder, but in ten years' time he'll probably be glad he learnt something new.",
    },
    part4: [
      "What kinds of jobs do you think will disappear in the future?",
      "Should schools teach practical job skills or general knowledge?",
      "Is it a good thing for people to change careers several times? Why?",
    ],
    phrases: [
      "Both photographs show …, but in quite different situations.",
      "an older man is being trained to …",
      "Perhaps he has to retrain.",
      "has its own problems",
      "In ten years' time, he'll probably …",
      "I think … will be far more important than …",
      "Do you agree?",
      "Let's say … then.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · B2 First Part 1 (essay)",
        task: 2,
        prompt:
          "In your English class you have been talking about how technology is changing work. Now, your English teacher has asked you to write an essay.\n\nWrite an essay using all the notes and giving reasons for your point of view.\n\nWill machines create more jobs than they take away?\n\nNotes. Write about:",
        notes: ["jobs that are disappearing", "new kinds of jobs", "your own idea"],
        target: "Write your essay in 140–190 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "Many people are worried; my view: more jobs overall, but different ones", develop: [] },
          { role: "Note 1", idea: "Jobs that are disappearing", develop: ["cashiers, factory workers, some office jobs"] },
          { role: "Note 2", idea: "New jobs", develop: ["app designers, data analysts, repairers of machines", "past example: computers"] },
          { role: "Own idea", idea: "Retraining", develop: ["new jobs need new skills; older workers may lose out"] },
          { role: "Conclusion", idea: "More jobs, if people are helped to retrain", develop: [] },
        ],
        model:
          "Many people are worried that robots and computers will soon be doing their jobs. In my view, machines will create more jobs than they destroy, but the new jobs will be very different.\n\nThere is no doubt that some jobs are disappearing. Self-service tills are replacing cashiers, and many factory and office tasks are already automated. By 2040, machines will probably have taken over most routine work.\n\nHowever, history shows that technology also creates work. When computers arrived, people feared mass unemployment, yet they led to millions of jobs that nobody had imagined, from web designers to data analysts. Similarly, someone will have to design, programme and repair tomorrow's machines.\n\nThe real problem is that the new jobs need new skills. A fifty-year-old factory worker cannot easily become a programmer, so without proper training, many people could lose out.\n\nIn conclusion, I believe there will be more jobs in the future, not fewer, but only if governments and companies help workers to retrain throughout their lives.",
        trap: "Your own idea must be a new point, not the first two notes said again. Here retraining is new: it is about who gets the new jobs, not how many there are.",
      },
      {
        label: "Writing 2 · B2 First Part 2 (letter of application)",
        task: 2,
        prompt:
          "You see this advertisement on an international summer camp's website.\n\nSummer helpers wanted\nWe are looking for young people to help run activities for children aged 8 to 12 at our English-speaking camp in July. Write to us and tell us why you would be a good helper, what experience you have, and which activities you could help with.\n\nWrite your letter of application.",
        target: "Write your answer in 140–190 words in an appropriate style.",
        plan: [
          { role: "Opening", idea: "Dear Sir or Madam; say what you are applying for", develop: [] },
          { role: "Why me", idea: "Personal qualities", develop: ["patient, energetic, love working with children"] },
          { role: "Experience", idea: "What you have done", develop: ["helped at a weekend English club for two years"] },
          { role: "Activities", idea: "What you can help with, with future forms", develop: ["football, drama", "by July I will have finished my first year at university"] },
          { role: "Close", idea: "Formal ending", develop: ["I look forward to hearing from you. Yours faithfully"] },
        ],
        model:
          "Dear Sir or Madam,\n\nI am writing to apply for a position as a summer helper at your camp in July, which I saw advertised on your website.\n\nI am nineteen and I study English at university in Hà Nội. I am patient and energetic, and I really enjoy working with children. For the last two years, I have helped at a weekend English club for primary school pupils, where I plan games and help the teacher with lessons. This has taught me how to keep a group of excited children busy and happy.\n\nI could help with several activities. I have played football since I was a child, and I would be happy to organise matches. I am also a member of my university drama club, so I could help the children put on a short play at the end of the camp.\n\nBy July, I will have finished my exams, so I will be available for the whole month.\n\nI look forward to hearing from you.\n\nYours faithfully,\nNguyễn Minh Anh",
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

  vnTip: "Khi viết bài luận (essay) có vấn đề và giải pháp, hãy kẻ hai cột: mỗi vấn đề bên trái phải có một giải pháp tương ứng bên phải. Khi nói, luyện đọc nhanh \"I'll have\" thành /aɪləv/, nhưng khi viết luôn dùng đầy đủ \"will have\".",
};
