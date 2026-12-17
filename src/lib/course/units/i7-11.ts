/** Academic IELTS Band 7–8, Unit 11, "Work and automation". Original material. The economist, the hospital, the factory, the survey and all data are invented. */
import type { CourseUnit } from "../types";

export const I7_11: CourseUnit = {
  level: "I7",
  no: 11,
  code: "I7-11",
  title: "Work and automation",
  theme: "The future of work",
  topic: "work",
  ielts: "Reading Passage 3 · Listening Part 4 · Task 1 forecast · Speaking Part 3",
  goals: [
    "follow the argument of a full Passage 3 text and answer Yes / No / Not Given questions on the writer's views",
    "match sentence endings and answer multiple choice questions that test the writer's purpose",
    "use the future continuous, the future perfect and modals of prediction to make precise forecasts",
    "complete notes on a Listening Part 4 lecture about automation in farming",
    "use weak and strong forms of modal verbs so that long answers sound fluent",
    "give extended Part 3 answers about the future, and write a Task 1 report with a forecast and a Task 2 discussion essay",
  ],

  warmup: {
    intro: "Work in pairs. Think about the jobs of people in your family, then discuss these questions.",
    questions: [
      "Which tasks in your own work or study could a machine or an app already do for you?",
      "Name a job that existed when your grandparents were young but is rare now. What happened to it?",
      "Would you choose a career today because it seems safe from automation? Why, or why not?",
    ],
  },

  reading: {
    title: "Tasks, not jobs",
    lead: "For two centuries, people have predicted that machines would leave most of us without work. The writer argues that we have been asking the wrong question.",
    paras: [
      "Few forecasts have been made as often, or proved wrong as consistently, as the prediction that machines will soon leave most people without work. Weavers feared the mechanical loom; office clerks feared the computer; drivers now fear the self-driving vehicle. Each wave of anxiety has contained a real insight, since particular occupations have indeed shrunk or vanished, but the broader prediction of mass unemployment has repeatedly failed to come true. This record should make us wary of the confident figures that currently circulate, such as the claim that half of all jobs could be automated within two decades, a figure that is almost certainly overstated. It should not, however, make us complacent, because the present wave differs from earlier ones in at least one important respect.",
      "The trouble with most such forecasts is that they treat a job as a single, indivisible thing that a machine either can or cannot do. In reality, almost every job is a bundle of tasks, some of which are easy to automate and many of which are not. When the labour economist Ruth Okafor and her colleagues broke 420 occupations down into roughly 6,000 separate tasks, they found that fewer than one in twenty occupations could be automated entirely with existing technology. Yet in around three in five, at least a third of the tasks involved could already be performed by software or machines. The likely result, Okafor concludes, is not the disappearance of most jobs but the transformation of nearly all of them.",
      "What happens to the tasks that remain is where the story becomes interesting. At a large hospital in Đà Nẵng, software introduced in 2021 to pre-screen chest X-rays was expected to reduce the need for radiologists. Instead, the department now employs more of them than before. Because the software handles the routine cases, scans have become cheaper and faster, doctors order more of them, and the radiologists spend a greater share of their day on difficult images and on explaining results to patients. Technology, in this case, did not displace the specialists; it augmented them, and in doing so raised their productivity enough to increase demand for their work.",
      "It would be a mistake, though, to treat such cases as proof that automation always creates more work than it destroys. The jobs created are often not in the same place, or not open to the same people, as the jobs lost. When a garment factory in the north of the country automated its cutting room, the company kept its promise to avoid redundancies: cutters were redeployed to the packing line. Within three years, however, most of the older cutters had left, unable or unwilling to adapt to work they found monotonous, while the new posts maintaining the cutting machines went to younger technicians recruited from outside the region. Overall employment at the factory barely changed, but the people employed there did. Aggregate figures conceal this, and it is in the gap between the aggregate and the individual that the real costs of a transition lie. Those costs are rarely shared evenly: it is usually older and less qualified workers who bear the brunt.",
      "Nor can we be confident about which skills will protect workers in future. For decades, career advice rested on a simple distinction between routine tasks, which machines could learn, and non-routine ones, which they could not. Jobs that involved language, judgement or creativity were considered safe. That frontier has moved with unprecedented speed, and this is what distinguishes the present wave from earlier ones. Tools that summarise documents, draft letters or translate conversations, all once regarded as distinctly human activities, are now in everyday use, and many of the skills that careers advisers recommended ten years ago are already partly obsolete. If the past decade teaches anything, it is that lists of 'future-proof' skills are likely to be out of date before the students who follow them graduate.",
      "The more defensible prediction concerns not particular skills but the capacity to keep acquiring them. By the time today's school leavers retire, most of them will have changed occupation several times, and many will be working in roles that do not yet exist. This places new demands on adult education. Yet the evidence on retraining schemes is sobering. When one city offered every adult worker an annual training credit to spend on approved courses, uptake was highest among university graduates in secure jobs, arguably the group that needed it least, while workers in the most vulnerable occupations rarely used theirs. The obstacles were not mainly financial: shift workers simply could not attend courses held during office hours, and many doubted that a certificate would lead to better work.",
      "None of this means that the outcome is already decided. Whether automation widens inequality or spreads prosperity more broadly will depend largely on decisions made by employers, educators and governments, not on the technology itself. Training that fits around shift patterns, recognition for skills learned on the job rather than in classrooms, and income support during the months it takes to change careers are all within reach. Such measures are unglamorous, and they lack the drama of predictions about robots. But they are likely to matter far more to the livelihood of an ordinary worker than any forecast of how many jobs will exist in 2040.",
      "The question we should be asking, then, is not how many jobs the machines will take, but which tasks they will take, from whom, and how quickly. Framed in that way, the future of work looks less like a single catastrophe waiting to happen and more like a long series of transitions, each of which can be managed well or badly. The machines will certainly keep improving. Whether the transitions are managed well is up to us.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "IELTS Reading Passage 3: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN. Passage 3 tests opinion and argument, not only facts: look for the writer's own judgement words (a mistake, almost certainly, sobering, arguably). Write NOT GIVEN when the writer reports a fact but gives no view on the point in the statement.",
        items: [
          { q: "Earlier fears that machines would replace workers were entirely without foundation.", answer: "NO" },
          { q: "The claim that half of all jobs could be automated within twenty years is probably an exaggeration.", answer: "YES" },
          { q: "The garment factory was wrong to promise that nobody would lose their job.", answer: "NOT GIVEN" },
          { q: "Some careers advice given a decade ago is no longer fully reliable.", answer: "YES" },
          { q: "The main reason vulnerable workers did not use their training credit was the cost of the courses.", answer: "NO" },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading Passage 3: Multiple choice",
        instruction: "Choose the correct letter, A, B or C. Questions about purpose (why does the writer mention …?) are answered by the point the example supports, not by the example itself.",
        items: [
          { q: "What point does the writer make with the example of the hospital in Đà Nẵng?", options: ["Software is still less accurate than human specialists.", "Automation can increase the demand for skilled workers.", "Hospitals should be cautious about adopting new technology."], answer: 1 },
          { q: "According to the writer, what do aggregate employment figures fail to show?", options: ["how many new posts automation creates", "the effect of automation on wages", "which individuals lose work and which gain it"], answer: 2 },
          { q: "Why does the writer mention tools that summarise documents and translate conversations?", options: ["to show that the line between 'safe' and 'unsafe' skills keeps moving", "to argue that language skills are no longer worth learning", "to show how quickly workers adopt new technology"], answer: 0 },
          { q: "What is the writer's main purpose in the last two paragraphs?", options: ["to predict how many jobs will exist in 2040", "to argue that the effects of automation depend on human choices", "to criticise governments for failing to act"], answer: 1 },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading Passage 3: Matching sentence endings",
        instruction:
          "Complete each sentence with the correct ending, A–F. There are more endings than sentences. Every ending is grammatically possible, so check the meaning against the passage; one ending uses details from the right paragraph but describes different people.",
        items: [
          { q: "Radiologists at the hospital can concentrate on difficult images", options: ["A because they could not attend courses at the times offered.", "B because only some of the tasks they involve can be automated.", "C because they found the new work dull.", "D because the change happened over a long period.", "E because routine cases are handled automatically.", "F because they had been recruited from outside the region."], answer: 4 },
          { q: "Many of the older cutters at the garment factory eventually left", options: ["A because they could not attend courses at the times offered.", "B because only some of the tasks they involve can be automated.", "C because they found the new work dull.", "D because the change happened over a long period.", "E because routine cases are handled automatically.", "F because they had been recruited from outside the region."], answer: 2 },
          { q: "Workers in the most vulnerable jobs rarely used their training credit", options: ["A because they could not attend courses at the times offered.", "B because only some of the tasks they involve can be automated.", "C because they found the new work dull.", "D because the change happened over a long period.", "E because routine cases are handled automatically.", "F because they had been recruited from outside the region."], answer: 0 },
          { q: "According to Okafor, most jobs will be transformed rather than disappear", options: ["A because they could not attend courses at the times offered.", "B because only some of the tasks they involve can be automated.", "C because they found the new work dull.", "D because the change happened over a long period.", "E because routine cases are handled automatically.", "F because they had been recruited from outside the region."], answer: 1 },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["overstated", "adj", "described as bigger or more important than it really is", "The risks of the new app have been greatly overstated."],
      ["bundle", "noun", "a group of different things that are together or treated as one", "A teacher's job is a bundle of tasks, from planning to marking to listening to parents."],
      ["displace", "verb", "take the place of someone or something, forcing them out", "Self-service machines have displaced many supermarket cashiers."],
      ["augment", "verb", "add to something to make it bigger or more effective", "She augments her salary by giving online lessons at weekends."],
      ["productivity", "noun", "the amount of work produced compared with the time or effort used", "New software has raised the productivity of the accounts team by a third."],
      ["redeploy", "verb", "move workers to a different job or place where they are more useful", "When the branch closed, most staff were redeployed to the head office."],
      ["transition", "noun", "the process of changing from one state or system to another", "The transition to electric buses will take at least ten years."],
      ["bear the brunt of", "phrase", "suffer the worst part of something unpleasant", "Small shops bore the brunt of the rise in rents."],
      ["frontier", "noun", "the limit of what is known or possible in an area", "Medical research is pushing the frontier of what can be cured."],
      ["unprecedented", "adj", "never having happened before", "The city saw an unprecedented number of visitors last summer."],
      ["obsolete", "adj", "no longer used because something newer has replaced it", "Paper maps have become almost obsolete for most drivers."],
      ["uptake", "noun", "the rate at which people accept or use something that is offered", "Uptake of the free health checks was low among young men."],
      ["livelihood", "noun", "the way someone earns the money they need to live", "Thousands of fishing families depend on the river for their livelihood."],
      ["mechanise", "verb", "start using machines to do work that people used to do by hand", "Tea picking is difficult to mechanise on steep hillsides."],
      ["labour-intensive", "adj", "needing a lot of workers or a lot of work by hand", "Hand embroidery is too labour-intensive for mass production."],
      ["transferable", "adj", "able to be used in a different job or situation", "Teaching gave me transferable skills, such as explaining complex ideas simply."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Experts warn that the job losses predicted in the report are [[overstated]]; many tasks will still need people.",
          "Rather than replacing doctors, the software [[augments]] their work.",
          "When the warehouse was automated, the pickers were [[redeployed]] to customer service.",
          "Fax machines are now [[obsolete]] in most offices.",
          "The [[uptake]] of the evening training courses was disappointingly low.",
          "Rice farming in the hills is still [[labour-intensive]] because machines cannot reach the terraces.",
          "Communication and teamwork are highly [[transferable]] skills.",
          "The smooth [[transition]] to the new system took two years of planning.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "Older workers often bear the ___ of job losses.", options: ["burden", "brunt", "weight"], answer: 1 },
          { q: "The pace of change in the past five years has been ___.", options: ["unprecedented", "unpredicted", "unprecise"], answer: 0 },
          { q: "Better tools have raised the ___ of the whole team.", options: ["productive", "productively", "productivity"], answer: 2 },
          { q: "The new law threatens the ___ of thousands of street vendors.", options: ["livelihood", "living", "lifetime"], answer: 0 },
          { q: "Picking fruit is hard to ___ because it bruises easily.", options: ["mechanic", "mechanise", "mechanism"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Future continuous, future perfect and modals of prediction",
    notice:
      "Find these sentences in the passage. Which verb describes an action completed BEFORE a point in the future? Which describes an action IN PROGRESS at a point in the future? Which words show how certain the writer is? By the time today's school leavers retire, most of them will have changed occupation several times, and many will be working in roles that do not yet exist. / Lists of 'future-proof' skills are likely to be out of date before the students who follow them graduate. / The machines will certainly keep improving.",
    rules: [
      ["future perfect: will have + past participle", "By the time today's school leavers retire, most of them will have changed occupation several times.", "An action completed before a future time, usually with by / by the time. In a Task 1 forecast: by 2040, it will have overtaken agriculture."],
      ["future continuous: will be + -ing", "Many will be working in roles that do not yet exist.", "An action in progress at a future time, or the normal course of events. Natural in Part 3: in twenty years, people will be working from home more."],
      ["very sure: will certainly, be bound to, will almost certainly", "The machines will certainly keep improving.", "Strong predictions. Use them only when your reason is strong; overusing will sounds naive at Band 8."],
      ["likely or possible: be likely to, may well, could, might; unlikely: be unlikely to, probably won't", "Lists of 'future-proof' skills are likely to be out of date before the students who follow them graduate.", "Hedged predictions. Note the order: will probably, but probably won't. Never put two modals together (may will)."],
      ["Task 1 forecasts: be projected / expected / forecast to + verb", "Agriculture is expected to fall to 18% by 2040.", "For projected data, the forecast belongs to the source, not to you, so use these passives instead of a plain will."],
    ],
    trap: [
      { wrong: "By 2040, the number of IT workers will double.", right: "By 2040, the number of IT workers will have doubled.", why: "With by + a future date, the precise form is the future perfect: the change will be complete by then." },
      { wrong: "Robots may will replace many factory jobs.", right: "Robots may replace many factory jobs. / Robots will probably replace many factory jobs.", why: "Two modal verbs cannot stand together. Choose one, or use will + an adverb." },
      { wrong: "In ten years, I will be work as an engineer.", right: "In ten years, I will be working as an engineer. / I will work as an engineer.", why: "The future continuous needs will be + -ing; will be + base verb does not exist." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "By 2040, robots ___ most warehouse jobs.", options: ["will take over", "will have taken over", "are taking over"], answer: 1 },
          { q: "This time next year, I ___ for a technology company in Singapore.", options: ["will be working", "will have worked", "work"], answer: 0 },
          { q: "Demand for care workers ___ rise as the population ages.", options: ["bound to", "is bound to", "is binding to"], answer: 1 },
          { q: "I'd be surprised if drivers ___ completely within ten years.", options: ["disappear", "disappeared", "will disappear"], answer: 1 },
          { q: "Software ___ replace translators entirely; it still misses too much nuance.", options: ["is unlikely to", "is likely to", "will certainly"], answer: 0 },
          { q: "By the end of this year, the factory ___ 200 new machines.", options: ["will have installed", "installs", "will be installing"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Future continuous, future perfect or a forecast passive?",
        instruction: "Complete each sentence with the correct form of the verb in brackets.",
        items: [
          "By 2030, the share of farm workers [[will have fallen]] to 24%. (fall)",
          "In ten years' time, many of us [[will be working|'ll be working]] alongside robots. (work)",
          "By the time today's students retire, they [[will have changed]] jobs several times. (change)",
          "Don't call me at nine: I [[will be giving|'ll be giving]] a presentation then. (give)",
          "Professional services are projected [[to grow]] to 19% by 2040. (grow)",
          "Manufacturing [[is expected]] to level off at 23% in 2030. (expect)",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from Band 7 Task 1 reports and Part 3 answers. Each has one mistake with a future form. Write the correct sentence.",
        items: [
          { q: "Agriculture is predicted falling to 18% in 2040.", answer: "Agriculture is predicted to fall to 18% in 2040." },
          { q: "Machines will probably to take over routine tasks.", answer: "Machines will probably take over routine tasks." },
          { q: "According to the forecast, manufacturing will be level off at 23% in 2030.", answer: "According to the forecast, manufacturing is expected to level off (will level off) at 23% in 2030." },
          { q: "I think in the future most people will working from home.", answer: "I think in the future most people will be working (will work) from home." },
          { q: "It is likely that many jobs will be disappeared.", answer: "It is likely that many jobs will disappear. (disappear has no passive)" },
          { q: "Many factory jobs probably will not exist and robots might are doing them.", answer: "Many factory jobs probably won't exist, and robots might be doing them instead." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 4: a lecture on automation in farming",
    context: "You will hear part of a lecture in a development economics course about what happened when rice harvesting was mechanised in the Mekong Delta. First you have some time to look at questions 1 to 10.",
    speakers: {
      Lecturer: "male, British, university lecturer in economics, clear and measured",
    },
    script: [
      ["Lecturer", "Good morning, everyone. Last week we looked at automation in manufacturing. Today I want to turn to agriculture, which still provides a livelihood for a large share of the workforce in Vietnam, and to one case in particular: rice harvesting in the Mekong Delta."],
      ["Lecturer", "Until the early two-thousands, almost all rice in the Delta was harvested by hand. It was extremely labour-intensive work. Teams of workers would move from farm to farm, cutting the rice with sickles and threshing it in the field, and many of them were seasonal migrants from poorer districts, who followed the harvest for several months a year. Then, over roughly fifteen years, combine harvesters spread across the region. In the province our research team studied, the share of rice harvested by machine went from under ten per cent to over ninety per cent."],
      ["Lecturer", "The obvious question is: what happened to the harvesting teams? Our survey of six hundred former harvest workers found three main paths. About a third moved to cities, mostly to work in factories or on construction sites. Roughly a quarter stayed in agriculture but moved into other crops, especially fruit, which is still hard to mechanise because it's so easily damaged. And a smaller group, around fifteen per cent, found work connected with the machines themselves: as drivers, as mechanics, or, more recently, operating drones that spray fertiliser over the fields."],
      ["Lecturer", "What interests me most is that third group, because it shows how automation creates tasks as well as removing them. A combine harvester needs someone to drive it, of course, but it also needs regular maintenance, and the machines are expensive, so most farmers don't own one. Instead, they hire a harvesting service. These services are often run by former harvest workers who saved enough to buy a second-hand machine, and some now employ ten or more people. So a new kind of small business has emerged. Not a new job title, exactly, but a new way of organising the work."],
      ["Lecturer", "Now, I don't want to paint too rosy a picture. Wages for drivers and mechanics are certainly higher than harvest wages ever were, but the number of those jobs is a fraction of what was lost. Our estimate is that a single machine replaced the work of about forty people at harvest time. And the people who lost most were older workers, particularly women, who had relied on harvest income and found it hardest either to move to the city or to retrain as mechanics."],
      ["Lecturer", "So what lessons can we draw? First, the pace of change matters. Because the transition took fifteen years rather than two, many families were able to adjust gradually; typically, the younger members moved first and sent money home. Second, the new opportunities depended heavily on credit. Those who could borrow to buy a machine did well, and in communes where local banks offered small loans, the share of former workers running their own harvesting services was nearly double the average."],
      ["Lecturer", "And third, and this is the point I'd like you to think about for next week's seminar, the skills that mattered most turned out not to be technical ones. The former workers who did best were those with strong networks. They knew which farmers needed a harvest, and when, and who could be trusted to pay. That knowledge of people and of the local market proved highly transferable to the new economy, in a way that physical strength simply wasn't. In other words, the machine took over the cutting, but it couldn't take over the relationships."],
      ["Lecturer", "For next week, please read the two articles on the reading list about credit and small businesses in rural areas, and come prepared to compare the Delta with the garment industry case we discussed last month."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Listening Part 4: Note completion",
        instruction:
          "Complete the notes. Write ONE WORD ONLY for each answer. In Part 4 there is no break, so use the headings to keep your place, and listen for signposts (The obvious question is …, So what lessons …, And third …) that tell you the lecturer is moving to the next section.",
        items: [
          "Before mechanisation: rice cut by hand with [[sickles]] and threshed in the field",
          "Many harvest workers were seasonal [[migrants]] from poorer districts",
          "About a third of former workers moved to [[cities]]",
          "About a quarter moved to other crops, especially [[fruit]], which is easily damaged",
          "About 15% work with machines, e.g. as drivers, as mechanics or operating [[drones]]",
          "Most farmers [[hire]] a harvesting service instead of owning a machine",
          "One machine replaced about [[forty|40]] people at harvest time",
          "Those who lost most: [[older]] workers, especially women",
          "Where small [[loans]] were available, nearly twice as many ran their own services",
          "The most valuable skill: strong [[networks]] (knowledge of farmers and the local market)",
        ],
      },
    ],
  },

  pron: {
    title: "Weak forms of modals",
    explain: [
      "In connected speech, modal verbs are usually unstressed and use weak forms: can /kən/, could /kəd/, should /ʃəd/, would /wəd/, must /məs/, and will is usually 'll. In will have and might have, have becomes /əv/: it'll have /ɪtləv/ changed, it might have /maɪtəv/ been.",
      "Use the strong form when the modal is stressed for meaning, when it comes at the end of a sentence, and in negatives: Yes, it can /kæn/. It can't /kɑːnt/ replace teachers. Because weak 'can' and strong 'can't' sound so different, the vowel is often your only clue in Listening.",
      "Weak forms keep the stress on the content words (machines, replace, jobs). That rhythm is what makes a long Part 3 answer sound fluent rather than word by word.",
    ],
    drill: [
      "Machines can /kən/ do the routine work.",
      "Machines can't /kɑːnt/ do everything.",
      "By 2040, it'll have /ɪtləv/ changed completely.",
      "We should /ʃəd/ be training people now.",
      "They must /məs/ have expected it.",
      "I think it could /kəd/ go either way.",
      "Will they replace teachers? I doubt they will /wɪl/.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Weak or strong?",
        instruction: "Say each sentence aloud. Is the modal in CAPITALS usually said in its weak or its strong form?",
        items: [
          { q: "Robots CAN sort parcels faster than people.", options: ["weak form", "strong form"], answer: 0 },
          { q: "I'm not sure they CAN.", options: ["weak form", "strong form"], answer: 1 },
          { q: "We SHOULD invest more in training.", options: ["weak form", "strong form"], answer: 0 },
          { q: "Nobody thought it WOULD happen so fast.", options: ["weak form", "strong form"], answer: 0 },
          { q: "Will machines replace drivers? Yes, they WILL, eventually.", options: ["weak form", "strong form"], answer: 1 },
          { q: "It MUST have cost a fortune.", options: ["weak form", "strong form"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "What kind of work do you do, or what kind of work would you like to do?",
      "Do you use any apps or machines that make your work or study easier?",
      "Is there a job you would never want to do? Why?",
      "Do you think you will be doing the same kind of work in ten years' time?",
    ],
    card: {
      cue: "Describe a job that you think will be very different in twenty years' time.",
      points: ["what the job is", "who you know that does it", "what the job involves now"],
      explain:
        "and explain how and why you think it will change. Plan the minute as now, change, reason, and one doubt or consequence. Mix your predictions: will have + past participle for what will be finished, will be + -ing for what people will be doing, and hedges (I'd imagine, might well, I'm not sure how …). This unit's focus is Part 3, where answers should run to four or five sentences: give your view, explain it, add an example, then qualify it (in the short term …, but in the long run …; it depends on …). A qualified answer, not a longer one, is what moves Part 3 from Band 7 to Band 8.",
    },
    notes: [
      "aunt: auditor, mid-sized firm, Hà Nội",
      "now: checking accounts, invoices vs payments; busy season until 10 pm",
      "software checks every transaction → routine checking gone",
      "future: asking why, judgement, talking to clients (tact)",
      "doubt: how will junior staff learn?",
    ],
    model: {
      band: "around Band 8",
      text:
        "I'd like to talk about my aunt's job. She's an auditor at a mid-sized accounting firm in Hà Nội, and I've chosen it because I think it's going to look almost unrecognisable in twenty years.\n\nAt the moment, a big part of what she does is checking: going through a company's accounts, comparing invoices with payments and looking for anything that doesn't add up. During the busy season, which is basically the first three months of the year, she'll often be at the office until ten at night, mostly doing that kind of routine checking, line by line.\n\nThe reason I think it'll change so much is that this checking is exactly the kind of task software is good at. Her firm has already started using a program that can look at every single transaction, not just a sample, and flag the unusual ones. So I'd imagine that by the time I'm her age, most of that routine work will have disappeared completely.\n\nBut I don't think auditors themselves will disappear. If anything, the job might become more interesting. Instead of hunting for errors, she'll probably be spending more of her time asking why a transaction looks strange and talking to clients about it, which needs judgement and quite a lot of tact. She actually said to me once that the hardest part of her job has never been the maths; it's knowing which questions to ask and how to ask them politely.\n\nWhat worries me slightly is the junior staff. Traditionally, new auditors learned the job by doing all that checking, so if machines do it, I'm not sure how they'll learn. That's probably the part of the change that nobody has quite worked out yet.",
    },
    part3: [
      "Which kinds of jobs do you think are most likely to be automated in Vietnam, and why?",
      "Is it a good thing that machines are taking over physically demanding work?",
      "How should young people choose a career when the job market is changing so quickly?",
      "Do you think people in the future will work fewer hours than people do today?",
    ],
    phrases: [
      "I'd imagine that by …, … will have …",
      "In the short term …, but in the long run …",
      "It's likely to depend on …",
      "There's bound to be …",
      "I'd be surprised if …",
      "That's not to say that …",
      "If anything, …",
      "That's probably the part that nobody has quite worked out yet.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 1 · Line graph with a forecast",
        task: 1,
        prompt:
          "The graph below shows the percentage of workers in one country employed in four sectors in 2000, 2010 and 2020, with projections for 2030 and 2040 (practice data; the figures from the graph are given in the table). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Share of the workforce by sector (%); 2030 and 2040 are projections",
          head: ["Sector", "2000", "2010", "2020", "2030 (projected)", "2040 (projected)"],
          rows: [
            ["Agriculture", "62", "49", "33", "24", "18"],
            ["Manufacturing", "12", "17", "22", "23", "21"],
            ["Retail and hospitality", "9", "12", "15", "16", "16"],
            ["Professional and technical services", "3", "5", "8", "13", "19"],
          ],
        },
        target: "170–200 words",
        plan: [
          { role: "Intro", idea: "Paraphrase the graph and say clearly that 2030 and 2040 are projections", develop: ["shows → illustrates the proportion of the workforce", "between 2000 and 2020, together with projections for …"] },
          { role: "Overview", idea: "Past trend and projected trend, no figures", develop: ["agriculture: steep decline, expected to continue", "by 2040: manufacturing largest; professional services overtake agriculture"] },
          { role: "Body 1", idea: "The two sectors that dominate: agriculture and manufacturing", develop: ["agriculture 62% → 33% (actual) → 24%, 18% (projected)", "manufacturing 12% → 22%, then level off at 23% and dip to 21%"] },
          { role: "Body 2", idea: "The fastest projected growth, then the stable sector", develop: ["professional services 3% → 8%, then 13% and 19%: will have overtaken agriculture", "retail and hospitality 9% → 15%, stable at 16%"] },
        ],
        model:
          "The graph illustrates the proportion of the workforce in one country employed in four sectors between 2000 and 2020, together with projections for 2030 and 2040.\n\nOverall, agriculture's share has fallen steeply and is expected to keep declining, while the other three sectors have grown. By 2040, manufacturing is projected to be the largest employer of the four, and professional and technical services are forecast to have overtaken agriculture.\n\nIn 2000, agriculture employed 62% of workers, far more than the other three sectors combined. Its share almost halved to 33% by 2020 and is predicted to continue falling, though more slowly, to 24% in 2030 and 18% in 2040. Manufacturing, by contrast, rose from 12% to 22% over the first two decades, but it is expected to level off at 23% in 2030 before dipping slightly to 21%.\n\nThe most striking projection concerns professional and technical services. Having risen only from 3% to 8% between 2000 and 2020, this sector is forecast to grow much faster, to 13% in 2030 and 19% in 2040. Retail and hospitality, meanwhile, increased steadily from 9% to 15% and is expected to stabilise at 16%.",
        trap:
          "In a forecast, Band 7 candidates often describe the projected years in the past tense (agriculture fell to 18% in 2040) or with a plain will, as if the forecast were certain. Keep the two parts of the data apart: past tenses or the present perfect for 2000–2020, and is projected / expected / forecast to, or will have + past participle with by, for 2030–2040. Say in the introduction or the overview that the later figures are projections.",
      },
      {
        label: "Writing Task 2 · Discuss both views and give your opinion",
        task: 2,
        prompt:
          "Some people believe that employers should be responsible for retraining workers whose jobs are taken over by machines. Others think that this is the responsibility of governments. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–320 words",
        plan: [
          { role: "Intro", idea: "Paraphrase both views; opinion: shared, with governments leading", develop: ["one sentence for each view, then the position"] },
          { role: "Body 1 + Body 2", idea: "The case for employers, then why it is not enough", develop: ["fair use of savings; employers know the skills; example: warehouse pickers retrained", "but: workers displaced by rivals or closures; no incentive to train for other industries; only governments fund general training and income support"] },
          { role: "Conclusion", idea: "Partnership: employers contribute, governments guarantee access", develop: ["restate why either side alone fails"] },
        ],
        model:
          "As automation spreads from factories into offices, growing numbers of workers will need to learn new skills in the middle of their careers, and there is disagreement about who should pay for this retraining. In my view, the responsibility should be shared, but governments must take the leading role.\n\nThose who place the burden on employers make a persuasive case. Companies introduce machines to cut costs, so it seems fair that some of those savings should be used to help the workers affected. Employers also know better than anyone which skills their own businesses will need, and training provided within a firm is likely to be more practical and more closely linked to real jobs than a general course. A logistics company that automates its warehouse, for example, is well placed to train former pickers to maintain and supervise the new equipment.\n\nHowever, there are strong reasons why retraining cannot be left to employers alone. Many workers are displaced not by their own employer but by competition from more efficient firms elsewhere, or by companies that close altogether, and in these cases there is no employer to take responsibility. Moreover, firms have little incentive to train people for jobs in other industries, which is often exactly what displaced workers need. Only governments can fund training that is not tied to a single company, provide income support while people study and ensure that rural and older workers are not left behind.\n\nOn balance, I believe the most effective approach is a partnership in which employers contribute to the cost and design of training, while governments guarantee that every displaced worker has access to it. Leaving the task to either side alone would leave too many people without the support they need.",
      },
    ],
  },

  study: {
    grammar: [
      ["future perfect (completed before a future time)", "By the time today's school leavers retire, most of them will have changed occupation several times", "will have + past participle; often with by / by the time"],
      ["future continuous (in progress at a future time)", "many will be working in roles that do not yet exist", "will be + -ing"],
      ["be likely to (hedged prediction)", "lists of 'future-proof' skills are likely to be out of date before the students who follow them graduate", "a careful prediction for Task 2 and Part 3"],
      ["be forecast to (Task 1 projection)", "this sector is forecast to grow much faster", "the prediction belongs to the source, not to the writer"],
    ],
    vocab: [
      ["overstated", "described as bigger than it really is"],
      ["bundle", "a group of things treated as one"],
      ["displace", "take the place of and force out"],
      ["augment", "add to and make more effective"],
      ["redeploy", "move workers to a different job"],
      ["bear the brunt of", "suffer the worst part of"],
      ["obsolete", "no longer used because something newer exists"],
      ["transferable", "able to be used in a different job"],
    ],
    phrases: [
      "a bundle of tasks",
      "the transformation of nearly all of them",
      "raise their productivity",
      "keep its promise to avoid redundancies",
      "bear the brunt",
      "with unprecedented speed",
      "the capacity to keep acquiring them",
      "paint too rosy a picture",
    ],
    sentences: [
      "The question we should be asking, then, is not how many jobs the machines will take, but which tasks they will take, from whom, and how quickly.",
      "In other words, the machine took over the cutting, but it couldn't take over the relationships.",
      "Leaving the task to either side alone would leave too many people without the support they need.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one, two or three words in each gap.",
      items: [
        "By 2040, professional services [[will have overtaken]] agriculture.",
        "This time next year, many of us [[will be working|'ll be working]] with new software.",
        "Agriculture is [[expected|projected|forecast|predicted]] to fall to 18% by 2040.",
        "Demand for care workers is [[bound]] to rise as the population ages.",
        "Machines are [[unlikely]] to replace nurses, because the job needs human contact.",
        "Older workers usually bear the [[brunt]] of job losses.",
        "The software did not replace the radiologists; it [[augmented]] them.",
        "Many skills recommended ten years ago are already partly [[obsolete]].",
        "[[Uptake]] of the training credit was highest among graduates in secure jobs.",
      ],
    },
  ],

  vnTip:
    "Thí sinh Việt Nam hay dùng \"will\" cho mọi dự đoán. Ở Task 1 có số liệu dự báo, hãy viết \"is projected/expected to + động từ\" và dùng \"will have + V3\" khi có \"by 2040\" (\"will have overtaken\"), không viết \"will be overtake\". Ở Speaking Part 3, thay \"I think it will…\" bằng các mức độ chắc chắn khác nhau (is bound to, is likely to, may well, I'd be surprised if…) rồi thêm một câu giới hạn ý kiến (in the long run…, it depends on…): đó là điều giám khảo tìm ở Band 8. Với Passage 3, hãy tìm từ thể hiện thái độ của tác giả (a mistake, almost certainly, arguably) trước khi chọn YES hay NO.",
};
