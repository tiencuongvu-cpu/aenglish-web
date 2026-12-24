/** C1 Unit 12, "Taking risks". A full mock-test unit. Original material, written to the CEFR. All companies, places in the lecture, surveys and figures are invented. */
import type { CourseUnit } from "../types";

export const C1_12: CourseUnit = {
  level: "C1",
  no: 12,
  code: "C1-12",
  title: "Taking risks",
  theme: "Innovation",
  topic: "science",
  ielts: "Mock test: C1 Advanced Writing (essay and letter, timed) and Speaking (all parts), with C1 Advanced Reading (Parts 5 and 8) and Listening (Parts 2 and 3)",
  goals: [
    "complete a 13-question Reading passage in 20 minutes, using exam strategies for each task type",
    "link ideas across paragraphs with This / Such + summary nouns, the former / the latter, and ellipsis (most did not, I hope so)",
    "follow a lecture, heard twice, and complete C1 Advanced Listening Part 2 and Part 3 tasks",
    "speak fluently in all four parts of the C1 Advanced Speaking test, using chunking, linking, weak forms and stress",
    "write a C1 Advanced essay and letter under exam timing, about 45 minutes each",
    "check your own work against the exam tips and decide what to practise next",
  ],

  warmup: {
    intro:
      "This unit is a full mock test. Each part is timed like the real exam: about 20 minutes for the reading passage, one listening section heard twice, as in C1 Advanced, 11 to 14 minutes for the speaking test, and 60 minutes for both writing tasks. Before you start, discuss these questions with a partner.",
    questions: [
      "What is the biggest risk you have ever taken? Would you take it again?",
      "Why are some companies and people afraid to try new ideas?",
      "Which part of an English exam do you find most stressful, and what do you do to stay calm?",
    ],
  },

  reading: {
    title: "Learning to fail well: risk and innovation",
    lead: "Organisations say they want bold ideas, yet many punish the failures that bold ideas produce. One small company in the Fens suggests a better way.",
    paras: [
      "Few words are more popular in business today than innovation, and few attitudes are more widely praised than a willingness to take risks. Yet there is a curious gap between what organisations say about failure and what they actually do when it happens. Many companies claim to welcome bold ideas, but they reward managers who never miss a target and quietly sideline those whose experiments go wrong. The result is a culture in which people talk about risk constantly and take it rarely.",
      "This gap was very real for FenSense, a small technology company in Peterborough that set out in 2019 to build low-cost sensors that would warn farmers when salt water from the sea was entering their fields and drainage ditches. The first generation of sensors was a disaster. Within six weeks, most of the 300 units installed on trial farms had corroded in the salty water and stopped sending data. The founders faced an awkward choice. They could have blamed their supplier, or kept the failure quiet until a better model was ready, and they could have done so fairly easily, since few people outside the company knew the details. Instead, they visited every farm involved, explained what had gone wrong and published a short report on their website.",
      "That decision reflected a distinction that many researchers in management now consider essential. Not all failures, they argue, are the same. Some are careless failures: mistakes in routine work that is already well understood, such as a missed safety check or a wrongly copied figure. Others are productive failures: the results of carefully designed experiments in genuinely new territory, where nobody could have known the outcome in advance. The former should be reduced as far as possible; the latter should be expected, examined and even encouraged. FenSense's corroded sensors belonged firmly in the second category, since nobody had tested this kind of device in the changing salt levels of the Fens before.",
      "Treating every failure as if it were careless leads organisations to avoid experiments altogether. Such caution has its own costs, although they are harder to see. A manufacturer of kitchen appliances in Birmingham, for instance, spent three years testing a new energy-saving slow cooker because its directors wanted to be certain that it would sell. By the time it reached the shops, a competitor had launched a similar product and captured most of the market. Nothing had technically gone wrong; the company simply never discovered what it might have learned from a smaller, earlier launch. Losses of this kind rarely appear in annual reports, but they can be just as damaging as a failed product.",
      "At the opposite extreme lies the slogan \"fail fast\", which has become popular among technology start-ups. Its supporters argue that the quicker a bad idea is abandoned, the sooner time and money can be moved to a good one. This argument contains some truth, but critics point to two weaknesses. First, failing quickly is worthless unless something is learned, and teams that rush from one failure to the next often learn very little. Second, the cost of failure is not shared equally. For a well-funded software company, a failed product may mean a few lost months. For a farmer who agrees to test a new crop or device, it may mean a family's income for a whole season.",
      "The second point shaped FenSense's next steps. Rather than installing hundreds of new sensors at once, the company tested its second design on just twenty farms, and it promised to compensate any farmer whose harvest suffered because of a faulty reading. It also adopted three rules for every experiment: keep it small, decide in advance what will count as failure, and share the results, whatever they are. The new sensors, sealed in a ceramic casing, lasted fourteen months without corroding. Some of the original trial farmers agreed to take part again; many did not, and the company accepts that it had to earn back their trust slowly. Today, around 400 farms across the Fens and the Norfolk coast use the system.",
      "Why is it so hard for organisations to take sensible risks? Part of the answer lies in human psychology. People tend to feel a loss more strongly than a gain of the same size, so the possibility of a failed project weighs more heavily than the possibility of a successful one. Organisations add a second problem: in teams where mistakes are punished, people stop reporting them. In a survey of engineering teams in three British cities, staff who said that their managers reacted calmly to bad news were almost twice as likely to report problems early as those who did not. Early reports, in turn, make failures smaller and cheaper.",
      "None of this means that risk is good in itself. A company that takes large, careless risks with other people's money or safety deserves criticism, not praise. A calculated risk, by contrast, is one whose size and consequences have been thought through in advance. The lesson of FenSense is that risk can be designed: made smaller, made fairer and made to produce knowledge even when it fails. The question for any organisation is not whether to take risks, but which ones, how large, and what it will do when they go wrong.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Reading mock: C1 Advanced Reading Part 5, Questions 1–6",
        instruction:
          "Suggested time: 18 minutes. For questions 1–6, choose the answer (A, B, C or D) which you think fits best according to the text. Exam tip: the questions follow the order of the text; find the part each question refers to and read it closely before you look at the options.",
        items: [
          { q: "In paragraph A, what does the writer suggest about many companies?", options: ["They take too many risks with new products.", "Their behaviour does not match what they say about failure.", "They rarely talk about innovation.", "They reward managers who experiment."], answer: 1 },
          { q: "What did the founders of FenSense do after their first sensors failed?", options: ["They kept the failure quiet until a new model was ready.", "They blamed the company that supplied the parts.", "They explained the problem to every farmer involved.", "They stopped working with rice farmers."], answer: 2 },
          { q: "Why does the writer describe the slow cooker in paragraph D?", options: ["to show that being too careful also has costs", "to give an example of a careless failure", "to praise a company for testing a product thoroughly", "to explain why competitors copy successful products"], answer: 0 },
          { q: "According to paragraph E, what is one weakness of the idea of failing fast?", options: ["It takes too long to abandon bad ideas.", "It only works for agricultural companies.", "It makes products more expensive.", "The cost of failure is not the same for everyone."], answer: 3 },
          { q: "What do the three rules adopted by FenSense have in common?", options: ["They make experiments smaller, clearer and more open.", "They protect the company from legal claims.", "They reduce the number of farms that use the system.", "They were suggested by the farmers themselves."], answer: 0 },
          { q: "What is the writer's main purpose in the passage?", options: ["to praise companies that take large risks", "to warn farmers against trying new technology", "to argue that risk can be managed so that it is useful and fair", "to compare start-ups with large manufacturers"], answer: 2 },
        ],
      },
      {
        kind: "match",
        title: "Reading mock: C1 Advanced Reading Part 8, Questions 7–14",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        instruction:
          "For questions 7–14, choose from the paragraphs (A–H). The paragraphs may be chosen more than once. Exam tip: read the questions first, then scan for the idea in different words; do not choose a paragraph just because it repeats a word.",
        items: [
          { q: "In which paragraph does the writer distinguish between two kinds of failure?", answer: 2 },
          { q: "mention a product that reached the market too late?", answer: 3 },
          { q: "describe a first product that stopped working within weeks?", answer: 1 },
          { q: "explain why people feel losses more strongly than gains?", answer: 6 },
          { q: "say that a company offered to pay farmers for any losses?", answer: 5 },
          { q: "point out a difference between what organisations say and what they do?", answer: 0 },
          { q: "report a link between how managers react to bad news and how early problems are reported?", answer: 6 },
          { q: "argue that some risks deserve criticism rather than praise?", answer: 7 },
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
      ["This / These + summary noun", "This gap was very real for FenSense", "Points back to a whole idea in the previous paragraph and gives it a name: this decision, this approach, these failures."],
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
    title: "Listening mock: why new technology feels dangerous",
    context:
      "You will hear part of a university lecture on how people judge risk. In C1 Advanced you hear each recording twice: use the first listening to answer and the second to check. Read Questions 1–10 before it starts. Exam tip: the answers come in the same order as the questions, and the speaker often signals a new point with words like The first is … or Now, ….",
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
        kind: "gaps",
        title: "Listening mock: C1 Advanced Listening Part 2, Questions 1–7",
        instruction: "For questions 1–7, complete the sentences with a word or short phrase. Write the words as you hear them. Exam tip: check that your answer fits the grammar of the sentence and is spelled correctly.",
        items: [
          "In its first month, the council in Port Mara received over [[200|two hundred]] complaints about the electric buses.",
          "In the same year, there were [[4|four]] engine fires on diesel buses.",
          "The first factor the lecturer discusses is [[control]].",
          "Risks we have lived with for a long time fade into the [[background]].",
          "Invisible dangers such as [[radiation]] produce a strong emotional response.",
          "In the second year, around [[3,000|3000|three thousand]] people visited the bus depot.",
          "Within a year, complaints fell by more than [[80|eighty]] per cent.",
        ],
      },
      {
        kind: "choice",
        title: "Listening mock: multiple choice, Questions 8–10",
        instruction: "For questions 8–10, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          { q: "Most of the complaints about the electric buses in Port Mara were about", options: ["noise", "the risk of fire", "ticket prices", "late services"], answer: 1 },
          { q: "According to the lecturer, why do many people feel safer driving than flying?", options: ["Flying is less familiar to most people.", "Driving is safer per kilometre.", "They feel in control when they drive.", "They trust car makers more than airlines."], answer: 2 },
          { q: "What does the lecturer say about showing worried people statistics?", options: ["It can make the situation worse.", "It is the most effective solution.", "It works best in the second year.", "It should be done by engineers."], answer: 0 },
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
    exam: "C1 Advanced",
    part1: [
      "Would you describe yourself as a careful person? Why or why not?",
      "Have you ever tried an adventurous activity, such as rock climbing or kayaking?",
      "Do you prefer to plan things carefully or to decide at the last minute?",
      "Are you more careful now than you were as a child?",
    ],
    pictures: [
      "A young woman is jumping from a high rock into the sea while her friends watch nervously from above.",
      "Two friends are opening a small café on its first day, standing proudly outside the door.",
      "A man in his forties is sitting in a university lecture hall among much younger students on his first day of a new degree.",
    ],
    longTurn: {
      task: "Your pictures show people taking risks. Look at two of the pictures.",
      question: "Why might the people have decided to take these risks? What might they gain or lose?",
      partner: "Which of these risks would you be most willing to take? Why?",
    },
    collab: {
      task: "Here are some risks that young people might take, and a question for you to discuss.",
      question: "How worthwhile are these risks for young people?",
      prompts: ["starting a business", "studying abroad", "changing career", "taking part in extreme sports", "leaving university to travel"],
      decide: "Which risk is most likely to pay off in the long run?",
    },
    model: {
      band: "C1 Advanced: a strong answer (Grade A)",
      text:
        "I'll talk about the café owners and the man starting a degree. The friends opening the café have probably taken a significant financial risk, perhaps using their savings or borrowing money. They might have decided to do it because they wanted to work for themselves, and the pride on their faces suggests it's something they've dreamt about for years. What they could lose is obvious: most new cafés close within a few years.\n\nThe man's risk is a different kind. It's less about money than about leaving a secure career to start again in a new field, in a room full of people half his age. He's probably gained a sense of purpose, but he's also lost several years of earnings, and he may find it hard to compete for jobs with younger graduates.\n\nOf the two, I'd say his is the more calculated risk. The café depends on factors the friends can't control, whereas his success depends largely on his own effort.",
    },
    part4: [
      "Why are some people more willing to take risks than others?",
      "Should schools encourage children to take more risks? Why or why not?",
      "Do you think societies today are too cautious about new technology?",
    ],
    phrases: [
      "a significant financial risk",
      "It's less about money than about …",
      "a room full of people half his age",
      "the more calculated risk",
      "depends largely on his own effort",
      "As it turned out, …",
      "Not necessarily. Think about …",
      "So, all things considered, …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing mock · C1 Advanced Part 1 (essay, 45 minutes)",
        task: 2,
        prompt:
          "Allow about 45 minutes for this task, as in the exam.\n\nYour class has attended a panel discussion on the risks young people take. You have made the notes below.\n\nWhich risks are most worth taking for young people?",
        notes: ["starting a business", "studying abroad", "changing career"],
        opinions: [
          "Failing at 25 teaches you more than succeeding at 45.",
          "A few years abroad change the way you see everything.",
          "It's better to change direction early than to regret it later.",
        ],
        instruction:
          "Write an essay discussing two of the risks in your notes. You should explain which risk you think is more worth taking, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible.",
        target: "Write your essay in 220–260 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "Risk as investment; business and studying abroad", develop: [] },
          { role: "Risk 1", idea: "Starting a business", develop: ["high chance of failure; failure itself teaches"] },
          { role: "Risk 2", idea: "Studying abroad", develop: ["cost and loneliness; lifelong benefits"] },
          { role: "Which more worth it", idea: "Studying abroad", develop: ["lower risk of total loss, benefits in every field"] },
          { role: "Conclusion", idea: "Cohesion: refer back to the opening", develop: [] },
        ],
        model:
          "Young people are often advised to play it safe: to find a stable job and avoid unnecessary risks. Yet some risks, taken at the right age, can be among the best investments a person ever makes. Two that are frequently discussed are starting a business and studying abroad.\n\nStarting a business is undoubtedly the riskier of the two. A large proportion of new businesses fail within their first few years, and a young founder may lose not only their own savings but money borrowed from family. Nevertheless, there is a strong argument that failure at twenty-five is far less damaging than failure later in life. A young person usually has fewer responsibilities, and the lessons learned from running a business, however briefly, can be invaluable in any future career.\n\nStudying abroad involves a different kind of risk. The financial cost is considerable, and many students experience loneliness and culture shock, particularly in their first year. However, the rewards extend well beyond a qualification. Living in another culture forces people to become independent, to communicate across differences and to question assumptions they had never noticed.\n\nWeighing the two, I believe studying abroad is more worth taking. Its potential benefits are similar in value, but the chance of losing everything is far smaller, and the skills it develops are useful in almost any field, including business. Indeed, it may well be the best preparation for the other risk. The safest advice, then, is not to avoid risk altogether, but to choose the risks that are most likely to pay off.",
        trap: "In the exam you have 1 hour 30 minutes for both parts. Plan for five minutes before you write, and leave five minutes at the end to check your work.",
      },
      {
        label: "Writing mock · C1 Advanced Part 2 (letter, 45 minutes)",
        task: 2,
        prompt:
          "Allow about 45 minutes for this task, as in the exam.\n\nA youth organisation is offering grants to young people who want to start a social project in their community. You have decided to apply. Write a letter to the organisation. In your letter, you should describe your project, explain why it is needed, and say how you would use the money.\n\nWrite your letter.",
        target: "Write your answer in 220–260 words in an appropriate style.",
        plan: [
          { role: "Opening", idea: "Dear Sir or Madam; reason for writing", develop: [] },
          { role: "The project", idea: "Repair café", develop: ["monthly; volunteers fix appliances and bikes"] },
          { role: "Why it is needed", idea: "Evidence", develop: ["waste, cost; older neighbours with skills"] },
          { role: "The money", idea: "Breakdown", develop: ["tools, room rent, publicity"] },
          { role: "Close", idea: "Yours faithfully", develop: [] },
        ],
        model:
          "Dear Sir or Madam,\n\nI am writing to apply for one of your community grants in order to set up a repair café in my neighbourhood in Brighton.\n\nThe idea is simple. Once a month, residents would be able to bring broken household items, such as fans, rice cookers, clothes and bicycles, to a community hall, where volunteers would repair them free of charge. Visitors would be encouraged to watch and learn, so that they could carry out simple repairs themselves in future.\n\nI believe the project is genuinely needed. At present, many families throw away items that could easily be fixed, partly because repair shops have become scarce and partly because a new appliance often seems cheaper than a repair. This creates a considerable amount of waste. At the same time, our neighbourhood has a number of retired residents with excellent practical skills, several of whom have already offered to volunteer. The café would therefore bring different generations together as well as reducing waste.\n\nThe grant would be used in three ways. Approximately half would buy a basic set of tools and spare parts. A further third would cover the rent of the community hall for the first year, and the remainder would pay for posters and a simple website to publicise the events.\n\nI would be happy to provide further details or a full budget if required. Thank you for considering my application.\n\nYours faithfully,\nHannah Wilson",
      },
    ],
  },

  study: {
    grammar: [
      ["This + summary noun at the start of a paragraph", "This gap was very real for FenSense", "links back to the whole idea of the previous paragraph"],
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
      "The safest advice, then, is not to avoid risk altogether, but to choose the risks that are most likely to pay off.",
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
    "Hãy làm bài thi thử đúng giờ: Reading 20 phút một bài, Writing mỗi phần khoảng 45 phút (Part 1 bài luận, Part 2 bài viết theo thể loại). Khi viết, người Việt hay lặp lại danh từ (the company… the company…). Hãy thay bằng This/Such + danh từ tóm tắt (This decision, Such caution) hoặc lược bỏ (most did not). Sau mỗi bài thi thử, ghi lại 3 lỗi lớn nhất và luyện riêng 3 lỗi đó trong tuần sau.",
};
