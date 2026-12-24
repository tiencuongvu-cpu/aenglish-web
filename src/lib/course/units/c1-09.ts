/** C1 Unit 9, "Work and wellbeing". Original material, written to the CEFR. All people, companies and figures are invented. */
import type { CourseUnit } from "../types";

export const C1_09: CourseUnit = {
  level: "C1",
  no: 9,
  code: "C1-09",
  title: "Work and wellbeing",
  theme: "Work",
  topic: "work",
  ielts: "C1 Advanced Writing: essay and proposal; C1 Advanced Speaking: long turn and collaborative task; C1 Advanced Reading Part 8: multiple matching; C1 Advanced Listening Part 3: a discussion between a tutor and two students",
  goals: [
    "read a business case study and follow its argument, causes and results",
    "use past modals precisely to criticise, regret and say something was unnecessary (should have, needn't have, didn't need to)",
    "follow a tutorial discussion about a research project and complete C1 Advanced Listening Part 3 tasks",
    "use weak forms in past modals (should have /ˈʃʊdəv/) so that you sound fluent and natural",
    "compare pictures of people at work, saying what they should or shouldn't have done, and discuss wellbeing at work with a partner (C1 Advanced Speaking)",
    "write a C1 Advanced essay on what matters most for employees' wellbeing and a proposal to reduce stress at work",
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
        kind: "match",
        title: "C1 Advanced Reading Part 8: Multiple matching",
        instruction: "For questions 1–8, choose from the paragraphs (A–H). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        items: [
          {
            q: "In which paragraph does the writer describe a company that seemed very successful?",
            answer: 0,
          },
          {
            q: "explain how working late gradually became normal?",
            answer: 1,
          },
          {
            q: "mention the results of a staff survey?",
            answer: 2,
          },
          {
            q: "calculate what it cost the company each time someone left?",
            answer: 3,
          },
          {
            q: "describe a rule about when work messages could be sent?",
            answer: 4,
          },
          {
            q: "mention a change that not all staff welcomed?",
            answer: 5,
          },
          {
            q: "report criticism that the main cause of the problem was not solved?",
            answer: 6,
          },
          {
            q: "say that benefits such as a games room did not keep staff?",
            answer: 7,
          },
        ],
      },
      {
        kind: "headings",
        title: "Reading skills: Matching headings",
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
        title: "Reading skills: Sentence completion",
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
      "You will hear a tutorial at a university. Two business students, Minh and Sophie, discuss the draft of their case study on a delivery company with their tutor, Dr Carter.",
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
        title: "C1 Advanced Listening Part 3: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          { q: "Why did the students choose Riverside Logistics for their case study?", options: ["It is the largest delivery firm in the region.", "One student has a relative who works there.", "Their tutor recommended it to them.", "It had recently changed its working hours."], answer: 1 },
          { q: "What does Dr Carter criticise about the questionnaire?", options: ["The sample was too small.", "It contained too many questions.", "It was not in the drivers' first language.", "It was sent out too late."], answer: 2 },
          { q: "What does Dr Carter say about the literature review?", options: ["It is longer than it needs to be.", "It should come at the end of the presentation.", "It needs more recent sources.", "It is missing a summary."], answer: 0 },
          { q: "What will Minh do before the next meeting?", options: ["redesign the slides", "rewrite the conclusion", "carry out a second survey", "contact the company's managers"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "C1 Advanced Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "The students surveyed [[120|a hundred and twenty]] employees.",
          "Only [[11|eleven]] per cent of staff opened the app more than twice.",
          "The main reason for not using the app was lack of [[time]].",
          "What drivers really wanted was a proper [[break room]] at the depot.",
          "The app licence costs about [[400|four hundred]] million đồng a year.",
          "One limitation to mention is that there was no [[follow-up survey]].",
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
    exam: "C1 Advanced",
    part1: [
      "Do you work, or are you a student?",
      "How many hours a day do you usually spend working or studying?",
      "What do you do to relax after a busy day?",
      "Has your attitude to work changed since you were younger?",
    ],
    pictures: [
      "An office worker is still sitting at her desk late at night, surrounded by coffee cups, while the cleaners work around her.",
      "A man is working on a laptop in a quiet room at home while his young daughter plays on the floor beside him.",
      "Colleagues are playing table tennis in a bright, modern office break room in the middle of the day.",
    ],
    longTurn: {
      task: "Your pictures show people at work in different situations. Look at two of the pictures.",
      question: "How might these situations affect the people's wellbeing? What might their employers think?",
      partner: "Which of these working situations would suit you best? Why?",
    },
    collab: {
      task: "Here are some things that employers can do to support their staff's wellbeing, and a question for you to discuss.",
      question: "How much would these things improve employees' wellbeing?",
      prompts: ["flexible working hours", "working from home", "a limit on emails after work", "free sports facilities", "regular breaks"],
      decide: "Which two would make the most difference?",
    },
    model: {
      band: "C1 Advanced: a strong answer (Grade A)",
      text:
        "I'll compare the woman working late and the man working from home. The woman looks completely drained. If this is a regular pattern, she's heading for burnout, and she probably should have gone home hours ago. Her employer might see her as committed, but in hindsight, they may regret not noticing how much pressure she was under.\n\nThe man is in a much calmer situation, at least on the surface. Being at home with his daughter means he doesn't waste time commuting, and he can spend more time with his family, which must be good for his wellbeing. The risk, though, is that the boundary between work and home disappears. His employer might worry that he can't concentrate fully with a child in the room.\n\nSo neither situation is ideal. I'd say the man's is healthier, as long as he manages to switch off at the end of the day, which is easier said than done.",
    },
    part4: [
      "Who is more responsible for employees' wellbeing: the employer or the employees themselves?",
      "Why do some people find it so difficult to switch off from work in the evenings?",
      "How might the way people work change over the next twenty years?",
    ],
    phrases: [
      "She's heading for burnout.",
      "she should have gone home hours ago",
      "In hindsight, they may regret …",
      "the boundary between work and home disappears",
      "easier said than done",
      "They needn't have …",
      "That's a fair point, I suppose.",
      "So we're down to … and …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C1 Advanced Part 1 (essay)",
        task: 2,
        prompt:
          "Your class has attended a panel discussion on wellbeing at work. You have made the notes below.\n\nWhich factors are most important for employees' wellbeing?",
        notes: ["working hours", "flexibility about where and when to work", "relationships with colleagues"],
        opinions: [
          "Long hours are the main cause of stress, whatever the job.",
          "Trusting people to organise their own time is what really matters.",
          "A good team can make even a hard job enjoyable.",
        ],
        instruction:
          "Write an essay discussing two of the factors in your notes. You should explain which factor you think is more important, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible.",
        target: "Write your essay in 220–260 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "Wellbeing now a business issue; hours vs relationships", develop: [] },
          { role: "Factor 1", idea: "Hours", develop: ["long hours linked to burnout; but some love long hours"] },
          { role: "Factor 2", idea: "Colleagues", develop: ["support as a buffer against stress; isolation hurts"] },
          { role: "Which more important", idea: "Relationships", develop: ["hours matter less when work feels shared"] },
          { role: "Conclusion", idea: "Employers should invest in teams, not only perks", develop: [] },
        ],
        model:
          "Employee wellbeing was once regarded as a private matter, but many organisations now recognise that exhausted, unhappy staff are neither productive nor likely to stay. Of the many factors that affect wellbeing, working hours and relationships with colleagues are among the most influential.\n\nThe link between long hours and poor health is well established. Employees who regularly work late have little time to rest or see their families, and over months this can lead to burnout. Yet hours alone do not tell the whole story. Many people work long days in jobs they find meaningful without apparent harm, while others feel stressed in a standard working week.\n\nRelationships with colleagues may explain part of this difference. Supportive colleagues act as a buffer against pressure: they share heavy workloads, notice when someone is struggling and make difficult days more bearable. By contrast, isolation, or a team in which people compete rather than cooperate, can make even a reasonable job feel unbearable. Many people who leave a job, when asked why, mention a manager or a colleague rather than the work itself.\n\nFor these reasons, I believe relationships are the more important factor. Long hours are certainly harmful, but they are far easier to cope with when the work feels shared. Employers would therefore do well to invest in building strong teams, through good management and time for people to get to know each other, rather than relying on perks such as free snacks, which do little to address the causes of stress.",
        trap: "Be careful with absolute claims. \"Everyone who works long hours gets ill\" is easy to disprove; \"long hours can lead to burnout\" is accurate.",
      },
      {
        label: "Writing 2 · C1 Advanced Part 2 (proposal)",
        task: 2,
        prompt:
          "The manager of the company where you work has noticed that many employees seem tired and stressed. She has asked staff to send in proposals. In your proposal, you should describe the main causes of stress in your workplace, suggest two or three changes, and explain why they would be worth the cost.\n\nWrite your proposal.",
        target: "Write your answer in 220–260 words in an appropriate style.",
        plan: [
          { role: "Introduction", idea: "Purpose", develop: [] },
          { role: "Causes", idea: "Evidence", develop: ["late emails, open-plan noise, no proper lunch break"] },
          { role: "Changes", idea: "Three", develop: ["no emails after 7 pm; quiet room; protected lunch hour"] },
          { role: "Worth the cost", idea: "Business case", develop: ["sick days, staff turnover"] },
          { role: "Conclusion", idea: "Trial for three months", develop: [] },
        ],
        model:
          "Proposal: reducing stress in the Hà Nội office\n\nIntroduction\nFollowing your request, this proposal identifies the main causes of stress among staff in our office and recommends some practical changes.\n\nMain causes of stress\nConversations with colleagues in several departments point to three recurring problems. Firstly, many people feel obliged to answer emails late in the evening, often because managers send them at that time. Secondly, the open-plan layout makes it very difficult to concentrate, particularly for those whose work involves detailed analysis. Finally, few people take a proper lunch break; most eat at their desks while continuing to work.\n\nRecommended changes\nI would like to suggest three changes. The first is a clear policy that emails sent after seven in the evening need not be answered until the next morning, with managers setting the example. The second is to convert the small storage room on the third floor into a quiet room that anyone can book for focused work. The third is to protect a lunch hour, during which no meetings may be scheduled.\n\nWhy these changes are worth it\nNone of these measures would be expensive. The quiet room would require only some furniture, and the other two cost nothing at all. On the other hand, the cost of stress is considerable: last year, sick days rose noticeably, and three experienced colleagues left the company, each of whom had to be replaced and trained.\n\nConclusion\nI recommend introducing these changes for a three-month trial, after which staff could be asked whether they have made a difference.",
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
      "If this is a regular pattern, she's heading for burnout, and she probably should have gone home hours ago.",
      "Long hours are certainly harmful, but they are far easier to cope with when the work feels shared.",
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
