/** C1 Unit 12, "Taking risks". A full mock-test unit. Original material, written to the CEFR. All companies, places in the lecture, surveys and figures are invented. */
import type { CourseUnit } from "../types";

export const C1_12: CourseUnit = {
  level: "C1",
  no: 12,
  code: "C1-12",
  title: "Taking risks",
  theme: "Innovation",
  topic: "science",
  ielts: "Full IELTS mock test with feedback: timed Reading, Listening, Speaking and Writing tasks",
  goals: [
    "complete a 13-question Reading passage in 20 minutes, using exam strategies for each task type",
    "link ideas across paragraphs with This / Such + summary nouns, the former / the latter, and ellipsis (most did not, I hope so)",
    "follow a one-way lecture, heard once only, and complete IELTS Listening Section 4 tasks",
    "speak fluently in all three parts of the Speaking test, using chunking, linking, weak forms and stress",
    "write a Task 1 report in 20 minutes and a Task 2 opinion essay in 40 minutes at Band 7+",
    "check your own work against the exam tips and decide what to practise next",
  ],

  warmup: {
    intro:
      "This unit is a full mock test. Each part is timed like the real exam: about 20 minutes for the reading passage, one listening section heard once only, 11 to 14 minutes for the speaking test, and 60 minutes for both writing tasks. Before you start, discuss these questions with a partner.",
    questions: [
      "What is the biggest risk you have ever taken? Would you take it again?",
      "Why are some companies and people afraid to try new ideas?",
      "Which part of the IELTS test do you find most stressful, and what do you do to stay calm?",
    ],
  },

  reading: {
    title: "Learning to fail well: risk and innovation",
    lead: "Organisations say they want bold ideas, yet many punish the failures that bold ideas produce. One small company in the Mekong Delta suggests a better way.",
    paras: [
      "Few words are more popular in business today than innovation, and few attitudes are more widely praised than a willingness to take risks. Yet there is a curious gap between what organisations say about failure and what they actually do when it happens. Many companies claim to welcome bold ideas, but they reward managers who never miss a target and quietly sideline those whose experiments go wrong. The result is a culture in which people talk about risk constantly and take it rarely.",
      "This gap was very real for MekongSense, a small technology company in Cần Thơ that set out in 2019 to build low-cost sensors that would warn rice farmers when salt water from the sea was entering their fields. The first generation of sensors was a disaster. Within six weeks, most of the 300 units installed on trial farms had corroded in the salty water and stopped sending data. The founders faced an awkward choice. They could have blamed their supplier, or kept the failure quiet until a better model was ready, and they could have done so fairly easily, since few people outside the company knew the details. Instead, they visited every farm involved, explained what had gone wrong and published a short report on their website.",
      "That decision reflected a distinction that many researchers in management now consider essential. Not all failures, they argue, are the same. Some are careless failures: mistakes in routine work that is already well understood, such as a missed safety check or a wrongly copied figure. Others are productive failures: the results of carefully designed experiments in genuinely new territory, where nobody could have known the outcome in advance. The former should be reduced as far as possible; the latter should be expected, examined and even encouraged. MekongSense's corroded sensors belonged firmly in the second category, since nobody had tested this kind of device in the changing salt levels of the delta before.",
      "Treating every failure as if it were careless leads organisations to avoid experiments altogether. Such caution has its own costs, although they are harder to see. A manufacturer of kitchen appliances in Bình Dương, for instance, spent three years testing a new energy-saving rice cooker because its directors wanted to be certain that it would sell. By the time it reached the shops, a competitor had launched a similar product and captured most of the market. Nothing had technically gone wrong; the company simply never discovered what it might have learned from a smaller, earlier launch. Losses of this kind rarely appear in annual reports, but they can be just as damaging as a failed product.",
      "At the opposite extreme lies the slogan \"fail fast\", which has become popular among technology start-ups. Its supporters argue that the quicker a bad idea is abandoned, the sooner time and money can be moved to a good one. This argument contains some truth, but critics point to two weaknesses. First, failing quickly is worthless unless something is learned, and teams that rush from one failure to the next often learn very little. Second, the cost of failure is not shared equally. For a well-funded software company, a failed product may mean a few lost months. For a farmer who agrees to test a new crop or device, it may mean a family's income for a whole season.",
      "The second point shaped MekongSense's next steps. Rather than installing hundreds of new sensors at once, the company tested its second design on just twenty farms, and it promised to compensate any farmer whose harvest suffered because of a faulty reading. It also adopted three rules for every experiment: keep it small, decide in advance what will count as failure, and share the results, whatever they are. The new sensors, sealed in a ceramic casing, lasted fourteen months without corroding. Some of the original trial farmers agreed to take part again; many did not, and the company accepts that it had to earn back their trust slowly. Today, around 4,000 farms in the delta use the system.",
      "Why is it so hard for organisations to take sensible risks? Part of the answer lies in human psychology. People tend to feel a loss more strongly than a gain of the same size, so the possibility of a failed project weighs more heavily than the possibility of a successful one. Organisations add a second problem: in teams where mistakes are punished, people stop reporting them. In a survey of engineering teams in three Vietnamese cities, staff who said that their managers reacted calmly to bad news were almost twice as likely to report problems early as those who did not. Early reports, in turn, make failures smaller and cheaper.",
      "None of this means that risk is good in itself. A company that takes large, careless risks with other people's money or safety deserves criticism, not praise. A calculated risk, by contrast, is one whose size and consequences have been thought through in advance. The lesson of MekongSense is that risk can be designed: made smaller, made fairer and made to produce knowledge even when it fails. The question for any organisation is not whether to take risks, but which ones, how large, and what it will do when they go wrong.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "Reading mock: Questions 1–4",
        instruction:
          "Suggested time for the whole passage: 20 minutes. Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this. Exam tip: the questions follow the order of the text. If the text says the opposite, the answer is FALSE; if you cannot find the idea at all, it is NOT GIVEN.",
        items: [
          { q: "MekongSense's first sensors stopped working because of the salty water.", answer: "TRUE" },
          { q: "The founders blamed their supplier for the problem.", answer: "FALSE" },
          { q: "The energy-saving rice cooker sold well when it finally reached the shops.", answer: "FALSE" },
          { q: "MekongSense's sensors are now also used in other countries.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "headings",
        title: "Reading mock: Questions 5–8",
        instruction:
          "The passage has eight paragraphs, A–H. Choose the correct heading for paragraphs C, D, E and G from the list of headings. There are more headings than paragraphs. Exam tip: read the first and last sentences of each paragraph, decide the main idea in your own words, then look at the list. Do not choose a heading just because it repeats a word from the paragraph.",
        headings: [
          "How investors reacted to the first failure",
          "Why fear of loss and blame holds people back",
          "The hidden price of playing safe",
          "Risk is not always a virtue",
          "Two kinds of failure",
          "A product recalled for safety reasons",
          "A popular slogan and its limits",
        ],
        items: [
          { para: "Paragraph C", answer: 4 },
          { para: "Paragraph D", answer: 2 },
          { para: "Paragraph E", answer: 6 },
          { para: "Paragraph G", answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "Reading mock: Questions 9–11",
        instruction:
          "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer. Exam tip: copy the words exactly; a spelling mistake or too many words makes the answer wrong.",
        items: [
          "Within six weeks, most of the first sensors had [[corroded]] in the salty water.",
          "The company tested its second design on just [[twenty|20]] farms.",
          "The new sensors were sealed in a [[ceramic casing]].",
        ],
      },
      {
        kind: "choice",
        title: "Reading mock: Questions 12–13",
        instruction:
          "Choose the correct letter, A, B or C. Exam tip: for a question about the whole passage, think about why the writer wrote all of it, not about one detail.",
        items: [
          { q: "According to the writer, what is wrong with the idea of failing fast?", options: ["It wastes too much money on bad ideas.", "It ignores the need to learn and the unequal cost of failure.", "It is suitable only for agricultural companies."], answer: 1 },
          { q: "What is the writer's main purpose in the passage?", options: ["to argue that risk can be managed so that it is useful and fair", "to praise companies that take large risks", "to warn farmers against trying new technology"], answer: 0 },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["sideline", "verb", "move someone to a less important position", "After the failed campaign, the marketing manager was quietly sidelined."],
      ["corrode", "verb", "be slowly damaged by water, salt or chemicals", "Sea air can corrode metal railings within a few years."],
      ["awkward", "adj", "difficult to deal with, or embarrassing", "The meeting ended with an awkward silence."],
      ["distinction", "noun", "a clear difference between two similar things", "There is an important distinction between a risk and a gamble."],
      ["routine", "adj", "ordinary and done regularly", "The engineers carried out a routine check of the bridge."],
      ["new territory", "noun phrase", "an area of knowledge or experience that is new to you", "Teaching online was new territory for many older teachers."],
      ["launch", "verb / noun", "introduce a new product to the public", "The company plans to launch its new app in June."],
      ["capture", "verb", "win or take control of something, such as a share of a market", "The new brand captured a third of the market in two years."],
      ["abandon", "verb", "stop doing or supporting something completely", "They abandoned the plan when the costs doubled."],
      ["worthless", "adj", "having no value or use", "A guarantee from an unknown seller may be worthless."],
      ["compensate", "verb", "pay someone because they have lost or suffered something", "The airline compensated passengers for the long delay."],
      ["adopt", "verb", "start to use a new method, rule or idea", "Several schools have adopted a new marking system this year."],
      ["weigh heavily", "phrase", "have a strong effect on someone's thoughts or decisions", "The cost of the course weighed heavily on her decision."],
      ["calculated risk", "noun phrase", "a risk taken after careful thought about what might happen", "Opening a second shop was a calculated risk, and it paid off."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "The metal roof had [[corroded]] badly after ten years by the sea.",
          "Without a clear plan to learn from it, a failed experiment is almost [[worthless]].",
          "The company promised to [[compensate]] customers whose orders arrived late.",
          "Building robots for hospitals was completely new [[territory]] for the team.",
          "They [[abandoned]] the project when they realised it would never be profitable.",
          "Changing jobs at forty was a [[calculated risk]]: she had saved enough to live for a year.",
        ],
      },
    ],
  },

  grammar: {
    title: "Cohesion across paragraphs; ellipsis",
    notice:
      "Look at the first sentence of paragraphs B and D. What does This gap refer back to? What does Such caution refer back to? Then find the former and the latter in paragraph C, and many did not in paragraph F. What words have been left out after did not?",
    rules: [
      ["This / These + summary noun", "This gap was very real for MekongSense", "Points back to a whole idea in the previous paragraph and gives it a name: this decision, this approach, these failures."],
      ["Such + noun", "Such caution has its own costs", "= caution of the kind just described. Use such a with singular countable nouns: such a risk."],
      ["the former / the latter", "The former should be reduced as far as possible; the latter should be expected, examined and even encouraged.", "Refers to the first or second of TWO things just mentioned. Do not use it with three or more."],
      ["substitution: do so / so / not", "they could have done so fairly easily", "do so replaces a verb phrase (= kept the failure quiet). so and not replace a clause: I think so. I hope not. If so, …"],
      ["ellipsis after an auxiliary", "Some of the original trial farmers agreed to take part again; many did not", "Leave out words the reader can recover from the previous clause (= many did not agree to take part again)."],
    ],
    trap: [
      { wrong: "The founders published a report. This was a good thing. This helped them. This …", right: "The founders published a report. This decision helped them win back the farmers' trust.", why: "A bare This repeated again and again is unclear. Add a summary noun: This decision, This approach." },
      { wrong: "A: Will it rain tomorrow? B: I hope so not.", right: "I hope not.", why: "The negative of so in short answers is not: I hope not, I'm afraid not. With think and believe, I don't think so is also common." },
      { wrong: "We tested sensors, drones and an app; the latter worked best.", right: "We tested sensors, drones and an app; the last of these worked best.", why: "the former and the latter refer to only two things. With three or more, use the first / the last of these." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the word or phrase that links the ideas correctly.",
        items: [
          { q: "A: Will the pilot test be finished by May? B: I hope ___.", options: ["it", "so", "that"], answer: 1 },
          { q: "A: Is the new sensor more expensive than the old one? B: I don't think ___.", options: ["not", "it", "so"], answer: 2 },
          { q: "The company tested a plastic case and a ceramic case. ___ lasted fourteen months.", options: ["The latter", "The latest", "The later"], answer: 0 },
          { q: "Many farmers wanted to try the sensors, but some were unable to do ___.", options: ["it so", "so", "such"], answer: 1 },
          { q: "The founders shared their failure openly. ___ was unusual in the industry.", options: ["Such honesty", "Such an honest", "So honesty"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete with one word",
        instruction: "Write ONE word in each gap: an auxiliary verb, to, so or not.",
        items: [
          "Some investors stayed with the company, but most [[did]] not.",
          "She said she would test the prototype herself, and she [[did]].",
          "We could have hidden the results, but we chose not [[to]].",
          "Has the team learned from the mistake? If [[not]], the same failure will happen again.",
          "The engineers had expected the first sensors to fail, and [[so]] had the farmers.",
        ],
      },
      {
        kind: "open",
        title: "C. Improve the cohesion",
        instruction: "Rewrite the second sentence. Use This / Such + a summary noun, or leave words out (ellipsis).",
        items: [
          { q: "The council invited residents to visit the bus depot. The council's invitation to residents to visit the depot reduced complaints.", answer: "This invitation reduced complaints." },
          { q: "Some start-ups survive for five years. Most start-ups do not survive for five years.", answer: "Some start-ups survive for five years; most do not." },
          { q: "Will the product succeed? Nobody knows whether the product will succeed.", answer: "Will the product succeed? Nobody knows." },
          { q: "The firm delayed its launch for three years. Delaying the launch for three years allowed a competitor to get ahead.", answer: "This delay allowed a competitor to get ahead." },
        ],
      },
    ],
  },

  listening: {
    title: "Listening mock, Section 4: why new technology feels dangerous",
    context:
      "You will hear part of a university lecture on how people judge risk. In the real test you hear the recording ONCE only, so read Questions 31–40 before it starts. Exam tip: the answers come in the same order as the questions, and the speaker often signals a new point with words like The first is … or Now, ….",
    speakers: {
      Lecturer: "female, Irish, university lecturer, clear and engaging",
    },
    script: [
      ["Lecturer", "Good morning. Today I want to look at a question that matters to anyone who designs, sells or regulates new technology: why do people's judgements about risk so often differ from the statistics?"],
      ["Lecturer", "Let me start with an example. When the city of Port Mara introduced its first electric buses in 2019, the local council received over two hundred complaints in the first month. Most of them weren't about noise or ticket prices. They were about fire. People had seen videos of battery fires online, and they were worried. Now, in the same year, the city's older diesel buses had four engine fires. The electric buses had none. Yet nobody had complained about the diesel fleet in years."],
      ["Lecturer", "So what's going on? Researchers who study risk perception have identified several factors that make a danger feel bigger than it really is. I'll focus on four."],
      ["Lecturer", "The first is control. We consistently underestimate the risks we feel we control, and overestimate the ones we don't. That's why many people feel safer driving their own car than flying, even though, per kilometre, flying is far safer. On a bus, of course, the passenger has no control at all."],
      ["Lecturer", "The second factor is familiarity. Risks we've lived with for a long time fade into the background. Diesel engines have been around for over a century, so their dangers feel ordinary. A new battery technology, on the other hand, feels uncertain, and uncertainty is something we find particularly uncomfortable."],
      ["Lecturer", "The third is what's sometimes called dread. Some kinds of harm, like fire, or invisible dangers such as radiation, produce a much stronger emotional response than others, regardless of how likely they are. A danger that's dramatic and easy to picture will always feel bigger than one that's slow and dull."],
      ["Lecturer", "The fourth factor is trust. If people don't trust the organisation responsible for a technology, they'll judge its risks as higher. In Port Mara, the bus operator had recently been criticised for late services, and that lack of trust spilled over into fears about safety."],
      ["Lecturer", "Now, it would be easy to conclude that the public is simply irrational, and that the solution is to show people the numbers. But experience suggests that this rarely works. In fact, presenting statistics to a worried audience can make things worse, because it sounds as if their concerns are being dismissed."],
      ["Lecturer", "So what does work? Port Mara's experience is instructive. In the second year, the council tried a different approach. Instead of publishing safety figures, it invited residents to visit the bus depot, where engineers explained how the batteries were monitored and what would happen in an emergency. Around three thousand people came over four weekends. The council also gave passengers a way to report concerns directly through a phone app, and it published every report, along with its response, online."],
      ["Lecturer", "Complaints fell by more than eighty per cent within a year. Interestingly, the buses themselves hadn't changed at all. What had changed was the public's sense of control, their familiarity with the technology, and their trust in the people running it."],
      ["Lecturer", "For innovators, the lesson is clear. A new product doesn't only have to be safe; people have to feel that it's safe, and the factors that shape that feeling are largely social, not technical. For next week, please read chapter seven of your reading pack, which looks at how these ideas apply to medical innovation."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listening mock: Questions 31–33",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "Most of the complaints about the electric buses in Port Mara were about", options: ["noise", "the risk of fire", "ticket prices"], answer: 1 },
          { q: "According to the lecturer, why do many people feel safer driving than flying?", options: ["Flying is less familiar to most people.", "Driving is safer per kilometre.", "They feel in control when they drive."], answer: 2 },
          { q: "What does the lecturer say about showing worried people statistics?", options: ["It can make the situation worse.", "It is the most effective solution.", "It works best in the second year."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "Listening mock: Questions 34–40",
        instruction: "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. Exam tip: check that your answer fits the grammar of the note and is spelled correctly.",
        items: [
          "Port Mara, 2019: over [[200|two hundred]] complaints in the first month",
          "Diesel buses in the same year: [[4|four]] engine fires",
          "Factor 1: [[control]]: we underestimate risks we feel we manage ourselves",
          "Factor 2: familiarity: old risks fade into the [[background]]",
          "Factor 3: dread: e.g. fire, or invisible dangers such as [[radiation]]",
          "Second year: around [[3,000|3000|three thousand]] people visited the bus depot",
          "Result: complaints fell by more than [[80|eighty]] per cent within a year",
        ],
      },
    ],
  },

  pron: {
    title: "Fluency review: chunks, links, weak forms and stress",
    explain: [
      "Fluent speakers pause between chunks of meaning (thought groups), not in the middle of them: Within six weeks / most of the sensors / had corroded.",
      "Inside a chunk, words join together. A final consonant links to the next vowel (turned‿out, kept‿it‿quiet), and small words take weak forms: of /əv/, to /tə/, and /ən/, can /kən/.",
      "Stress the new or contrasting information: Not the FIRST design, the SECOND one. In the Speaking test, these four skills together are what make a long answer sound fluent, more than speed does.",
    ],
    drill: [
      "Within six weeks / most of the sensors / had corroded.",
      "The question is not / whether to take risks / but which ones.",
      "turned‿out / made‿it / kept‿it‿quiet / a lot‿of‿it",
      "a lot of people /ə ˈlɒt əv ˈpiːpl/",
      "Some farmers agreed; / many did not.",
      "Not the FIRST design, / the SECOND one.",
      "I hope so. / I don't think so. / I hope not.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Fluency check",
        instruction: "Say each option aloud. Choose the most natural one.",
        items: [
          { q: "Where are the most natural pauses?", options: ["The question is not / whether to take risks / but which ones.", "The question / is not whether / to take risks but / which ones.", "The / question is not whether to / take risks but which ones."], answer: 0 },
          { q: "In which phrase does a final consonant link to a vowel?", options: ["fast cars", "turned out", "big trees"], answer: 1 },
          { q: "In natural speech, how is of usually pronounced in a lot of people?", options: ["/ɒv/", "/əv/", "/ɔːf/"], answer: 1 },
          { q: "A: Did the first sensor work? B: No, but the second one did. Which word in B's answer carries the main stress?", options: ["one", "second", "did"], answer: 1 },
          { q: "Where are the most natural pauses?", options: ["When the / sensors failed the founders / told the farmers.", "When the sensors / failed the founders told / the farmers.", "When the sensors failed / the founders told the farmers."], answer: 2 },
          { q: "Which phrase has a linking /j/ sound between the two words?", options: ["the idea", "go out", "for us"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Would you describe yourself as a careful person? Why or why not?",
      "Have you ever tried an adventurous activity, such as rock climbing or kayaking?",
      "Do you prefer to plan things carefully or to decide at the last minute?",
      "Are you more careful now than you were as a child?",
    ],
    card: {
      cue: "Describe a time when you took a risk that you were glad you took. (1 minute to prepare, 1 to 2 minutes to speak)",
      points: ["what the risk was", "when and where you took it", "what happened as a result"],
      explain: "and explain why you are glad that you took it.",
    },
    notes: [
      "end of 1st year: accounting → graphic design",
      "risk: parents worried (jobs); lose a year, few credits transferred",
      "design for student club: 6 hrs = no time; deal with parents (1st semester)",
      "hard start; near top of class; internship, part-time job offer",
      "glad: love my work; parents now biggest fans",
    ],
    model: {
      band: "around Band 8",
      text:
        "I'd like to describe a decision I made at the end of my first year at university, when I switched from accounting, which I'd chosen mainly to please my parents, to graphic design.\n\nIt was definitely a risk. Accounting is seen as a safe, stable career in Vietnam, and my parents were genuinely worried that I'd struggle to find a job as a designer. On top of that, changing my course meant losing a year, because very few of my credits could be transferred, so I'd graduate later than all my friends.\n\nI'd been thinking about it for months, actually. I'd been doing design work for a student club in my spare time, and I noticed that I could spend six hours on a poster without even noticing the time, whereas an hour of accounting homework felt like a whole day. In the end, I made a deal with my parents: if my grades in the first semester of design weren't good, I'd go back to accounting.\n\nAs it turned out, I didn't need to. The first few months were hard, because my classmates were far more experienced than I was, but I worked incredibly hard and finished the year near the top of the class. Last summer I got an internship at a small agency in Hà Nội, and they've offered me a part-time job when I graduate.\n\nThe main reason I'm glad I did it is that I now get up every morning looking forward to my work, which I don't think would have happened if I'd stayed. And, interestingly, my parents are now my biggest fans. My mother shows my designs to everyone she meets!",
    },
    part3: [
      "Why are some people more willing to take risks than others?",
      "Should schools encourage children to take more risks? Why or why not?",
      "Do you think societies today are too cautious about new technology?",
    ],
    phrases: [
      "It was definitely a risk.",
      "On top of that, …",
      "In the end, I made a deal with …",
      "As it turned out, I didn't need to.",
      "The main reason I'm glad I did it is that …",
      "…, which I don't think would have happened if I'd …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing mock · Task 1 (20 minutes)",
        task: 1,
        prompt:
          "You should spend about 20 minutes on this task. The table below gives information about start-ups in five sectors that were supported by a regional innovation fund between 2015 and 2019 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Start-ups supported by a regional innovation fund, 2015–2019",
          head: ["Sector", "Start-ups funded", "Average investment (US$ thousands)", "Still operating after 5 years (%)"],
          rows: [
            ["Agricultural technology", "42", "180", "55"],
            ["Education technology", "65", "90", "31"],
            ["Health technology", "28", "320", "64"],
            ["Clean energy", "19", "450", "47"],
            ["Online retail", "86", "60", "22"],
          ],
        },
        target: "170–200 words in 20 minutes (the test asks for at least 150)",
        plan: [
          { role: "Intro (2 min)", idea: "Paraphrase the three measures", develop: ["how many were funded, average investment, survival after five years"] },
          { role: "Overview (3 min)", idea: "The relationships between the columns", develop: ["more firms → smaller investment each", "larger investment → generally higher survival", "online retail and health technology = the extremes"] },
          { role: "Body 1 (6 min)", idea: "Many firms, small sums, low survival", develop: ["online retail 86 / $60,000 / 22%", "education technology 65 / $90,000 / 31%"] },
          { role: "Body 2 (6 min) + check (3 min)", idea: "Few firms, large sums; the exception", develop: ["health 28 / $320,000 / 64% (highest)", "agriculture 42 / $180,000 / 55%", "clean energy 19 / $450,000 but only 47%"] },
        ],
        model:
          "The table provides information about start-ups in five sectors supported by a regional innovation fund from 2015 to 2019, showing how many were funded, the average investment each received and the proportion still operating five years later.\n\nOverall, the more firms a sector had, the smaller the average investment each received, and sectors with larger investments generally had higher survival rates. Online retail and health technology represent the two extremes, while clean energy does not fit the general pattern.\n\nOnline retail accounted for the most start-ups, at 86, yet each received an average of only US$60,000, and just 22% survived five years. Education technology followed a similar but less extreme pattern, with 65 firms, average funding of US$90,000 and a survival rate of 31%.\n\nAt the other end of the scale, the 28 health technology firms received US$320,000 each on average, and 64% were still operating, the highest proportion in the table. Agricultural technology also performed well, with 55% of its 42 start-ups surviving on investments of US$180,000. Clean energy was the exception: although its 19 firms received the largest sums (US$450,000), fewer than half (47%) survived.",
        trap:
          "Exam tip: with three different measures, do not describe the table row by row. Find the relationships between the columns for your overview, then group the sectors that behave in the same way. Leave three minutes to check every figure against the table.",
      },
      {
        label: "Writing mock · Task 2 (40 minutes)",
        task: 2,
        prompt:
          "You should spend about 40 minutes on this task. Write about the following topic: Governments should fund scientific research only when it is likely to produce clear practical benefits. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "270–320 words in 40 minutes (the test asks for at least 250)",
        plan: [
          { role: "Introduction (5 min planning + 3 min writing)", idea: "Paraphrase + clear position", develop: ["understandable pressure on budgets", "largely disagree: usefulness cannot be predicted"] },
          { role: "Body 1: concession", idea: "When practical research should come first", develop: ["urgent needs: floods, shortage of doctors", "taxpayers expect results"] },
          { role: "Body 2: main argument", idea: "We cannot know in advance what will be useful", develop: ["light, cells, codes → medicine, communications, computing", "companies already fund short-term research"] },
          { role: "Body 3 and conclusion (+ 4 min checking)", idea: "A balanced portfolio", develop: ["most money for pressing problems, a protected share for curiosity", "calculated risk = investment"] },
        ],
        model:
          "Faced with limited budgets and urgent social needs, many governments are under pressure to justify all their spending on science. Some people therefore want public research funding restricted to projects with obvious practical benefits. However, I largely disagree with this view, since some of the most valuable discoveries have come from research whose usefulness could not have been predicted.\n\nAdmittedly, there is a strong case for putting applied research first in some areas. A country facing rising sea levels or a shortage of doctors has good reason to fund work on flood defences or medical training before it funds abstract theory. Taxpayers, after all, are entitled to expect that much of their money will improve their lives within a reasonable time.\n\nNevertheless, a policy of funding only useful research rests on the assumption that we can identify in advance which research will prove useful, and history suggests that we cannot. Studies of the behaviour of light, the structure of cells or the mathematics of codes were once regarded as purely academic; their applications in medicine, communications and computing emerged decades later. Had funding depended on immediate benefits, much of this work would never have taken place. Moreover, private companies already invest heavily in research with short-term commercial returns. If governments did the same, nobody would support the long-term, high-risk work on which future innovation depends.\n\nThe most sensible approach, in my view, is a balanced portfolio. Governments should certainly devote a substantial share of their science budgets to pressing practical problems, but they should also protect a portion for curiosity-driven research, accepting that much of it will fail and that a small part may transform the world.\n\nIn conclusion, while practical benefits are an important consideration, making them the only condition for funding would be short-sighted. Taking calculated risks with public money is not wasteful; it is an investment in discoveries that nobody can yet imagine.",
        trap:
          "Exam tip: spend the first five minutes planning, state your position in the introduction, and keep it the same to the end. A concession paragraph (Admittedly, …) shows a qualified view, but your main argument must be stronger and longer. Leave four minutes to check grammar and spelling.",
      },
    ],
  },

  study: {
    grammar: [
      ["This + summary noun at the start of a paragraph", "This gap was very real for MekongSense", "links back to the whole idea of the previous paragraph"],
      ["Such + noun", "Such caution has its own costs", "= caution of the kind just described"],
      ["the former / the latter", "The former should be reduced as far as possible; the latter should be expected, examined and even encouraged.", "the first / the second of two things just mentioned"],
      ["ellipsis after an auxiliary", "Some of the original trial farmers agreed to take part again; many did not", "leave out words the reader can recover"],
    ],
    vocab: [
      ["corroded", "slowly damaged by salt or water"],
      ["distinction", "a clear difference between two similar things"],
      ["new territory", "an area that has not been explored before"],
      ["abandoned", "stopped completely"],
      ["compensate", "pay someone for a loss"],
      ["calculated risk", "a risk taken after careful thought"],
    ],
    phrases: [
      "an awkward choice",
      "captured most of the market",
      "earn back their trust",
      "weighs more heavily than",
      "in turn",
      "fade into the background",
      "As it turned out",
      "a balanced portfolio",
    ],
    sentences: [
      "The question for any organisation is not whether to take risks, but which ones, how large, and what it will do when they go wrong.",
      "A new product doesn't only have to be safe; people have to feel that it's safe",
      "Taking calculated risks with public money is not wasteful; it is an investment in discoveries that nobody can yet imagine.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "We compared a plastic case and a ceramic case; the [[latter]] lasted much longer, so we now use ceramic.",
        "Some start-ups survive for five years, but most [[do]] not.",
        "A: Will the new product be ready by June? B: I hope [[so]].",
        "Within weeks, the metal parts had [[corroded]] in the salty water.",
        "The firm promised to [[compensate]] farmers who lost money during the trial.",
        "Opening a second branch was a [[calculated]] risk: we had studied the market for a year.",
      ],
    },
  ],

  vnTip:
    "Hãy làm bài thi thử đúng giờ: Reading 20 phút một bài, Writing Task 1 20 phút, Task 2 40 phút. Khi viết, người Việt hay lặp lại danh từ (the company… the company…). Hãy thay bằng This/Such + danh từ tóm tắt (This decision, Such caution) hoặc lược bỏ (most did not). Sau mỗi bài thi thử, ghi lại 3 lỗi lớn nhất và luyện riêng 3 lỗi đó trong tuần sau.",
};
