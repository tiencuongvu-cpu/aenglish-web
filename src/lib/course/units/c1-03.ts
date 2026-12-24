/** C1 Unit 3, "Science and ethics". Original material, written to the CEFR. All research, cases and data described are invented. */
import type { CourseUnit } from "../types";

export const C1_03: CourseUnit = {
  level: "C1",
  no: 3,
  code: "C1-03",
  title: "Science and ethics",
  theme: "Science",
  topic: "science",
  ielts: "C1 Advanced Writing: essay and report; C1 Advanced Speaking: long turn and collaborative task",
  goals: [
    "read a long article about research ethics and follow how the writer balances different arguments",
    "use inversion after negative and limiting adverbials for emphasis (Not only…, Rarely…, Only after…)",
    "take notes on a lecture about the questions researchers must ask before a study begins",
    "use emphatic stress to stress a contrast or to insist that something is true",
    "compare pictures of science in people's lives, and discuss with a partner why some research raises difficult questions (C1 Advanced Speaking)",
    "write a C1 Advanced essay on which research needs the strictest rules and a report on a college science week",
  ],

  warmup: {
    intro: "Work in small groups. Discuss these questions, then share your most interesting answer with the class.",
    questions: [
      "Have you ever given personal information to an app or website without reading the terms? Why?",
      "Would you volunteer to test a new medicine if you were paid for it? What would you want to know first?",
      "Who should decide whether a piece of research is acceptable: scientists, governments or ordinary people?",
    ],
  },

  reading: {
    title: "The questions science cannot answer alone",
    lead: "Research moves faster than ever. The writer argues that deciding whether a study should go ahead is now as important as deciding whether it will work.",
    paras: [
      "Rarely has science moved as quickly as it does today. A laboratory can now read a person's entire genetic code in a matter of hours, and a single smartphone app can gather health information from a million users in a week. Not only has the pace of discovery increased, but the questions that discovery raises have also become harder to answer. Should a study go ahead if its benefits are large but uncertain and its risks are small but real? Who should decide, and when?",
      "For much of the twentieth century, the answer was simple: scientists decided. Research was judged by whether it was interesting and whether it worked, and ethical questions were treated as a matter for philosophers rather than for working researchers. Only after a project was finished did anyone ask whether it should have been done at all, and by then it was usually too late to change anything. Researchers were trusted to police themselves, and most did so honestly; the difficulty was that honest people can still fail to see the consequences of their own work. That arrangement has gradually given way to a different model, in which ethical review is built into a study from its earliest stage.",
      "The principle at the centre of this model is informed consent: people who take part in research must understand what they are agreeing to and must be free to refuse. In a laboratory, this is relatively easy to achieve. Online, it is not. Consider a step-counting app used by tens of thousands of office workers in Hồ Chí Minh City, whose makers shared anonymised data with a university team studying heart health. Every user had ticked a box accepting the terms and conditions. Seldom, however, do users read those terms, and fewer still realise that their walking habits might one day appear in a research paper. Legally, consent had been given. Ethically, the case is far less clear.",
      "A second principle concerns fairness: those who carry the risks of research should also share in its benefits. A team developing a salt-tolerant rice variety, for example, might test it on farms in the Mekong Delta, where rising salt levels in the soil already threaten harvests. If the trial succeeds, the farmers who lent their fields and their time deserve access to the seeds on reasonable terms. Too often in the past, communities have contributed to research and then watched its rewards go elsewhere. Fairness also applies to who is asked to take part. If a new medicine is tested only on young, healthy men, for instance, doctors may know very little about how it affects older women.",
      "In most universities and hospitals, these principles are enforced by ethics committees, which must approve a study before it begins. Their work is essential, but it attracts criticism. Researchers complain that committees are slow, that they demand endless paperwork, and that they sometimes focus on the wording of a consent form rather than on the real risks of a project. Such complaints deserve a hearing. Under no circumstances, though, should the solution be to weaken the review itself; the aim should be to make it faster and more focused on what genuinely matters.",
      "A more recent development is the involvement of ordinary citizens in decisions about research. In one city, a panel of twenty-four randomly selected residents was asked to advise on a proposal to test wastewater from different neighbourhoods for signs of infectious disease. The method could warn health officials of an outbreak days before patients reached hospital, but residents feared that their districts might be labelled as unhealthy. After three weekends of discussion, the panel supported the project on one condition: results would be published only for areas large enough to prevent any single street from being identified. Not once, the organisers reported, did the panel reject the science itself; what it shaped was how the science would be used.",
      "None of this means that ethics should be allowed to paralyse research. Every new treatment carries some risk when it is first tested on humans, and if scientists waited for complete certainty, no new medicine would ever reach a patient. Excessive caution has costs of its own, even if they are harder to see: the patients who wait an extra year for a treatment rarely appear in any report. The task of ethical review is not to remove risk altogether but to make sure that it is understood, kept as low as possible and accepted freely by the people who bear it.",
      "Only when scientists, ethicists and the public begin talking at the start of a project, rather than at the end, can these questions be answered well. That conversation takes time, and it rarely produces perfect agreement. But science depends on public trust, and trust, once lost, is extraordinarily difficult to rebuild.",
    ],
    words: 0,
    tasks: [
      {
        kind: "match",
        title: "C1 Advanced Reading Part 8: Multiple matching",
        instruction: "For questions 1–7, choose from the paragraphs (A–H). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        items: [
          {
            q: "In which paragraph does the writer say that ethical questions were once considered only after research was complete?",
            answer: 1,
          },
          {
            q: "explain why it is harder to obtain genuine agreement online than in a laboratory?",
            answer: 2,
          },
          {
            q: "argue that people who take risks for research should also benefit from it?",
            answer: 3,
          },
          {
            q: "report complaints about the groups that approve research?",
            answer: 4,
          },
          {
            q: "describe members of the public being asked for their views on a proposal?",
            answer: 5,
          },
          {
            q: "warn that being too careful also has a price?",
            answer: 6,
          },
          {
            q: "say when discussions about research ethics should begin?",
            answer: 7,
          },
        ],
      },
      {
        kind: "choice",
        title: "C1 Advanced Reading Part 5: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which you think fits best according to the text.",
        items: [
          { q: "What is the writer's main point about the step-counting app?", options: ["The company broke the law by sharing the data.", "Consent that is legal is not necessarily meaningful.", "Research using online data should not be allowed.", "Most users read the terms before agreeing to them."], answer: 1 },
          { q: "What did the citizens' panel change about the wastewater project?", options: ["the method used to test the water", "the number of neighbourhoods tested", "how the results would be made public", "who would pay for the testing"], answer: 2 },
          { q: "According to the writer, the purpose of ethical review is to", options: ["make sure risks are understood, minimised and freely accepted", "remove all risk from research involving humans", "slow down research that is too ambitious", "protect universities from legal problems"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose ONE WORD AND/OR A NUMBER from the text for each answer.",
        items: [
          "People who take part in research must understand what they are agreeing to and be free to [[refuse]].",
          "The rice trial would take place where rising salt levels in the [[soil]] threaten harvests.",
          "The citizens' panel had [[twenty-four|24]] members, chosen at random.",
          "The writer warns that public trust, once lost, is very difficult to [[rebuild]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["ethical", "adj", "connected with what is morally right and wrong", "Is it ethical to test cosmetics on animals?"],
      ["informed consent", "noun", "agreement to take part in something, given after you understand what it involves", "The hospital must obtain informed consent before any operation."],
      ["anonymised", "adj", "with names and personal details removed so that people cannot be identified", "The school shared anonymised exam results with the researchers."],
      ["variety", "noun", "a type of plant or crop that is different from others of the same kind", "This new variety of mango ripens a month earlier."],
      ["enforce", "verb", "make sure that people obey a rule or law", "The new speed limit will be strictly enforced."],
      ["paperwork", "noun", "forms and documents you must complete, often seen as boring", "Teachers spend too much time on paperwork."],
      ["deserve a hearing", "phrase", "be worth listening to and considering seriously", "Even unpopular ideas deserve a hearing."],
      ["outbreak", "noun", "the sudden start of a disease in a place", "There was an outbreak of flu at the school in March."],
      ["paralyse", "verb", "make something unable to work or move forward", "Endless meetings can paralyse a company."],
      ["bear", "verb", "accept or carry a cost, a risk or a responsibility", "Who will bear the cost of the repairs?"],
      ["scrutiny", "noun", "careful and detailed examination", "The new rules came under close scrutiny from parents."],
      ["participant", "noun", "a person who takes part in an activity or study", "Each participant received a small gift."],
      ["trial", "noun", "a test of something new, such as a medicine or a crop, to see how well it works", "The new teaching method is in its first year of trials."],
      ["rigorous", "adj", "very careful and thorough", "The data went through a rigorous checking process."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "The names were removed, so all the [[anonymised]] records could be shared safely.",
          "After an [[outbreak]] of food poisoning, the restaurant was closed for a week.",
          "Patients in the [[trial]] took the new medicine for six months.",
          "The company, not the customers, should [[bear]] the cost of the mistake.",
          "Her proposal is unusual, but I think it [[deserves]] a hearing.",
          "Every [[participant]] in the survey was asked the same ten questions.",
        ],
      },
    ],
  },

  grammar: {
    title: "Inversion for emphasis",
    notice: "Find these sentences in the text. What comes straight after the words in bold? Is it the subject or an auxiliary verb? Rarely has science moved as quickly as it does today. / Only after a project was finished did anyone ask … / Seldom, however, do users read those terms … / Under no circumstances, though, should the solution be …",
    rules: [
      ["Not only + auxiliary + subject …, but … also", "Not only has the pace of discovery increased, but the questions that discovery raises have also become harder to answer.", "Adds a second, stronger point. Use do / does / did if there is no other auxiliary: Not only did it fail, but …"],
      ["Rarely / Seldom / Never + auxiliary + subject", "Seldom, however, do users read those terms", "Stresses how unusual something is. Formal; common in essays and speeches."],
      ["Only after / Only when + clause, + auxiliary + subject", "Only after a project was finished did anyone ask whether it should have been done at all", "The inversion is in the main clause, not in the clause after Only after / Only when."],
      ["Under no circumstances / On no account + auxiliary + subject", "Under no circumstances, though, should the solution be to weaken the review itself", "A very strong negative: it must never happen."],
      ["Little + did + subject + verb", "Little did she expect that question, but it was a good one.", "Shows that someone did not know or expect something at all."],
    ],
    signals: {
      head: ["Adverbial", "Example"],
      rows: [
        ["Not only", "Not only is it cheaper, but it is also safer."],
        ["Rarely / Seldom / Never (before)", "Never before have so many people taken part."],
        ["Only after / Only when / Only then", "Only then did they understand the risk."],
        ["Under no circumstances / On no account / Not once", "Not once did the panel reject the science."],
        ["Little", "Little did they know what would happen."],
      ],
    },
    trap: [
      { wrong: "Not only the research is expensive, but it is also slow.", right: "Not only is the research expensive, but it is also slow.", why: "After Not only at the start of a sentence, put the auxiliary or be before the subject, as in a question." },
      { wrong: "Rarely scientists agree on everything.", right: "Rarely do scientists agree on everything.", why: "With no other auxiliary in the sentence, add do / does / did before the subject." },
      { wrong: "Only after the results were published they realised the mistake.", right: "Only after the results were published did they realise the mistake.", why: "Do not invert the clause after Only after. Invert the main clause that follows it." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "Rarely ___ such a large study been carried out in this country.", options: ["has", "it has", "have"], answer: 0 },
          { q: "Not only ___ expensive, but it was also slow.", options: ["the trial was", "was the trial", "did the trial"], answer: 1 },
          { q: "Only when the data were checked again ___ the mistake.", options: ["they noticed", "they did notice", "did they notice"], answer: 2 },
          { q: "Under no circumstances ___ share participants' names with anyone.", options: ["you should", "should you", "you must"], answer: 1 },
          { q: "Little ___ that the results would change medicine for ever.", options: ["did the team realise", "the team realised", "the team did realise"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Add the missing auxiliary",
        instruction: "Write one auxiliary verb in each gap.",
        items: [
          "Never before [[have]] so many people taken part in a single study.",
          "Seldom [[do]] patients read the whole information sheet.",
          "Not only [[did]] the panel support the project, but it also improved it.",
          "Only after the committee had approved the plan [[could|did]] the team begin.",
          "On no account [[should|must]] data be shared without consent.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite with inversion",
        instruction: "Rewrite each sentence, starting with the words in brackets. Keep the meaning the same.",
        items: [
          { q: "Scientists rarely admit that they were wrong. (Rarely)", answer: "Rarely do scientists admit that they were wrong." },
          { q: "The study was expensive, and it was also dangerous. (Not only)", answer: "Not only was the study expensive, but it was also dangerous." },
          { q: "We understood the risks only after the trial ended. (Only after)", answer: "Only after the trial ended did we understand the risks." },
          { q: "You must not change the data under any circumstances. (Under no circumstances)", answer: "Under no circumstances must you change the data." },
          { q: "The volunteers had no idea that the study would become famous. (Little)", answer: "Little did the volunteers know that the study would become famous." },
        ],
      },
    ],
  },

  listening: {
    title: "Lecture: three questions before any study begins",
    context: "You will hear part of a lecture on research methods. The lecturer talks about research ethics and then describes a case study.",
    speakers: {
      Lecturer: "male, British, university professor, measured and friendly",
    },
    script: [
      ["Lecturer", "Good morning. In today's lecture, I'm going to look at research ethics, not as a list of rules, but as a set of questions that every researcher should ask before a study begins. I'll focus on three of them, and then I'll finish with a short case study."],
      ["Lecturer", "The first question is this: do the participants genuinely understand what they're agreeing to? Notice the word genuinely. A signature on a form is evidence of consent, but it isn't the same thing as understanding. Anyone who's ever signed a twelve-page form without reading it knows the difference. So in our department, we now ask participants to explain the study back to us in their own words before they sign. It takes about five minutes, and it's remarkably good at catching misunderstandings."],
      ["Lecturer", "The second question is about the balance between harm and benefit. Not only must the risks be small, they must also be justified by what the study might achieve. A study that exposes volunteers to even minor discomfort needs a clear and realistic benefit. And I want to stress the word realistic. Researchers are, understandably, optimistic about their own work, which is precisely why their plans need outside scrutiny."],
      ["Lecturer", "The third question is about fairness. Who is being asked to take part, and why? There's always a temptation to recruit the people who are easiest to reach, which very often means students, or people who need the small payment that studies offer. Neither is wrong in itself. But if the same groups carry the risks of research again and again, while others enjoy most of the benefits, something has gone wrong. So when you design a study, ask yourself honestly who isn't in your sample, and why."],
      ["Lecturer", "Now, the case study. A few years ago, a colleague of mine wanted to study sleep patterns in teenagers. She planned to give wristbands to a group of secondary school students for two weeks. Simple enough, you might think. After all, wearing a wristband is hardly dangerous. But the ethics committee raised three issues."],
      ["Lecturer", "First, because the participants were under eighteen, she needed consent from their parents, but also what we call assent from the teenagers themselves. In other words, no child would take part just because a parent had signed. Second, the wristbands recorded location as well as sleep, which wasn't necessary for the study, so she switched that function off. And third, the committee asked what would happen if the data suggested a serious health problem. Little did she expect that question, but it was a good one. In the end, she arranged for a school nurse to contact any family whose child's results gave cause for concern."],
      ["Lecturer", "Did all this slow the study down? Yes, by about two months. Was the study better as a result? Undoubtedly. It was more rigorous, the families trusted it, and, rather nicely, almost every student who was invited agreed to take part."],
      ["Lecturer", "So, for next week, I'd like you to choose a study in your own field and ask those three questions about it. Come prepared to discuss what you find."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "C1 Advanced Listening Part 3: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          { q: "Why does the lecturer stress the word genuinely?", options: ["A signature does not prove that someone understands.", "Consent forms are usually too long.", "Participants often change their minds.", "Researchers rarely explain the risks."], answer: 0 },
          { q: "What does the lecturer say about researchers' optimism?", options: ["It helps them to recruit participants.", "It is usually justified by the results.", "It is the reason their plans need checking by others.", "It makes their results less reliable."], answer: 2 },
          { q: "What is the lecturer's concern about recruiting people who are easy to reach?", options: ["They may not give honest answers.", "The same groups may carry the risks again and again.", "They are often too busy to finish a study.", "They usually expect to be paid more."], answer: 1 },
          { q: "What was the overall effect of the ethics review on the sleep study?", options: ["It delayed the study but improved it.", "It led to the study being cancelled.", "It doubled the cost of the study.", "It made no real difference to the study."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "C1 Advanced Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "Before signing, participants explain the study in their [[own words]].",
          "This check takes about [[five minutes|5 minutes]].",
          "Researchers' plans need outside [[scrutiny]].",
          "Teenagers had to give [[assent]] as well as their parents' consent.",
          "The wristbands' [[location]] function was switched off.",
          "A [[school nurse]] would contact families if results gave cause for concern.",
        ],
      },
    ],
  },

  pron: {
    title: "Emphatic stress",
    explain: [
      "To insist that something is true, stress the auxiliary verb, or add do / does / did and stress it: I DID read the form. It DOES matter.",
      "In inverted sentences, the negative or limiting word at the start usually carries strong stress: NOT only …, NEVer before …, Under NO circumstances …",
      "To correct someone or make a contrast, stress the two words you are contrasting: It's not the SCIENCE they rejected. It's how it was USED.",
    ],
    drill: [
      "I DID read the form. I just didn't underSTAND it.",
      "NOT only must the risks be small, they must also be JUStified.",
      "Under NO circumstances should we weaken the review.",
      "NEVer before have so many people taken part.",
      "It's not the SCIence they rejected. It's how it was USED.",
      "Was the study better as a result? UnDOUBTedly.",
      "Ethics DOES matter, even in a small study.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Which word carries the emphatic stress?",
        instruction: "Read each exchange aloud. Choose the word in B's answer that carries the strongest stress.",
        items: [
          { q: "A: You didn't sign the consent form. B: I did sign it. I signed it on Monday.", options: ["I", "did", "it"], answer: 1 },
          { q: "A: The panel rejected the project. B: No, they supported it, on one condition.", options: ["they", "supported", "condition"], answer: 1 },
          { q: "B: Never before have so many volunteers taken part.", options: ["never", "so", "taken"], answer: 0 },
          { q: "A: So the problem was the method? B: The method was fine. The problem was the timing.", options: ["method", "problem", "timing"], answer: 2 },
          { q: "A: Ethics doesn't really matter in a small survey. B: It does matter, whatever the size of the study.", options: ["it", "does", "size"], answer: 1 },
          { q: "A: Did the parents give consent? B: The parents did, but the teenagers didn't.", options: ["parents", "did", "but"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    exam: "C1 Advanced",
    part1: [
      "Did you enjoy science subjects at school? Which one did you like most?",
      "Do you read or watch anything about science in your free time?",
      "What piece of technology could you not live without?",
      "Do you think science is more interesting now than when you were a child?",
    ],
    pictures: [
      "A scientist in a protective suit is examining plants in a laboratory where crops are being genetically modified.",
      "A doctor is explaining a consent form to a patient who is about to take part in a trial of a new medicine.",
      "A woman is wearing a smartwatch that is recording her heart rate and sleep, and looking at the data on her phone.",
    ],
    longTurn: {
      task: "Your pictures show situations in which science affects people's lives. Look at two of the pictures.",
      question: "What benefits might these developments bring? What concerns might people have about them?",
      partner: "Which of these developments would you be happiest to be part of? Why?",
    },
    collab: {
      task: "Here are some areas of science that raise difficult questions, and a question for you to discuss.",
      question: "Why do these areas of science raise difficult questions?",
      prompts: ["testing medicines on people", "editing human genes", "collecting health data", "animal research", "artificial intelligence"],
      decide: "Which area most needs strict rules?",
    },
    model: {
      band: "C1 Advanced: a strong answer (Grade A)",
      text:
        "I'll look at the medicine trial and the smartwatch. In both cases, science could bring real benefits. The trial might lead to a treatment for a disease that currently has none, and the smartwatch can spot problems like an irregular heartbeat long before the person notices any symptoms.\n\nThe concerns, though, are quite different. With the trial, the main worry is safety. Not only is the patient taking a medicine that hasn't been fully tested, but she may not fully understand the risks, however carefully the doctor explains the form. That's why informed consent matters so much.\n\nWith the smartwatch, the issue is privacy rather than physical risk. Health data is extremely valuable, and people rarely read who it's shared with. Even if it's anonymised, I've read that it can sometimes be traced back to individuals. So while the smartwatch looks far less dramatic than a medical trial, in the long run it might raise the more difficult questions.",
    },
    part4: [
      "Should there be limits on what scientists are allowed to research? Why or why not?",
      "Who should pay for scientific research: governments or private companies?",
      "How could ordinary people be more involved in decisions about science?",
    ],
    phrases: [
      "In both cases, science could bring …",
      "Not only is she taking …, but she may also …",
      "That's why informed consent matters so much.",
      "the issue is privacy rather than physical risk",
      "Even if it's anonymised, …",
      "Let's think about the risks first.",
      "That's a valid point, although …",
      "I think we can agree that … needs the strictest rules.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C1 Advanced Part 1 (essay)",
        task: 2,
        prompt:
          "Your class has attended a panel discussion on rules for scientific research. You have made the notes below.\n\nWhich kinds of research should be most strictly controlled?",
        notes: ["testing new medicines on people", "collecting people's personal data", "genetically modifying crops"],
        opinions: [
          "Strict rules slow down research that could save lives.",
          "People's data is used in ways they never agreed to.",
          "We don't know the long-term effects of changing our food.",
        ],
        instruction:
          "Write an essay discussing two of the kinds of research in your notes. You should explain which kind you think needs stricter control, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible.",
        target: "Write your essay in 220–260 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "Science should be free, within limits; medicines and data", develop: [] },
          { role: "Research 1", idea: "Medicine trials", develop: ["risk to volunteers; already tightly controlled", "rules can slow life-saving work"] },
          { role: "Research 2", idea: "Personal data", develop: ["millions affected without knowing; anonymised data traced back"] },
          { role: "Which needs stricter control", idea: "Data, with inversion for emphasis", develop: ["Rarely are people asked…"] },
          { role: "Conclusion", idea: "Data rules should catch up with medical ones", develop: [] },
        ],
        model:
          "Scientific progress depends on a degree of freedom, yet some kinds of research carry risks that society cannot ignore. Two areas which are often discussed in this context are trials of new medicines and the collection of personal data.\n\nTesting medicines on human volunteers is perhaps the most obvious case for regulation, since a mistake can cost lives. For this reason, trials are already subject to strict controls: volunteers must give informed consent, independent committees approve each stage, and trials can be stopped at the first sign of danger. Some researchers complain that these rules delay treatments that could save lives, and there is some truth in this. Nevertheless, the system generally works, and serious harm to volunteers is now rare.\n\nThe collection of personal data, by contrast, has grown far faster than the rules designed to control it. Researchers and companies routinely gather information about people's health, movements and habits, often through apps that few users read the conditions of. Even data described as anonymised can, in some cases, be traced back to individuals.\n\nIn my view, it is data collection that most urgently needs stricter control. Rarely are people asked directly whether their information may be used for research, and seldom do they know who holds it. Unlike a medicine trial, which affects a few hundred volunteers who have chosen to take part, data research can affect millions of people who are entirely unaware of it. The rules governing personal data should therefore be brought up to the standard that has long been expected in medicine.",
        trap: "Inversion (\"Rarely are people asked…\") is a strong C1 structure, but one or two examples are enough. Used in every paragraph, it sounds unnatural.",
      },
      {
        label: "Writing 2 · C1 Advanced Part 2 (report)",
        task: 2,
        prompt:
          "Your college recently held a science week to make science more interesting for students. The principal has asked you to write a report on the event. In your report, you should describe the most successful activities, explain what was less successful, and recommend how the event could be improved next year.\n\nWrite your report.",
        target: "Write your answer in 220–260 words in an appropriate style.",
        plan: [
          { role: "Introduction", idea: "Purpose; sources (feedback forms)", develop: [] },
          { role: "Successful", idea: "What worked", develop: ["hands-on lab sessions; the debate on gene editing"] },
          { role: "Less successful", idea: "What didn't", develop: ["long lectures; poor publicity"] },
          { role: "Recommendations", idea: "Two or three", develop: ["shorter talks with demonstrations; involve students in planning; advertise online"] },
          { role: "Conclusion", idea: "Worth repeating", develop: [] },
        ],
        model:
          "Report on the college science week\n\nIntroduction\nThe aim of this report is to assess the science week held last month and to suggest how it could be improved. It is based on feedback forms completed by around 120 students and on conversations with the organising staff.\n\nThe most successful activities\nBy far the most popular events were the hands-on sessions in the laboratories, where students extracted DNA from fruit and built simple circuits. Almost all participants rated these as excellent, mainly because they were able to do real experiments rather than simply watch. The evening debate on gene editing also attracted a large audience and led to lively discussion, which suggests that students are keen to explore the ethical side of science.\n\nLess successful aspects\nThe guest lectures, on the other hand, were poorly attended. Several students described them as too long and too technical, and some speakers made little attempt to connect their research to everyday life. In addition, many students only found out about the event after it had begun, as it was advertised mainly on posters.\n\nRecommendations\nFirstly, lectures should be limited to thirty minutes and include a demonstration or a question session. Secondly, a group of students could be invited to help plan the programme, which would ensure that the topics reflect their interests. Finally, the event should be promoted through the college's social media channels at least two weeks in advance.\n\nConclusion\nOverall, the science week was a worthwhile initiative, and with these changes it could become a highlight of the college year.",
      },
    ],
  },

  study: {
    grammar: [
      ["Not only + inversion", "Not only has the pace of discovery increased, but the questions that discovery raises have also become harder to answer.", "adds a second, stronger point"],
      ["Only after + inversion in the main clause", "Only after a project was finished did anyone ask whether it should have been done at all", "stresses that something happened too late"],
      ["Seldom + do + subject", "Seldom, however, do users read those terms", "stresses how rare something is"],
      ["Under no circumstances + should", "Under no circumstances, though, should the solution be to weaken the review itself", "a very strong negative recommendation"],
    ],
    vocab: [
      ["informed consent", "agreement given after you understand what is involved"],
      ["anonymised", "with personal details removed"],
      ["enforced", "made sure that people obey"],
      ["outbreak", "the sudden start of a disease"],
      ["paralyse", "stop something from working or moving forward"],
      ["bear", "accept or carry a risk or cost"],
    ],
    phrases: [
      "in a matter of hours",
      "ticked a box",
      "carry the risks",
      "on reasonable terms",
      "deserve a hearing",
      "on one condition",
      "kept as low as possible",
      "public trust",
    ],
    sentences: [
      "Legally, consent had been given.",
      "Ethically, the case is far less clear.",
      "But science depends on public trust, and trust, once lost, is extraordinarily difficult to rebuild.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "Not only [[was]] the trial successful, but it was also cheaper than expected.",
        "Seldom [[do]] people read the terms and conditions of an app.",
        "Researchers must obtain informed [[consent]] before a study begins.",
        "Only after the data had been checked [[did]] the team publish the results.",
        "The new law will be [[enforced]] by local health officials.",
        "The names were removed, so the records were completely [[anonymised|anonymous]].",
      ],
    },
  ],

  vnTip: "Câu đảo ngữ (Not only…, Rarely…, Only after…) giúp bài luận được đánh giá cao hơn về ngôn ngữ (Language), nhưng chỉ dùng 1–2 câu mỗi bài. Lỗi người Việt hay mắc là quên trợ động từ: viết \"Rarely scientists agree\" thay vì \"Rarely do scientists agree\". Mẹo: đọc phần sau trạng từ phủ định như một câu hỏi (do scientists agree?).",
};
