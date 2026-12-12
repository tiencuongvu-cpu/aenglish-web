import type { Task2Prompt } from "../types";

const CAUSE_SOLUTION =
  "This question has two parts. Answer BOTH, one per body paragraph. The best essays link them: each solution should fix a cause you explained, so the essay reads as one logical argument.";

export const TASK2_PROBLEM_C: Task2Prompt[] = [
  {
    id: "t2-problem-15",
    task: 2,
    type: "problem",
    topic: "cities",
    title: "Noise pollution in cities",
    prompt:
      "Noise pollution from traffic, construction and entertainment is a growing problem in many cities.\n\nWhat problems does noise cause for city residents? What can be done to reduce it?",
    plan: {
      thinking: [
        "This asks for PROBLEMS (effects on residents) + SOLUTIONS, not causes. Still mention sources briefly so solutions can target them.",
        "Problems: poor sleep, stress, health effects, children's concentration at school, conflict between neighbours.",
        "Solutions: quieter vehicles and road surfaces, speed limits, construction hours, zoning, insulation, green barriers.",
      ],
      thesis: "Noise damages sleep, health and learning, and it can be reduced by tackling its main sources and protecting homes and schools.",
      paragraphs: [
        { role: "Introduction", idea: "Preview.", develop: [] },
        { role: "Body 1", idea: "Problems: sleep, stress, health, children's learning.", develop: [] },
        { role: "Body 2", idea: "Solutions at source + protection.", develop: [] },
        { role: "Conclusion", idea: "Summarise.", develop: [] },
      ],
      language: ["sleep disturbance", "stress levels", "concentration", "electric vehicles", "sound insulation", "noise limits", "green barriers"],
    },
    samples: [
      {
        approach: "Health and learning → tackle sources and protect buildings",
        text: `For many people who live in large cities, the constant sound of traffic, building work and nightlife has become a normal part of daily life. However, this noise is far more than a minor annoyance, as it can harm residents' health, sleep and ability to concentrate. Fortunately, it can be reduced through a combination of controlling noise at its source and protecting the places where people live and learn.

The most serious effect of noise is on sleep. Residents who live near busy roads, railway lines or entertainment districts are often woken repeatedly during the night, even if they do not fully remember it the next morning. Over time, poor sleep leads to tiredness, irritability and reduced performance at work. Constant noise also keeps the body in a state of stress, and health researchers have linked long-term exposure to traffic noise with high blood pressure and heart problems. Children are particularly affected. Pupils in schools close to airports or motorways may find it harder to concentrate, and their reading and memory can suffer when lessons are regularly interrupted by loud aircraft or lorries. Noise can also cause conflict between neighbours, damaging the sense of community in residential areas.

To reduce noise, city authorities should start with its main sources. Encouraging electric buses, taxis and delivery vehicles, which are much quieter than diesel engines at low speeds, and lowering speed limits in residential streets would reduce traffic noise significantly. Roads can also be resurfaced with special low-noise materials. Construction work should be restricted to daytime hours, and bars and clubs in residential areas could be required to close their windows and limit amplified music late at night. Where noise cannot be avoided, buildings and people should be protected: grants for double glazing and sound insulation can help families living on busy roads, and trees, hedges and noise barriers along motorways can absorb sound. New schools and hospitals should be built away from major roads wherever possible.

In conclusion, urban noise disturbs sleep, raises stress and affects children's learning, but it can be reduced by controlling traffic, construction and nightlife and by protecting homes and schools from the sound that remains.`,
        notes: {
          ta: "The essay answers both questions exactly as asked (effects on residents, then solutions). The solutions are organised logically (at the source, then protection), and every point is relevant and developed.",
          cc: "Logical organisation: the most serious effect first, then stress and health, children and community. Body 2 has a clear structure: 'should start with its main sources' → 'Where noise cannot be avoided, buildings and people should be protected'.",
          lr: "Precise vocabulary: 'a minor annoyance', 'entertainment districts', 'irritability', 'long-term exposure', 'resurfaced', 'amplified music', 'double glazing', 'sound insulation', 'absorb sound'.",
          gra: "Accurate range: passive ('are often woken repeatedly'), 'even if' clause, gerund subjects ('Encouraging electric buses… and lowering speed limits… would reduce…'), relative clauses, 'Where…' clause. Error-free.",
        },
        study: {
          grammar: [
            ["Two gerund phrases as one subject", "Encouraging electric buses, taxis and delivery vehicles… and lowering speed limits in residential streets would reduce traffic noise significantly", "Puts two solutions together as the subject."],
            ["'Where …' clause for a condition", "Where noise cannot be avoided, buildings and people should be protected", "'Where' = in situations in which."],
            ["Present perfect for research findings", "health researchers have linked long-term exposure to traffic noise with high blood pressure and heart problems", "A careful way to refer to evidence."],
          ],
          vocab: [
            ["annoyance", "something that makes you a little angry"],
            ["irritability", "the state of becoming annoyed easily"],
            ["exposure", "being in contact with something harmful"],
            ["amplified", "made louder with electronic equipment"],
            ["insulation", "material that stops sound or heat passing through"],
          ],
          phrases: ["a minor annoyance", "entertainment districts", "long-term exposure", "amplified music", "double glazing", "absorb sound"],
          sentences: ["The most serious effect of noise is on sleep.", "Where noise cannot be avoided, buildings and people should be protected"],
        },
      },
      {
        approach: "Quality of life → planning and behaviour",
        text: `As cities grow denser and busier, noise from vehicles, construction sites, restaurants and neighbours has become one of the most common complaints of urban residents. This noise affects people's wellbeing in several ways, and reducing it requires better urban planning as well as changes in behaviour.

One of the main problems caused by noise is a decline in quality of life. People who cannot open their windows because of traffic, or who hear drilling from a building site from early morning, often feel that they have no peace even in their own homes. This lack of control over their environment can cause frustration, anxiety and difficulty relaxing after work. Noise also affects productivity. Office workers in noisy buildings, and students trying to study at home, often find it difficult to focus on complex tasks, and the effort of blocking out distracting sounds can leave them mentally exhausted. Furthermore, people who can afford to move often leave noisy neighbourhoods, while those with lower incomes have no choice but to stay, so noise pollution can deepen inequalities between different parts of a city.

Solving this problem requires action at several levels. In terms of planning, cities can separate noisy activities from quiet ones by creating zones for nightlife away from residential streets, and by designing new housing with bedrooms on the quieter side of buildings. Parks and tree-lined streets not only reduce noise but also give residents quiet spaces in which to relax. Transport policy is equally important: pedestrian zones, car-free days and better public transport reduce the number of vehicles in city centres. Finally, behaviour matters. Clear noise regulations, such as quiet hours at night and limits on loud motorbike exhausts, should be enforced with fines, and public campaigns can remind residents and businesses to consider their neighbours.

In conclusion, noise pollution reduces residents' quality of life, harms their concentration and increases inequality, but thoughtful planning, better transport and enforced regulations can make cities much quieter places to live.`,
        notes: {
          ta: "Both questions are answered fully with relevant, well-developed ideas, including an original point about inequality. Solutions address both the physical sources of noise and residents' behaviour.",
          cc: "Clear organisation: 'One of the main problems…', 'Noise also affects productivity', 'Furthermore…'. Body 2 opens with 'Solving this problem requires action at several levels' and then uses 'In terms of planning…', 'Transport policy is equally important', 'Finally, behaviour matters'.",
          lr: "Varied and precise: 'denser', 'drilling', 'blocking out distracting sounds', 'mentally exhausted', 'deepen inequalities', 'tree-lined streets', 'pedestrian zones', 'motorbike exhausts', 'enforced with fines'.",
          gra: "Accurate range: relative clauses ('who cannot open their windows…'), gerund subject ('the effort of blocking out…'), 'not only… but also…', relative clause with 'in which to relax', passive ('should be enforced'). Error-free.",
        },
        study: {
          grammar: [
            ["'in which to' + verb", "give residents quiet spaces in which to relax", "A formal way to say 'spaces where they can relax'."],
            ["'In terms of …' to organise solutions", "In terms of planning, cities can separate noisy activities from quiet ones", "Introduces one area of your answer."],
            ["Contrast with 'while'", "people who can afford to move often leave noisy neighbourhoods, while those with lower incomes have no choice but to stay", "Shows an unfair difference between two groups."],
          ],
          vocab: [
            ["denser", "with more people or buildings in a small area"],
            ["drilling", "making holes with a machine"],
            ["productivity", "how much work people get done"],
            ["inequalities", "unfair differences between groups"],
            ["enforced", "made sure that people obey"],
          ],
          phrases: ["have no peace", "blocking out distracting sounds", "mentally exhausted", "deepen inequalities", "tree-lined streets", "enforced with fines"],
          sentences: ["Solving this problem requires action at several levels.", "Finally, behaviour matters."],
        },
      },
    ],
  },
  {
    id: "t2-problem-16",
    task: 2,
    type: "problem",
    topic: "health",
    title: "Young people addicted to gaming",
    prompt:
      "An increasing number of young people spend many hours a day playing video games, and some become addicted.\n\nWhat are the causes of this? What can be done to solve this problem?",
    plan: {
      thinking: [
        CAUSE_SOLUTION,
        "Causes: games designed to keep players hooked (rewards, loot boxes), social pressure in online games, escape from stress or loneliness, lack of alternative activities and parental supervision.",
        "Solutions matched: regulation of design features, parental controls and family rules, school education, affordable activities and support.",
      ],
      thesis: "Gaming addiction is caused mainly by game designs that reward constant play and by young people's need to escape stress, so regulation and real-world alternatives are both needed.",
      paragraphs: [
        { role: "Introduction", idea: "Preview.", develop: [] },
        { role: "Body 1", idea: "Causes: design + emotional needs + little supervision.", develop: [] },
        { role: "Body 2", idea: "Solutions matched.", develop: [] },
        { role: "Conclusion", idea: "Summarise.", develop: [] },
      ],
      language: ["addictive design", "rewards", "loot boxes", "peer pressure", "parental controls", "screen time", "an escape from"],
    },
    samples: [
      {
        approach: "Game design and emotional needs → regulation and alternatives",
        text: `Video games are a popular and often harmless form of entertainment, but a growing number of young people play for so many hours that their sleep, studies and relationships suffer. This problem is caused by both the way many games are designed and the emotional needs of young players, and it can be tackled through regulation, family rules and better alternatives.

A major cause is that many modern games are deliberately designed to keep players coming back. Daily login rewards, levels that are always almost complete and random prizes that can be won or bought encourage players to continue 'just a little longer', in the same way that gambling machines do. Online multiplayer games add social pressure, since leaving a match early can let down teammates, and some players feel they must log in every day to keep up with their friends. At the same time, games offer an attractive escape for young people who are stressed, bored or lonely. A teenager who struggles at school or finds it difficult to make friends may find success and recognition in a virtual world that they cannot find in real life, which makes it harder to stop. Limited parental supervision, especially when parents work long hours, allows such habits to develop unnoticed.

These causes suggest a combination of solutions. Governments can regulate the most manipulative features of games, for example by banning loot boxes for children or requiring games to remind young players to take breaks. Parents can use the controls built into most devices to set daily limits, and agree clear family rules, such as no gaming after a certain time or before homework is finished. Schools can teach students how games are designed to hold their attention, helping them to recognise and resist these techniques. Most importantly, young people need attractive alternatives. Affordable sports clubs, music programmes and youth centres give them other sources of achievement and friendship, and counselling services can help those who use gaming to escape from deeper problems.

In conclusion, gaming addiction stems from addictive game designs and young people's need for escape and success, and it can be addressed through regulation, parental limits, education and real-world opportunities.`,
        notes: {
          ta: "Both parts are answered fully, and each solution corresponds to a cause (manipulative design → regulation; escape and lack of supervision → parental rules, alternatives and counselling). The essay avoids exaggeration ('often harmless') and stays balanced.",
          cc: "Logical structure: design causes, then social and emotional causes, then supervision. Body 2 opens with 'These causes suggest a combination of solutions' and ends with the most important one, signalled by 'Most importantly'.",
          lr: "Precise, topic-specific vocabulary: 'deliberately designed', 'daily login rewards', 'let down teammates', 'an attractive escape', 'virtual world', 'develop unnoticed', 'manipulative features', 'counselling services', 'stems from'.",
          gra: "Accurate range: passive ('are deliberately designed', 'can be won or bought'), relative clauses, comparison ('in the same way that gambling machines do'), participle clause ('helping them to recognise and resist…'). Error-free.",
        },
        study: {
          grammar: [
            ["'in the same way that …' comparison", "encourage players to continue 'just a little longer', in the same way that gambling machines do", "A strong comparison that makes a point clearly."],
            ["Relative clause with a contrast", "may find success and recognition in a virtual world that they cannot find in real life", "Contrasts the virtual world with real life."],
            ["'stem from' to express cause", "gaming addiction stems from addictive game designs and young people's need for escape", "A formal phrasal verb meaning 'is caused by'."],
          ],
          vocab: [
            ["deliberately", "on purpose"],
            ["recognition", "praise and respect for what you have done"],
            ["supervision", "watching to make sure someone is safe or doing the right thing"],
            ["manipulative", "controlling people in a clever, unfair way"],
            ["counselling", "professional help with personal problems"],
          ],
          phrases: ["keep players coming back", "let down teammates", "an attractive escape", "develop unnoticed", "manipulative features", "counselling services"],
          idioms: [["let down teammates", "let someone down = disappoint them by not doing what they expected"]],
          sentences: ["A major cause is that many modern games are deliberately designed to keep players coming back.", "Most importantly, young people need attractive alternatives."],
        },
      },
      {
        approach: "Easy access and lifestyle → balance and support",
        text: `In recent years, many parents and teachers have become concerned about young people who spend most of their free time playing video games and seem unable to stop. In my view, this problem is caused mainly by constant access to games and a lack of balance in young people's lives, and it requires a response that combines limits with support.

The first reason for excessive gaming is that games are now available everywhere and at all times. In the past, children could only play on a computer or console at home, but today a smartphone allows them to play on the bus, during breaks and late at night in bed. Many popular games are also free to download, so there is no financial barrier to starting, and they never really end, offering new challenges and events every week. A second reason lies in young people's lifestyles. Many children have fewer opportunities than previous generations to play outside or meet friends freely, because of busy roads, concerns about safety and the disappearance of local parks and youth clubs. Online games become their main social space, where they talk to friends and feel part of a group. For some, gaming also becomes a way of coping with anxiety, exam pressure or problems at home.

Solving this problem requires both clear limits and practical support. Families can agree on rules about when and where devices are used, such as keeping phones out of bedrooms at night, which protects sleep and makes excessive late-night gaming impossible. Game companies could be required to include features that show players how long they have been playing and suggest breaks. Equally important, communities should give young people other places to spend time together. Investing in safe parks, sports facilities and youth clubs would provide real-world social spaces to replace the ones that have been lost. Finally, schools should train staff to recognise signs of gaming addiction, such as falling grades and tiredness, so that students who are struggling can be referred to counsellors who can help them address the underlying causes.

In conclusion, many young people play excessively because games are always available and their lives lack other outlets, and the problem can be reduced through sensible limits, safer real-world spaces and support for those who are struggling.`,
        notes: {
          ta: "Both questions are fully answered with a clear framework (access + lifestyle), and the solutions match these causes closely (rules to limit access; spaces and counselling to restore balance). Ideas are specific and realistic.",
          cc: "Clear signposting ('The first reason…', 'A second reason lies in…', 'Solving this problem requires both…', 'Equally important…', 'Finally…'). The past/present comparison in Body 1 and the cause–solution symmetry give strong coherence.",
          lr: "Varied and precise: 'excessive gaming', 'financial barrier', 'they never really end', 'the disappearance of local parks', 'a way of coping with anxiety', 'real-world social spaces', 'referred to counsellors', 'underlying causes', 'outlets'.",
          gra: "Accurate range: relative clauses ('where they talk to friends'), participle clause ('offering new challenges…'), gerund subject ('Investing in safe parks… would provide…'), passive ('can be referred to'). Error-free.",
        },
        study: {
          grammar: [
            ["'lie in' to locate a cause", "A second reason lies in young people's lifestyles", "'lie in' = be found in. A formal way to introduce a cause."],
            ["Participle clause adding detail", "they never really end, offering new challenges and events every week", "The '-ing' clause explains why they never end."],
            ["Passive with 'be referred to'", "so that students who are struggling can be referred to counsellors who can help them", "Common in formal writing about services."],
          ],
          vocab: [
            ["excessive", "too much"],
            ["console", "a machine for playing video games"],
            ["coping", "dealing successfully with something difficult"],
            ["underlying", "real but not obvious"],
            ["outlets", "ways of expressing feelings or energy"],
          ],
          phrases: ["excessive gaming", "financial barrier", "a way of coping with anxiety", "keeping phones out of bedrooms", "real-world social spaces", "underlying causes"],
          sentences: ["Online games become their main social space, where they talk to friends and feel part of a group.", "Solving this problem requires both clear limits and practical support."],
        },
      },
    ],
  },
  {
    id: "t2-problem-17",
    task: 2,
    type: "problem",
    topic: "society",
    title: "Young people not saving money",
    prompt:
      "Many young people today spend most of their income and save very little, and some get into serious debt.\n\nWhy is this happening? What can be done to help young people manage their money better?",
    plan: {
      thinking: [
        CAUSE_SOLUTION,
        "Causes: easy credit (buy now pay later, credit cards, apps), social media pressure to spend, high living costs, lack of financial education.",
        "Solutions matched: financial education in school, regulation of easy credit, savings schemes/automatic saving, practical budgeting tools.",
      ],
      thesis: "Young people save little mainly because credit is easy and social pressure to spend is strong, so financial education and stricter rules on easy credit would help.",
      paragraphs: [
        { role: "Introduction", idea: "Preview.", develop: [] },
        { role: "Body 1", idea: "Causes: easy credit, social media, costs, no education.", develop: [] },
        { role: "Body 2", idea: "Solutions matched.", develop: [] },
        { role: "Conclusion", idea: "Summarise.", develop: [] },
      ],
      language: ["buy now, pay later", "credit cards", "impulse buying", "financial literacy", "budgeting", "interest rates", "get into debt"],
    },
    samples: [
      {
        approach: "Easy credit and social pressure → education and regulation",
        text: `Many young adults today find it difficult to save, and a worrying number accumulate debts on credit cards and shopping apps before they have even established their careers. This situation is caused mainly by how easy it has become to borrow and spend, combined with a lack of financial education, and it can be improved through teaching, regulation and simple saving tools.

The most important cause is the ease of borrowing. Online shops increasingly offer 'buy now, pay later' options that allow customers to receive goods immediately and pay in instalments, often with just one click and no serious checks on whether they can afford it. Because the cost is spread over several weeks, purchases feel cheaper than they really are, and young people may use several such services at once without realising how much they owe. Social media adds to the pressure to spend. Influencers constantly promote clothes, gadgets and holidays, and seeing friends' carefully selected photos of expensive meals and trips can make young people feel that they must keep up. Finally, many young adults have never been taught how interest works, how to make a budget or why saving early matters, because these topics are rarely part of the school curriculum.

Since easy credit and lack of knowledge are at the heart of the problem, the solutions should address both. Financial literacy should be a compulsory part of secondary education, with practical lessons on budgeting, comparing loans, understanding interest and recognising the tricks used in advertising. Governments should also regulate 'buy now, pay later' services in the same way as other loans, requiring companies to check that customers can afford repayments and to state the full costs clearly. At the same time, banks and employers can make saving easier. Accounts that automatically move a small percentage of each salary into savings, or apps that round up purchases and save the difference, help young people build the habit without needing constant willpower.

In conclusion, young people save little and fall into debt mainly because credit is too easy and they lack financial education, and compulsory money lessons, stricter rules on easy credit and automatic saving schemes can help them manage their money better.`,
        notes: {
          ta: "Both questions are answered in full, and the solutions are explicitly linked to the causes ('Since easy credit and lack of knowledge are at the heart of the problem, the solutions should address both'). The ideas are precise and practical.",
          cc: "Clear signposting ('The most important cause…', 'Social media adds to the pressure…', 'Finally…'). Body 2 follows a logical order from education to regulation to practical tools ('At the same time').",
          lr: "Precise financial vocabulary: 'accumulate debts', 'pay in instalments', 'spread over several weeks', 'influencers', 'keep up', 'financial literacy', 'repayments', 'round up purchases', 'willpower'.",
          gra: "Accurate range: passive, relative clauses ('that allow customers to…'), gerund subject ('seeing friends' carefully selected photos… can make…'), indirect questions ('how interest works', 'why saving early matters'). Error-free.",
        },
        study: {
          grammar: [
            ["Indirect questions in a list", "have never been taught how interest works, how to make a budget or why saving early matters", "Use normal word order after 'how/why': 'how interest works', not 'how does interest work'."],
            ["Gerund phrase as subject", "seeing friends' carefully selected photos of expensive meals and trips can make young people feel that they must keep up", "A long gerund subject is common in academic writing."],
            ["'Because …, … feel …' cause and effect", "Because the cost is spread over several weeks, purchases feel cheaper than they really are", "Explains a psychological effect clearly."],
          ],
          vocab: [
            ["accumulate", "gradually get more and more of something"],
            ["instalments", "parts of a payment paid at different times"],
            ["influencers", "people who affect others' buying through social media"],
            ["literacy", "knowledge and skill in a particular area (financial literacy)"],
            ["willpower", "the ability to control yourself"],
          ],
          phrases: ["accumulate debts", "pay in instalments", "keep up", "financial literacy", "at the heart of the problem", "build the habit"],
          idioms: [["keep up", "keep up (with others) = do or have the same things as people around you"]],
          sentences: ["Because the cost is spread over several weeks, purchases feel cheaper than they really are", "The most important cause is the ease of borrowing."],
        },
      },
      {
        approach: "Rising costs and short-term thinking → support and habits",
        text: `It is often said that young people today are careless with money, but the reasons why many of them save little are more complex than this. In my view, high living costs and uncertain futures discourage saving, while habits of instant spending make it easier to fall into debt. Both employers and governments, as well as young people themselves, can help to change this.

One significant reason is that the cost of living has risen faster than young people's wages. Rent, transport and food can take up almost all of a starting salary in a big city, leaving very little at the end of the month. When young people feel that they will never be able to afford a home, however carefully they save, some decide that there is little point in saving at all and spend on experiences instead. A second reason is the culture of instant gratification created by modern technology. Food, clothes and entertainment can be ordered in seconds and delivered within hours, and small, frequent payments through apps and contactless cards rarely feel like spending real money. Over a month, however, these small purchases can add up to a significant amount, and when an unexpected expense such as a car repair or medical bill arrives, there is no savings cushion to fall back on.

To improve the situation, both structural and personal solutions are needed. Governments could support young savers through schemes that add a bonus to money saved for a first home or for emergencies, giving them a realistic goal and a reason to save. Employers can automatically enrol young workers in pension and savings plans, which research shows greatly increases the number of people who save, because they must actively choose to opt out. On a personal level, young people can benefit from simple habits, such as tracking their spending for a month to see where their money goes, setting a weekly budget and waiting a day before making any non-essential purchase online.

In conclusion, many young people save little because of high living costs and a culture of instant spending, and the problem can be eased through government incentives, automatic saving at work and practical budgeting habits.`,
        notes: {
          ta: "Both questions are answered fully with a nuanced view that challenges the stereotype in the introduction. Causes are explained in depth, and solutions are organised into structural and personal levels, each matched to a cause.",
          cc: "Clear structure with 'One significant reason…', 'A second reason…' and 'To improve the situation, both structural and personal solutions are needed'. Ideas progress logically, and 'Over a month, however…' develops the second cause effectively.",
          lr: "Natural, varied vocabulary: 'careless with money', 'a starting salary', 'instant gratification', 'contactless cards', 'add up to', 'a savings cushion to fall back on', 'automatically enrol', 'opt out', 'non-essential purchase'.",
          gra: "Accurate range: 'however carefully they save' (concessive), passive ('can be ordered'), relative clauses, participle clauses ('leaving very little…', 'giving them a realistic goal…'), and a relative clause with 'which research shows…'. Error-free.",
        },
        study: {
          grammar: [
            ["'however' + adverb for concession", "they will never be able to afford a home, however carefully they save", "= no matter how carefully they save."],
            ["Relative clause with an inserted phrase", "Employers can automatically enrol young workers in pension and savings plans, which research shows greatly increases the number of people who save", "'which research shows' adds evidence inside the clause."],
            ["Participle clause showing result", "Rent, transport and food can take up almost all of a starting salary in a big city, leaving very little at the end of the month", "Shows the consequence of high costs."],
          ],
          vocab: [
            ["gratification", "pleasure from getting what you want"],
            ["contactless", "able to pay by touching a card on a machine"],
            ["cushion", "something that protects you from problems (here: savings)"],
            ["enrol", "officially put someone's name on a list or plan"],
            ["structural", "relating to the system rather than individuals"],
          ],
          phrases: ["careless with money", "a starting salary", "instant gratification", "add up to", "fall back on", "opt out"],
          idioms: [["fall back on", "use something when other things have failed"], ["add up", "gradually become a large amount"]],
          sentences: ["Over a month, however, these small purchases can add up to a significant amount", "To improve the situation, both structural and personal solutions are needed."],
        },
      },
    ],
  },
  {
    id: "t2-problem-18",
    task: 2,
    type: "problem",
    topic: "environment",
    title: "Declining wildlife",
    prompt:
      "The populations of many wild animals and insects are falling rapidly around the world.\n\nWhat are the causes of this? What can be done to protect wildlife?",
    plan: {
      thinking: [
        CAUSE_SOLUTION,
        "Causes: habitat loss (farming, cities), pesticides, pollution and plastic, climate change, hunting and illegal trade, invasive species.",
        "Solutions matched: protected areas and wildlife corridors, wildlife-friendly farming, reducing pesticides, enforcement against trade, rewilding.",
      ],
      thesis: "Wildlife is declining mainly because of habitat loss and chemical farming, so protecting and reconnecting habitats and changing farming methods are the most effective solutions.",
      paragraphs: [
        { role: "Introduction", idea: "Preview.", develop: [] },
        { role: "Body 1", idea: "Causes: habitat loss, pesticides, climate, trade.", develop: [] },
        { role: "Body 2", idea: "Solutions matched.", develop: [] },
        { role: "Conclusion", idea: "Summarise.", develop: [] },
      ],
      language: ["habitat loss", "pesticides", "pollinators", "protected areas", "wildlife corridors", "illegal wildlife trade", "endangered species"],
    },
    samples: [
      {
        approach: "Habitat loss and chemicals → protect, connect and farm differently",
        text: `Scientists have recorded steep declines in the numbers of many wild species, from large mammals to birds and insects. This loss is driven mainly by the destruction of natural habitats and the heavy use of chemicals in farming, although climate change and hunting also play a part. Protecting wildlife therefore requires saving and reconnecting habitats and changing the way food is produced.

The greatest threat to wildlife is the loss of the places where animals live. As the human population grows, forests are cleared for farmland, wetlands are drained and grasslands are covered by roads and housing. Even where some natural areas remain, they are often small and isolated, so animals cannot move between them to find food or mates. Modern agriculture adds to the problem. Large fields of a single crop provide little food or shelter for wildlife, and pesticides kill not only harmful insects but also bees, butterflies and other pollinators, as well as the birds that feed on them. On top of these pressures, climate change is altering temperatures and rainfall faster than many species can adapt, while illegal hunting and trade continue to threaten animals such as elephants, rhinos and pangolins.

Since habitat loss and farming practices are the main causes, solutions should focus on land and agriculture. Governments can expand national parks and marine reserves and, just as importantly, create wildlife corridors, such as strips of forest or hedgerows, that link protected areas so that animals can move safely between them. Farmers can be paid to manage parts of their land for nature, for example by leaving field edges wild, planting flowers for pollinators and restoring ponds. Stricter limits on the most harmful pesticides would protect insects and the food chains that depend on them. Finally, international cooperation is essential to stop illegal wildlife trade, through stronger border controls, heavier penalties and efforts to reduce demand for products made from endangered animals.

In conclusion, wildlife populations are falling mainly because natural habitats are disappearing and farming has become hostile to nature, but protected and connected habitats, wildlife-friendly farming and action against illegal trade can help species recover.`,
        notes: {
          ta: "Both questions are answered fully with accurate, relevant detail. The solutions are explicitly matched to the main causes ('Since habitat loss and farming practices are the main causes, solutions should focus on land and agriculture'), with secondary causes also addressed.",
          cc: "Logical progression from the greatest threat to additional pressures ('Modern agriculture adds to the problem', 'On top of these pressures…'). Body 2 follows the same order, ending with international trade, giving the essay clear symmetry.",
          lr: "Precise ecological vocabulary: 'steep declines', 'wetlands are drained', 'small and isolated', 'pollinators', 'adapt', 'marine reserves', 'wildlife corridors', 'hedgerows', 'food chains', 'hostile to nature'.",
          gra: "Accurate range: a series of parallel passives ('forests are cleared…, wetlands are drained and grasslands are covered…'), 'not only… but also…', relative clauses, 'so that' clause, and modal passives. Error-free.",
        },
        study: {
          grammar: [
            ["Series of parallel passives", "forests are cleared for farmland, wetlands are drained and grasslands are covered by roads and housing", "Three short passives create rhythm and focus on what happens to nature."],
            ["'not only … but also …' with a list", "pesticides kill not only harmful insects but also bees, butterflies and other pollinators", "Shows the unexpected victims of an action."],
            ["'faster than … can …'", "climate change is altering temperatures and rainfall faster than many species can adapt", "Explains why a change is dangerous."],
          ],
          vocab: [
            ["steep", "very large and quick (for a fall or rise)"],
            ["drained", "with the water removed"],
            ["pollinators", "insects and animals that carry pollen between flowers"],
            ["hedgerows", "lines of bushes along the edge of fields"],
            ["hostile", "unfriendly; harmful"],
          ],
          phrases: ["steep declines", "small and isolated", "food or mates", "wildlife corridors", "food chains", "hostile to nature"],
          sentences: ["The greatest threat to wildlife is the loss of the places where animals live.", "Since habitat loss and farming practices are the main causes, solutions should focus on land and agriculture."],
        },
      },
      {
        approach: "Human consumption → individuals, businesses and governments",
        text: `Around the world, the number of wild animals, birds and insects is falling at an alarming rate, a trend that threatens not only biodiversity but also the natural systems that humans depend on. In my view, the root cause is the scale of human consumption, and protecting wildlife requires changes by governments, businesses and individuals alike.

The ultimate cause of wildlife decline is that humans use more land and resources than ever before. Rising demand for meat, for example, requires vast areas of land for grazing and for growing animal feed, and in some regions tropical forests rich in wildlife are cleared to make space. Similarly, the global demand for products such as palm oil, timber and soy has led to large-scale deforestation. Our consumption also pollutes the environment that remains. Plastic waste is found in oceans across the world, where it can harm sea creatures that swallow it or become trapped in it, and chemicals from farms and factories contaminate rivers and soil. In addition, the burning of fossil fuels to power homes, transport and industry is warming the planet, forcing many species to move or face extinction as their habitats become too hot or dry.

Because consumption lies at the root of the problem, solutions must reduce our impact at every level. Governments can protect the most valuable ecosystems by law and support the restoration of damaged land, for example by replanting forests and allowing rivers to return to their natural course. Businesses should be required to prove that the products they sell, such as palm oil and timber, do not come from recently cleared forests, and clear labels would help consumers choose sustainable options. Individuals also have a part to play: eating less meat, reducing plastic use and planting wildflowers in gardens and on balconies can all make a difference, especially when millions of people do the same. Finally, education about local wildlife can help children develop a sense of connection to nature that will make them more likely to protect it as adults.

In conclusion, wildlife is declining mainly because of the scale of human consumption, which destroys and pollutes habitats and warms the planet, and it can be protected through stronger laws, responsible business practices and changes in everyday behaviour.`,
        notes: {
          ta: "Both questions are answered fully, with a clear thesis (consumption as the root cause) that organises the whole essay. Solutions are matched at different levels (government, business, individuals), and all points are relevant and developed.",
          cc: "Excellent coherence: 'The ultimate cause…', 'Similarly…', 'Our consumption also pollutes…', 'In addition…'. Body 2 opens with 'Because consumption lies at the root of the problem…' and is organised by level, ending with education for the future.",
          lr: "Wide, accurate vocabulary: 'at an alarming rate', 'biodiversity', 'grazing', 'animal feed', 'deforestation', 'contaminate', 'face extinction', 'restoration of damaged land', 'return to their natural course', 'sustainable options'.",
          gra: "Accurate range: appositive ('a trend that threatens…'), reduced relative clause ('forests rich in wildlife'), relative clause with 'where', participle clause ('forcing many species to…'), gerund list as subject. Error-free.",
        },
        study: {
          grammar: [
            ["Appositive after a comma", "the number of wild animals… is falling at an alarming rate, a trend that threatens not only biodiversity but also the natural systems that humans depend on", "Names the situation and adds its significance."],
            ["Reduced relative clause with an adjective", "tropical forests rich in wildlife are cleared to make space", "'forests rich in wildlife' = 'forests that are rich in wildlife'."],
            ["List of gerunds as subject", "eating less meat, reducing plastic use and planting wildflowers… can all make a difference", "Several personal actions as the subject of one sentence."],
          ],
          vocab: [
            ["grazing", "animals eating grass in fields"],
            ["deforestation", "cutting down forests"],
            ["contaminate", "make dirty or poisonous"],
            ["extinction", "the end of a species; when none are left"],
            ["restoration", "returning something to its original condition"],
          ],
          phrases: ["at an alarming rate", "animal feed", "face extinction", "return to their natural course", "have a part to play", "make a difference"],
          idioms: [["have a part to play", "have a role or responsibility in something"]],
          sentences: ["Because consumption lies at the root of the problem, solutions must reduce our impact at every level.", "Individuals also have a part to play"],
        },
      },
    ],
  },
];
