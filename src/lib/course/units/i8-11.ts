/** Academic IELTS Band 8+, Unit 11, "Learning for a lifetime". Original material. The researchers, studies, people, institutions and all data are invented. */
import type { CourseUnit } from "../types";

export const I8_11: CourseUnit = {
  level: "I8",
  no: 11,
  code: "I8-11",
  title: "Learning for a lifetime",
  theme: "Education and ageing",
  topic: "education",
  ielts: "Reading Passage 3 · Listening Part 3 · Task 1 pie charts · Speaking Parts 1–3",
  goals: [
    "complete a full Passage 3 with three question types in 20 minutes, managing time and the order of questions",
    "match findings to researchers and separate what each person claims from what the writer concludes",
    "punctuate long, complex sentences accurately: paired commas, semicolons, colons and fronted clauses",
    "follow a Part 3 discussion with three speakers and match people to the reasons they give",
    "use pausing and pitch to make long spoken sentences easy to follow",
    "handle a full Part 3 at Band 9, and write a precise report on two pie charts and a balanced discussion essay",
  ],

  warmup: {
    intro: "Discuss these questions in small groups. Try to disagree politely with at least one person in your group.",
    questions: [
      "What is the most useful thing you have learned since leaving school, and where did you learn it?",
      "Do you know anyone over sixty who is learning something new? What are they learning, and why?",
      "Is it true that children learn languages more easily than adults? What makes you think so?",
    ],
  },

  reading: {
    title: "Learning in the second half of life",
    lead: "The belief that the ability to learn fades with age is widespread and, according to a growing body of research, largely mistaken. The truth is more interesting.",
    paras: [
      "Few beliefs about the mind are as widely held as the idea that learning is a young person's game. Children, we are told, absorb languages effortlessly, while adults struggle; the brain, having been shaped in youth, gradually hardens. Like many popular beliefs, this one contains a grain of truth wrapped in a great deal of exaggeration. Over the past three decades, research on learning in later life has produced a picture that is neither as bleak as the folk wisdom suggests nor as cheerful as some of the more enthusiastic self-help literature would have it.",
      "Psychologists have long distinguished between two broad kinds of intellectual ability. Fluid ability, the capacity to solve unfamiliar problems quickly and to hold several pieces of information in mind at once, peaks in early adulthood and declines, gradually at first, thereafter. Crystallised ability, by contrast, which consists of the accumulated store of knowledge, vocabulary and practised skills, typically continues to grow well into the sixties and, in some people, beyond. An older learner may therefore be slower to grasp a new rule but considerably better at relating it to what they already know, and much of what we call understanding depends on precisely that.",
      "The practical consequences were illustrated by a study led by the educational psychologist Dr Ana Ferreira-Holt, who followed 240 adults aged between 25 and 78 as they took the same twelve-week introductory course in statistics. The younger participants scored higher on the weekly tests during the first month. By the final examination, however, the gap had closed almost completely, and on questions that required students to interpret real data rather than perform calculations, the participants over sixty outperformed every other age group. Ferreira-Holt attributes the result partly to experience and partly to motivation: the older students, she found, were far more likely to have enrolled out of curiosity than because a qualification was required of them.",
      "If capacity is not the main obstacle to learning in later life, what is? Surveys consistently point to factors that have little to do with the brain. Cost and timing matter, as do transport and confidence with technology. The most stubborn barrier, however, appears to be belief. In a survey of adults over fifty-five in three Vietnamese cities, nearly half of those who had not taken a course in the previous five years agreed that they were 'too old to learn something new'. Yet when the same people were asked about specific activities, many reported having recently mastered a new smartphone application or a complicated recipe. The barrier, the researchers concluded, was less a lack of ability than a story people told about themselves.",
      "There is good evidence that learning brings benefits beyond the knowledge acquired. Older adults who remain mentally and socially active appear to build what neuroscientists call cognitive reserve, a capacity that allows the brain to cope with damage for longer before symptoms of decline become apparent. It would be a mistake, however, to conclude that a language course or a crossword is a form of medicine. Much of the research is observational: people who keep learning also tend to be healthier, wealthier and better connected, and it is difficult to separate the effect of learning from the effect of the circumstances that make learning possible. Professor Lê Minh Châu, who has studied retirement in Southeast Asia, argues that the social side of learning may matter as much as the intellectual side. 'A class gives people a reason to leave the house,' she observes, 'and a group that notices if they do not.'",
      "What does seem clear is that the design of a course makes a considerable difference. Programmes built for school leavers tend to move quickly, assess frequently and assume that students have little prior knowledge to draw on. Each of these features suits older learners poorly. The most successful programmes in a recent review by the education researcher Tobias Wren shared three characteristics: they allowed learners to set their own pace; they deliberately connected new material to participants' working and personal lives; and they treated the group as a resource rather than an audience, so that a retired nurse in a biology class, for example, might be invited to explain how a textbook concept appeared in practice.",
      "Some institutions have gone further and mixed generations deliberately. At one university in central Vietnam, undergraduates studying local history are paired with residents over seventy, who act as both informants and fellow researchers. Staff report that these intergenerational partnerships benefit the younger students at least as much as the older ones; the undergraduates' interviews, one tutor observed, became markedly more precise once they had to explain their questions to someone who did not share their assumptions.",
      "Governments, for their part, have tended to treat education as something that happens before work rather than alongside it, and funding reflects that assumption. As working lives lengthen and technological change makes skills obsolete more quickly, the assumption looks increasingly costly. Several countries now give every adult a personal learning account, topped up at intervals, which can be spent on approved courses at any age. Early evaluations are mixed. The accounts are popular, but they are used disproportionately by people who already hold degrees, which suggests that money alone does not overcome the barrier of belief described earlier.",
      "None of this means that learning at seventy is the same as learning at seventeen. It is slower in some respects, richer in others, and shaped by motives that have little to do with examinations. The case for lifelong learning does not rest on the claim that age makes no difference. It rests on a more modest, and better supported, claim: that the differences age makes are rarely the ones that stop people learning, and that the things which do stop them are largely within our power to change.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the claims of the writer? Write YES, NO or NOT GIVEN. Passage 3 strategy: allow 20 minutes. Read the title, the lead and the first sentence of each paragraph (2 minutes), then answer the question sets in order; YNNG answers follow the order of the passage. If one item takes more than 90 seconds, mark your best guess and move on.",
        items: [
          { q: "The popular view that learning is easier for the young has no basis at all.", answer: "NO" },
          { q: "Older learners are often better than younger ones at linking new ideas to existing knowledge.", answer: "YES" },
          { q: "Research has shown that taking courses prevents mental decline in old age.", answer: "NO" },
          { q: "Courses designed for school leavers are often poorly suited to older students.", answer: "YES" },
          { q: "Personal learning accounts are used more by younger adults than by older ones.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Matching features",
        instruction:
          "Match each statement with the correct person or group. Choose A, B, C or D. You may use any letter more than once. Names are easy to find, so scan for them first, then read the sentences around each name carefully: the statement will paraphrase what that person found or said.",
        items: [
          {
            q: "found that older learners were more often driven by curiosity than by the need for a qualification",
            options: ["A Dr Ana Ferreira-Holt", "B Professor Lê Minh Châu", "C Tobias Wren", "D the researchers in the three-city survey"],
            answer: 0,
          },
          {
            q: "suggested that the main value of a class may lie in keeping people connected to others",
            options: ["A Dr Ana Ferreira-Holt", "B Professor Lê Minh Châu", "C Tobias Wren", "D the researchers in the three-city survey"],
            answer: 1,
          },
          {
            q: "identified the use of learners' own experience as a feature of effective courses",
            options: ["A Dr Ana Ferreira-Holt", "B Professor Lê Minh Châu", "C Tobias Wren", "D the researchers in the three-city survey"],
            answer: 2,
          },
          {
            q: "concluded that people's view of themselves was a greater obstacle than their ability",
            options: ["A Dr Ana Ferreira-Holt", "B Professor Lê Minh Châu", "C Tobias Wren", "D the researchers in the three-city survey"],
            answer: 3,
          },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        items: [
          "[[Fluid ability]] reaches its highest point in early adulthood and then gradually declines.",
          "Crystallised ability, which includes knowledge, vocabulary and [[practised skills]], often keeps growing into the sixties.",
          "In Ferreira-Holt's study, the over-sixties did best on questions that asked them to [[interpret]] real data.",
          "Older adults who stay mentally and socially active may develop [[cognitive reserve]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["grain of truth", "noun phrase", "a small amount of truth in something that is mostly exaggerated or wrong", "There may be a grain of truth in the rumour, but most of it is invented."],
      ["bleak", "adj", "without hope or encouragement", "The report paints a bleak picture of rural employment."],
      ["folk wisdom", "noun", "beliefs that many people share but that are not based on evidence", "Folk wisdom says you should never swim after eating, but the evidence is weak."],
      ["accumulated", "adj", "collected or built up gradually over time", "Her accumulated experience made her the obvious choice to lead the team."],
      ["outperform", "verb", "do better than someone or something else", "Students who slept well consistently outperformed those who stayed up late revising."],
      ["attribute something to", "verb", "say or believe that something is the result of a particular cause", "The doctor attributed his recovery to regular exercise."],
      ["master", "verb", "learn something thoroughly so that you can do it well", "It took her a year to master the new accounting software."],
      ["observational", "adj", "(of research) based on watching what happens, not on a controlled experiment", "Observational studies can show a link but cannot prove a cause."],
      ["cognitive reserve", "noun", "the brain's ability to keep working well despite damage or ageing", "Some researchers believe a varied working life builds cognitive reserve."],
      ["obsolete", "adj", "no longer used or useful because something newer exists", "Many of the skills taught on the course were already obsolete."],
      ["top up", "phrasal verb", "add more money or a further amount to bring something back to a level", "Employees can top up their pension from their salary."],
      ["informant", "noun", "a person who gives information to a researcher", "The study relied on informants who had lived in the village all their lives."],
      ["intergenerational", "adj", "involving people of different generations", "The project runs intergenerational reading clubs in local libraries."],
      ["deterrent", "noun", "something that makes people decide not to do something", "High fees are a major deterrent for part-time students."],
      ["out of place", "phrase", "uncomfortable because you feel you do not belong in a situation", "In his suit, he felt completely out of place at the student party."],
      ["retrain", "verb", "learn new skills so that you can do a different job", "After the factory closed, many workers retrained as electricians."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "After twenty years as a bank clerk, she decided to [[retrain]] as a primary school teacher.",
          "The fear of looking foolish is a powerful [[deterrent]] to older people who want to join a class.",
          "Most of the study's [[informants]] were farmers who had worked the same land for decades.",
          "The government will [[top up]] each learning account every five years.",
          "Software skills become [[obsolete]] so quickly that workers need regular training.",
          "Researchers [[attributed]] the improvement to smaller class sizes rather than new materials.",
          "The forecast for the region's economy is [[bleak]]: three major employers have announced closures.",
          "Because the evidence is [[observational]], we cannot be sure that the courses caused the benefits.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the word that is accurate and natural at Band 9.",
        items: [
          { q: "There is a ___ of truth in the saying that practice makes perfect.", options: ["grain", "seed", "piece"], answer: 0 },
          { q: "Older candidates often ___ younger ones on questions that need judgement.", options: ["overperform", "outperform", "outdo with"], answer: 1 },
          { q: "She felt rather ___ in a class of eighteen-year-olds.", options: ["out of place", "out of order", "out of reach"], answer: 0 },
          { q: "The scheme encourages ___ learning, with grandparents and teenagers in the same class.", options: ["intergeneration", "intergenerationally", "intergenerational"], answer: 2 },
          { q: "It took him two years to fully ___ the language.", options: ["master", "mastery", "masterful"], answer: 0 },
        ],
      },
    ],
  },

  grammar: {
    title: "Punctuation in complex sentences",
    notice:
      "Find these in the passage: Fluid ability, the capacity to solve unfamiliar problems quickly and to hold several pieces of information in mind at once, peaks in early adulthood / If capacity is not the main obstacle to learning in later life, what is? / Children, we are told, absorb languages effortlessly, while adults struggle; the brain, having been shaped in youth, gradually hardens. / It would be a mistake, however, to conclude that … / they allowed learners to set their own pace; they deliberately connected … Where do the commas come in pairs? Why is there a semicolon and not a comma before the brain? Why are there semicolons in the last example?",
    rules: [
      ["paired commas around extra information (appositives, non-defining clauses, asides)", "Fluid ability, the capacity to solve unfamiliar problems quickly and to hold several pieces of information in mind at once, peaks in early adulthood", "The commas work like brackets: open AND close them. If you remove the words between the commas, the sentence must still be complete. Never put one comma between the subject and its verb."],
      ["defining relative clause: no commas", "people who keep learning also tend to be healthier, wealthier and better connected", "The clause tells you WHICH people. Commas would change the meaning to ALL people."],
      ["fronted subordinate clause + comma; main clause first = usually no comma", "If capacity is not the main obstacle to learning in later life, what is?", "Put a comma after a long opening clause or phrase (If …, Although …, Because the evidence is limited, …). When the main clause comes first, a comma is usually not needed."],
      ["semicolon between two complete, closely linked clauses; with however, therefore, etc.", "Children, we are told, absorb languages effortlessly, while adults struggle; the brain, having been shaped in youth, gradually hardens.", "A comma cannot join two complete sentences (a comma splice). Use a full stop, a semicolon or a conjunction. However in the middle of a sentence is an interrupter, so it takes a comma on each side."],
      ["colon to introduce an explanation or list; semicolons in a list of long items", "they allowed learners to set their own pace; they deliberately connected new material to participants' working and personal lives; and they treated the group as a resource rather than an audience", "A colon promises that what follows explains or lists what came before. When the items in a list are long or contain commas, separate them with semicolons."],
    ],
    trap: [
      { wrong: "Many older adults want to study, however they lack confidence.", right: "Many older adults want to study; however, they lack confidence.", why: "However is not a conjunction. Joining two sentences with a comma before however is a comma splice, one of the most common errors that hold Vietnamese candidates below Band 8 for Grammatical Range and Accuracy." },
      { wrong: "Students, who study in the evening, often find it hard to concentrate.", right: "Students who study in the evening often find it hard to concentrate.", why: "With commas, the clause means ALL students study in the evening. Without commas, it identifies WHICH students. Vietnamese has no comma rule for this, so check every who / which clause." },
      { wrong: "The number of adults taking evening courses in Hà Nội, has risen sharply.", right: "The number of adults taking evening courses in Hà Nội has risen sharply.", why: "A long subject is not a reason for a comma. Never separate a subject from its verb with a single comma." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Which sentence is correctly punctuated?",
        instruction: "Choose the correctly punctuated sentence.",
        items: [
          { q: "Choose one.", options: ["Older learners are slower at first; however, they often catch up.", "Older learners are slower at first, however, they often catch up.", "Older learners are slower at first however, they often catch up."], answer: 0 },
          { q: "Choose one.", options: ["Dr Ferreira-Holt who studied 240 adults, found that motivation mattered.", "Dr Ferreira-Holt, who studied 240 adults, found that motivation mattered.", "Dr Ferreira-Holt, who studied 240 adults found that motivation mattered."], answer: 1 },
          { q: "Choose one.", options: ["Although the courses are cheap many people never enrol.", "Although, the courses are cheap, many people never enrol.", "Although the courses are cheap, many people never enrol."], answer: 2 },
          { q: "Choose one.", options: ["The survey identified three barriers: cost, timing and confidence.", "The survey identified three barriers; cost, timing and confidence.", "The survey identified: three barriers, cost, timing and confidence."], answer: 0 },
          { q: "Choose one.", options: ["The learners who completed the course, received a certificate.", "The learners who completed the course received a certificate.", "The learners, who completed the course received a certificate."], answer: 1 },
          { q: "Choose one.", options: ["Many retired people want to learn, the problem is finding a suitable course.", "Many retired people want to learn the problem is finding a suitable course.", "Many retired people want to learn; the problem is finding a suitable course."], answer: 2 },
        ],
      },
      {
        kind: "choice",
        title: "B. Commas and meaning",
        instruction: "Read each sentence and choose what it means.",
        items: [
          { q: "The students who were over sixty did best on the data questions.", options: ["All the students were over sixty.", "Only some of the students were over sixty."], answer: 1 },
          { q: "The students, who were over sixty, did best on the data questions.", options: ["All the students were over sixty.", "Only some of the students were over sixty."], answer: 0 },
          { q: "My sister, who lives in Đà Nẵng, is retraining as a nurse.", options: ["I probably have only one sister.", "I have several sisters, and this is the one in Đà Nẵng."], answer: 0 },
          { q: "Courses which assess students every week suit older learners poorly.", options: ["All courses assess students every week.", "Only some courses assess students every week."], answer: 1 },
        ],
      },
      {
        kind: "open",
        title: "C. Punctuate the candidate's sentences",
        instruction: "These sentences come from Band 7 essays. Correct the punctuation. Do not change any words.",
        items: [
          { q: "Lifelong learning has many benefits, for example it keeps the mind active.", answer: "Lifelong learning has many benefits; for example, it keeps the mind active. (or: … benefits. For example, it keeps …)" },
          { q: "Governments, should fund courses for adults who lost their jobs.", answer: "Governments should fund courses for adults who lost their jobs." },
          { q: "My grandmother who is seventy-two has just started a computer course.", answer: "My grandmother, who is seventy-two, has just started a computer course." },
          { q: "If adults are given time off work they are more likely to study.", answer: "If adults are given time off work, they are more likely to study." },
          { q: "There are two main reasons, cost and a lack of confidence.", answer: "There are two main reasons: cost and a lack of confidence." },
          { q: "The course was difficult, nevertheless most students passed.", answer: "The course was difficult; nevertheless, most students passed." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 3: Why older learners drop out",
    context: "You will hear two students, Lena and Khoa, discussing their research project with their tutor, Dr Harper. The project is about adults over fifty who left evening courses at a city adult education centre. First you have some time to look at questions 1 to 10.",
    speakers: {
      "Dr Harper": "female, British, university tutor, encouraging but exact",
      Lena: "female, Australian, postgraduate student in education",
      Khoa: "male, Vietnamese, speaks with an American accent, postgraduate student in education",
    },
    script: [
      ["Dr Harper", "Come in, both of you. So, you've finished the interviews for your project on older adults who drop out of evening courses. How did it go?"],
      ["Lena", "Really well, I think. We talked to twenty-three people who'd left courses at the city's adult education centre in the last two years, all of them over fifty."],
      ["Khoa", "Although we've only used twenty-two in the analysis. One interview had to be cut short because the person was called away, so we didn't really have enough to go on."],
      ["Dr Harper", "That's sensible. Make sure you explain it in your methods section. So, what stood out?"],
      ["Lena", "Honestly, the biggest surprise was money, or rather, how little it came up. We'd assumed cost would be the main deterrent, but hardly anyone mentioned it. The fees are low, and most people over sixty get a discount anyway."],
      ["Khoa", "Several people actually said they'd have paid more for a course that suited them better."],
      ["Dr Harper", "Interesting. So what did come up?"],
      ["Khoa", "It varied a lot, which is why we've grouped the reasons. Take Mr Đức, the retired engineer. You'd expect him to struggle with the pace, but no, he found it easy. His complaint was that the software they were teaching was a version he'd used at work fifteen years ago. He said it was obsolete before he'd even enrolled."],
      ["Lena", "Whereas Ms Hạnh, the nurse, really enjoyed the content. She left because the class moved to Thursday evenings, which is when she looks after her grandchildren. She said that if it had stayed on Tuesdays, she'd still be there."],
      ["Dr Harper", "And the shop owner? I think you mentioned him last week."],
      ["Khoa", "Mr Phong. He was quite funny about it. He said the teaching was excellent and the pace was fine, but everything outside the classroom happened on an online platform, homework, messages, even the timetable, and he never really worked out how to use it. After he'd missed two assignments, he gave up."],
      ["Lena", "Then there's Mrs Lan, who was a teacher herself for thirty years. She was the most articulate about it. She said she felt completely out of place. Most of the class were in their twenties, they'd rush off the moment the session ended, and nobody ever asked her opinion, even when the topic was something she knew a lot about."],
      ["Dr Harper", "That connects with the reading you did on intergenerational classes."],
      ["Lena", "Exactly. It's not that mixing ages doesn't work. It's that it doesn't work by accident. Someone has to plan for it."],
      ["Khoa", "And finally, Mr Tâm, the bus driver. He did mention the fee, actually. He said it was a bit steep for him, but he was very clear that that wasn't why he left. It was the speed. The teacher covered a whole chapter in one evening, and after a long shift he just couldn't keep up. Which is a shame, because he's hoping to retrain as a driving instructor and he still needs the qualification."],
      ["Dr Harper", "Right. So, recommendations. What are you thinking?"],
      ["Lena", "We've got quite a long list. Eleven at the moment."],
      ["Dr Harper", "I'd be careful there. A long list looks thorough, but the centre's director will want to know which changes are realistic. I'd separate the things the centre controls, like timetabling and how the online platform is introduced, from things it can't easily change, like who happens to enrol."],
      ["Khoa", "That makes sense. We could rank them by how many interviewees each change would have helped."],
      ["Dr Harper", "Good, as long as you're honest that twenty-two people is a small sample. You can't claim these are the reasons older learners drop out in general."],
      ["Lena", "No, we'd present them as themes worth testing."],
      ["Dr Harper", "Perfect. And what's next?"],
      ["Khoa", "We were going to start writing up straight away, but actually we think a short follow-up survey would help, sent to everyone over fifty who's currently enrolled, to see whether the same issues are affecting the people who've stayed."],
      ["Dr Harper", "I like that. It turns a list of complaints into something much closer to evidence. Send me a draft of the questions by Friday."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Multiple choice",
        instruction:
          "Choose the correct letter, a, b or c. In Part 3, the right answer is often what the speakers finally agree on, not the first idea mentioned.",
        items: [
          { q: "Why did the students analyse only twenty-two interviews?", options: ["One participant turned out to be under fifty.", "One interview was too short to be useful.", "One participant asked to withdraw from the study."], answer: 1 },
          { q: "What surprised the students most about their findings?", options: ["Cost was rarely given as a reason for leaving.", "Most people had left in their first week.", "Many interviewees wanted to return to the centre."], answer: 0 },
          { q: "What does Lena say about mixing age groups in one class?", options: ["It should be avoided for older learners.", "It works better online than in person.", "It succeeds only if it is deliberately planned."], answer: 2 },
          { q: "What does Dr Harper advise the students to do with their recommendations?", options: ["Separate the changes the centre can make from those it cannot.", "Reduce the list to the three most important changes.", "Discuss each one with the centre's director before writing."], answer: 0 },
          { q: "What will the students do next?", options: ["start writing up their findings", "survey older learners who are still enrolled", "interview more people who dropped out"], answer: 1 },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Matching",
        instruction:
          "What was the main reason each person gave for leaving the course? Choose from A to F. There is one extra option. Listen for the reason the speakers confirm, not every reason that is mentioned.",
        items: [
          { q: "Mr Đức, the retired engineer", options: ["A the pace was too fast", "B a change to the timetable", "C feeling out of place", "D the online platform", "E out-of-date content", "F the cost"], answer: 4 },
          { q: "Ms Hạnh, the nurse", options: ["A the pace was too fast", "B a change to the timetable", "C feeling out of place", "D the online platform", "E out-of-date content", "F the cost"], answer: 1 },
          { q: "Mr Phong, the shop owner", options: ["A the pace was too fast", "B a change to the timetable", "C feeling out of place", "D the online platform", "E out-of-date content", "F the cost"], answer: 3 },
          { q: "Mrs Lan, the former teacher", options: ["A the pace was too fast", "B a change to the timetable", "C feeling out of place", "D the online platform", "E out-of-date content", "F the cost"], answer: 2 },
          { q: "Mr Tâm, the bus driver", options: ["A the pace was too fast", "B a change to the timetable", "C feeling out of place", "D the online platform", "E out-of-date content", "F the cost"], answer: 0 },
        ],
      },
    ],
  },

  pron: {
    title: "Pausing and pitch in long sentences",
    explain: [
      "Divide a long sentence into tone units (|), usually at the same places where a careful writer would put commas: after a fronted clause, before and after an aside, and between items in a list. Each unit has one main stress.",
      "Say an aside (an appositive, a non-defining clause, a phrase like we are told or she found) a little lower and a little faster than the main sentence, then return to your normal pitch. This is how a listener hears the \"commas\" in speech.",
      "When you start a new main idea, reset your pitch: begin it noticeably higher. A Band 9 speaker's long answers are easy to follow because the listener can hear where each idea begins and ends.",
    ],
    drill: [
      "If capacity isn't the main obstacle, | what IS?",
      "Children, | (we are told,) | absorb languages EFFortlessly.",
      "My uncle, | (who spent forty years on the railways,) | taught himself ENGlish.",
      "Fluid ability, | (the capacity to solve new problems quickly,) | PEAKS in early adulthood.",
      "It would be a mistake, | (however,) | to call it MEDicine.",
      "They set their own PACE; | they used their own EXperience; | and they learned from each OTHer.",
      "That's the first reason. | ↑ The SECond is more interesting.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where are the natural pauses?",
        instruction: "Read each sentence aloud. Choose the version with the most natural pauses (|).",
        items: [
          { q: "My grandmother, who is seventy-two, has just started a computer course.", options: ["My grandmother | who is seventy-two has | just started a computer course.", "My grandmother, | who is seventy-two, | has just started a computer course.", "My grandmother who is | seventy-two, has just | started a computer course."], answer: 1 },
          { q: "Although the course was cheap, very few people enrolled.", options: ["Although the course was cheap, | very few people enrolled.", "Although the course | was cheap very few | people enrolled.", "Although | the course was cheap very few people | enrolled."], answer: 0 },
          { q: "The people who keep learning tend to be healthier.", options: ["The people, | who keep learning, | tend to be healthier.", "The people who | keep learning tend | to be healthier.", "The people who keep learning | tend to be healthier."], answer: 2 },
          { q: "Which part should be said lower and a little faster? \"The older students, she found, were more curious.\"", options: ["The older students", "she found", "were more curious"], answer: 1 },
          { q: "Where should the speaker reset to a higher pitch? \"That's the cost. The bigger problem is confidence.\"", options: ["at The bigger problem", "at That's", "at confidence"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Are you learning anything at the moment, apart from English?",
      "Did you enjoy school when you were a child? Why or why not?",
      "Do you prefer learning from books or from videos?",
      "Is there a skill you would like to learn later in life?",
    ],
    card: {
      cue: "Describe an older person you know who has learned something new.",
      points: ["who the person is", "what they learned", "how they learned it"],
      explain:
        "and explain how you feel about what they did. In your minute, note one fact for each point and one detail that only you would know: it makes the talk sound real and gives you precise language. This unit practises the whole test. In a full Part 3, expect four or five questions that move from your experience to society in general. For each one: answer directly, give the main reason, support it with an example or a contrast, then qualify it briefly (Having said that, … / It depends partly on …). Use pausing and lower pitch for asides so that long answers stay easy to follow.",
    },
    notes: [
      "uncle Bình, retired railway engineer, sixties",
      "English, to talk to grandchildren in Melbourne",
      "specific goal; cartoons with subtitles; Sunday video calls",
      "slow progress, grammar approximate; now real conversations",
      "feel: humbled; clear reason + specific goal → copy it",
    ],
    model: {
      band: "Band 9",
      text:
        "I'd like to talk about my uncle Bình, my mother's older brother, who taught himself English in his sixties, which still strikes me as quite remarkable.\n\nHe spent his whole career as an engineer on the railways and retired at sixty. A year or so later, his daughter moved to Melbourne with her family, and within a few months it became obvious that his grandchildren, who were growing up speaking mostly English, were going to find it harder and harder to talk to him. That, more than anything, was what got him started.\n\nWhat I find impressive is the way he went about it. He didn't sign up for a general course; he said, quite rightly, that he had no need to discuss the weather with a hotel receptionist. Instead, he worked out exactly what he wanted to be able to do, which was to chat to two children aged six and nine about school, football and what they'd had for dinner, and he built everything around that. He watched children's cartoons with English subtitles, which he was slightly embarrassed about at first, and every Sunday he had a video call with the grandchildren, who were, in effect, his teachers.\n\nProgress was slow, and he'd be the first to admit that his grammar is still fairly approximate. But two years on, he can hold a proper conversation with them, and, as he likes to point out, his pronunciation of 'Melbourne' is now better than mine.\n\nHow do I feel about it? Mostly, I find it rather humbling. I'd always assumed, without really thinking about it, that learning a language at that age was more or less impossible, and he's proved me wrong. I think what made the difference was that he had a very clear reason and a very specific goal, and that's something I've tried to copy in my own preparation for this exam.",
    },
    part3: [
      "Why do some adults stop learning once they have finished their formal education?",
      "Should employers be responsible for retraining older workers, or is that the individual's responsibility?",
      "What can older people teach younger people that schools cannot?",
      "How might longer working lives change the way education is organised in future?",
    ],
    phrases: [
      "That, more than anything, was what …",
      "What I find impressive is the way …",
      "… he'd be the first to admit that …",
      "in effect, …",
      "It depends partly on …",
      "I'd put it slightly differently: …",
      "The short answer is …, but the longer answer is more interesting.",
      "That's not to say that …, only that …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 1 · Pie charts",
        task: 1,
        prompt:
          "The pie charts below show the main reasons that adults aged 50 and over gave for enrolling on courses at a city adult education centre in 2005 and 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Main reason for enrolling, adults aged 50 and over (% of enrolments)",
          head: ["Main reason", "2005", "2025"],
          rows: [
            ["Career or job change", "34", "22"],
            ["Personal interest", "28", "31"],
            ["Helping the family (e.g. children's schooling)", "18", "9"],
            ["Health and wellbeing", "8", "19"],
            ["Social contact", "12", "19"],
          ],
        },
        target: "180–200 words (at least 150 in the test)",
        plan: [
          { role: "Introduction", idea: "Paraphrase the charts", develop: ["main reasons … gave for enrolling → why older adults enrolled"] },
          { role: "Overview", idea: "The shift from practical to personal motives", develop: ["career (largest in 2005) gave way to personal interest", "health and social contact much more important"] },
          { role: "Body 1", idea: "The reasons that fell", develop: ["career 34 → 22", "family 18 → 9 (halved)"] },
          { role: "Body 2", idea: "The reasons that rose", develop: ["personal interest 28 → 31, now the largest", "health 8 → 19 (more than doubled); social 12 → 19", "health + social: 20 → 38"] },
        ],
        model:
          "The two pie charts compare the main reasons that adults aged 50 and over gave for enrolling on courses at a city adult education centre in 2005 and 2025.\n\nOverall, the balance shifted from practical to personal motives: career-related reasons, the most common in 2005, gave way to personal interest, while health and social contact both became considerably more important.\n\nIn 2005, just over a third of older learners (34%) enrolled in order to advance or change their careers, and a further 18% did so to help their families, for example with children's schooling. By 2025, these figures had fallen to 22% and 9% respectively, which meant that the proportion citing family reasons had halved over the twenty years.\n\nPersonal interest, by contrast, rose from 28% to 31%, making it the leading reason in 2025. The most striking changes, however, concerned wellbeing: the share of learners citing health more than doubled, from 8% to 19%, and social contact rose from 12% to 19%. As a result, these two reasons together accounted for 38% of enrolments in 2025, compared with 20% twenty years earlier.",
        trap: "Pie charts show proportions, not numbers of people. \"The number of learners who enrolled for their careers decreased\" may be false: the centre could have had more students in 2025. Write \"the proportion / share of learners\" and use percentage points correctly. Notice the punctuation in the model: a colon introduces the overview's explanation, and paired commas enclose \"the most common in 2005\".",
      },
      {
        label: "Writing Task 2 · Discuss both views and give your opinion",
        task: 2,
        prompt:
          "Some people believe that public money for education should be spent mainly on children and young people. Others think that adults of all ages should have equal access to publicly funded learning. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "290–330 words (at least 250 in the test)",
        plan: [
          { role: "View 1", idea: "Early learning has the highest return", develop: ["foundations; a child who cannot read at ten; benefits accumulate over a career"] },
          { role: "View 2", idea: "Education can no longer be completed before work", develop: ["longer working lives, obsolete skills, retraining vs welfare; health and isolation"] },
          { role: "Opinion", idea: "Not a division of one budget but targeted adult funding", develop: ["fund those with the least previous education; complement, not compete"] },
        ],
        model:
          "Public spending on education has traditionally been concentrated on the young, on the reasonable assumption that what people learn early in life pays dividends for decades. Some argue that this priority should be preserved, while others believe that funded learning should be open to adults of any age. Although the first view rests on sound reasoning, I believe that an education budget should now support learning throughout life, with children still at its centre.\n\nThose who favour spending on the young have a strong case. Literacy and numeracy are the foundations on which everything else is built, and a child who cannot read fluently by the age of ten is likely to be disadvantaged for the rest of their life. Because the benefits of early education accumulate over an entire career, a given sum spent on a six-year-old will usually produce a far greater return than the same sum spent on a sixty-year-old.\n\nThat calculation, however, assumes that a person's education can be completed before work begins, and this assumption is becoming harder to defend. Working lives are lengthening, while technological change makes particular skills obsolete within years rather than decades. A forty-five-year-old whose job has been automated may still have twenty years of work ahead of them; refusing to fund their retraining simply moves the cost from the education budget to the welfare budget. There are social gains too: older adults who continue to learn tend to remain healthier and less isolated, which eases the pressure on other public services.\n\nThe sensible conclusion, in my view, is not to divide a fixed budget between the generations but to target adult funding where it does most good, namely at those with the least previous education, who are also the least likely to pay for courses themselves. Spent in that way, money for lifelong learning complements investment in children rather than competing with it.",
      },
    ],
  },

  study: {
    grammar: [
      ["paired commas around an appositive", "Fluid ability, the capacity to solve unfamiliar problems quickly and to hold several pieces of information in mind at once, peaks in early adulthood", "open and close the commas; the sentence works without the words between them"],
      ["fronted clause + comma", "If capacity is not the main obstacle to learning in later life, what is?", "comma after a long opening clause"],
      ["however as an interrupter", "It would be a mistake, however, to conclude that a language course or a crossword is a form of medicine.", "however mid-sentence takes a comma on each side"],
      ["semicolon between linked clauses", "A forty-five-year-old whose job has been automated may still have twenty years of work ahead of them; refusing to fund their retraining simply moves the cost", "the clause before it is complete, so a comma would be a splice"],
    ],
    vocab: [
      ["grain of truth", "a small amount of truth"],
      ["bleak", "without hope"],
      ["folk wisdom", "popular beliefs not based on evidence"],
      ["outperform", "do better than"],
      ["observational", "based on watching, not on an experiment"],
      ["obsolete", "no longer useful"],
      ["deterrent", "something that stops people doing something"],
      ["out of place", "feeling that you do not belong"],
    ],
    phrases: [
      "a grain of truth wrapped in a great deal of exaggeration",
      "neither as bleak as the folk wisdom suggests",
      "well into the sixties",
      "out of curiosity",
      "a story people told about themselves",
      "treated the group as a resource rather than an audience",
      "topped up at intervals",
      "largely within our power to change",
    ],
    sentences: [
      "The barrier, the researchers concluded, was less a lack of ability than a story people told about themselves.",
      "It's not that mixing ages doesn't work. It's that it doesn't work by accident.",
      "Spent in that way, money for lifelong learning complements investment in children rather than competing with it.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use ONE word in each gap.",
      items: [
        "Many adults would like to study; [[however]], they lack the time.",
        "My grandfather, [[who]] is seventy-five, has just learned to use a tablet.",
        "Learners [[who|that]] set their own pace are less likely to drop out.",
        "There is a [[grain]] of truth in the idea that children learn faster.",
        "Older students often [[outperform]] younger ones on questions that require judgement.",
        "High fees are a major [[deterrent]] to part-time study.",
        "Much of the software taught on the course was already [[obsolete]].",
        "Researchers [[attribute]] the result partly to motivation.",
        "She felt out of [[place]] in a class full of teenagers.",
        "After the factory closed, hundreds of workers had to [[retrain]].",
      ],
    },
  ],

  vnTip:
    "Lỗi dấu câu là lỗi \"nhỏ\" nhưng giữ rất nhiều thí sinh Việt Nam ở Band 7.5–8 phần Grammatical Range and Accuracy. Ba lỗi hay gặp nhất: nối hai câu hoàn chỉnh bằng dấu phẩy (\", however\" hoặc \", therefore\" giữa hai mệnh đề), đặt một dấu phẩy giữa chủ ngữ dài và động từ, và thêm dấu phẩy vào mệnh đề quan hệ xác định (who/which cho biết \"người nào\"). Khi tự sửa bài, hãy đọc lại riêng từng dấu phẩy và hỏi: \"Bỏ phần giữa hai dấu phẩy đi thì câu còn đủ nghĩa không?\" Khi nói, hãy hạ giọng ở phần chèn và ngắt nghỉ đúng chỗ: đó chính là \"dấu phẩy\" trong lời nói.",
};
