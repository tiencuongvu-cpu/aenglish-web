/** C1 Unit 9, "Work and wellbeing". Original material, written to the CEFR. All people, companies and figures are invented. */
import type { CourseUnit } from "../types";

export const C1_09: CourseUnit = {
  level: "C1",
  no: 9,
  code: "C1-09",
  title: "Work and wellbeing",
  theme: "Work",
  topic: "work",
  ielts: "Listening Section 3: an academic discussion between a tutor and two students",
  goals: [
    "read a business case study and follow its argument, causes and results",
    "use past modals precisely to criticise, regret and say something was unnecessary (should have, needn't have, didn't need to)",
    "follow a tutorial discussion about a research project and complete IELTS Section 3 tasks",
    "use weak forms in past modals (should have /ˈʃʊdəv/) so that you sound fluent and natural",
    "speak for two minutes about a time you worked too hard, reflecting on what you should have done",
    "write a Band 8 report on a table and a balanced advantages and disadvantages essay",
  ],

  warmup: {
    intro: "Work in small groups. Think about your own job, your studies or the work of someone in your family.",
    questions: [
      "What is the difference between working hard and working too much?",
      "Which matters more for a happy workplace: good pay, a good manager or flexible hours? Why?",
      "Some companies offer free gyms, snacks and games rooms. Do perks like these really make staff happier?",
    ],
  },

  reading: {
    title: "Long hours, short stays: a case study in workplace wellbeing",
    lead: "When a Hà Nội software company lost a third of its developers in a single year, its managers had to face an uncomfortable question: had they caused the problem themselves?",
    paras: [
      "In 2022, Bamboo Grid, a mid-sized software company in Cầu Giấy district, appeared to be thriving. Contracts with clients in Japan and Australia had doubled its revenue in three years, and its bright office, complete with a rooftop garden and free coffee, was regularly listed among the city's most desirable places to work. Behind the success, however, something was going wrong. Over twelve months, 46 of its 140 developers resigned, most of them within two years of joining. Their exit interviews told a remarkably consistent story. Very few were leaving for higher salaries elsewhere; the majority said, in one form or another, that they were simply exhausted.",
      "None of the causes was dramatic on its own. To win overseas contracts, sales staff had routinely agreed to tight deadlines, so late evenings gradually became normal rather than exceptional. The company's messaging app meant that a task could arrive at eleven at night, and many developers felt obliged to reply at once. \"Nobody ever told us to answer at midnight,\" one former employee recalled, \"but nobody told us not to, either.\" Team leaders, most of whom had been promoted from programming roles without any training in managing people, tended to judge commitment by visible hours: whoever was still at their desk at nine o'clock was assumed to be the most dedicated.",
      "In hindsight, the warning signs were hard to miss. An internal staff survey in 2021 found that 58 per cent of employees felt \"constantly tired\", and sick leave had risen by a third compared with the previous year. The company's HR director, Phạm Ngọc Diệp, is frank about what happened next. \"We should have acted on those figures immediately,\" she says. \"Instead, we discussed the survey at one meeting and then went back to work. We ought not to have treated it as a box-ticking exercise.\" In her view, managers could have prevented much of the damage simply by asking their teams what was going wrong, and listening to the answers.",
      "The cost of inaction turned out to be considerable. Bamboo Grid estimates that each resignation cost it roughly four months' salary once recruitment fees, training and lost productivity were taken into account. Two major projects were delivered late, and one Australian client chose not to renew its contract. There is a certain irony here: the long hours that were supposed to protect deadlines ended up putting them at greater risk, because tired, newly hired teams made more mistakes that had to be corrected later. Morale among the remaining staff also suffered, since every departure added to the workload of those who stayed.",
      "In early 2023, the company introduced three changes. First, work messages were banned between 8 p.m. and 7 a.m., apart from a small on-call rota whose members received extra pay. Second, every team leader completed a twelve-week course in people management, covering everything from giving feedback to spotting the early signs of burnout. Third, the sales team began to negotiate deadlines that included a 15 per cent buffer for unexpected problems. Several senior managers feared that clients would object to longer timelines. As it turned out, they needn't have worried: most clients said they preferred realistic dates to promises that were later broken.",
      "Eighteen months on, the results are encouraging, if not spectacular. Resignations fell to 19 in 2024, and sick leave returned to roughly its pre-2021 level. Productivity, measured as completed tasks per developer, rose by about 6 per cent. Not every measure was welcomed, though. The on-call rota proved unpopular with the people on it, and a number of developers argued that they didn't need to be protected from messages at all; what they wanted was more control over when and how they worked. The company is now experimenting with letting teams set their own core hours.",
      "Not everyone is impressed. Some observers argue that Bamboo Grid's reforms were overdue rather than innovative, and that the underlying problem, a sales culture that promises clients too much, has been managed rather than solved. Others point out that the changes were only possible because the company was profitable enough to absorb the cost of longer deadlines. Diệp partly accepts this criticism. \"We shouldn't have needed a crisis to learn something so basic,\" she admits. \"But at least we learned it before we lost the whole team.\"",
      "Perhaps the most useful lesson of the case lies in what did not make a difference. Before 2023, Bamboo Grid had invested heavily in perks: the rooftop garden, weekly yoga classes and a games room that was rarely used. None of these stopped people from leaving; pleasant as they were, they could not make up for a working week that left no room for rest. What mattered instead was the ordinary design of work: who sets deadlines, when messages may be sent, and whether the people in charge have been taught how to lead. Wellbeing, the case suggests, is built into the working day, not added on top of it.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the case study? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Most of the developers who resigned had worked at Bamboo Grid for less than two years.", answer: "TRUE" },
          { q: "The main reason departing staff gave for leaving was better pay at other companies.", answer: "FALSE" },
          { q: "Every employee in the company completed the 2021 staff survey.", answer: "NOT GIVEN" },
          { q: "Most clients reacted positively to the longer deadlines.", answer: "TRUE" },
          { q: "All of the changes introduced in 2023 were popular with staff.", answer: "FALSE" },
        ],
      },
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
        instruction:
          "The case study has eight paragraphs, A–H. Choose the correct heading for paragraphs B, C, D and F from the list of headings. There are more headings than paragraphs.",
        headings: [
          "A problem the company saw but did not act on",
          "The hidden price of long hours",
          "Small habits that added up",
          "Clients who demanded impossible deadlines",
          "Modest gains and an unexpected objection",
          "A training programme that failed",
          "Why salaries were not the issue",
        ],
        items: [
          { para: "Paragraph B", answer: 2 },
          { para: "Paragraph C", answer: 0 },
          { para: "Paragraph D", answer: 1 },
          { para: "Paragraph F", answer: 4 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN THREE WORDS AND/OR A NUMBER from the case study for each answer.",
        items: [
          "Before the changes, team leaders tended to judge commitment by [[visible hours]].",
          "The company estimates that each resignation cost about [[four months' salary]].",
          "Every team leader took a [[twelve-week|12-week]] course in people management.",
          "Deadlines agreed with clients now include a 15 per cent [[buffer]] for unexpected problems.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["thrive", "verb", "grow, develop or succeed very well", "Small businesses thrive when they really listen to their customers."],
      ["resign", "verb", "officially leave your job because you choose to", "She resigned after ten years to start her own company."],
      ["exhausted", "adj", "extremely tired", "After the night shift, the nurses were completely exhausted."],
      ["obliged", "adj", "feeling that you must do something", "New staff often feel obliged to stay until their manager goes home."],
      ["commitment", "noun", "willingness to give your time and energy to something", "Her commitment to the project impressed the whole team."],
      ["dedicated", "adj", "working hard because you believe something is important", "The clinic is run by a small, dedicated team of volunteers."],
      ["in hindsight", "phrase", "when you look back at a past event with what you know now", "In hindsight, we should have started the project a month earlier."],
      ["sick leave", "noun", "time off work because you are ill", "He took three days of sick leave after the flu."],
      ["box-ticking exercise", "noun phrase", "something done only to follow a rule, not to achieve anything real", "If nobody reads the results, a staff survey is just a box-ticking exercise."],
      ["productivity", "noun", "how much work is produced in a certain time", "Shorter, better-planned meetings can improve productivity."],
      ["burnout", "noun", "physical and mental exhaustion caused by too much work or stress", "Many teachers experience burnout towards the end of a long term."],
      ["buffer", "noun", "extra time, money or space kept for unexpected problems", "Always leave a buffer of a few days before an important deadline."],
      ["overdue", "adj", "happening later than it should have happened", "A pay rise for junior nurses is long overdue."],
      ["perk", "noun", "an extra benefit that you get from a job, as well as your pay", "Free lunches are one of the perks of working at the hotel."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "After working three weekends in a row, Lan was completely [[exhausted]].",
          "Free gym membership is one of the [[perks]] of the job.",
          "[[In hindsight]], I should have asked for help much earlier.",
          "Better pay for care workers is long [[overdue]].",
          "If nobody reads the feedback forms, the whole process is just a [[box-ticking exercise]].",
          "Many employees feel [[obliged]] to answer emails at the weekend.",
        ],
      },
    ],
  },

  grammar: {
    title: "Past modals for criticism and regret",
    notice:
      "Find these sentences in the case study. Which one shows that something DID happen but was a mistake? Which shows that something happened but was unnecessary? Which only says that something was not necessary? We should have acted on those figures immediately. / We ought not to have treated it as a box-ticking exercise. / They needn't have worried. / They didn't need to be protected from messages at all.",
    rules: [
      ["should have + past participle", "We should have acted on those figures immediately.", "Criticism or regret: this was the right thing to do, but it did not happen."],
      ["shouldn't have / ought not to have + past participle", "We ought not to have treated it as a box-ticking exercise.", "It happened, and it was a mistake. Ought to is a little more formal than should."],
      ["could have + past participle", "managers could have prevented much of the damage", "A possible action that was not taken. With you, it is often a polite criticism: You could have told me."],
      ["needn't have + past participle", "they needn't have worried", "It DID happen, but it was unnecessary, so the effort or worry was wasted."],
      ["didn't need to + infinitive", "they didn't need to be protected from messages at all", "It was not necessary. Usually it did not happen, or we do not say whether it happened."],
    ],
    signals: {
      head: ["Meaning", "Typical forms"],
      rows: [
        ["It didn't happen, and that was a mistake.", "should have done, ought to have done"],
        ["It happened, and that was a mistake.", "shouldn't have done, ought not to have done"],
        ["A better option existed but wasn't used.", "could have done, might have done"],
        ["It happened, but it wasn't necessary.", "needn't have done"],
        ["It wasn't necessary (so probably it didn't happen).", "didn't need to do, didn't have to do"],
      ],
    },
    trap: [
      { wrong: "We should had acted earlier.", right: "We should have acted earlier.", why: "After a modal, the past form is always have + past participle, never had." },
      { wrong: "I needn't have gone to the meeting, so I stayed at home.", right: "I didn't need to go to the meeting, so I stayed at home.", why: "needn't have gone means you DID go. If you stayed at home, use didn't need to." },
      { wrong: "You should of told me about the deadline.", right: "You should have told me about the deadline.", why: "In speech have sounds like /əv/, but it is always written have." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "I ___ so much food. Only four people came to the party.", options: ["needn't have cooked", "didn't need to cook", "shouldn't cook"], answer: 0 },
          { q: "The bus was almost empty, so we ___ seats in advance. We just got on.", options: ["needn't have booked", "didn't need to book", "couldn't have booked"], answer: 1 },
          { q: "You ___ the client before you changed the deadline. Now they're upset.", options: ["needn't have called", "must have called", "should have called"], answer: 2 },
          { q: "He ___ that email at midnight. It caused a lot of unnecessary stress.", options: ["couldn't have sent", "shouldn't have sent", "didn't need to send"], answer: 1 },
          { q: "With a trained team leader, we ___ the project on time.", options: ["could have finished", "should finish", "could finish"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the past modal",
        instruction: "Complete each sentence with the words in brackets and the correct past form of the verb.",
        items: [
          "The report was ready on Monday, so you (needn't / rush) [[needn't have rushed|need not have rushed]] it over the weekend.",
          "In hindsight, the managers (should / listen) [[should have listened]] to their teams much earlier.",
          "She (could / ask) [[could have asked]] for help, but she didn't want to look weak.",
          "We (ought not / promise) [[ought not to have promised]] the client such an early date.",
          "It was a public holiday, so I (not need / go) [[didn't need to go|did not need to go]] into the office. I stayed at home.",
        ],
      },
      {
        kind: "open",
        title: "C. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "You should have tell me about the problem earlier.", answer: "You should have told me about the problem earlier." },
          { q: "I needn't have brought my laptop, so I left it at home.", answer: "I didn't need to bring my laptop, so I left it at home." },
          { q: "They shouldn't had worked so late every night.", answer: "They shouldn't have worked so late every night." },
          { q: "She could has avoided burnout if she had taken a proper break.", answer: "She could have avoided burnout if she had taken a proper break." },
        ],
      },
    ],
  },

  listening: {
    title: "Tutorial: a case study that went wrong",
    context:
      "You will hear a tutorial at a university. Two business students, Minh and Sophie, discuss the draft of their case study on a delivery company with their tutor, Dr Carter. This is like IELTS Listening Section 3.",
    speakers: {
      "Dr Carter": "female, British, university tutor, calm and precise",
      Minh: "male, Vietnamese, business student, fluent and friendly",
      Sophie: "female, Australian, business student, lively",
    },
    script: [
      ["Dr Carter", "Come in, both of you. So, you've sent me the draft of your case study on Riverside Logistics. How do you feel it's going?"],
      ["Sophie", "Honestly? Mixed. We've got loads of data, but we're not sure we're telling a clear story."],
      ["Dr Carter", "Remind me why you chose that company."],
      ["Minh", "Well, my cousin works there as a driver, so we could get access fairly easily. And it's an interesting case, because the company spent a lot of money on a wellbeing app, and almost nobody used it."],
      ["Dr Carter", "Right. And how many employees did you survey?"],
      ["Sophie", "A hundred and twenty. Mostly drivers, plus a few warehouse staff."],
      ["Dr Carter", "That's a decent sample. But I noticed your questionnaire was entirely in English."],
      ["Minh", "Yeah, I think we should have translated it into Vietnamese. A lot of the drivers just skipped the open questions."],
      ["Dr Carter", "I'd agree. You could have got much richer answers. Still, the numbers you have are useful. What did they show?"],
      ["Sophie", "Only eleven per cent had opened the app more than twice. And when we asked why, the most common answer wasn't about the app itself. It was time. Drivers said their shifts were so long that they had no energy left for meditation videos."],
      ["Dr Carter", "So the real problem was the workload, not the technology."],
      ["Minh", "Exactly. One driver told me, \"They gave us an app to help with stress, but the stress comes from the routes they give us.\""],
      ["Dr Carter", "That's a powerful quote. Use it near the start of your presentation. Now, your literature review is very long."],
      ["Sophie", "We spent nearly three weeks on it."],
      ["Dr Carter", "You needn't have spent quite so long. A page and a half would be plenty for a twenty-minute presentation. Your own data is the interesting part."],
      ["Minh", "That's a relief, actually."],
      ["Dr Carter", "What about the managers? Did you speak to any?"],
      ["Sophie", "We interviewed two. The operations manager admitted that they'd never asked the drivers what they wanted. Apparently what drivers really wanted was a proper break room at the depot."],
      ["Dr Carter", "And did the company build one?"],
      ["Minh", "It did, last March. It's got a small kitchen and somewhere to lie down. Far more people use that than ever used the app."],
      ["Dr Carter", "Then that's your contrast: an expensive solution chosen without consulting staff, and a cheap one they actually asked for. Do you have the costs?"],
      ["Sophie", "The app licence was about four hundred million đồng a year. The break room cost roughly a quarter of that, and only once."],
      ["Dr Carter", "Good. Put those figures side by side on one slide. Now, one weakness. You only collected data at one point in time."],
      ["Minh", "We know. We could have done a follow-up survey in May, but we ran out of time."],
      ["Dr Carter", "Then mention it as a limitation. Markers respect honesty about method. What will your conclusion be?"],
      ["Sophie", "I suppose that wellbeing programmes fail when they treat the symptoms rather than the causes."],
      ["Dr Carter", "Fine, but make it more specific to logistics. Something about route planning, perhaps?"],
      ["Minh", "Right. The drivers said the routes were planned by software that didn't allow for rush-hour traffic in the city centre."],
      ["Dr Carter", "There you are. That's a concrete recommendation. Okay, next steps?"],
      ["Sophie", "I'll redo the slides, and Minh's going to rewrite the conclusion."],
      ["Dr Carter", "Send me the new version by Thursday, and we'll meet again on Monday at ten."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Section 3: Questions 1–4",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "Why did the students choose Riverside Logistics for their case study?", options: ["It is the largest delivery firm in the region.", "One student has a relative who works there.", "Their tutor recommended it to them."], answer: 1 },
          { q: "What does Dr Carter criticise about the questionnaire?", options: ["The sample was too small.", "It contained too many questions.", "It was not in the drivers' first language."], answer: 2 },
          { q: "What does Dr Carter say about the literature review?", options: ["It is longer than it needs to be.", "It should come at the end of the presentation.", "It needs more recent sources."], answer: 0 },
          { q: "What will Minh do before the next meeting?", options: ["redesign the slides", "rewrite the conclusion", "carry out a second survey"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening Section 3: Questions 5–10",
        instruction: "Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        items: [
          "Number of employees surveyed: [[120|a hundred and twenty]]",
          "Staff who opened the app more than twice: [[11|eleven]] per cent",
          "Main reason for not using the app: lack of [[time]]",
          "What drivers really wanted: a proper [[break room]] at the depot",
          "Cost of the app licence: about [[400|four hundred]] million đồng a year",
          "Limitation to mention: no [[follow-up survey]]",
        ],
      },
    ],
  },

  pron: {
    title: "Weak forms in past modals",
    explain: [
      "In past modals, have is almost never stressed. It becomes a weak /əv/ and joins the modal: should have /ˈʃʊdəv/, could have /ˈkʊdəv/, might have /ˈmaɪtəv/, needn't have /ˈniːdntəv/. In fast speech it can even sound like /ˈʃʊdə/.",
      "In a neutral statement the main stress falls on the last important word: We should have asked the DRIVERS. Stress the modal only when you want to criticise strongly or contrast: You SHOULD have told me!",
      "Because the weak form sounds like of, some people write should of or could of. This is always wrong in writing.",
    ],
    drill: [
      "should have /ˈʃʊdəv/: We should have asked them.",
      "could have /ˈkʊdəv/: You could have told me.",
      "might have /ˈmaɪtəv/: She might have missed it.",
      "needn't have /ˈniːdntəv/: You needn't have worried.",
      "shouldn't have /ˈʃʊdntəv/: We shouldn't have promised so much.",
      "ought to have /ˈɔːtətəv/: They ought to have listened.",
      "Looking back, I should have planned it better, and I needn't have rewritten the chapter.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where is the main stress?",
        instruction: "Say each sentence as a neutral statement. Which word carries the main stress? Remember: have is never stressed.",
        items: [
          { q: "We should have asked the drivers.", options: ["should", "have", "drivers"], answer: 2 },
          { q: "He could have asked his manager.", options: ["manager", "have", "He"], answer: 0 },
          { q: "They could have finished it on time.", options: ["have", "time", "could"], answer: 1 },
          { q: "She should have called the client.", options: ["have", "client", "She"], answer: 1 },
          { q: "She might have missed the meeting.", options: ["meeting", "might", "have"], answer: 0 },
          { q: "We ought to have told the client.", options: ["ought", "have", "client"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you work, or are you a student?",
      "How many hours a day do you usually spend working or studying?",
      "What do you do to relax after a busy day?",
      "Has your attitude to work changed since you were younger?",
    ],
    card: {
      cue: "Describe a time when you worked or studied too hard.",
      points: ["what you were working on", "why you worked so hard", "what effect it had on you"],
      explain: "and explain what you should have done differently.",
    },
    notes: [
      "final-year thesis: cafés in Hà Nội + social media",
      "why: wanted distinction (scholarship); supervisor abroad",
      "6 weeks: 4–5 hrs sleep, skipped meals, no badminton",
      "flu the week before the deadline",
      "should have: realistic plan, email supervisor; needn't have rewritten ch. 2",
    ],
    model: {
      band: "around Band 8",
      text:
        "I'd like to talk about the last few months of my final year at university, when I was writing my thesis. It was a study of how small cafés in Hà Nội use social media to attract customers, and I'd collected a huge amount of data, probably far more than I actually needed.\n\nThe reason I pushed myself so hard was partly ambition and partly bad luck. I really wanted a distinction, because I was hoping to apply for a scholarship, and on top of that my supervisor went abroad for a conference right at the critical point, so I felt I had to solve every problem on my own.\n\nFor about six weeks I was sleeping four or five hours a night, I was skipping meals, and I gave up badminton, which is usually the thing that keeps me sane. And then, the week before the deadline, I came down with a terrible flu and could barely look at a screen.\n\nSo what should I have done differently? Well, first of all, I should have made a realistic plan at the start instead of just working until I dropped. I also could have emailed my supervisor. She'd told us she was happy to answer questions while she was away, but I was too proud to ask. And the most frustrating thing is that I rewrote my second chapter completely, and I needn't have bothered, because when I finally got feedback, she said the original version was fine.\n\nIn the end I got a good mark, but not the distinction, and I honestly think I'd have done better if I'd rested more. It taught me that working longer isn't the same as working better, and these days I'm much stricter about switching off in the evenings.",
    },
    part3: [
      "Who is more responsible for employees' wellbeing: the employer or the employees themselves?",
      "Why do some people find it so difficult to switch off from work in the evenings?",
      "How might the way people work change over the next twenty years?",
    ],
    phrases: [
      "Looking back, …",
      "I should have … instead of …",
      "I needn't have bothered, because …",
      "The reason I … was partly … and partly …",
      "If I'd …, I think I'd have …",
      "It taught me that …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (table)",
        task: 1,
        prompt:
          "The table below shows average weekly working hours and the percentage of employees reporting high work-related stress in five sectors of one country in 2015 and 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Working hours and work-related stress by sector, 2015 and 2025",
          head: ["Sector", "Weekly hours 2015", "Weekly hours 2025", "High stress 2015 (%)", "High stress 2025 (%)"],
          rows: [
            ["Manufacturing", "48", "46", "22", "25"],
            ["Retail", "44", "42", "30", "28"],
            ["Information technology", "45", "49", "27", "41"],
            ["Healthcare", "50", "51", "38", "44"],
            ["Education", "42", "43", "24", "26"],
          ],
        },
        target: "170–200 words (the test asks for at least 150)",
        plan: [
          { role: "Intro", idea: "Paraphrase what the table compares", develop: ["weekly hours + share reporting high stress", "five sectors, 2015 and 2025"] },
          { role: "Overview", idea: "Three key features, no numbers", develop: ["healthcare: highest on both measures, both years", "IT: sharpest rise on both measures", "hours fell only in manufacturing and retail"] },
          { role: "Body 1", idea: "Healthcare and IT: the rises", develop: ["healthcare 50 → 51 hrs, 38% → 44%", "IT 45 → 49 hrs, 27% → 41%, overtaking retail"] },
          { role: "Body 2", idea: "Shorter hours did not always mean less stress", develop: ["manufacturing 48 → 46 hrs but stress 22% → 25%", "retail 44 → 42 hrs, stress 30% → 28%; education almost unchanged"] },
        ],
        model:
          "The table compares average weekly working hours and the proportion of staff reporting high levels of work-related stress in five sectors in 2015 and 2025.\n\nOverall, healthcare workers had the longest hours and the highest stress in both years, while information technology saw by far the sharpest rise on both measures. Hours fell in manufacturing and retail but rose elsewhere.\n\nIn 2015, healthcare employees worked 50 hours a week on average, and 38% reported high stress; ten years later, these figures had risen to 51 hours and 44% respectively. The most dramatic change, however, occurred in IT, where the working week lengthened from 45 to 49 hours and the share of stressed employees jumped from 27% to 41%, overtaking retail.\n\nBy contrast, manufacturing and retail both cut their working week by two hours, to 46 and 42 hours respectively. Interestingly, this did not lead to a consistent fall in stress: the figure for retail dropped modestly from 30% to 28%, whereas in manufacturing it actually climbed from 22% to 25%. Education changed little, with hours rising from 42 to 43 and stress from 24% to 26%.",
        trap:
          "Do not explain the data with your own ideas (for example, \"because IT companies have tight deadlines\"). Task 1 reports and compares what the table shows; reasons belong in Task 2.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (advantages and disadvantages)",
        task: 2,
        prompt:
          "In many countries, a growing number of employers now offer flexible working, such as allowing staff to choose their own hours or to work from home. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "270–320 words (the test asks for at least 250)",
        plan: [
          { role: "Introduction", idea: "Background + a clear answer to the question", develop: ["from rare privilege to normal expectation", "benefits clearly outweigh the risks"] },
          { role: "Body 1", idea: "Advantages", develop: ["fit work around family life; no long commute", "trust → loyalty → lower recruitment costs", "employers: wider pool of applicants"] },
          { role: "Body 2", idea: "Disadvantages (admitted honestly)", develop: ["work expands into every hour; hard to switch off", "junior staff lose informal learning"] },
          { role: "Body 3 and conclusion", idea: "Why the drawbacks can be managed", develop: ["rules on messages; team days in the office", "restate the position with the main reasons"] },
        ],
        model:
          "Over the past decade, flexible working has moved from being a rare privilege to a normal expectation in many professions. While this shift brings genuine risks, I believe its benefits, for both employees and employers, clearly outweigh them.\n\nThe most obvious advantage is that flexibility allows people to fit work around the rest of their lives. A parent who can start at seven and finish at three is able to collect their children from school, and an employee who avoids a ninety-minute commute through Hà Nội's rush hour gains time that would otherwise be wasted in traffic. Staff who feel trusted in this way also tend to be more loyal, which reduces the considerable cost of recruiting and training replacements. For employers, flexible arrangements also widen the pool of potential applicants, since talented people no longer need to live near the office.\n\nThere are, admittedly, real drawbacks. When work can be done at any hour, it can easily expand into every hour, and many people who work from home report that they find it harder, not easier, to switch off. Teamwork may also suffer: junior staff in particular learn a great deal from informal conversations that rarely happen on a video call.\n\nHowever, these problems arise largely from poor management rather than from flexibility itself. Clear rules about when messages may be sent, together with regular days when whole teams meet in person, can protect both rest and collaboration. In other words, the disadvantages can be managed, whereas the advantages are built into the arrangement.\n\nIn conclusion, although flexible working needs careful design to stop it from eating into employees' free time, it offers greater independence, a better balance between work and family, and a wider talent pool. For these reasons, I consider it a positive development overall.",
        trap:
          "This question asks whether the advantages OUTWEIGH the disadvantages, so you must give a clear answer in the introduction and keep it in the conclusion. Listing both sides with no judgement keeps Task Response below Band 7.",
      },
    ],
  },

  study: {
    grammar: [
      ["should have + past participle", "We should have acted on those figures immediately", "regret or criticism: the right action did not happen"],
      ["ought not to have + past participle", "We ought not to have treated it as a box-ticking exercise.", "it happened, and it was a mistake (a little formal)"],
      ["needn't have + past participle", "You needn't have spent quite so long.", "it happened, but it was unnecessary"],
      ["could have + past participle", "We could have done a follow-up survey in May", "a better option that was not taken"],
    ],
    vocab: [
      ["in hindsight", "looking back with what you know now"],
      ["burnout", "exhaustion caused by too much work or stress"],
      ["obliged", "feeling that you must do something"],
      ["buffer", "extra time kept for unexpected problems"],
      ["overdue", "later than it should be"],
      ["perks", "extra benefits from a job, besides pay"],
    ],
    phrases: [
      "the warning signs were hard to miss",
      "sick leave had risen by a third",
      "lost productivity",
      "renew its contract",
      "spotting the early signs of burnout",
      "set their own core hours",
      "switching off in the evenings",
      "widen the pool of potential applicants",
    ],
    sentences: [
      "Wellbeing, the case suggests, is built into the working day, not added on top of it.",
      "It taught me that working longer isn't the same as working better",
      "In other words, the disadvantages can be managed, whereas the advantages are built into the arrangement.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "You [[needn't|need not]] have booked a taxi. The office is only five minutes away.",
        "In [[hindsight]], the company should have listened to its staff much earlier.",
        "We [[should|ought to]] have asked the drivers what they needed before we bought the app.",
        "Long hours and constant pressure are among the main causes of [[burnout]].",
        "She [[could|might|should]] have warned us about the problem, but she said nothing.",
        "A gym and free snacks are nice [[perks]], but they do not reduce stress on their own.",
      ],
    },
  ],

  vnTip:
    "Người Việt hay nói \"I should go yesterday\" vì tiếng Việt chỉ cần \"lẽ ra nên\". Với việc đã qua, phải dùng should have + V3: \"I should have gone yesterday\". Mỗi tối, viết 2 câu về một việc trong ngày bạn lẽ ra nên làm khác đi (should have / shouldn't have) và 1 câu với needn't have, rồi đọc to với âm yếu /ˈʃʊdəv/.",
};
