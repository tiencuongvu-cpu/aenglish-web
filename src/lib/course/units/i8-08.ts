/** Academic IELTS Band 8+, Unit 8, "Work, value and wellbeing". Original material. The consultancy, the researchers, the students, their sources and all data are invented. */
import type { CourseUnit } from "../types";

export const I8_08: CourseUnit = {
  level: "I8",
  no: 8,
  code: "I8-08",
  title: "Work, value and wellbeing",
  theme: "Work and wellbeing",
  topic: "work",
  ielts: "Reading summary and flow chart · Listening Part 3 · Task 2 advantages outweigh · Speaking Part 3",
  goals: [
    "complete a summary and a flow chart with exact words from a dense passage, keeping to the word limit",
    "use inverted conditionals (Were …, Had …, Should …) and implied conditions (without, but for, given, otherwise)",
    "follow two students planning a seminar and track the decisions they make about each source",
    "use weak forms in conditional speech (would've, I'd have, could've) so that you sound fluent, not slow",
    "give Part 3 answers that weigh both sides, speculate with conditionals and reach a clear view",
    "write a Band 9 essay on whether advantages outweigh disadvantages, and a precise line graph report",
  ],

  warmup: {
    intro: "Discuss these questions in pairs. Try to separate what is good for employees from what is good for employers.",
    questions: [
      "How would you measure whether someone is good at their job, if you could not count their hours?",
      "Would you accept a lower salary for a shorter working week? Why or why not?",
      "Do company wellbeing activities, such as yoga classes or team trips, really reduce stress?",
    ],
  },

  reading: {
    title: "Measuring what matters at work",
    lead: "Companies have never collected more data about their employees. Whether they are counting the right things is another question.",
    paras: [
      "For most of the industrial era, productivity was relatively easy to define. A factory that produced more units per hour of labour was more productive, and managers could see the results at the end of every shift. Knowledge work has no such convenient measure. The value of an engineer, a teacher or a policy analyst lies largely in judgements that are difficult to count, and much of it becomes visible only months or years later. Faced with this uncertainty, many organisations have fallen back on what they can measure easily: hours at a desk, emails sent, tasks closed. Each is a proxy for value rather than value itself. Were these proxies reliable, there would be little to discuss. The evidence increasingly suggests that they are not.",
      "Part of the problem is presenteeism: the habit of being at work while too unwell, exhausted or distracted to function properly. Surveys in several countries have found that the productivity lost to presenteeism exceeds that lost to absence, yet it rarely appears in company accounts, because an employee who is present is recorded as working. Without a deliberate effort to measure output rather than attendance, a firm would see nothing wrong. Indeed, in workplaces where long hours are taken as a sign of commitment, the least effective employees can appear to be the most dedicated, while those who finish their work efficiently and leave on time may be quietly judged as lacking ambition.",
      "One of the most carefully documented attempts to address this was carried out by Halden & Moe, a mid-sized engineering consultancy with offices in three cities. Its managing director, Sofia Lindqvist, had become concerned that rising staff turnover was costing the firm more than it realised. Had she relied on the usual indicators, she later admitted, she would have concluded that all was well: billable hours were at a record high. It was only when the firm calculated the cost of recruiting and training replacements, which amounted to roughly a fifth of annual profit, that the scale of the problem became clear. The departing staff, exit interviews revealed, were not leaving for higher pay but because the workload had become unmanageable.",
      "Rather than introduce a new policy across the whole company, Lindqvist commissioned a twelve-month trial. First, the firm spent three months establishing a baseline, recording not only hours worked but also project delays, client complaints and the number of errors found at the review stage. Next, staff in one office were offered either a four-day week or a nine-day fortnight, on the same pay, provided that agreed project targets continued to be met. Teams were then asked to redesign their own schedules, and most began by cutting internal meetings, which a time audit had shown to occupy almost a third of the working week. Throughout the trial, a second office continued as before, acting as a comparison group.",
      "The results were striking, though not uniformly so. In the trial office, errors at the review stage fell by 18%, client complaints were unchanged and project delays fell slightly. Staff reported sleeping better and took fewer days off sick, and in the following year only two people left the office, compared with eleven in the comparison group. Output per hour rose considerably, while total output did not fall. Lindqvist is careful to note, however, that one team struggled throughout. Its work involved responding to clients' emergencies, and with fewer days in the office, its members simply moved the overflow into their evenings. Given a different kind of workload, she believes, the outcome for that team might have been very different.",
      "Not everyone is persuaded by trials of this kind. The labour economist Dr Kwame Asante points out that participants know they are being observed and have every reason to make the new arrangement succeed, an effect that may fade once the experiment becomes routine. He also warns against generalising from professional firms to sectors in which output is tied directly to hours, such as hospitals, schools or retail. \"If a nurse works four days instead of five,\" he says, \"someone else has to work the fifth.\" Were shorter weeks to be imposed across such sectors without additional staff, the burden would merely be redistributed, not removed, and the people absorbing it would be those already under the greatest pressure.",
      "A related debate concerns corporate wellbeing programmes, which have multiplied in recent years. Many offer mindfulness classes, fitness apps or talks on resilience. Their popularity is understandable: they are relatively cheap, and they signal concern. Yet several studies comparing employees who used such programmes with colleagues who did not have found little measurable difference in stress or sickness absence. One explanation is that the programmes address the symptoms rather than the causes. A meditation session, however well designed, does little for an employee whose workload is unmanageable. Were the programmes tackling the real problem, the most stressed workers would be the ones who benefited most; the evidence suggests that, if anything, the opposite is true.",
      "What does appear to make a difference is control: the degree of discretion employees have over how, when and in what order they do their work. Research on this point stretches back decades and is unusually consistent. Two people with identical workloads can experience very different levels of strain depending on whether they have a say in how that work is organised. Should this finding be taken seriously, the implication is uncomfortable for many managers, since it points less towards new benefits than towards a redistribution of authority.",
      "None of this means that measurement is the enemy of wellbeing. On the contrary, but for Halden & Moe's decision to measure the hidden cost of turnover, its trial would never have begun. The lesson is rather that what an organisation chooses to count shapes what it values. A company that counts only hours will reward those who stay longest; one that also measures errors, delays and departures may discover that a rested employee is worth considerably more than a merely present one.",
    ],
    words: 0,
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction:
          "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for each answer. The summary follows the order of the passage, but uses different words: find the paragraph first, then the exact phrase, and check that your answer fits the grammar of the gap.",
        items: [
          "1. Knowledge work is hard to measure because its value lies mainly in [[judgements]] that cannot easily be counted.",
          "2. Many organisations therefore rely on hours at a desk, tasks closed and [[emails sent]].",
          "3. More productivity is lost to [[presenteeism]] than to absence.",
          "4. Where long hours are seen as a sign of [[commitment]], weak employees may look the most dedicated.",
          "5. At Halden & Moe, replacing staff cost roughly a [[fifth]] of annual profit.",
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Flow-chart completion",
        instruction: "Complete the flow chart of the Halden & Moe trial. Choose ONE WORD ONLY from the passage for each answer.",
        items: [
          "6. Stage 1 (three months): establish a [[baseline]]",
          "7. Record hours, project delays, errors at the review stage and client [[complaints]]",
          "8. Stage 2: staff in one office offered a four-day week or a nine-day [[fortnight]] on the same pay",
          "9. Stage 3: teams redesign their schedules, usually starting by cutting internal [[meetings]]",
          "10. Throughout: a second office continues as before as a [[comparison]] group",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, a, b or c.",
        items: [
          {
            q: "11. What does Lindqvist suggest about the team that struggled during the trial?",
            options: [
              "Its members were unwilling to change their schedules.",
              "The kind of work it did made the new arrangement unsuitable.",
              "Its clients complained more often while the trial was running.",
            ],
            answer: 1,
          },
          {
            q: "12. Why does Dr Asante mention nurses?",
            options: [
              "to show that some jobs cannot reduce hours without extra staff",
              "to argue that nurses suffer most from presenteeism",
              "to suggest that hospitals should run trials of their own",
            ],
            answer: 0,
          },
          {
            q: "13. According to the passage, why do many wellbeing programmes have little effect?",
            options: [
              "Most employees never use them.",
              "They are too cheap to be run properly.",
              "They deal with the effects of stress rather than its sources.",
            ],
            answer: 2,
          },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["presenteeism", "noun", "being at work while too ill, tired or distracted to work properly", "Presenteeism rises sharply in companies where taking a sick day is frowned upon."],
      ["proxy", "noun", "something used to represent or measure something else that cannot be measured directly", "Exam results are a poor proxy for how much a student has really learned."],
      ["turnover", "noun", "the rate at which employees leave a company and are replaced", "High turnover in the call centre meant constant recruitment and training."],
      ["baseline", "noun", "a starting measurement used to compare later changes against", "We need a baseline before we can say whether the new system has helped."],
      ["redistribute", "verb", "share something out again in a different way", "When two colleagues left, their tasks were redistributed among the rest of the team."],
      ["discretion", "noun", "the freedom to decide what to do in a situation", "Senior staff have the discretion to work from home two days a week."],
      ["unmanageable", "adj", "too large or difficult to deal with", "After the merger, her inbox became unmanageable."],
      ["burnout", "noun", "extreme tiredness and loss of motivation caused by long-term stress at work", "Many junior doctors report symptoms of burnout within three years."],
      ["tangible", "adj", "real and able to be shown or measured", "The new schedule brought tangible benefits: fewer errors and fewer resignations."],
      ["disengaged", "adj", "no longer interested in or committed to your work", "Disengaged employees do the minimum and rarely suggest improvements."],
      ["incentivise", "verb", "encourage someone to do something by offering a reward", "The firm incentivised cycling to work with a monthly bonus."],
      ["remuneration", "noun", "the total payment someone receives for their work (formal)", "Remuneration for board members includes shares as well as salary."],
      ["encroach on", "verb", "gradually take over time or space that belongs to something else", "Work emails increasingly encroach on family time."],
      ["morale", "noun", "the level of confidence and enthusiasm in a group", "Morale improved once managers began explaining their decisions."],
      ["counterproductive", "adj", "having the opposite effect to the one intended", "Monitoring staff every minute can be counterproductive, because it destroys trust."],
      ["overstate", "verb", "say that something is larger or more important than it really is", "The report overstated the savings by ignoring training costs."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Hours at a desk are a weak [[proxy]] for real output.",
          "Before the trial, the firm measured errors for three months to set a [[baseline]].",
          "Staff [[turnover]] fell from 22% to 9% after the change.",
          "After six months of seventy-hour weeks, she was suffering from [[burnout]].",
          "Free lunches failed to [[incentivise]] staff to come into the office.",
          "Without clear limits, work can [[encroach on]] evenings and weekends.",
          "Paying people for hours rather than results can be [[counterproductive]].",
          "The benefits of the scheme were real and [[tangible]], not just a matter of opinion.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the word that is correct and natural in each sentence.",
        items: [
          { q: "Team ___ was low after the announcement of job cuts.", options: ["moral", "morale", "morality"], answer: 1 },
          { q: "Young employees who feel ignored quickly become ___.", options: ["disengaged", "disengaging", "disengagement"], answer: 0 },
          { q: "Managers should have some ___ over flexible hours.", options: ["discreet", "discrete", "discretion"], answer: 2 },
          { q: "The company was criticised for ___ the benefits of the new policy.", options: ["overstating", "overstatement", "overstated"], answer: 0 },
          { q: "The workload was ___ redistributed after two staff resigned.", options: ["fair", "fairly", "fairness"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Inverted and implied conditionals",
    notice:
      "Find these in the passage: Were these proxies reliable, there would be little to discuss / Without a deliberate effort to measure output … a firm would see nothing wrong / Had she relied on the usual indicators … she would have concluded / Given a different kind of workload … might have been very different / Should this finding be taken seriously / but for Halden & Moe's decision … its trial would never have begun. Where is if? Rewrite two of them with if and compare the tone.",
    rules: [
      ["Were + subject + adjective / noun / to-infinitive (= If … were / If … were to)", "Were these proxies reliable, there would be little to discuss.", "A formal second conditional for a present or future situation that is unreal or unlikely. Were … to + verb sounds tentative: Were shorter weeks to be imposed …"],
      ["Had + subject + past participle (= If … had)", "Had she relied on the usual indicators, she later admitted, she would have concluded that all was well", "A formal third conditional for the unreal past. Useful in Task 2 examples and Speaking Part 2 reflections."],
      ["Should + subject + base form (= If … happens to)", "Should this finding be taken seriously, the implication is uncomfortable for many managers", "A tentative first conditional for something possible but not certain. The result can be in the present or future."],
      ["Without / But for + noun phrase (= if there were not / if it had not been for)", "Without a deliberate effort to measure output rather than attendance, a firm would see nothing wrong.", "The condition is hidden in a phrase; the main clause still needs would / would have. But for is formal and usually refers to the past."],
      ["Given / With + noun phrase, or otherwise (= if … / if not)", "Given a different kind of workload, she believes, the outcome for that team might have been very different.", "Compact and precise. Otherwise at the start of a sentence means if this were not true / if not."],
    ],
    signals: {
      head: ["With if", "Inverted or implied"],
      rows: [
        ["If staff had been consulted, the plan would have worked.", "Had staff been consulted, the plan would have worked."],
        ["If the government were to cut hours, …", "Were the government to cut hours, …"],
        ["If the results are confirmed, …", "Should the results be confirmed, …"],
        ["If it had not been for the trial, …", "But for the trial, … / Without the trial, …"],
        ["If you give people clear goals, they work better.", "Given clear goals, people work better."],
      ],
    },
    trap: [
      { wrong: "Had I knew about the trial earlier, I would have applied.", right: "Had I known about the trial earlier, I would have applied.", why: "Had + subject is followed by the past participle (known), not the past simple." },
      { wrong: "If were employers to cut hours, staff would be happier.", right: "Were employers to cut hours, staff would be happier.", why: "Inversion replaces if; never use both. After Were + subject, use to + base form for an action." },
      { wrong: "Without the flexible schedule, I cannot finish my degree last year.", right: "Without the flexible schedule, I could not have finished my degree last year.", why: "An implied condition still needs the conditional verb form in the main clause: here an unreal past, so could not have + past participle." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. The correct form",
        instruction: "Choose the correct option.",
        items: [
          { q: "___ the company measured turnover earlier, it would have saved millions.", options: ["Had", "Were", "Should"], answer: 0 },
          { q: "___ you need any further information, please contact the HR office.", options: ["Were", "Should", "Had"], answer: 1 },
          { q: "___ the four-day week to become law, many small firms would struggle.", options: ["Should", "Had", "Were"], answer: 2 },
          { q: "But for her manager's support, she ___ the job within a month.", options: ["would leave", "would have left", "will have left"], answer: 1 },
          { q: "___ more control over their hours, most employees report less stress.", options: ["Given", "Unless", "Had"], answer: 0 },
          { q: "We need to reduce meetings; ___, nobody will have time for real work.", options: ["otherwise", "without", "but for"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Rewrite formally",
        instruction: "Complete the second sentence so that it means the same as the first. Use two to four words.",
        items: [
          "If the firm had not measured errors, it would not have noticed the improvement. → [[Had the firm not]] measured errors, it would not have noticed the improvement.",
          "If staff were given more control, they would feel less stressed. → [[Were staff given]] more control, they would feel less stressed.",
          "If the trial succeeds, the policy will be extended to all offices. → [[Should the trial succeed]], the policy will be extended to all offices.",
          "If it had not been for the time audit, nobody would have cut the meetings. → [[But for the|Without the]] time audit, nobody would have cut the meetings.",
          "If there were no clear targets, the trial would be meaningless. → [[Without clear targets]], the trial would be meaningless.",
          "If the government were to ban late-night emails, firms would protest. → [[Were the government to]] ban late-night emails, firms would protest.",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's sentences",
        instruction: "These sentences come from Band 7.5–8 essays and Speaking answers. Each has one mistake with a conditional. Write the correct sentence.",
        items: [
          { q: "Had the company listened to its staff, it would not lose so many good engineers last year.", answer: "Had the company listened to its staff, it would not have lost so many good engineers last year." },
          { q: "Were people to working fewer hours, they would have more time for their families.", answer: "Were people to work fewer hours, they would have more time for their families." },
          { q: "Should the policy will succeed, other companies will copy it.", answer: "Should the policy succeed, other companies will copy it." },
          { q: "Without my colleagues' help, I would never finish the project on time last month.", answer: "Without my colleagues' help, I would never have finished the project on time last month." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 3: does hybrid working pay off?",
    context: "You will hear two business students, Chloe and Minh, planning a seminar presentation on the question: Do the advantages of hybrid working outweigh the disadvantages? Listen for the decisions they reach, and for facts that are corrected.",
    speakers: {
      Chloe: "female, American, business student, quick and energetic",
      Minh: "male, Vietnamese, speaks clear British English, business student, thoughtful and precise",
    },
    script: [
      ["Chloe", "OK, so the question for our seminar is whether the advantages of hybrid working outweigh the disadvantages. I think we should start by deciding whether we're actually going to take a side."],
      ["Minh", "I'd rather we did. If we just list pros and cons, it'll sound like every other group. And Dr Patel said last week that the strongest presentations always reach a conclusion."],
      ["Chloe", "Agreed. So what's our conclusion? From what we've read, I'd say yes, on balance the advantages win."],
      ["Minh", "For employees, maybe. For employers, I'm less sure. Had you asked me a month ago, I'd have said it was obvious, but some of the reading has made me think the benefits are overstated."],
      ["Chloe", "Such as?"],
      ["Minh", "Well, the productivity claims. Most of the studies showing that people work harder at home rely on what the workers say themselves. People report being more productive, but in the bank case study, output was flat. What actually changed was that people were happier."],
      ["Chloe", "But that's not nothing. Happier staff don't leave, and turnover is expensive. The bank's report said recruitment costs fell by about a third."],
      ["Minh", "Did it? I thought a third was the fall in sick days."],
      ["Chloe", "Oh, you're right, sorry. Sick days fell by a third. Recruitment costs were down by a quarter."],
      ["Minh", "OK, so the tangible benefit for the employer is keeping people, rather than productivity. I think we should make that distinction really clear."],
      ["Chloe", "Definitely. Now, the disadvantages. The obvious one is that the boundaries blur. Work encroaches on your evenings because the laptop's always there on the kitchen table."],
      ["Minh", "And that's linked to burnout. The journal article on burnout was really good on that. People working from home were less likely to take proper breaks and more likely to answer messages late at night."],
      ["Chloe", "Although that article used data from the first year of the pandemic, when everyone was at home full-time, often with children around. I'm not sure it tells us much about hybrid working now."],
      ["Minh", "Fair point. We can still use it, but we'll say clearly that it's about full-time remote work in very unusual conditions."],
      ["Chloe", "Then there's the effect on junior staff. In the government survey, a lot of managers said that new employees learn much more slowly when they can't overhear experienced colleagues, and some become disengaged because they never feel part of the team."],
      ["Minh", "That's the point I find most convincing, actually. If I were a graduate starting my first job, I wouldn't want to be at home five days a week. Let's make the survey our main evidence for that section. It's big, it's recent and it's independent."],
      ["Chloe", "Good. So how do firms deal with it? Some have tried to incentivise people to come in, with free lunches and that kind of thing."],
      ["Minh", "Which the guest on that podcast said was counterproductive. People resented being bribed to come to the office. What worked better was giving teams the discretion to agree their own office days, so that people come in when the colleagues they need are there."],
      ["Chloe", "Mm, but that was one manager's opinion. I wouldn't build an argument on it."],
      ["Minh", "No, but we could mention it as an example, as long as we don't present it as evidence."],
      ["Chloe", "OK. And I found a newspaper article about firms cutting remuneration for staff who choose to work remotely full-time."],
      ["Minh", "That's interesting, but it's really a separate debate, and we've only got fifteen minutes. Let's leave it out."],
      ["Chloe", "Fine. What about the bank's own report? It says morale went up after hybrid working was introduced."],
      ["Minh", "The bank's own report, though. They'd hardly publish one saying it went down. I'd treat that with caution."],
      ["Chloe", "True. So where does that leave our conclusion?"],
      ["Minh", "Something like this: the advantages outweigh the disadvantages, provided that firms protect junior staff and set clear limits on contact out of hours. Without those conditions, I'm not convinced they would."],
      ["Chloe", "I like that. It's a position, but a qualified one. Shall I draft the introduction tonight, and you do the section on junior staff? We can meet on Thursday to put it together."],
      ["Minh", "Thursday's good. Not Wednesday, though. I've got a lab all afternoon."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Multiple choice",
        instruction: "Choose the correct letter, a, b or c. Speakers often correct themselves or each other: wait for the final version.",
        items: [
          { q: "1. Why does Minh want the presentation to take a clear position?", options: ["Their tutor said the best groups reach a conclusion.", "A list of pros and cons would take too long.", "Chloe has already made up her mind."], answer: 0 },
          { q: "2. What does Minh say about claims that people are more productive at home?", options: ["They come mainly from employers.", "They are based largely on workers' own reports.", "They apply only to the banking sector."], answer: 1 },
          { q: "3. According to the bank's report, recruitment costs fell by", options: ["a third.", "a half.", "a quarter."], answer: 2 },
          { q: "4. What is Chloe's concern about the journal article on burnout?", options: ["Its data come from a period of full-time home working.", "It does not explain how burnout was measured.", "It focuses only on junior employees."], answer: 0 },
          { q: "5. What conclusion do the students finally agree on?", options: ["The disadvantages are greater for employers.", "The advantages win, but only under certain conditions.", "The evidence is too weak to reach a conclusion."], answer: 1 },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Matching",
        instruction: "What do the students decide to do with each source? Choose the correct letter, A–F. There are more options than you need.",
        items: [
          { q: "6. the journal article on burnout", options: ["A use it as their main evidence", "B use it, but explain its context", "C mention it only as an example", "D treat it with caution because of possible bias", "E leave it out because of time", "F replace it with a newer source"], answer: 1 },
          { q: "7. the government survey", options: ["A use it as their main evidence", "B use it, but explain its context", "C mention it only as an example", "D treat it with caution because of possible bias", "E leave it out because of time", "F replace it with a newer source"], answer: 0 },
          { q: "8. the podcast interview", options: ["A use it as their main evidence", "B use it, but explain its context", "C mention it only as an example", "D treat it with caution because of possible bias", "E leave it out because of time", "F replace it with a newer source"], answer: 2 },
          { q: "9. the newspaper article on pay", options: ["A use it as their main evidence", "B use it, but explain its context", "C mention it only as an example", "D treat it with caution because of possible bias", "E leave it out because of time", "F replace it with a newer source"], answer: 4 },
          { q: "10. the bank's own report", options: ["A use it as their main evidence", "B use it, but explain its context", "C mention it only as an example", "D treat it with caution because of possible bias", "E leave it out because of time", "F replace it with a newer source"], answer: 3 },
        ],
      },
    ],
  },

  pron: {
    title: "Weak forms in conditional speech",
    explain: [
      "In fluent speech, the auxiliaries in conditionals are weak: would → /wəd/ or 'd; have → /əv/; had → /həd/ or 'd; were → /wə/; could have → /ˈkʊdəv/. So I would have said sounds like I'd've said, and if I had known sounds like if I'd known.",
      "The stress falls on the main verbs and the key ideas, not on would, have or had: I'd've SAID it was OBvious. Stressing every auxiliary makes speech slow and mechanical, which lowers Fluency and Pronunciation.",
      "Use the full, strong form only for emphasis or at the end of a short answer: A: You wouldn't have gone. B: I WOULD have.",
    ],
    drill: [
      "If I'd KNOWN, | I'd've SAID something.",
      "I'd've LEFT | if they hadn't CHANGED the schedule.",
      "Had she ASKED, | they could've HELPED.",
      "Were they to CUT hours, | it'd be a different STORy.",
      "If I were STARTing out, | I wouldn't want to be at HOME.",
      "We should've MEASured it | from the START.",
      "Without that SUPport, | I'd never've FINished.",
    ],
    practice: [
      {
        kind: "choice",
        title: "How is it said in fluent speech?",
        instruction: "Choose the way each phrase is usually pronounced in natural, fluent conversation.",
        items: [
          { q: "I would have gone.", options: ["I WOULD HAVE gone.", "I'd've GONE.", "I would HAVE gone."], answer: 1 },
          { q: "If I had known …", options: ["If I'd KNOWN …", "If I HAD known …", "If I HAD KNOWN …"], answer: 0 },
          { q: "They could have asked.", options: ["They COULD HAVE asked.", "They could HAVE asked.", "They could've ASKED."], answer: 2 },
          { q: "If it were easier …", options: ["If it WERE easier …", "If it /wə/ EASier …", "If IT were easier …"], answer: 1 },
          { q: "A: You wouldn't have stayed. B: I would have!", options: ["I'd've!", "I WOULD have!", "I would've!"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you work or are you a student?",
      "What do you usually do to relax after a busy day?",
      "Do you prefer working alone or as part of a team?",
      "Would you like to work from home, at least some of the time?",
    ],
    card: {
      cue: "Describe a time when you had too much work to do.",
      points: ["when it was", "what you had to do", "how you managed it"],
      explain:
        "and explain what you learned from the experience. In your minute, note the situation in a few words, the two or three tasks that clashed, one decision that changed things, and the lesson. Then practise Part 3: the examiner will move from your story to society (work culture, employers, technology), so be ready to speculate with conditionals (Were companies to …, Had I …) and to weigh both sides before giving a view.",
    },
    notes: [
      "last spring: logistics job + IELTS + moving flat",
      "month-end report, client audit, IELTS mock",
      "first: worked till 1 a.m., mistakes, snapped at colleague",
      "manager: list, cut, delegate; audit deadline moved",
      "lesson: say no early; tired work = more work later",
    ],
    model: {
      band: "Band 9",
      text:
        "The time that comes to mind is last spring, when I was working full-time at a logistics company and preparing for IELTS in the evenings, and, just to make things more interesting, my family was moving flat.\n\nAt work, two big things landed in the same fortnight. One was the month-end report, which I'm responsible for and which can't really be late, and the other was an audit by one of our largest clients, which meant pulling together about three years' worth of shipping records. On top of that, I'd booked a full mock test for the Saturday in the middle of it all.\n\nMy first response, I'm slightly embarrassed to say, was simply to work longer. For about a week I was at my desk until one in the morning, and it was completely counterproductive. I made a couple of careless errors in the report, which took longer to fix than they would have taken to avoid, and I was short with a colleague who, in fairness, had done nothing wrong.\n\nWhat turned it around was a conversation with my manager. She asked me to write down everything I was doing, and then we went through the list together. Some of it could simply be dropped, some could go to a junior colleague who was actually quite keen to learn, and she rang the client and got the audit deadline moved back by a week. Had I asked for help on the first day rather than the eighth, I'd have saved myself a lot of stress.\n\nSo the main lesson for me was that saying no, or at least saying not yet, early on is far more useful than saying yes to everything and then struggling. And I've also learned that tired work isn't really a saving of time; it just creates more work later. These days, if I can see a crunch coming, I raise it straight away, while there's still room to move things around.",
    },
    part3: [
      "Why do people in some workplaces feel they have to stay late even when their work is finished?",
      "Do the advantages of working from home outweigh the disadvantages for young employees?",
      "Should governments limit working hours by law, or should this be left to employers and employees?",
      "How might the way people work change over the next twenty years?",
    ],
    phrases: [
      "Were companies to …, I suspect …",
      "Had I …, I'd have …",
      "Without …, I doubt whether …",
      "Given the right conditions, …",
      "That depends to a large extent on …",
      "On balance, I'd say the advantages outweigh …, provided that …",
      "I'm slightly embarrassed to say …",
      "What turned it around was …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Advantages outweigh disadvantages",
        task: 2,
        prompt:
          "In some countries, companies are introducing a four-day working week with no reduction in pay. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "290–330 words (at least 250 in the test)",
        plan: [
          { role: "Introduction", idea: "Paraphrase; a clear, qualified answer to outweigh", develop: ["advantages outweigh where work is judged by output", "not where output is tied directly to hours"] },
          { role: "Body 1", idea: "The advantages, weighed", develop: ["rest → fewer errors, less burnout", "lower turnover: a cost firms underestimate", "pressure to cut wasted time, e.g. meetings"] },
          { role: "Body 2", idea: "The disadvantages, and how serious they are", develop: ["hours-based sectors: work is redistributed, not reduced", "compressed days may intensify stress", "customers expect five-day availability"] },
          { role: "Body 3 / weighing", idea: "Why the balance still favours the change, with a condition", develop: ["most disadvantages are manageable through design (rotas, staggered days)", "the one that is not: sectors without extra staff → requires funding, not a ban"] },
          { role: "Conclusion", idea: "Restate the qualified judgement", develop: ["advantages outweigh where introduced with care"] },
        ],
        model:
          "A growing number of employers now offer a four-day week without any cut in pay. In my view, the advantages of this change clearly outweigh the disadvantages in jobs that are judged by their results, although the balance is far less certain in sectors where output depends directly on hours.\n\nThe benefits are substantial. Employees who have three days to recover tend to make fewer errors and are less prone to burnout, and in knowledge work a rested mind is often more valuable than an extra day at a desk. Employers also gain from lower staff turnover, a cost that many underestimate because recruiting and training replacements rarely appears as a single figure in the accounts. Perhaps most importantly, a shorter week forces organisations to remove wasted time, particularly unnecessary meetings, which would otherwise continue unchallenged.\n\nThe drawbacks are nonetheless real. In hospitals, schools and shops, someone must still cover the fifth day, so without additional staff the workload is merely redistributed onto colleagues. Compressing five days' work into four can also make each day more intense, and customers who expect a business to be available all week may take their custom elsewhere.\n\nOn balance, however, most of these problems can be solved through careful design rather than abandoning the idea. Staggered days off can keep an office open five days a week, and agreed output targets prevent the new schedule from simply squeezing the same hours into fewer days. Were the policy imposed on public services without extra funding, it would undoubtedly cause harm, but that is an argument for financing it properly, not for rejecting it.\n\nIn conclusion, a four-day week offers lasting gains in wellbeing, retention and efficiency, while its disadvantages are largely practical and can be managed. Provided that it is introduced with care, and with realistic support in hours-based sectors, its advantages outweigh its costs.",
        trap:
          "Do the advantages outweigh the disadvantages? is a question about weight, not a request for a list. Many Band 7–8 essays describe both sides equally and never say which is heavier. A Band 9 answer gives a clear judgement in the introduction, explains WHY one side weighs more (here: most disadvantages can be managed, the advantages are lasting), and repeats the same judgement in the conclusion.",
      },
      {
        label: "Writing Task 1 · Line graph",
        task: 1,
        prompt:
          "The graph below shows the percentage of employees in three sectors in one country who reported high levels of work-related stress between 2010 and 2025 (practice data; the figures are given in the table). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Employees reporting high work-related stress (%)",
          head: ["Year", "Healthcare", "Retail", "Technology"],
          rows: [
            ["2010", "32", "24", "18"],
            ["2015", "36", "27", "22"],
            ["2020", "49", "33", "35"],
            ["2025", "44", "30", "26"],
          ],
        },
        target: "180–200 words (at least 150 in the test)",
        plan: [
          { role: "Intro + overview", idea: "Paraphrase; all three rose overall and peaked in 2020; healthcare highest throughout; technology the most volatile", develop: ["no figures in the overview"] },
          { role: "Body 1", idea: "Healthcare and retail", develop: ["healthcare 32 → 36 → 49, then 44", "retail 24 → 33, then 30"] },
          { role: "Body 2", idea: "Technology: the sharpest rise and fall", develop: ["18 → 22 → 35 (overtook retail in 2020)", "fell to 26 in 2025, below retail again"] },
        ],
        model:
          "The graph shows the proportion of employees in healthcare, retail and technology who reported high levels of work-related stress in one country between 2010 and 2025.\n\nOverall, stress increased in all three sectors over the period, peaking in 2020 before easing somewhat. Healthcare workers reported the highest levels throughout, while the technology sector showed the most dramatic fluctuations.\n\nIn healthcare, the figure rose gradually from 32% in 2010 to 36% in 2015, before climbing steeply to 49% in 2020, almost half of all employees. Although it then fell back to 44% in 2025, it remained well above the levels in the other two sectors. Retail followed a similar but much flatter pattern, rising from 24% to a peak of 33% in 2020 and ending the period at 30%.\n\nThe technology sector began with the lowest figure, at just 18%, which edged up to 22% in 2015. Over the next five years, however, it surged to 35%, briefly overtaking retail. This rise was not sustained: by 2025 the proportion had dropped to 26%, once again below the figure for retail, though still eight percentage points higher than in 2010.",
      },
    ],
  },

  study: {
    grammar: [
      ["Were + subject + adjective", "Were these proxies reliable, there would be little to discuss", "formal unreal present"],
      ["Had + subject + past participle", "Had she relied on the usual indicators, she later admitted, she would have concluded that all was well", "formal unreal past"],
      ["Without + noun phrase (implied condition)", "Without a deliberate effort to measure output rather than attendance, a firm would see nothing wrong", "the condition is hidden in a phrase"],
      ["But for + noun phrase", "but for Halden & Moe's decision to measure the hidden cost of turnover, its trial would never have begun", "formal: if it had not been for"],
    ],
    vocab: [
      ["presenteeism", "being at work while unable to work properly"],
      ["proxy", "something used to measure something else"],
      ["turnover", "the rate at which staff leave and are replaced"],
      ["baseline", "a starting measurement for comparison"],
      ["unmanageable", "too large or difficult to deal with"],
      ["discretion", "the freedom to decide"],
      ["burnout", "exhaustion caused by long-term work stress"],
      ["counterproductive", "having the opposite effect to the one intended"],
    ],
    phrases: [
      "fallen back on what they can measure",
      "a sign of commitment",
      "the scale of the problem became clear",
      "not uniformly so",
      "moved the overflow into their evenings",
      "a redistribution of authority",
      "a saving of time",
      "on balance",
    ],
    sentences: [
      "The lesson is rather that what an organisation chooses to count shapes what it values.",
      "Two people with identical workloads can experience very different levels of strain depending on whether they have a say in how that work is organised.",
      "Were the policy imposed on public services without extra funding, it would undoubtedly cause harm, but that is an argument for financing it properly, not for rejecting it.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "[[Had]] the manager listened earlier, three engineers would not have resigned.",
        "[[Were]] the government to cut the working week, small firms would need support.",
        "[[Should]] the trial succeed, the policy will be extended to every office.",
        "But [[for]] the time audit, nobody would have noticed how many meetings there were.",
        "We must reduce the workload; [[otherwise]], staff turnover will keep rising.",
        "Hours at a desk are a poor [[proxy]] for productivity.",
        "Coming to work while ill, or [[presenteeism]], costs firms more than absence.",
        "Late-night emails increasingly [[encroach]] on family time.",
        "Free lunches turned out to be [[counterproductive]]: staff felt they were being bribed.",
      ],
    },
  ],

  vnTip:
    "Câu điều kiện đảo ngữ là điểm cộng ở Band 9 nhưng cũng là chỗ dễ mất điểm: Had + quá khứ phân từ (Had I known, không phải Had I knew), Were + chủ ngữ + to + động từ nguyên mẫu, Should + động từ nguyên mẫu (không có will), và tuyệt đối không dùng If cùng lúc với đảo ngữ. Với without / but for, mệnh đề chính vẫn phải là would hoặc would have. Khi nói, người Việt thường đọc rõ từng từ would have, nghe chậm và cứng; hãy luyện dạng yếu I'd've, could've, if I'd known và dồn trọng âm vào động từ chính. Với đề \"advantages outweigh\", phải nói rõ bên nào nặng hơn và vì sao, không chỉ liệt kê hai bên.",
};
