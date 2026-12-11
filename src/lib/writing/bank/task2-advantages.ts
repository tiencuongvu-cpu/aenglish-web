import type { Task2Prompt } from "../types";

const OUTWEIGH =
  "'Do the advantages outweigh the disadvantages?' asks you to WEIGH, not just list. Explain one advantage and one disadvantage in depth, then say clearly which is greater and why.";

export const TASK2_ADVANTAGES: Task2Prompt[] = [
  {
    id: "t2-advantages-01",
    task: 2,
    type: "advantages",
    topic: "work",
    title: "Working from home",
    prompt:
      "More and more people are working from home instead of travelling to an office.\n\nDo the advantages of this development outweigh the disadvantages?",
    plan: {
      thinking: [
        OUTWEIGH,
        "Advantage: no commute (time, money, stress, emissions). Disadvantage: isolation and weaker teamwork/learning, especially for new staff.",
        "Decide: advantages outweigh, because the disadvantages can be reduced by a hybrid arrangement.",
      ],
      thesis:
        "Working from home has drawbacks for teamwork and young staff, but its advantages are greater, especially when combined with some days in the office.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; answer: advantages outweigh.", develop: [] },
        { role: "Body 1", idea: "Disadvantage: isolation, weaker learning for new employees.", develop: ["Example: a graduate who cannot overhear how colleagues solve problems."] },
        { role: "Body 2", idea: "Advantage: time and energy saved from commuting (greater).", develop: ["Example: two hours a day back for family, exercise or sleep.", "Weighing: the disadvantage can be fixed by hybrid work; the commute cannot be fixed by an office."] },
        { role: "Conclusion", idea: "Restate the judgement.", develop: [] },
      ],
      language: ["remote work", "commute", "isolation", "hybrid working", "work-life balance", "face-to-face collaboration"],
    },
    samples: [
      {
        approach: "Advantages outweigh (with hybrid work)",
        text: `In recent years, a growing number of employees have started working from home rather than travelling to an office every day. Although this trend has some disadvantages, particularly for teamwork and the training of new staff, I believe that its advantages are greater, especially when home working is combined with some time in the office.

The main drawback of working from home is the loss of informal learning and contact. In an office, a recent graduate can overhear how experienced colleagues handle a difficult client, ask a quick question across the desk and gradually absorb the habits of the organisation. At home, the same person must arrange a video call for every question, and many simply struggle alone rather than disturb others. Over time, this can slow their development and leave them feeling isolated and less committed to the company. Teams that never meet in person may also find it harder to build the trust needed for creative work.

Nevertheless, the benefits of avoiding the daily commute are considerable. Many city workers spend one or two hours travelling each day, often in crowded trains or traffic jams. Working from home returns this time to them, so they can spend it sleeping, exercising or taking their children to school, which improves both their health and their family life. It also saves them money on transport and reduces traffic and pollution for everyone. Crucially, the disadvantages described above can be largely solved by a hybrid arrangement, in which teams meet in the office two or three days a week for training and collaboration. The cost of commuting, on the other hand, cannot be solved by going to the office; it can only be avoided by staying at home.

In conclusion, although working from home can weaken teamwork and slow the learning of new employees, I believe its advantages outweigh these problems, particularly if employers adopt a flexible, hybrid approach.`,
        notes: {
          ta: "The question asks whether advantages outweigh disadvantages, and the writer gives a clear answer in the introduction and conclusion. Crucially, Body 2 explains WHY the advantages are greater ('the disadvantages… can be largely solved by a hybrid arrangement… The cost of commuting… cannot'), which is the weighing that Band 8–9 answers need.",
          cc: "The essay moves from the disadvantage to the advantage and then to the judgement, so the reader always knows where the argument is going. 'Crucially' signals the decisive point. Referencing ('the same person', 'the disadvantages described above') is precise.",
          lr: "Accurate and natural: 'overhear', 'absorb the habits of the organisation', 'struggle alone', 'less committed', 'returns this time to them', 'a hybrid arrangement'.",
          gra: "A broad range with full control: 'rather than disturb others', non-defining relative clauses ('which improves…', 'in which teams meet…'), 'it can only be avoided by staying at home'. No errors.",
        },
      },
      {
        approach: "Disadvantages outweigh",
        text: `Working from home has become increasingly common, helped by fast internet connections and video-conferencing software. While this development offers employees greater flexibility, I believe that its disadvantages outweigh its advantages, because it weakens the relationships on which successful organisations depend.

There is no doubt that home working brings real benefits to individuals. Employees save the time and expense of commuting, can organise their day around family responsibilities and often find it easier to concentrate without the interruptions of a busy open-plan office. For parents of young children or people who live far from city centres, these advantages can make a significant difference to their quality of life.

However, the costs to organisations, and in the long term to employees themselves, are more serious. Much of the value of a workplace comes from unplanned interactions: a conversation in the corridor that solves a problem, a chat over lunch that sparks a new idea, or an experienced manager noticing that a young colleague is struggling. These moments are almost impossible to schedule on a video call, so they largely disappear when people work alone. As a result, new employees learn more slowly, colleagues feel less connected to one another and companies become less innovative. Furthermore, many people find that when their home becomes their office, they never fully stop working; they check emails late at night and feel unable to switch off, which can lead to stress and burnout. The flexibility that home working promises can therefore turn into a constant, invisible pressure.

In conclusion, although working from home offers convenience and saves time, I believe the loss of human connection, learning and work-life boundaries means that its disadvantages are greater than its advantages.`,
        notes: {
          ta: "A clear judgement (disadvantages outweigh) is stated at the start and justified throughout. The advantages are presented fairly, then Body 2 explains in depth why the disadvantages are more serious, including a surprising point (flexibility turning into pressure) that shows thoughtful analysis.",
          cc: "'However, the costs to organisations, and in the long term to employees themselves, are more serious' links the paragraphs and states the weighing directly. The colon introduces three examples that are then summarised ('These moments…'). 'As a result' and 'therefore' make the logic explicit.",
          lr: "Precise and idiomatic: 'open-plan office', 'unplanned interactions', 'sparks a new idea', 'switch off', 'burnout', 'work-life boundaries', 'invisible pressure'.",
          gra: "Varied and accurate: past participle phrase ('helped by fast internet connections'), 'on which successful organisations depend', colon with parallel noun phrases, 'when their home becomes their office'. Error-free.",
        },
      },
    ],
  },
  {
    id: "t2-advantages-02",
    task: 2,
    type: "advantages",
    topic: "technology",
    title: "A cashless society",
    prompt:
      "In many countries, people are using cash less and less, and paying for things by card or mobile phone instead.\n\nDo the advantages of a cashless society outweigh the disadvantages?",
    plan: {
      thinking: [
        OUTWEIGH,
        "Advantages: convenience, safety (no theft), less tax evasion and corruption. Disadvantages: excludes elderly/poor/rural people; privacy; system failures.",
        "Possible judgement: advantages outweigh, provided cash remains available for those who need it.",
      ],
      thesis:
        "Digital payments bring greater convenience and transparency, so the advantages outweigh the disadvantages, as long as cash remains available for people who depend on it.",
      paragraphs: [
        { role: "Introduction", idea: "Answer: advantages outweigh, with a condition.", develop: [] },
        { role: "Body 1", idea: "Advantage: transparency reduces crime and tax evasion.", develop: ["Explain: every transaction recorded.", "Example: street robbery, cash bribes.", "Result: fairer tax system."] },
        { role: "Body 2", idea: "Disadvantage: exclusion of vulnerable groups (can be managed).", develop: ["Example: an elderly villager without a smartphone.", "Weighing: keep cash as an option."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["digital payments", "transaction", "transparency", "tax evasion", "financial exclusion", "privacy concerns", "a power cut"],
    },
    samples: [
      {
        approach: "Advantages outweigh, if cash stays available",
        text: `In many parts of the world, cash is gradually being replaced by cards and mobile payment apps. Although a society without cash would create difficulties for some groups, I believe its advantages outweigh its disadvantages, as long as cash remains available for those who need it.

The most important advantage of digital payments is that they make financial activity transparent. Every electronic payment leaves a record, which makes it much harder to hide income from the tax authorities, pay bribes or sell illegal goods. In economies where many businesses operate only in cash, governments lose huge amounts of tax revenue that could otherwise fund schools and hospitals, and honest taxpayers effectively pay more to make up the difference. Digital payments also reduce everyday crime: a shopkeeper with no cash in the till and a tourist with no wallet full of notes are far less attractive targets for thieves. In this way, a cashless system benefits not only individual users but society as a whole.

The main disadvantage is that some people would be left behind. Elderly people who are not comfortable with technology, people on very low incomes who do not have bank accounts and residents of rural areas with poor internet connections all rely on cash, and a sudden end to cash would make it difficult for them to buy even basic goods. Electronic systems can also fail during power cuts or technical faults. However, these problems are reasons to keep cash as an option, not to reject digital payments altogether. If shops are required to continue accepting cash and banks offer simple accounts and help to those who need them, the benefits of digital payment can be enjoyed without excluding anyone.

In conclusion, the transparency and safety of digital payments make a largely cashless society worthwhile, provided that vulnerable groups can still use cash.`,
        notes: {
          ta: "The answer weighs both sides and reaches a clear judgement with a precise condition. Body 1 develops one advantage (transparency) and extends it to its social consequences. Body 2 explains the main disadvantage fully and then shows why it does not change the overall judgement.",
          cc: "Each body paragraph has a single, clearly stated focus. 'However, these problems are reasons to keep cash as an option, not to reject digital payments altogether' is an effective cohesive turn that performs the weighing. Linking is varied and accurate.",
          lr: "Precise financial vocabulary: 'leaves a record', 'tax authorities', 'pay bribes', 'tax revenue', 'make up the difference', 'cash in the till', 'left behind', 'technical faults'.",
          gra: "Wide range: passive progressive ('is gradually being replaced'), relative clauses, 'not only… but…', conditional with passive ('If shops are required to continue…'). Fully accurate.",
        },
      },
      {
        approach: "Disadvantages outweigh",
        text: `Paying by card and mobile phone has become so common in some countries that cash is starting to disappear. While a cashless society offers convenience, I believe that its disadvantages are greater, because it puts too much power in the hands of banks and technology companies and leaves vulnerable people behind.

Admittedly, digital payments make daily life easier for most people. Customers no longer need to visit cash machines or carry coins, and paying with a phone is fast and hygienic. Businesses save the cost of counting, storing and transporting cash, and governments find it easier to collect taxes. For young, urban consumers with smartphones, these advantages are clear.

However, a world without cash would make everyone completely dependent on electronic systems controlled by a small number of private companies. Every purchase, from a cup of coffee to a medical prescription, would create a record that could be stored, analysed and potentially sold or hacked, so people would lose the privacy that cash naturally provides. Banks could also charge fees for every transaction, and customers would have no alternative. Furthermore, when these systems fail, the consequences are serious. A nationwide network fault, a cyberattack or a long power cut could leave millions of people unable to buy food or medicine. Meanwhile, those who already struggle with technology, such as many elderly people, would find even simple shopping stressful or impossible. Cash, by contrast, works without electricity, without an internet connection and without anyone recording who bought what.

In conclusion, although digital payments are convenient, I believe that a completely cashless society would bring more disadvantages than advantages, because it threatens privacy, increases our dependence on fragile systems and excludes the most vulnerable.`,
        notes: {
          ta: "A clear judgement (disadvantages outweigh) is supported by a deep discussion of dependence on private systems, privacy and resilience. The advantages are fairly acknowledged first. The conclusion summarises the three strands precisely.",
          cc: "The concession ('Admittedly,…') and rebuttal ('However,…') structure the essay. The final sentence of Body 2 ('Cash, by contrast, works without electricity…') returns to the central comparison and gives the paragraph a strong ending.",
          lr: "Accurate, topical vocabulary: 'cash machines', 'hygienic', 'potentially sold or hacked', 'nationwide network fault', 'cyberattack', 'fragile systems'.",
          gra: "Range and control: 'so common… that…', passive modal ('could be stored, analysed and potentially sold'), 'leave millions of people unable to…', 'without anyone recording who bought what'. No errors.",
        },
      },
    ],
  },
  {
    id: "t2-advantages-03",
    task: 2,
    type: "advantages",
    topic: "education",
    title: "A foreign language at primary school",
    prompt:
      "In some countries, children start learning a foreign language at primary school rather than at secondary school.\n\nDo the advantages of this outweigh the disadvantages?",
    plan: {
      thinking: [
        OUTWEIGH,
        "Advantage: young children imitate sounds easily, are less anxious, have more years of practice. Disadvantage: time taken from mother tongue and maths; shortage of qualified teachers.",
        "Judgement: advantages outweigh if lessons are taught well (songs, games, speaking).",
      ],
      thesis:
        "Starting a foreign language at primary school has more advantages than disadvantages, because young children learn pronunciation and confidence easily, provided that teachers are properly trained.",
      paragraphs: [
        { role: "Introduction", idea: "Answer: advantages outweigh.", develop: [] },
        { role: "Body 1", idea: "Advantage: young learners imitate sounds and are not afraid of mistakes.", develop: ["Example: 7-year-olds singing English songs vs self-conscious teenagers."] },
        { role: "Body 2", idea: "Disadvantage: poor teaching or pressure; solution: train teachers, keep it playful.", develop: ["Weighing: the problems are about how, not whether."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["pronunciation", "imitate", "self-conscious", "make mistakes", "qualified teachers", "a solid foundation", "mother tongue"],
    },
    samples: [
      {
        approach: "Advantages outweigh",
        text: `In a growing number of countries, children begin learning a foreign language in their first years of primary school instead of waiting until they are teenagers. Although this policy can cause problems if it is poorly implemented, I believe its advantages clearly outweigh its disadvantages.

The greatest benefit of starting early is that young children learn to speak a language naturally and without fear. At the age of six or seven, children are skilled at imitating new sounds, so they often develop more accurate pronunciation than learners who start later. Just as importantly, they are not yet self-conscious. A class of seven-year-olds will happily sing songs, play games and repeat phrases aloud in a foreign language, whereas many fourteen-year-olds are so worried about making mistakes in front of their classmates that they hardly speak at all. Starting early therefore allows children to build confidence before adolescence makes them shy, and it gives them many more years of practice by the time they finish school.

The main disadvantage is that early language lessons can be ineffective or stressful if they are not taught well. Many primary schools lack teachers who speak the language fluently, and some lessons focus on memorising grammar rules, which young children find dull and confusing. There is also a concern that time spent on a foreign language reduces time for reading and mathematics in the mother tongue. However, these are problems of how the language is taught rather than of when. If governments invest in training primary teachers and keep lessons short, playful and focused on listening and speaking, children can enjoy the benefits without losing time from other essential subjects.

In conclusion, while early language teaching requires well-trained teachers and suitable methods, I believe the advantages of starting at primary school are far greater than the drawbacks.`,
        notes: {
          ta: "A clear judgement is given at the start and justified. Body 1 develops one advantage (natural, fearless speaking) in depth with a vivid comparison between seven-year-olds and fourteen-year-olds. Body 2 explains the disadvantages and then weighs them precisely ('problems of how… rather than of when').",
          cc: "'Just as importantly' adds a second aspect of the same idea. 'therefore' draws a conclusion from the comparison. The key weighing sentence in Body 2 links the problems back to the judgement. Paragraphing is logical.",
          lr: "Accurate and natural: 'poorly implemented', 'imitating new sounds', 'self-conscious', 'before adolescence makes them shy', 'dull and confusing', 'mother tongue', 'drawbacks'.",
          gra: "Varied, accurate structures: 'so worried about… that they hardly speak at all', comparison with 'whereas', 'by the time they finish school', parallel 'of how… rather than of when'. Error-free.",
        },
      },
      {
        approach: "Advantages outweigh: culture and thinking",
        text: `It is now common for children to start learning a second language at primary school, rather than waiting until secondary school. Some people worry that this places too great a burden on young learners, but in my view the advantages of an early start outweigh the disadvantages.

One possible drawback is that young children may become confused or overloaded. Primary school pupils are still developing their reading and writing skills in their own language, and some educators fear that introducing a second language at the same time could slow this process or make children anxious. In addition, if lessons are only one or two hours a week and taught by teachers who are not confident in the language, children may learn very little, and the time could arguably be better spent on core subjects.

However, the benefits of an early start go beyond the language itself. Learning a second language encourages children to notice that the same idea can be expressed in different ways, which develops their awareness of how language works, including their own. Many teachers report that children who learn a second language become more careful readers and more flexible thinkers. Early lessons also open a window onto other cultures at an age when children are naturally curious. A primary class that learns greetings, songs and stories from another country is likely to grow up more open-minded and less afraid of difference. These attitudes are difficult to develop later, when prejudices may already be formed. Moreover, evidence from bilingual families shows that young children can manage two languages without serious confusion, so the risk of overload appears to be small.

In conclusion, although early language learning must be well taught to succeed, I believe its benefits for children's thinking and cultural understanding make it worthwhile.`,
        notes: {
          ta: "The judgement is clear and consistent. The disadvantages are explained fairly in Body 1, and Body 2 develops a less obvious but highly relevant advantage (awareness of language, open-mindedness), then directly answers the fear of overload. This shows depth of thinking beyond the most common answer.",
          cc: "The sequence (disadvantage → 'However, the benefits… go beyond the language itself' → final answer to the disadvantage) is logical and clearly signalled. Referencing ('this process', 'These attitudes') is precise.",
          lr: "Natural and precise: 'places too great a burden on', 'overloaded', 'core subjects', 'flexible thinkers', 'open a window onto other cultures', 'open-minded', 'prejudices'.",
          gra: "A wide range: gerund subjects ('Learning a second language encourages…'), 'at an age when…', passive ('may already be formed'), 'appears to be small'. No errors.",
        },
      },
    ],
  },
  {
    id: "t2-advantages-04",
    task: 2,
    type: "advantages",
    topic: "education",
    title: "Studying abroad",
    prompt:
      "An increasing number of students choose to study at universities in other countries.\n\nDiscuss the advantages and disadvantages of studying abroad.",
    plan: {
      thinking: [
        "This version asks you to DISCUSS advantages and disadvantages. No opinion is required, but a short evaluation in the conclusion makes the answer stronger.",
        "Advantage: independence, language and international outlook. Disadvantage: high cost and the challenge of adapting (loneliness, culture shock).",
        "One idea per paragraph, each fully developed.",
      ],
      thesis:
        "Studying abroad builds independence and an international outlook, but it is expensive and can be emotionally difficult.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase and outline.", develop: [] },
        { role: "Body 1", idea: "Advantage: personal growth and international skills.", develop: ["Example: managing money, solving problems alone; working in a second language.", "Result: valued by employers."] },
        { role: "Body 2", idea: "Disadvantage: cost and adaptation.", develop: ["Example: fees and living costs; loneliness in the first months.", "Result: some students struggle academically."] },
        { role: "Conclusion", idea: "Balanced summary; brief evaluation.", develop: [] },
      ],
      language: ["an international outlook", "culture shock", "homesickness", "tuition and living costs", "stand on their own feet", "employability"],
    },
    samples: [
      {
        approach: "Balanced: growth vs cost and adaptation",
        text: `Every year, more young people leave their home countries to study at foreign universities. This experience can transform a student's life, but it also involves significant financial and emotional challenges.

The main advantage of studying abroad is the personal growth it encourages. Students who move to another country must suddenly manage everything for themselves, from paying rent and opening a bank account to dealing with a landlord in a foreign language. Facing these challenges without the support of their family teaches them to solve problems independently and to adapt to unfamiliar situations. At the same time, they study and socialise with classmates from many different backgrounds, which helps them understand other cultures and work effectively in international teams. A Vietnamese student who completes a degree in Australia, for example, returns not only with a qualification but also with fluent English and the confidence to work with people from anywhere. These qualities are highly valued by employers in a global economy.

On the other hand, studying abroad is extremely expensive and can be emotionally demanding. International students usually pay much higher tuition fees than local students, and the cost of accommodation and daily life in cities such as London or Sydney can place a heavy burden on their families. Many students also experience culture shock and loneliness during their first months, especially if they find it difficult to make friends or to follow lectures in a second language. In some cases, these difficulties affect their health and their academic results, and a few students return home without finishing their courses.

In conclusion, studying abroad offers valuable opportunities for independence and international experience, but it requires considerable money and resilience. Students who prepare well, both financially and emotionally, are most likely to benefit from it.`,
        notes: {
          ta: "The task (discuss advantages and disadvantages) is covered fully: one main advantage and one main disadvantage, each developed in depth. The conclusion adds a short, sensible evaluation ('Students who prepare well… are most likely to benefit'), which is not required but strengthens the response.",
          cc: "The essay is clearly organised: introduction, advantage, disadvantage, conclusion. Within paragraphs, ideas progress logically ('Facing these challenges… teaches them…', 'At the same time…'). 'On the other hand' signals the switch between paragraphs.",
          lr: "Accurate and varied: 'transform a student's life', 'dealing with a landlord', 'socialise', 'international teams', 'culture shock', 'place a heavy burden on', 'resilience'.",
          gra: "Complex structures are accurate: gerund subject ('Facing these challenges… teaches…'), 'not only… but also…', conditional 'especially if they find it difficult to…'. Error-free.",
        },
      },
      {
        approach: "Balanced: career benefits vs risk of not returning",
        text: `Studying at a foreign university has become a popular choice for students who can afford it. There are clear benefits for the students themselves, but this trend also has disadvantages, both for individuals and for the countries they leave behind.

For students, the most obvious advantage is access to education that may not be available at home. Some universities abroad offer specialised courses, modern laboratories and teaching by world-leading researchers, which can give graduates a real advantage in competitive fields such as medicine, engineering or design. Living in another country also gives students practical experience of a foreign language and culture that cannot be gained from textbooks. When they return home, these graduates often bring new knowledge and international contacts that benefit their employers and, in some cases, help them to start successful businesses.

However, the disadvantages are significant. The cost of an overseas degree, including fees, flights and living expenses, is beyond the reach of most families, so studying abroad can deepen the gap between rich and poor students. Furthermore, many talented graduates choose not to return. After several years abroad, they may receive attractive job offers, form relationships and become used to a different way of life, so they settle permanently in their host country. When this happens on a large scale, the home country loses the very people who could contribute most to its development, a problem often described as 'brain drain'. Governments that pay scholarships for students to study abroad may therefore find that their investment benefits other economies instead.

In conclusion, studying abroad can give students excellent education and international experience, but it is costly and may lead to a loss of talent for their home countries unless graduates are encouraged to return.`,
        notes: {
          ta: "Advantages and disadvantages are both discussed fully, and the writer considers effects on individuals AND on countries, which shows a wide view of the issue. The idea of 'brain drain' is explained step by step rather than simply named. The conclusion summarises both sides and adds a brief condition.",
          cc: "Clear paragraph structure with logical sequencing inside each paragraph ('After several years abroad… so they settle permanently… When this happens on a large scale…'). Referencing is precise ('these graduates', 'the very people who…').",
          lr: "Precise and sophisticated: 'specialised courses', 'world-leading researchers', 'competitive fields', 'beyond the reach of most families', 'host country', 'brain drain', 'scholarships'.",
          gra: "Varied and accurate: relative clauses, passive ('cannot be gained'), result clauses with 'so', 'may therefore find that…', 'unless graduates are encouraged to return'. No errors.",
        },
      },
    ],
  },
  {
    id: "t2-advantages-05",
    task: 2,
    type: "advantages",
    topic: "society",
    title: "People living longer",
    prompt:
      "Thanks to better healthcare, people in many countries are living longer than ever before.\n\nDo the advantages of this development outweigh the disadvantages?",
    plan: {
      thinking: [
        OUTWEIGH,
        "Advantages: more time with family, older people's experience and volunteering. Disadvantages: pension and healthcare costs, fewer workers per retiree.",
        "Judgement: advantages outweigh, because the costs are financial problems that can be planned for, while extra years of life are a fundamental good.",
      ],
      thesis:
        "Longer lives create real financial pressures, but the advantages are greater, because those pressures can be managed while extra healthy years are valuable to families and society.",
      paragraphs: [
        { role: "Introduction", idea: "Answer: advantages outweigh.", develop: [] },
        { role: "Body 1", idea: "Disadvantage: pensions and healthcare costs.", develop: ["Example: fewer workers paying for more retirees."] },
        { role: "Body 2", idea: "Advantage: contribution of older people (greater).", develop: ["Example: grandparents caring for children; volunteers; experienced workers.", "Weighing: costs can be managed through policy."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["an ageing population", "life expectancy", "pension costs", "healthcare spending", "contribute to society", "volunteering", "intergenerational"],
    },
    samples: [
      {
        approach: "Advantages outweigh",
        text: `Advances in medicine, nutrition and living conditions mean that people in many countries can now expect to live well into their eighties. Although an ageing population creates economic challenges, I believe that the advantages of longer lives clearly outweigh the disadvantages.

The main disadvantage is the financial pressure on governments. As people live longer, they spend more years receiving pensions, and they are also more likely to need expensive medical care for chronic conditions such as heart disease and dementia. At the same time, lower birth rates mean that there are fewer young workers paying the taxes that fund these services. In countries such as Japan, this has already forced governments to raise taxes, increase the retirement age or reduce the value of pensions, all of which are unpopular.

However, these are practical problems that can be managed through careful planning, whereas the benefits of longer lives are fundamental. Older people today are not only living longer but staying healthy for longer, and many of them make valuable contributions to society. Grandparents frequently look after their grandchildren, allowing parents to work, and this unpaid childcare saves families and governments a great deal of money. Many retired people also volunteer in hospitals, schools and charities, and others continue to work part-time, passing on decades of experience to younger colleagues. Above all, longer lives mean that families have more years together: children can grow up knowing their grandparents, and people have time to pursue interests they had no chance to develop while working. It would be strange to regard this as a problem.

In conclusion, while longer life expectancy places financial pressure on pension and health systems, I believe its benefits for families and society are far greater, especially if governments plan sensibly for an older population.`,
        notes: {
          ta: "A clear judgement with explicit weighing: the disadvantages are 'practical problems that can be managed', while the benefits are 'fundamental'. Both sides are developed with specific detail, and the final sentence of Body 2 ('It would be strange to regard this as a problem') reinforces the position.",
          cc: "Body 2 opens with a sentence that both links to Body 1 and performs the weighing. Inside the paragraph, ideas are added logically ('also', 'Above all'). Referencing ('all of which', 'this unpaid childcare') is accurate.",
          lr: "Precise and natural: 'live well into their eighties', 'chronic conditions', 'dementia', 'unpaid childcare', 'passing on decades of experience', 'pursue interests'.",
          gra: "Accurate range: 'As people live longer…', 'all of which are unpopular', participle clauses ('allowing parents to work', 'passing on…'), 'It would be strange to…'. No errors.",
        },
      },
      {
        approach: "Disadvantages outweigh (unless policy changes)",
        text: `Improvements in healthcare have greatly increased life expectancy around the world. While this is undoubtedly a human achievement, I believe that, under current systems, the disadvantages for society outweigh the advantages, mainly because of the pressure it places on younger generations.

It is clear that longer lives bring important benefits. Older people can spend more time with their families, enjoy retirement and share their knowledge and experience with others. Many remain active, travel and take part in community life, and some continue to work well beyond the traditional retirement age. For individuals and their families, these extra years can be among the most rewarding of their lives.

However, the economic consequences for society are serious and growing. Pension systems in most countries were designed when retirement lasted only a few years, so they are now struggling to pay for retirements that may last twenty or thirty years. As the number of older people rises and birth rates fall, a shrinking workforce must pay higher taxes to support them. In addition, the final years of a long life often involve several health conditions that require expensive treatment and long-term care, which absorbs a large share of health budgets. The result is that money which could be invested in education, housing or job creation for young people is increasingly spent on the elderly. In several countries, young adults already find it difficult to afford homes while paying high taxes, and this can create resentment between generations.

In conclusion, longer lives are a positive achievement for individuals, but unless pension and care systems are reformed, I believe the economic burden on younger generations means that the disadvantages currently outweigh the advantages.`,
        notes: {
          ta: "A clear, carefully qualified judgement ('under current systems… the disadvantages… outweigh'), which shows precise thinking. Advantages are fairly acknowledged, and the economic disadvantage is developed as one connected chain of cause and effect ending in social consequences.",
          cc: "'However, the economic consequences for society are serious and growing' introduces the decisive argument. 'In addition' and 'The result is that…' link ideas logically. The conclusion repeats the condition from the introduction in new words.",
          lr: "Precise and varied: 'a human achievement', 'among the most rewarding', 'a shrinking workforce', 'long-term care', 'absorbs a large share of health budgets', 'resentment between generations'.",
          gra: "A full range: passive ('were designed'), 'may last twenty or thirty years', 'money which could be invested…', 'unless pension and care systems are reformed'. Fully accurate.",
        },
      },
    ],
  },
  {
    id: "t2-advantages-06",
    task: 2,
    type: "advantages",
    topic: "media",
    title: "Getting news from social media",
    prompt:
      "Many people now get their news from social media rather than from newspapers or television.\n\nDo the advantages of this trend outweigh the disadvantages?",
    plan: {
      thinking: [
        OUTWEIGH,
        "Advantages: speed, variety of voices, eyewitness reports. Disadvantages: misinformation, filter bubbles, no editorial checking.",
        "Judgement: disadvantages outweigh, because accuracy matters more than speed.",
      ],
      thesis:
        "Social media makes news faster and more varied, but the disadvantages are greater, because false information spreads easily and people see only views that match their own.",
      paragraphs: [
        { role: "Introduction", idea: "Answer: disadvantages outweigh.", develop: [] },
        { role: "Body 1", idea: "Advantage: speed and eyewitness reporting.", develop: ["Example: videos posted from a flood before journalists arrive."] },
        { role: "Body 2", idea: "Disadvantage: misinformation and filter bubbles (greater).", develop: ["Explain: algorithms reward emotional, shareable content.", "Result: divided societies; poor decisions."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["breaking news", "eyewitness accounts", "misinformation", "algorithms", "filter bubble", "fact-checking", "go viral"],
    },
    samples: [
      {
        approach: "Disadvantages outweigh",
        text: `Instead of reading newspapers or watching the evening news, many people now learn about current events through social media platforms. Although this trend has made news faster and more accessible, I believe that its disadvantages outweigh its advantages, because it allows false information to spread easily and divides people into separate groups.

There are certainly benefits to receiving news through social media. Information travels almost instantly, so people can follow important events as they happen. During a natural disaster, for example, local residents can post videos and updates long before professional journalists arrive, and these eyewitness accounts can help emergency services and families understand the situation. Social media also gives a voice to people and communities that traditional media often ignore, which can make public debate more diverse.

However, the speed of social media is also its greatest weakness. Unlike newspapers and broadcasters, which employ editors to check facts before publishing, most social media posts are shared without any verification. Moreover, platforms use algorithms that promote content likely to attract clicks and reactions, and false or exaggerated stories are often more shocking, and therefore more widely shared, than accurate ones. A rumour about a dangerous vaccine or a fake quotation from a politician can reach millions of people before it is corrected. These algorithms also tend to show users more of what they already agree with, so people gradually see only one side of each issue. Over time, this can make societies more divided and make it harder for citizens to agree on basic facts, which is essential for democracy to function.

In conclusion, while social media provides fast and varied information, I believe its tendency to spread misinformation and to trap users in one-sided views means that the disadvantages of this trend are greater.`,
        notes: {
          ta: "A clear judgement, supported by a fair account of the advantages and a deep explanation of the disadvantages. Body 2 explains the mechanism (algorithms reward shocking content) and its consequences for democracy, which shows the depth and logic required for Band 9.",
          cc: "'However, the speed of social media is also its greatest weakness' links Body 2 to Body 1 by turning the main advantage into a disadvantage, an elegant cohesive move. Referencing ('These algorithms', 'this can make societies more divided') is precise.",
          lr: "Accurate and topical: 'current events', 'eyewitness accounts', 'verification', 'attract clicks and reactions', 'exaggerated stories', 'one-sided views', 'misinformation'.",
          gra: "Wide range used accurately: 'long before professional journalists arrive', 'Unlike newspapers and broadcasters, which employ…', comparative with embedded clause ('more shocking, and therefore more widely shared, than…'), passive ('before it is corrected'). No errors.",
        },
      },
      {
        approach: "Advantages outweigh (with media literacy)",
        text: `Social media has become a major source of news, especially for young people, and it is gradually replacing newspapers and television. Although this has created serious problems with false information, I believe the advantages of this trend outweigh the disadvantages, provided that people learn to use these platforms critically.

The main concern about social media news is the spread of misinformation. Anyone can publish a post, and false stories can be shared thousands of times before they are checked. During elections or health crises, such stories can mislead large numbers of people and even influence their decisions. This is a genuine problem, and it has led many people to argue that traditional media are more reliable.

However, the benefits of social media as a news source are significant and, in my view, greater. Firstly, it has broken the control that a small number of large media organisations once had over what the public could know. In countries where newspapers and television are controlled by governments or wealthy owners, social media may be the only place where citizens can share evidence of corruption or protest. Secondly, it allows people to follow news from many different sources and countries, rather than relying on a single newspaper's point of view. Thirdly, it is free and immediately available on a phone, so people who never bought newspapers can now stay informed. The problem of misinformation, meanwhile, can be reduced through fact-checking tools, warning labels and, most importantly, media literacy lessons in schools that teach young people to check sources before believing or sharing a story.

In conclusion, although false news is a real danger, I believe social media has made information more open, varied and accessible, and that these advantages outweigh the drawbacks.`,
        notes: {
          ta: "A clear judgement with a condition (critical use), consistent from introduction to conclusion. The disadvantage is acknowledged fairly; the advantages are developed in depth, and the writer explains how the disadvantage can be reduced, which completes the weighing.",
          cc: "'Firstly, Secondly, Thirdly' are acceptable here because they organise three parts of a single paragraph, and they are combined with more subtle links ('meanwhile', 'most importantly'). Each paragraph has one clear purpose.",
          lr: "Precise, varied vocabulary: 'health crises', 'broken the control', 'evidence of corruption', 'stay informed', 'fact-checking tools', 'warning labels', 'media literacy'.",
          gra: "Accurate range: passive ('before they are checked'), past perfect-like 'once had', relative clause with 'where', and a long but controlled final sentence. No errors.",
        },
      },
    ],
  },
  {
    id: "t2-advantages-07",
    task: 2,
    type: "advantages",
    topic: "cities",
    title: "Living in tall apartment towers",
    prompt:
      "In many cities, more and more people live in very tall residential buildings.\n\nDo the advantages of this outweigh the disadvantages?",
    plan: {
      thinking: [
        OUTWEIGH,
        "Advantages: house many people on little land, protect countryside, short commutes, efficient services. Disadvantages: isolation, lack of space for children, fire safety, dependence on lifts.",
        "Judgement: advantages outweigh if towers are well designed with shared spaces.",
      ],
      thesis:
        "Tall residential buildings can feel isolating, but their advantages are greater because they house many people on little land, provided they are well designed.",
      paragraphs: [
        { role: "Introduction", idea: "Answer: advantages outweigh with a condition.", develop: [] },
        { role: "Body 1", idea: "Advantage: efficient use of land.", develop: ["Example: one tower for 1,000 people vs a large area of houses.", "Result: shorter journeys, protected countryside."] },
        { role: "Body 2", idea: "Disadvantage: isolation and lack of play space; solutions.", develop: ["Example: shared gardens, play areas, community rooms."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["high-rise", "population density", "urban sprawl", "communal spaces", "a sense of community", "make efficient use of land"],
    },
    samples: [
      {
        approach: "Advantages outweigh, if well designed",
        text: `As cities grow, an increasing number of residents live in high-rise apartment blocks, some with more than forty floors. Although these buildings can feel impersonal, I believe their advantages outweigh their disadvantages, provided that they are designed with the needs of residents in mind.

The greatest advantage of tall buildings is that they allow cities to house large populations on a small amount of land. A single tower can provide homes for a thousand people on a plot that might otherwise hold only a few dozen houses. This density makes public transport, shops and schools more efficient, because many people live within walking distance of each station or service. It also reduces the need for cities to spread outwards into surrounding farmland and forests, a process that increases car use and destroys natural habitats. In crowded cities such as Hong Kong or Singapore, building upwards is therefore not merely an option but a necessity.

On the other hand, life in a tower block can be isolating. Residents often travel straight from the lift to their apartment and may not know the people living next door, and families with young children may have nowhere safe to play nearby. In poorly managed buildings, broken lifts can leave elderly residents trapped in their homes. However, these problems are mainly the result of poor design rather than height itself. Towers that include shared gardens, playgrounds, community rooms and well-maintained lifts can create a strong sense of community, and many cities now require developers to provide such facilities. When these are in place, residents can enjoy the convenience of city life without losing social contact.

In conclusion, although high-rise living has some drawbacks, I believe its efficient use of land and its environmental benefits outweigh them, as long as buildings are planned to support community life.`,
        notes: {
          ta: "A clear, conditional judgement. Body 1 develops one advantage (efficient use of land) and its chain of benefits. Body 2 explains the disadvantages realistically and then weighs them by showing they come from design, not height. The conclusion restates the judgement and condition.",
          cc: "Logical progression with clear topic sentences. 'However, these problems are mainly the result of poor design rather than height itself' is the key weighing sentence. Referencing ('This density', 'a process that…', 'When these are in place') is skilful.",
          lr: "Accurate urban vocabulary: 'high-rise apartment blocks', 'impersonal', 'within walking distance', 'spread outwards', 'building upwards', 'well-maintained lifts', 'a strong sense of community'.",
          gra: "Varied, accurate structures: 'might otherwise hold only a few dozen houses', appositive ('a process that increases car use…'), 'not merely an option but a necessity', passive ('are planned to support'). Error-free.",
        },
      },
      {
        approach: "Disadvantages outweigh for families",
        text: `High-rise residential towers have become a familiar sight in many growing cities. Although they make efficient use of limited land, I believe that the disadvantages of living in very tall buildings outweigh the advantages, particularly for families with children and elderly people.

Supporters of tall buildings rightly point out that they allow many people to live close to the city centre. By building upwards rather than outwards, cities can protect green space on their edges and keep journeys to work short. Residents of upper floors may also enjoy impressive views, quieter surroundings and cleaner air than those living at street level. For young professionals who spend most of their time at work or socialising in the city, these advantages can make tower living very attractive.

However, these buildings are much less suitable for people who spend more time at home. Children who grow up on the thirtieth floor cannot simply run outside to play; every trip to a park requires an adult, a lift and often a walk across busy roads. As a result, many spend more time indoors and on screens, and they have fewer chances to make friends in the neighbourhood. Elderly residents face similar problems, since a broken lift or a fear of travelling alone can keep them inside for days, increasing their loneliness. Moreover, the large number of residents in a single building often means that neighbours remain strangers, which weakens the informal support that communities of houses or low-rise buildings provide. Safety is also a concern, as evacuating hundreds of people from a tall building during a fire is extremely difficult.

In conclusion, while tall towers make efficient use of urban land, I believe their effects on children, older people and community life mean that their disadvantages are greater.`,
        notes: {
          ta: "A clear judgement focused on specific groups, which makes the argument precise. Advantages are presented fairly, and Body 2 develops the main disadvantage (unsuitability for people who spend more time at home) with detailed, realistic consequences, plus a brief safety point.",
          cc: "'However, these buildings are much less suitable for people who spend more time at home' links the two paragraphs by contrasting the young professionals in Body 1 with children and older people. 'As a result', 'similar problems', 'Moreover' connect ideas logically.",
          lr: "Precise and natural: 'a familiar sight', 'building upwards rather than outwards', 'run outside to play', 'neighbours remain strangers', 'informal support', 'evacuating hundreds of people'.",
          gra: "Range and accuracy: comparatives ('cleaner air than those living at street level'), 'since…', participle phrase ('increasing their loneliness'), gerund subject ('evacuating hundreds of people… is…'). No errors.",
        },
      },
    ],
  },
  {
    id: "t2-advantages-08",
    task: 2,
    type: "advantages",
    topic: "health",
    title: "Fitness trackers and health apps",
    prompt:
      "Many people now use apps and wearable devices, such as smartwatches, to track their health and exercise.\n\nDo the advantages of this outweigh the disadvantages?",
    plan: {
      thinking: [
        OUTWEIGH,
        "Advantages: motivation through goals and feedback; early warning of health problems. Disadvantages: privacy of health data; obsession/anxiety; false reassurance.",
        "Judgement: advantages outweigh for most users.",
      ],
      thesis:
        "Health-tracking devices raise privacy concerns, but their advantages are greater because they make people more aware of their health and motivate them to change their habits.",
      paragraphs: [
        { role: "Introduction", idea: "Answer: advantages outweigh.", develop: [] },
        { role: "Body 1", idea: "Advantage: feedback motivates healthier habits.", develop: ["Example: a daily step goal turns walking into a game.", "Result: small changes add up."] },
        { role: "Body 2", idea: "Disadvantage: privacy and anxiety; manageable.", develop: ["Example: data shared with insurers; checking heart rate constantly.", "Weighing: choose settings; rules on data."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["wearable devices", "track their sleep", "set goals", "personal data", "health insurers", "obsessive", "raise awareness"],
    },
    samples: [
      {
        approach: "Advantages outweigh",
        text: `Smartwatches and health apps that count steps, measure heart rate and record sleep have become extremely popular. Although these devices raise concerns about privacy and can make some users anxious, I believe their advantages clearly outweigh their disadvantages.

The main advantage of health-tracking technology is that it turns vague intentions into measurable goals. Most people know that they should move more and sleep better, but without clear information it is easy to overestimate how active they really are. A device that shows a person has walked only two thousand steps by evening, compared with a daily target of eight thousand, gives them an immediate and specific reason to take a walk after dinner. Many apps also reward progress with badges, charts and reminders, which makes exercise feel like a game rather than a duty. These small daily changes can add up to significant improvements in fitness, weight and sleep over months and years. Some devices can even detect an irregular heartbeat and advise users to see a doctor, which may help to identify serious conditions early.

The disadvantages should not be ignored. Health data is highly personal, and if it is sold to advertisers or insurance companies, it could be used against users, for instance to raise their insurance premiums. In addition, a minority of people become obsessed with their numbers and feel anxious if they miss a target. However, these risks can be reduced. Users can choose devices with strong privacy settings, governments can introduce laws that strictly limit how health data is shared, and people can switch off notifications that cause stress.

In conclusion, although privacy and anxiety are real concerns, I believe the ability of health-tracking devices to motivate healthier habits and detect problems early makes their advantages greater.`,
        notes: {
          ta: "The judgement is clear and justified. Body 1 develops one main advantage (turning intentions into measurable goals) with a precise, realistic example and a clear explanation of why it works. The disadvantages are explained and then weighed by showing how they can be reduced.",
          cc: "Paragraphs have clear, single purposes. 'The disadvantages should not be ignored' is a natural transition. 'However, these risks can be reduced' followed by three parallel solutions creates strong cohesion.",
          lr: "Precise and natural: 'vague intentions', 'measurable goals', 'overestimate how active they really are', 'irregular heartbeat', 'insurance premiums', 'obsessed with their numbers'.",
          gra: "A wide range used accurately: 'it is easy to overestimate…', reported clause ('shows a person has walked…'), conditional with passive ('if it is sold to…'), parallel clauses. No errors.",
        },
      },
      {
        approach: "Disadvantages outweigh",
        text: `It has become common for people to wear devices that monitor their heart rate, steps and sleep, and to use apps that record their meals and workouts. While these tools can encourage healthy habits, I believe their disadvantages, particularly in terms of privacy and mental well-being, outweigh their benefits.

There is no doubt that health trackers can be useful. They provide clear information about daily activity and can motivate people to exercise more by setting goals and tracking progress. For people recovering from illness or managing conditions such as diabetes, regular monitoring may help them and their doctors to make better decisions.

However, the most serious problem is what happens to the data these devices collect. A smartwatch records where a person goes, when they sleep, how fast their heart beats and how much they exercise, creating an extremely detailed picture of their private life and health. This information is usually stored by technology companies, and users rarely read the long agreements that explain how it may be shared. As a result, sensitive health data can end up with advertisers, employers or insurers, who might use it to make decisions about people without their knowledge. Furthermore, constant measurement can damage the very well-being it aims to improve. Some users begin to judge every day by their numbers, feeling guilty if they miss a target or worrying unnecessarily about small changes in their heart rate. Others trust the device more than their own bodies, ignoring genuine symptoms because their app shows normal results.

In conclusion, although health-tracking devices can motivate some people to live more actively, I believe the risks to privacy and mental health mean that their disadvantages outweigh their advantages.`,
        notes: {
          ta: "A clear judgement supported by a fair account of benefits and a deep explanation of two linked disadvantages. The writer explains how the privacy risk arises step by step and identifies a subtle psychological risk (trusting the device over the body), which shows insightful thinking.",
          cc: "'However, the most serious problem is what happens to the data these devices collect' is a strong topic sentence that frames the paragraph. 'As a result', 'Furthermore', 'Others' connect ideas precisely. The text reads smoothly with no mechanical linking.",
          lr: "Accurate, varied: 'monitor their heart rate', 'managing conditions', 'an extremely detailed picture', 'sensitive health data', 'end up with', 'genuine symptoms'.",
          gra: "Varied structures with full control: 'what happens to the data these devices collect' (noun clause), participle clauses ('creating…', 'feeling guilty…', 'ignoring…'), 'the very well-being it aims to improve'. Error-free.",
        },
      },
    ],
  },
  {
    id: "t2-advantages-09",
    task: 2,
    type: "advantages",
    topic: "energy",
    title: "Electric cars replacing petrol cars",
    prompt:
      "In some countries, electric cars are rapidly replacing petrol and diesel cars.\n\nDo the advantages of this development outweigh the disadvantages?",
    plan: {
      thinking: [
        OUTWEIGH,
        "Advantages: no exhaust fumes in cities (health), lower emissions if electricity is clean, cheaper to run. Disadvantages: high price, battery mining, charging problems, still cause congestion.",
        "Judgement: advantages outweigh, especially for city air quality.",
      ],
      thesis:
        "Electric cars are still expensive and their batteries have environmental costs, but the advantages are greater because they remove exhaust fumes from cities and cut emissions as electricity becomes cleaner.",
      paragraphs: [
        { role: "Introduction", idea: "Answer: advantages outweigh.", develop: [] },
        { role: "Body 1", idea: "Disadvantages: price, charging, battery minerals.", develop: [] },
        { role: "Body 2", idea: "Advantage: cleaner city air and lower emissions (greater).", develop: ["Example: busy streets without fumes; health benefits.", "Weighing: costs falling; grids getting cleaner."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["exhaust fumes", "air quality", "charging points", "battery production", "mining", "the electricity grid", "running costs"],
    },
    samples: [
      {
        approach: "Advantages outweigh",
        text: `Electric vehicles are quickly becoming a common sight on the roads of many countries, gradually replacing cars that run on petrol and diesel. Although this change has some drawbacks, I believe its advantages are considerably greater.

The disadvantages of electric cars are real. They are still more expensive to buy than similar petrol models, which puts them out of reach for many families. Charging can also be inconvenient, especially for people who live in apartments without private parking and must rely on public charging points, which are not yet available everywhere. In addition, producing batteries requires minerals such as lithium and cobalt, and mining these materials can damage the environment and, in some regions, involve poor working conditions.

However, the benefits for public health and the environment outweigh these problems. Electric cars produce no exhaust fumes, so as they replace petrol vehicles, the air in busy city streets becomes significantly cleaner. This matters because traffic pollution contributes to asthma, heart disease and other illnesses, particularly among children and people who live near main roads. Over its whole life, an electric car is also responsible for lower carbon emissions than a petrol car in most countries, and this advantage grows as more electricity is generated from wind and solar power. Furthermore, many of the current disadvantages are temporary. Battery prices have fallen sharply over the past decade, charging networks are expanding rapidly, and researchers are developing batteries that use fewer rare materials and can be recycled. The benefits of cleaner air and lower emissions, on the other hand, will last as long as the cars are on the road.

In conclusion, despite their high price and the environmental cost of battery production, I believe the shift to electric cars brings advantages for health and the climate that clearly outweigh its disadvantages.`,
        notes: {
          ta: "A clear judgement with fair treatment of the disadvantages. Body 2 develops the main advantage in depth (clean air → health) and then weighs the two sides precisely: disadvantages are temporary, benefits are lasting. Claims are cautious and accurate ('in most countries', 'over its whole life').",
          cc: "Body 1 lists related disadvantages with clear additive links; Body 2 begins with an explicit weighing sentence. 'This matters because…' links the fact to its significance, and 'on the other hand' completes the final comparison.",
          lr: "Precise, technical vocabulary used naturally: 'out of reach', 'public charging points', 'lithium and cobalt', 'exhaust fumes', 'asthma', 'charging networks', 'rare materials'.",
          gra: "Accurate and varied: comparatives, 'as they replace petrol vehicles…', 'This matters because…', passive ('is generated', 'can be recycled'), present perfect ('have fallen sharply'). No errors.",
        },
      },
      {
        approach: "Advantages outweigh, but not a complete solution",
        text: `Sales of electric cars have risen dramatically, and in some countries they now make up a large share of new vehicles. In my view, the advantages of this development outweigh the disadvantages, although electric cars alone will not solve the problems caused by heavy traffic.

The main advantage is the reduction in pollution where people live and breathe. Petrol and diesel engines release harmful gases and tiny particles directly into city streets, and residents of busy roads breathe them every day. Electric cars remove this source of pollution entirely, and they are also much quieter, which reduces the stress and sleep problems caused by traffic noise. For their owners, electric cars are usually cheaper to run, since electricity costs less than fuel per kilometre and electric motors need less maintenance. Over time, these savings can make up for the higher purchase price.

Nevertheless, electric cars are not a complete answer. They still need roads, parking spaces and bridges, so they do nothing to reduce congestion, and their heavy batteries wear down tyres faster, releasing fine dust that is itself a source of air pollution. If governments simply replace every petrol car with an electric one, cities will remain crowded and dangerous for pedestrians and cyclists. For this reason, the move to electric cars should be combined with better public transport and safer streets for walking and cycling. However, this limitation is not really a disadvantage of electric cars compared with petrol cars; it is a reminder that cars of any kind should not dominate cities.

In conclusion, I believe the shift to electric cars is a positive development whose benefits for air quality and running costs outweigh its drawbacks, as long as it forms part of a wider plan to reduce car use.`,
        notes: {
          ta: "A clear judgement with an intelligent qualification. The writer distinguishes between disadvantages of electric cars compared with petrol cars and problems of cars in general, which is precise, rigorous thinking. Both paragraphs are fully developed and relevant.",
          cc: "Body 1 moves from public benefits to private benefits logically. Body 2 opens with 'Nevertheless, electric cars are not a complete answer', and the final sentence ('However, this limitation is not really a disadvantage of electric cars compared with petrol cars…') weighs the issue explicitly.",
          lr: "Accurate and varied: 'tiny particles', 'remove this source of pollution entirely', 'make up for the higher purchase price', 'wear down tyres faster', 'dominate cities'.",
          gra: "Complex sentences are flexible and accurate: 'which is itself a source of air pollution', conditional, semicolon to join related clauses, 'whose benefits… outweigh…'. Error-free.",
        },
      },
    ],
  },
];
