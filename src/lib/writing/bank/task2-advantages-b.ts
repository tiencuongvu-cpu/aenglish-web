import type { Task2Prompt } from "../types";

const OUTWEIGH =
  "'Do the advantages outweigh the disadvantages?' asks you to WEIGH, not just list. Explain one advantage and one disadvantage in depth, then say clearly which is greater and why.";

export const TASK2_ADVANTAGES_B: Task2Prompt[] = [
  {
    id: "t2-advantages-10",
    task: 2,
    type: "advantages",
    topic: "technology",
    title: "Students using AI for homework",
    prompt:
      "Many students now use artificial intelligence (AI) tools to help them with their homework.\n\nDo the advantages of this development outweigh the disadvantages?",
    plan: {
      thinking: [
        OUTWEIGH,
        "Advantage: instant, personalised explanations (like a private tutor for everyone). Disadvantage: students let the tool think for them, so they do not learn; errors in AI answers.",
        "Decide with a condition: advantages outweigh IF the tool is used to explain, not to produce the answer. Keep this condition in the conclusion.",
      ],
      thesis: "The advantages outweigh the disadvantages when AI is used as a tutor that explains, rather than a machine that does the work.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase + clear position.", develop: [] },
        { role: "Body 1", idea: "Advantage: personalised help at any time.", develop: ["Example: a student stuck on a maths problem at 10 p.m. gets a step-by-step explanation.", "Fairer: not only rich families can afford tutors."] },
        { role: "Body 2", idea: "Disadvantage: copying instead of thinking; wrong answers.", develop: ["Why it can be managed: teachers design tasks that require process, drafts, in-class work."] },
        { role: "Conclusion", idea: "Weigh: advantages greater, with the condition.", develop: [] },
      ],
      language: ["personalised feedback", "at any hour", "a private tutor", "think for themselves", "over-reliance", "factual errors", "academic honesty"],
    },
    samples: [
      {
        approach: "Advantages outweigh, if used as a tutor",
        text: `In recent years, artificial intelligence tools that can explain problems and generate text have become a regular part of many students' homework routines. Although this trend carries a real risk of students avoiding the effort that learning requires, I believe its advantages outweigh its disadvantages, provided that AI is used as a tutor rather than as a machine that completes the work.

The greatest advantage of AI tools is that they offer personalised help at any time. A student who is stuck on a maths problem late in the evening can ask for a step-by-step explanation, request a simpler version if the first one is unclear, and then try a similar question to check that they have understood. In the past, this kind of patient, individual support was available only to families who could afford private tutors. AI therefore has the potential to make high-quality help far more widely available, which could narrow the gap between students from wealthy and less advantaged backgrounds. It also allows confident students to explore topics beyond the syllabus at their own pace.

The main disadvantage is that some students use these tools to avoid thinking altogether. If a student asks an AI to write an essay or solve every exercise and simply copies the result, they may hand in excellent homework while learning nothing, and they will struggle when they have to perform without help in an exam. In addition, AI tools sometimes produce confident but incorrect answers, which students may not notice. However, these problems can largely be managed. Teachers can design tasks that require students to show their reasoning, submit drafts or complete key work in class, and they can teach students to check AI answers critically. Used in this way, the technology supports learning rather than replacing it.

In conclusion, while AI tools can encourage copying and sometimes give wrong information, I believe their ability to provide patient, personalised help to every student is a greater benefit, as long as they are used to explain rather than to do the work.`,
        notes: {
          ta: "The question is answered directly: one main advantage and one main disadvantage are explained in depth, and the writer weighs them clearly, with a precise condition that is stated in the introduction and repeated in the conclusion. The disadvantage is not ignored but shown to be manageable, which justifies the judgement.",
          cc: "Clear structure (advantage, disadvantage + why it is manageable, conclusion). Within paragraphs, ideas move logically from claim to example to wider effect. 'However, these problems can largely be managed' is an effective pivot; 'Used in this way' links back neatly.",
          lr: "Precise, topic-appropriate vocabulary: 'homework routines', 'stuck on a maths problem', 'step-by-step explanation', 'narrow the gap', 'beyond the syllabus', 'confident but incorrect answers', 'check AI answers critically'.",
          gra: "Wide, accurate range: 'provided that', a list of three verb phrases, relative clause with 'which' commenting on a whole clause, participle clause at the start ('Used in this way, …'), conditional. No errors.",
        },
        study: {
          grammar: [
            ["'provided that' for a condition", "its advantages outweigh its disadvantages, provided that AI is used as a tutor rather than as a machine that completes the work", "A formal 'if' that sets a clear condition for your opinion."],
            ["Participle clause at the start", "Used in this way, the technology supports learning rather than replacing it", "'Used in this way' = 'If it is used in this way'."],
            ["'which' to comment on a whole idea", "AI therefore has the potential to make high-quality help far more widely available, which could narrow the gap", "'which' refers to the whole previous idea, not one noun."],
          ],
          vocab: [
            ["personalised", "made for one particular person"],
            ["syllabus", "the topics in a course"],
            ["altogether", "completely"],
            ["critically", "carefully, looking for mistakes or weaknesses"],
            ["advantaged", "having good chances in life (less advantaged = poorer)"],
          ],
          phrases: ["stuck on a maths problem", "step-by-step explanation", "narrow the gap", "at their own pace", "confident but incorrect answers", "show their reasoning"],
          idioms: [["narrow the gap", "make a difference between two groups smaller"]],
          sentences: ["The greatest advantage of AI tools is that they offer personalised help at any time.", "Used in this way, the technology supports learning rather than replacing it."],
        },
      },
      {
        approach: "Disadvantages outweigh for younger students",
        text: `The use of artificial intelligence to help with homework has spread rapidly among students of all ages. While these tools can certainly be useful, I believe that for most school students their disadvantages currently outweigh their advantages, because homework exists to build skills that AI can too easily bypass.

There is no doubt that AI offers some genuine benefits. It can explain difficult ideas in simple language, provide examples on demand and give instant feedback on a piece of writing, which can save students hours of frustration. For older students who already have strong basic skills, such tools can be a valuable way to deepen understanding or to check their own work. They may also prepare young people for workplaces in which AI will be an everyday tool.

However, the purpose of homework is not to produce a correct answer but to practise the process of reaching it. A child who struggles to organise a paragraph or work through a long calculation is developing patience, memory and reasoning, and this struggle is precisely what makes the learning stick. When an AI tool offers a polished answer within seconds, the temptation to accept it is enormous, particularly for younger students who do not yet understand why the effort matters. Many will end up with tidy homework but weak foundations, and teachers will find it increasingly difficult to know what their students can actually do. Over time, students may also lose confidence in their own abilities, turning to a machine whenever a task feels difficult. While schools can try to control how AI is used, it is hard to monitor what happens at home, so this risk is difficult to remove.

In conclusion, although AI tools can explain ideas quickly and may benefit older, more independent learners, I believe that for most school students the danger of bypassing the effort that builds real skills makes the disadvantages greater.`,
        notes: {
          ta: "A clear position (disadvantages outweigh for most school students) is stated, supported and maintained. The writer acknowledges real advantages, then explains why the central purpose of homework makes the disadvantage more significant, and addresses why the risk is hard to manage.",
          cc: "Logical organisation: advantages first, then a stronger disadvantage paragraph. The key idea ('the purpose of homework is not to produce a correct answer but to practise the process') controls the paragraph, and each sentence develops a consequence.",
          lr: "Varied and precise: 'bypass', 'on demand', 'hours of frustration', 'deepen understanding', 'makes the learning stick', 'a polished answer', 'tidy homework but weak foundations'.",
          gra: "Accurate and varied: 'not… but…', relative clauses, 'precisely what makes…' (nominal relative clause), participle clause ('turning to a machine whenever…'). Error-free.",
        },
        study: {
          grammar: [
            ["'not … but …' to define a purpose", "the purpose of homework is not to produce a correct answer but to practise the process of reaching it", "Corrects a common misunderstanding with a strong contrast."],
            ["'what' clause (nominal relative)", "this struggle is precisely what makes the learning stick", "'what' = 'the thing that'. Adds emphasis with 'precisely'."],
            ["Participle clause for a result", "students may also lose confidence in their own abilities, turning to a machine whenever a task feels difficult", "The '-ing' clause shows the consequence."],
          ],
          vocab: [
            ["bypass", "avoid something by going around it"],
            ["frustration", "the feeling of being annoyed because you cannot do something"],
            ["polished", "finished and of high quality"],
            ["temptation", "a strong wish to do something easy or wrong"],
            ["monitor", "watch and check over time"],
          ],
          phrases: ["on demand", "hours of frustration", "deepen understanding", "makes the learning stick", "a polished answer", "weak foundations"],
          idioms: [["makes the learning stick", "make something stick = help it stay in your memory"]],
          sentences: ["However, the purpose of homework is not to produce a correct answer but to practise the process of reaching it.", "Many will end up with tidy homework but weak foundations, and teachers will find it increasingly difficult to know what their students can actually do."],
        },
      },
    ],
  },
  {
    id: "t2-advantages-11",
    task: 2,
    type: "advantages",
    topic: "government",
    title: "Hosting international sports events",
    prompt:
      "Many countries compete to host major international sports events such as the Olympic Games or the World Cup.\n\nDo the advantages of hosting such events outweigh the disadvantages?",
    plan: {
      thinking: [
        OUTWEIGH,
        "Advantages: tourism, global image, new infrastructure, national pride, inspiring sport. Disadvantages: huge costs, debt, unused stadiums, displacement of residents.",
        "Decide: for most countries the disadvantages outweigh, unless existing facilities are used. Or argue the opposite with a plan for long-term use.",
      ],
      thesis: "For most countries, the costs of hosting outweigh the benefits, unless the event uses existing facilities and leaves useful infrastructure.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase + position.", develop: [] },
        { role: "Body 1", idea: "Advantages: image, tourism, transport upgrades, pride.", develop: [] },
        { role: "Body 2", idea: "Disadvantages: cost, debt, 'white elephant' stadiums, displaced residents.", develop: ["Why greater: the money could fund long-term needs; tourism gains are short-lived."] },
        { role: "Conclusion", idea: "Weigh.", develop: [] },
      ],
      language: ["host country", "infrastructure", "boost tourism", "national pride", "white elephants", "public debt", "a lasting legacy"],
    },
    samples: [
      {
        approach: "Disadvantages outweigh for most countries",
        text: `Every few years, governments spend enormous sums competing for the right to host global sporting events. Although these events can bring international attention and a sense of national celebration, I believe that, for most countries, the disadvantages of hosting them outweigh the advantages.

Hosting a major event undoubtedly offers some benefits. For a few weeks, the host country is the focus of global media coverage, which can improve its international image and encourage future tourism and investment. Hundreds of thousands of visitors arrive, filling hotels and restaurants, and governments often use the event as an opportunity to build new transport links, such as metro lines and airport terminals, that residents continue to use for decades. The experience can also create a powerful sense of national pride and inspire young people to take up sport.

However, these benefits come at an extraordinary cost. Modern events require new stadiums, athletes' villages and security operations, and budgets frequently rise far beyond original estimates, leaving some host cities with debts that take many years to repay. Much of this spending produces little lasting value. Several past hosts have been left with huge stadiums that are rarely used after the closing ceremony but remain expensive to maintain, so-called 'white elephants'. In some cases, residents of poorer neighbourhoods have even been moved from their homes to make way for new venues. Meanwhile, the tourism boom is often short-lived, and regular tourists may avoid the host city during the event because of high prices and crowds. The same amount of public money, spent directly on hospitals, schools or public transport, would almost certainly bring greater and longer-lasting benefits to ordinary citizens.

In conclusion, while hosting a global sports event can boost a country's image and national pride, I believe these temporary gains are usually outweighed by the enormous costs, debts and unused facilities that the event leaves behind.`,
        notes: {
          ta: "The question is answered with a clear judgement (disadvantages outweigh for most countries) that is consistent throughout. Advantages are fairly explained; disadvantages are developed in more depth and explicitly weighed using an opportunity-cost argument in the final sentence of Body 2.",
          cc: "Logical progression: advantages, then disadvantages with a clear pivot ('However, these benefits come at an extraordinary cost'). Ideas are linked smoothly ('Much of this spending…', 'In some cases…', 'Meanwhile…').",
          lr: "Precise, topic-specific vocabulary: 'global media coverage', 'transport links', 'take up sport', 'budgets frequently rise far beyond original estimates', 'closing ceremony', 'white elephants', 'make way for new venues', 'short-lived'.",
          gra: "Accurate range: participle clauses ('filling hotels and restaurants', 'leaving some host cities with debts…'), passive ('have been left with', 'have even been moved'), reduced clause ('spent directly on…'), and 'would almost certainly'. Error-free.",
        },
        study: {
          grammar: [
            ["Participle clause showing a result", "budgets frequently rise far beyond original estimates, leaving some host cities with debts that take many years to repay", "'leaving…' explains what happens because of the first clause."],
            ["Reduced clause in the middle of a sentence", "The same amount of public money, spent directly on hospitals, schools or public transport, would almost certainly bring greater… benefits", "'spent directly on…' = 'if it were spent directly on…'."],
            ["Present perfect passive for past examples", "Several past hosts have been left with huge stadiums that are rarely used", "Refers to real cases without giving exact names or dates."],
          ],
          vocab: [
            ["coverage", "reports in newspapers, on TV and online"],
            ["estimates", "guesses about the cost or size of something"],
            ["venues", "places where events happen"],
            ["short-lived", "lasting only a short time"],
            ["extraordinary", "very unusual; very great"],
          ],
          phrases: ["global media coverage", "transport links", "take up sport", "far beyond original estimates", "make way for new venues", "the closing ceremony"],
          idioms: [["white elephants", "expensive things that are useless and costly to keep"], ["make way for", "be removed so that something else can be built"]],
          sentences: ["However, these benefits come at an extraordinary cost.", "The same amount of public money, spent directly on hospitals, schools or public transport, would almost certainly bring greater and longer-lasting benefits to ordinary citizens."],
        },
      },
      {
        approach: "Advantages outweigh, if planned for the long term",
        text: `Hosting the Olympic Games or a football World Cup is one of the most ambitious projects a country can undertake. Although such events are expensive and can leave behind costly facilities, I believe the advantages outweigh the disadvantages when the event is planned around the long-term needs of the host city.

The most obvious drawback is cost. Building stadiums, upgrading security and housing thousands of athletes and officials can cost billions, and in the past some host cities have spent years repaying the debts. There is also a risk that specialised venues, such as large swimming centres or ski jumps, will have little use once the event is over. Critics argue that this money would be better spent on everyday public services.

However, these problems are not inevitable, and a well-planned event can transform a city in ways that would otherwise take decades. The deadline of an international event forces governments to complete infrastructure projects that might otherwise be delayed for years, such as new railway lines, cleaner rivers or the regeneration of neglected industrial areas. When cities design venues to be converted after the event, for example turning an athletes' village into affordable housing or reducing a stadium's capacity so that a local team can use it, the investment continues to benefit residents long after the visitors have left. In addition, the global attention can permanently raise a city's profile as a destination for tourism, conferences and business. There are less measurable benefits too: a successful event can unite a nation and inspire a generation of children to become more active.

In conclusion, although hosting a major sports event involves high costs and the risk of unused facilities, I believe the advantages are greater, provided that the event is used to deliver infrastructure and housing that the city genuinely needs.`,
        notes: {
          ta: "The writer takes a clear position with a condition (long-term planning), acknowledges the main disadvantage fairly, and explains in depth why the advantages can be greater. The condition is repeated precisely in the conclusion.",
          cc: "Disadvantages are presented first, followed by a strong pivot ('However, these problems are not inevitable…'). Body 2 develops the argument through several connected points, using 'When cities design…', 'In addition' and 'There are less measurable benefits too'.",
          lr: "Accurate and varied: 'undertake', 'drawback', 'specialised venues', 'regeneration of neglected industrial areas', 'converted', 'reducing a stadium's capacity', 'raise a city's profile', 'unite a nation'.",
          gra: "Complex, accurate structures: relative clauses ('that might otherwise be delayed'), gerund phrases after 'for example', 'so that' clause, 'long after the visitors have left', and conditional 'provided that'. Error-free.",
        },
        study: {
          grammar: [
            ["'otherwise' for an alternative result", "complete infrastructure projects that might otherwise be delayed for years", "'otherwise' = if this did not happen."],
            ["'so that' clause of purpose", "reducing a stadium's capacity so that a local team can use it", "Explains why a change is made."],
            ["'long after' + clause", "the investment continues to benefit residents long after the visitors have left", "Emphasises lasting benefits."],
          ],
          vocab: [
            ["undertake", "start and take responsibility for a big task"],
            ["drawback", "a disadvantage"],
            ["regeneration", "improving an area that was in bad condition"],
            ["converted", "changed to be used for a different purpose"],
            ["capacity", "the number of people a place can hold"],
          ],
          phrases: ["the most obvious drawback", "specialised venues", "the regeneration of neglected industrial areas", "affordable housing", "raise a city's profile", "unite a nation"],
          idioms: [["raise a city's profile", "raise someone's profile = make them better known"]],
          sentences: ["However, these problems are not inevitable, and a well-planned event can transform a city in ways that would otherwise take decades.", "There are less measurable benefits too: a successful event can unite a nation and inspire a generation of children to become more active."],
        },
      },
    ],
  },
  {
    id: "t2-advantages-12",
    task: 2,
    type: "advantages",
    topic: "transport",
    title: "Self-driving vehicles",
    prompt:
      "In the future, self-driving cars and lorries may replace human drivers on the roads.\n\nDo the advantages of this development outweigh the disadvantages?",
    plan: {
      thinking: [
        OUTWEIGH,
        "Advantages: fewer accidents (most are caused by human error), mobility for elderly and disabled people, productive travel time. Disadvantages: job losses for drivers, safety failures and hacking, legal responsibility.",
        "Decide clearly; safety is usually the decisive point.",
      ],
      thesis: "The advantages outweigh the disadvantages, mainly because self-driving vehicles could save many lives, while job losses can be managed with retraining.",
      paragraphs: [
        { role: "Introduction", idea: "Position.", develop: [] },
        { role: "Body 1", idea: "Disadvantages: unemployment for drivers; technical failures; responsibility.", develop: [] },
        { role: "Body 2", idea: "Advantages greater: safety, independence for those who cannot drive.", develop: ["Example: an elderly person who has given up driving."] },
        { role: "Conclusion", idea: "Weigh.", develop: [] },
      ],
      language: ["human error", "road deaths", "autonomous vehicles", "job losses", "retraining", "mobility", "cyber-attacks"],
    },
    samples: [
      {
        approach: "Advantages outweigh: safety and mobility",
        text: `Technology companies are developing vehicles that can drive themselves, and many experts predict that they will one day replace human drivers. Although this change could cause serious problems, particularly for people who drive for a living, I believe its advantages would outweigh its disadvantages.

The most serious disadvantage would be the loss of jobs. Millions of people around the world work as taxi, bus and lorry drivers, and many of them have few other qualifications. If their work were automated within a short period, entire communities could face unemployment. There are also legitimate concerns about safety and responsibility. No technology is perfect, and an autonomous vehicle could fail in unexpected conditions, such as heavy snow or unusual roadworks, or be targeted by hackers. When an accident does happen, it is not yet clear whether the owner, the manufacturer or the software company should be held responsible.

However, I believe these problems are outweighed by the potential to save lives. The vast majority of road accidents are caused by human error, including speeding, tiredness, distraction and drinking alcohol. A computer does not become tired, check its phone or lose concentration at the end of a long day, so even a system that makes occasional mistakes could prevent far more deaths and injuries than it causes. Self-driving vehicles would also transform the lives of people who cannot drive. An elderly woman who has had to give up her licence because of poor eyesight, or a person with a disability, could travel independently to visit friends or attend appointments, rather than depending on relatives or expensive taxis. As for the loss of driving jobs, this change is likely to happen gradually, giving governments time to support workers with retraining and financial help, as they have done during earlier technological changes.

In conclusion, despite the risk of job losses and technical failures, I believe self-driving vehicles would bring greater benefits, mainly by reducing road deaths and giving independence to people who cannot drive.`,
        notes: {
          ta: "The disadvantages are taken seriously and explained in detail, and the writer explains clearly why the advantages are greater, directly responding to the job-loss problem. The position is clear and consistent in every paragraph.",
          cc: "Logical organisation: disadvantages first, then advantages with an explicit weighing statement. 'As for the loss of driving jobs…' returns skilfully to the opposing point, showing excellent control of argument.",
          lr: "Precise and natural: 'drive for a living', 'automated', 'autonomous vehicle', 'targeted by hackers', 'held responsible', 'human error', 'lose concentration', 'give up her licence'.",
          gra: "Accurate range: second conditional with passive ('If their work were automated…'), indirect question with 'whether', emphatic 'does', comparative 'far more… than it causes', 'As for…'. Error-free.",
        },
        study: {
          grammar: [
            ["Second conditional with 'were' + passive", "If their work were automated within a short period, entire communities could face unemployment", "Imagines a future situation; 'were' is the formal choice."],
            ["Emphatic 'do / does'", "When an accident does happen, it is not yet clear whether…", "'does happen' stresses that it really will happen sometimes."],
            ["'As for …' to return to a topic", "As for the loss of driving jobs, this change is likely to happen gradually", "Brings back an opposing point to answer it."],
          ],
          vocab: [
            ["automated", "done by machines instead of people"],
            ["autonomous", "able to work without human control"],
            ["distraction", "something that takes your attention away"],
            ["manufacturer", "a company that makes a product"],
            ["gradually", "slowly, over time"],
          ],
          phrases: ["drive for a living", "targeted by hackers", "held responsible", "human error", "lose concentration", "give up her licence"],
          idioms: [["for a living", "as a job to earn money"]],
          sentences: ["The vast majority of road accidents are caused by human error, including speeding, tiredness, distraction and drinking alcohol.", "A computer does not become tired, check its phone or lose concentration at the end of a long day, so even a system that makes occasional mistakes could prevent far more deaths and injuries than it causes."],
        },
      },
      {
        approach: "Disadvantages outweigh in the near future",
        text: `Self-driving vehicles are often presented as the future of transport, promising safer roads and more convenient travel. However, I believe that, at least for the foreseeable future, the disadvantages of replacing human drivers would outweigh the advantages.

Supporters of autonomous vehicles make some convincing arguments. Since most crashes result from human mistakes such as speeding or falling asleep at the wheel, a reliable computer driver could reduce accidents. Self-driving cars might also allow passengers to work, read or rest during their journeys, and they could offer independence to people who are unable to drive, such as some elderly and disabled people.

Nevertheless, these benefits depend on technology performing perfectly in an extremely complex environment, and this is where the problems begin. Roads are full of unpredictable situations: a child running after a ball, a police officer directing traffic by hand, or a flooded street that is not shown on any map. Human drivers can interpret such situations using common sense, whereas computers may fail in ways that their designers never anticipated. Furthermore, a network of connected vehicles would create a new security risk, as a single cyber-attack could potentially disable or misdirect thousands of cars at once. The social cost is also considerable. Driving is one of the most common occupations for workers without university degrees, and replacing them on a large scale could create unemployment far faster than new jobs appear. Finally, if fully automated vehicles become cheap and convenient, people may travel by car even more, increasing congestion rather than reducing it. Many of the benefits of self-driving technology could be achieved more safely through investment in public transport and driver-assistance features that help, rather than replace, human drivers.

In conclusion, although self-driving vehicles could eventually make roads safer, I believe that the risks of technical failure, cyber-attacks and mass unemployment mean that, for now, their disadvantages outweigh their advantages.`,
        notes: {
          ta: "The writer presents the advantages fairly, then develops several significant disadvantages and offers a practical alternative. The time-limited position ('for the foreseeable future') is precise and consistent, and the conclusion clearly weighs the two sides.",
          cc: "Clear organisation, with a strong pivot ('Nevertheless, these benefits depend on technology performing perfectly… and this is where the problems begin'). Points are sequenced with 'Furthermore', 'also', 'Finally' and each is developed.",
          lr: "Varied and precise: 'for the foreseeable future', 'falling asleep at the wheel', 'unpredictable situations', 'directing traffic by hand', 'anticipated', 'cyber-attack', 'misdirect', 'driver-assistance features'.",
          gra: "Accurate range: gerund after a preposition with a subject ('depend on technology performing perfectly'), colon followed by a list, 'this is where…', 'far faster than…', and participle clause of result ('increasing congestion rather than reducing it'). Error-free.",
        },
        study: {
          grammar: [
            ["'depend on' + noun + -ing", "these benefits depend on technology performing perfectly in an extremely complex environment", "An advanced pattern: preposition + object + -ing."],
            ["'this is where …' to introduce a problem", "and this is where the problems begin", "A natural way to signal the turning point of an argument."],
            ["Colon + list of vivid examples", "Roads are full of unpredictable situations: a child running after a ball, a police officer directing traffic by hand, or a flooded street", "Gives concrete images to support a general claim."],
          ],
          vocab: [
            ["foreseeable", "that can be predicted (the foreseeable future = the time we can predict)"],
            ["unpredictable", "impossible to know in advance"],
            ["interpret", "understand the meaning of something"],
            ["anticipated", "expected or predicted"],
            ["occupations", "jobs"],
          ],
          phrases: ["for the foreseeable future", "falling asleep at the wheel", "unpredictable situations", "directing traffic by hand", "on a large scale", "driver-assistance features"],
          idioms: [["asleep at the wheel", "falling asleep while driving (also: not paying attention to your job)"]],
          sentences: ["Nevertheless, these benefits depend on technology performing perfectly in an extremely complex environment, and this is where the problems begin.", "Human drivers can interpret such situations using common sense, whereas computers may fail in ways that their designers never anticipated."],
        },
      },
    ],
  },
  {
    id: "t2-advantages-13",
    task: 2,
    type: "advantages",
    topic: "society",
    title: "Having children later in life",
    prompt:
      "In many countries, people are choosing to have children later in life than in the past.\n\nDo the advantages of this trend outweigh the disadvantages?",
    plan: {
      thinking: [
        OUTWEIGH,
        "Advantages: financial stability, maturity, careers established, chosen rather than accidental. Disadvantages: health risks and fertility, less energy, fewer years with grandparents, smaller families/ageing population.",
        "Decide; be careful and respectful with health facts (no exact numbers you cannot support).",
      ],
      thesis: "The advantages generally outweigh the disadvantages, because children benefit from parents who are financially secure and emotionally ready.",
      paragraphs: [
        { role: "Introduction", idea: "Position.", develop: [] },
        { role: "Body 1", idea: "Disadvantages: fertility and health risks; less energy; grandparents.", develop: [] },
        { role: "Body 2", idea: "Advantages: stability, maturity, planned family.", develop: [] },
        { role: "Conclusion", idea: "Weigh.", develop: [] },
      ],
      language: ["start a family", "financial stability", "emotionally mature", "fertility", "establish a career", "an ageing population", "parenthood"],
    },
    samples: [
      {
        approach: "Advantages outweigh: stability and readiness",
        text: `In many societies, the average age at which people become parents has risen steadily, as young adults spend longer in education and establishing their careers. Although this trend brings some genuine difficulties, I believe its advantages outweigh its disadvantages, mainly because children benefit from parents who are financially and emotionally ready.

The disadvantages of later parenthood should not be underestimated. It is widely recognised that fertility declines with age, so some couples who postpone having children find it harder to conceive than they expected, and pregnancy can carry greater health risks for older mothers. Older parents may also have less energy for the sleepless nights and physical demands of caring for young children, and their children may have fewer years to spend with their grandparents. At the level of society, later parenthood often means smaller families, which contributes to an ageing population and future pressure on pension systems.

Nevertheless, I believe the benefits for families are greater. Parents in their thirties are usually more financially secure than those in their early twenties: they are more likely to have stable jobs, savings and a suitable home, which reduces the stress that money problems can place on a family. Many have also had time to travel, study and pursue personal goals, so they are less likely to feel that parenthood has cost them opportunities, and more likely to commit themselves fully to raising a child. Emotional maturity matters too. Experience of work and relationships often makes people more patient and better at managing conflict, qualities that are invaluable when dealing with a crying baby or a rebellious teenager. Finally, when parenthood is a carefully considered decision rather than something that happens before people are ready, children are more likely to grow up in a planned and supportive environment.

In conclusion, although later parenthood can bring health risks and contribute to an ageing society, I believe its advantages are greater, since children gain from parents who are more secure, mature and prepared for the responsibilities of raising a family.`,
        notes: {
          ta: "The question is fully answered: disadvantages are explained at both family and social levels, advantages are developed in more depth, and the writer clearly weighs them. Health facts are expressed cautiously and accurately ('It is widely recognised…').",
          cc: "Excellent organisation, with disadvantages and advantages in separate paragraphs and a clear weighing sentence ('Nevertheless, I believe the benefits for families are greater'). Points in Body 2 are sequenced ('also', 'Emotional maturity matters too', 'Finally').",
          lr: "Precise and sensitive vocabulary: 'postpone', 'conceive', 'physical demands', 'pension systems', 'financially secure', 'commit themselves fully', 'managing conflict', 'a rebellious teenager', 'a carefully considered decision'.",
          gra: "Accurate, varied structures: relative clause with 'at which', passive ('It is widely recognised that…'), comparatives, appositive ('qualities that are invaluable…'), and 'when' clause with 'rather than'. Error-free.",
        },
        study: {
          grammar: [
            ["Relative clause with 'at which'", "the average age at which people become parents has risen steadily", "Formal relative clause with a preposition."],
            ["Impersonal passive 'It is widely recognised that …'", "It is widely recognised that fertility declines with age", "A cautious, academic way to state a well-known fact."],
            ["Appositive after a comma", "more patient and better at managing conflict, qualities that are invaluable when dealing with a crying baby", "Names and evaluates the qualities you have just described."],
          ],
          vocab: [
            ["postpone", "move something to a later time"],
            ["conceive", "become pregnant"],
            ["fertility", "the ability to have children"],
            ["invaluable", "extremely useful"],
            ["rebellious", "refusing to obey rules or people in authority"],
          ],
          phrases: ["should not be underestimated", "sleepless nights", "an ageing population", "financially secure", "commit themselves fully", "a carefully considered decision"],
          sentences: ["Emotional maturity matters too.", "Parents in their thirties are usually more financially secure than those in their early twenties"],
        },
      },
      {
        approach: "Disadvantages outweigh at the level of society",
        text: `Across much of the world, people are having their first child at an older age than previous generations did. While this trend allows couples to prepare carefully for parenthood, I believe that, taken as a whole, its disadvantages outweigh its advantages, especially when its effects on society are considered.

There are clear benefits for individual families. Couples who wait until their thirties often have completed their education, gained experience at work and bought or rented a stable home. As a result, they can usually provide a more comfortable standard of living and may feel more confident in their role as parents. Delaying parenthood also gives women in particular more time to establish their careers, which can lead to greater financial independence and equality.

However, I believe these advantages are outweighed by the problems that later parenthood creates. For individuals, the most painful is the difficulty that many couples experience when they finally decide to have children. Fertility falls with age, and some people who assumed they could start a family whenever they were ready discover that it has become difficult or impossible, often after expensive and stressful medical treatment. For society, the consequences are even broader. When people start families later, they tend to have fewer children, and in many countries birth rates have already fallen well below the level needed to keep the population stable. This leads to a shrinking workforce supporting a growing number of retired people, placing heavy pressure on pensions and healthcare. There is a generational effect too: children born to older parents are more likely to have to care for elderly parents while they are still raising their own children.

In conclusion, although having children later can bring financial stability and career opportunities, I believe its disadvantages are greater, since it can cause personal disappointment and contributes to serious demographic problems for society as a whole.`,
        notes: {
          ta: "The writer clearly weighs advantages against disadvantages and maintains a consistent position, specifying the perspective used ('especially when its effects on society are considered'). Disadvantages at individual and social levels are developed logically and in depth.",
          cc: "Body 2 is organised by level ('For individuals…', 'For society…', 'There is a generational effect too'), which creates excellent logical progression. Cause-and-effect chains are clearly signalled ('When people start families later… This leads to…').",
          lr: "Precise and academic vocabulary: 'taken as a whole', 'standard of living', 'financial independence', 'birth rates', 'a shrinking workforce', 'generational effect', 'demographic problems'.",
          gra: "Accurate range: past perfect in a comparison ('than previous generations did'), participle phrase ('taken as a whole'), relative clauses, participle clauses ('supporting a growing number of retired people', 'placing heavy pressure on…'). Error-free.",
        },
        study: {
          grammar: [
            ["Comparison with auxiliary 'did'", "at an older age than previous generations did", "Use an auxiliary to avoid repeating the verb."],
            ["Chained participle clauses", "a shrinking workforce supporting a growing number of retired people, placing heavy pressure on pensions and healthcare", "Two '-ing' clauses show a chain of effects."],
            ["'taken as a whole' as a sentence adverbial", "I believe that, taken as a whole, its disadvantages outweigh its advantages", "Shows you are judging the overall picture."],
          ],
          vocab: [
            ["delaying", "doing later than planned or usual"],
            ["assumed", "believed something without checking"],
            ["shrinking", "becoming smaller"],
            ["generational", "relating to people of different ages in a family or society"],
            ["demographic", "relating to the size and age of a population"],
          ],
          phrases: ["taken as a whole", "standard of living", "start a family", "birth rates", "a shrinking workforce", "society as a whole"],
          sentences: ["For society, the consequences are even broader.", "When people start families later, they tend to have fewer children, and in many countries birth rates have already fallen well below the level needed to keep the population stable."],
        },
      },
    ],
  },
  {
    id: "t2-advantages-14",
    task: 2,
    type: "advantages",
    topic: "society",
    title: "Adults living with their parents",
    prompt:
      "In some countries, it is increasingly common for young adults to continue living with their parents until their late twenties or thirties.\n\nDo the advantages of this outweigh the disadvantages?",
    plan: {
      thinking: [
        OUTWEIGH,
        "Advantages: save money for a home, family support, care for parents, companionship. Disadvantages: delayed independence and life skills, less privacy, tension, slower start to adult life.",
        "Decide with nuance: advantages outweigh if responsibilities are shared.",
      ],
      thesis: "The advantages outweigh the disadvantages, as long as young adults contribute to the household like equal adults.",
      paragraphs: [
        { role: "Introduction", idea: "Position.", develop: [] },
        { role: "Body 1", idea: "Disadvantages: dependence, few life skills, lack of privacy.", develop: [] },
        { role: "Body 2", idea: "Advantages: savings, mutual support across generations.", develop: [] },
        { role: "Conclusion", idea: "Weigh.", develop: [] },
      ],
      language: ["leave home", "save for a deposit", "independence", "life skills", "household chores", "mutual support", "privacy"],
    },
    samples: [
      {
        approach: "Advantages outweigh if responsibilities are shared",
        text: `In many countries, rising housing costs and longer periods of study mean that more young adults are living with their parents well into their late twenties or beyond. Although this arrangement can delay independence, I believe its advantages outweigh its disadvantages, as long as the young adult contributes to the household as an equal member of the family.

Critics of this trend argue that living at home prevents young people from becoming truly independent. Those who have always had meals cooked and bills paid by their parents may reach thirty without knowing how to budget, deal with a landlord or run a home. There is also the question of privacy and freedom. Adults who live with their parents may feel uncomfortable inviting friends or partners home, and disagreements about daily routines, tidiness or late nights can create tension on both sides.

However, I believe the benefits are more significant. The most obvious is financial. In cities where rent can take up half of a young person's salary, living at home allows them to pay off student loans and save for the deposit on their own property, putting them in a far stronger position in the long term. Moreover, the support flows in both directions. Young adults can receive advice and emotional support during the stressful early years of their careers, while older parents gain help with heavy tasks, technology and, increasingly, their own health needs. In many cultures, several generations living under one roof is traditional, and it can strengthen family relationships rather than weaken them. The concerns about independence can largely be addressed if young adults pay a share of the household costs and take responsibility for cooking, cleaning and shopping, so that they learn the skills of adult life without the burden of high rent.

In conclusion, although living with parents can slow the development of independence and limit privacy, I believe the financial security and mutual support it provides make it a positive arrangement, provided that responsibilities are fairly shared.`,
        notes: {
          ta: "Both sides are explained with realistic detail, and the writer clearly judges that advantages outweigh, with a precise condition that also answers the main disadvantage. The position is consistent and fully developed.",
          cc: "Logical organisation with a clear pivot ('However, I believe the benefits are more significant'). 'The most obvious is financial' and 'Moreover, the support flows in both directions' signal clear, developed points; the final sentence of Body 2 returns to the counter-argument.",
          lr: "Precise, natural vocabulary: 'well into their late twenties', 'budget', 'deal with a landlord', 'create tension on both sides', 'pay off student loans', 'flows in both directions', 'under one roof', 'the burden of high rent'.",
          gra: "Accurate range: causative passive ('have had meals cooked and bills paid'), participle clause ('putting them in a far stronger position'), gerund subject ('several generations living under one roof is traditional'), 'so that' clause. Error-free.",
        },
        study: {
          grammar: [
            ["Causative 'have something done'", "Those who have always had meals cooked and bills paid by their parents", "Shows that someone else does the work for you."],
            ["Participle clause showing result", "save for the deposit on their own property, putting them in a far stronger position in the long term", "Shows the positive result of the action."],
            ["'so that' + learn", "take responsibility for cooking, cleaning and shopping, so that they learn the skills of adult life", "Explains the purpose of a solution."],
          ],
          vocab: [
            ["budget", "plan how to spend your money"],
            ["tension", "a feeling of worry or conflict between people"],
            ["mutual", "felt or done by both sides"],
            ["arrangement", "a plan or way of organising something"],
            ["contributes", "gives money or help"],
          ],
          phrases: ["well into their late twenties", "deal with a landlord", "create tension on both sides", "pay off student loans", "flows in both directions", "under one roof"],
          idioms: [["under one roof", "in the same house"]],
          sentences: ["Moreover, the support flows in both directions.", "In many cultures, several generations living under one roof is traditional, and it can strengthen family relationships rather than weaken them."],
        },
      },
      {
        approach: "Disadvantages outweigh: delayed adulthood",
        text: `It has become increasingly common for young adults to remain in their parents' home until their late twenties or even their thirties. While this can bring financial and practical benefits, I believe that, in most cases, the disadvantages outweigh the advantages, because it delays the development of independence that adult life requires.

The advantages of staying at home are easy to see. Young people who do not pay full rent can save a significant proportion of their income, which may allow them to buy a home sooner or start a business. They also enjoy the comfort and security of family life, and parents may appreciate the company and practical help of their adult children, particularly as they grow older.

However, I believe these benefits come at a considerable personal cost. Living independently forces young people to make decisions and solve problems for themselves: choosing a flat, managing a budget, cooking healthy meals on a limited income and dealing with unexpected difficulties such as a broken appliance or a dispute with a neighbour. These experiences can be uncomfortable, but they build the confidence and resilience that people need throughout their lives. Young adults who remain in the family home often miss out on this stage, and some find it harder to make important decisions about careers and relationships when their parents are always close at hand. The relationship between parents and children can also suffer. Parents may continue to treat their grown-up children as teenagers, while young adults may feel frustrated by a lack of privacy and freedom, leading to conflict that could have been avoided if they lived apart. Over time, this can delay other milestones, such as marriage and starting a family, which are increasingly postponed in societies where this trend is common.

In conclusion, although living with parents can save money and provide support, I believe its disadvantages are greater, since it delays the independence and life skills that young adults need to become confident, responsible members of society.`,
        notes: {
          ta: "The advantages are acknowledged clearly, and the disadvantages are developed in depth with a central, convincing argument about independence and resilience. The position is stated in the introduction, maintained throughout and restated in the conclusion.",
          cc: "Clear structure, with a pivot ('However, I believe these benefits come at a considerable personal cost') and logical development: the value of independence → what is missed → effects on relationships → wider effects ('Over time…').",
          lr: "Varied, precise vocabulary: 'a significant proportion', 'a broken appliance', 'a dispute with a neighbour', 'confidence and resilience', 'miss out on', 'close at hand', 'milestones', 'postponed'.",
          gra: "Accurate range: colon followed by a list of gerund phrases, relative clauses, participle clause ('leading to conflict that could have been avoided if they lived apart'), and passive ('are increasingly postponed'). Error-free.",
        },
        study: {
          grammar: [
            ["Colon + list of gerund phrases", "solve problems for themselves: choosing a flat, managing a budget, cooking healthy meals on a limited income and dealing with unexpected difficulties", "Explains exactly what 'solving problems' means."],
            ["Modal perfect passive in a result clause", "leading to conflict that could have been avoided if they lived apart", "'could have been avoided' = it was possible to avoid it."],
            ["Present passive with an adverb", "milestones, such as marriage and starting a family, which are increasingly postponed", "'increasingly' shows a growing trend."],
          ],
          vocab: [
            ["proportion", "a part of a whole"],
            ["appliance", "a machine used in the home, e.g. a fridge"],
            ["dispute", "a disagreement or argument"],
            ["resilience", "the ability to recover quickly from difficulties"],
            ["milestones", "important events in a person's life"],
          ],
          phrases: ["a significant proportion", "come at a considerable personal cost", "on a limited income", "confidence and resilience", "miss out on", "close at hand"],
          idioms: [["miss out on", "not have an experience that would be useful or enjoyable"], ["close at hand", "very near"]],
          sentences: ["These experiences can be uncomfortable, but they build the confidence and resilience that people need throughout their lives.", "However, I believe these benefits come at a considerable personal cost."],
        },
      },
    ],
  },
];
