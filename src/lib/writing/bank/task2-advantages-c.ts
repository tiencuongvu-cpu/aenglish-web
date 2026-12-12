import type { Task2Prompt } from "../types";

const OUTWEIGH =
  "'Do the advantages outweigh the disadvantages?' asks you to WEIGH, not just list. Explain one advantage and one disadvantage in depth, then say clearly which is greater and why.";

export const TASK2_ADVANTAGES_C: Task2Prompt[] = [
  {
    id: "t2-advantages-15",
    task: 2,
    type: "advantages",
    topic: "cities",
    title: "Supermarkets replacing local shops",
    prompt:
      "In many towns, large supermarkets are replacing small local shops.\n\nDo the advantages of this development outweigh the disadvantages?",
    plan: {
      thinking: [
        OUTWEIGH,
        "Advantages: lower prices, wide choice, convenience (one trip, long hours, parking). Disadvantages: loss of local businesses and jobs, empty high streets, less community contact, car dependence, harder for elderly without cars.",
        "Decide; the community argument is often the strongest for 'disadvantages'.",
      ],
      thesis: "The disadvantages outweigh the advantages, because cheaper prices do not compensate for the loss of lively, walkable neighbourhoods.",
      paragraphs: [
        { role: "Introduction", idea: "Position.", develop: [] },
        { role: "Body 1", idea: "Advantages: price, choice, convenience.", develop: [] },
        { role: "Body 2", idea: "Disadvantages: community, independent businesses, elderly, cars.", develop: [] },
        { role: "Conclusion", idea: "Weigh.", develop: [] },
      ],
      language: ["economies of scale", "under one roof", "independent shops", "the high street", "a sense of community", "car-dependent", "local economy"],
    },
    samples: [
      {
        approach: "Disadvantages outweigh: community and access",
        text: `In towns across the world, small independent shops are closing as large supermarkets open on the outskirts or in the centre. Although supermarkets offer clear benefits to shoppers, I believe this development does more harm than good, because the savings it brings do not make up for the loss of lively, accessible neighbourhoods.

The advantages of supermarkets are easy to understand. Because they buy goods in enormous quantities, they can negotiate lower prices from suppliers and pass some of these savings on to customers, which matters greatly to families on tight budgets. They also offer an impressive range of products under one roof, from fresh food to household goods and medicines, and their long opening hours and large car parks make it possible to do a week's shopping in a single trip.

However, I believe these benefits are outweighed by what towns lose. Small shops are run by local people, and much of the money spent in them stays in the local economy, paying local wages and supporting other local businesses, whereas the profits of large chains often flow to distant shareholders. When the butcher, the baker and the hardware shop close, the high street can quickly become a row of empty windows, which discourages people from visiting the town centre at all. Something less measurable disappears too. A local shopkeeper often knows customers by name, notices when an elderly regular has not been seen for a few days and gives the street a sense of community that an anonymous checkout cannot replace. Moreover, supermarkets on the edge of town are designed for drivers, which makes shopping harder for older people, teenagers and anyone without a car, and increases traffic and pollution.

In conclusion, while supermarkets provide lower prices and convenience, I believe the disadvantages are greater, since the decline of local shops weakens local economies, empties town centres and erodes the sense of community that makes a town a pleasant place to live.`,
        notes: {
          ta: "A clear judgement is given and maintained. Advantages are fairly explained with reasons (economies of scale, range, convenience), while disadvantages are developed across economic, social and practical dimensions, making the weighing convincing.",
          cc: "Logical progression; Body 2 moves from economic effects to visible effects ('a row of empty windows') to less measurable effects ('Something less measurable disappears too') to practical access ('Moreover…'). Cohesion is natural and varied.",
          lr: "Precise and vivid: 'on the outskirts', 'negotiate lower prices from suppliers', 'tight budgets', 'under one roof', 'distant shareholders', 'a row of empty windows', 'an anonymous checkout', 'erodes the sense of community'.",
          gra: "Accurate range: present participle phrases ('paying local wages and supporting…'), 'whereas', relative clauses with 'which' referring to the whole clause, passive ('has not been seen'), and complex noun phrases. Error-free.",
        },
        study: {
          grammar: [
            ["Participle phrases adding detail", "much of the money spent in them stays in the local economy, paying local wages and supporting other local businesses", "Two '-ing' phrases explain how the money helps."],
            ["Fronted subject for emphasis", "Something less measurable disappears too.", "A short sentence with an unusual subject makes a strong point."],
            ["'make up for' (phrasal verb)", "the savings it brings do not make up for the loss of lively, accessible neighbourhoods", "'make up for' = compensate for."],
          ],
          vocab: [
            ["outskirts", "the outer parts of a town"],
            ["negotiate", "discuss to reach an agreement"],
            ["shareholders", "people who own part of a company"],
            ["anonymous", "with no name; impersonal"],
            ["erodes", "slowly destroys or weakens"],
          ],
          phrases: ["on the outskirts", "tight budgets", "under one roof", "a row of empty windows", "a sense of community", "make up for"],
          idioms: [["make up for", "compensate for something bad"]],
          sentences: ["However, I believe these benefits are outweighed by what towns lose.", "A local shopkeeper often knows customers by name, notices when an elderly regular has not been seen for a few days and gives the street a sense of community that an anonymous checkout cannot replace."],
        },
      },
      {
        approach: "Advantages outweigh: affordability for most people",
        text: `The spread of large supermarkets has led to the closure of many small local shops in towns and cities. While this trend has real social costs, I believe its advantages outweigh its disadvantages, since supermarkets make everyday goods cheaper and more accessible for the majority of people.

The disadvantages should not be dismissed. When supermarkets open, independent shopkeepers often struggle to compete and are forced to close, sometimes after their families have run the business for generations. Town centres may lose their character, as distinctive local shops are replaced by identical chain stores. In addition, some people, particularly elderly residents who do not drive, may find it harder to reach a large out-of-town store than a small shop around the corner.

Nevertheless, I believe the benefits are greater, for three reasons. First and most importantly, supermarkets significantly reduce the cost of living. By buying in bulk and operating efficient supply chains, they can sell food and household goods at prices that small shops cannot match, and for low-income families this can make a meaningful difference to what they can afford each week. Second, supermarkets offer a far greater variety of products, including fresh fruit and vegetables all year round, international ingredients and specialised items for people with dietary needs, which a small shop simply does not have space to stock. Third, many of the problems associated with supermarkets can be reduced. Many chains now run smaller convenience stores within walking distance of homes, offer online ordering with home delivery for people who cannot travel, and sell products from local farmers. Meanwhile, the independent shops that survive are often those that offer something supermarkets cannot, such as expert advice or high-quality specialist products, which keeps town centres varied.

In conclusion, although the decline of small shops can harm local character and inconvenience some residents, I believe supermarkets bring greater benefits by lowering prices and widening choice for the majority of consumers.`,
        notes: {
          ta: "The disadvantages are fairly acknowledged, and three clearly developed reasons explain why the advantages are greater. The third reason directly reduces the weight of the disadvantages, which strengthens the judgement.",
          cc: "Very clear organisation ('First and most importantly… Second… Third…'). Each reason is developed with explanation and examples, and 'Meanwhile' adds a final, related point smoothly.",
          lr: "Accurate, topic-specific: 'dismissed', 'run the business for generations', 'lose their character', 'out-of-town store', 'buying in bulk', 'supply chains', 'cost of living', 'within walking distance', 'specialist products'.",
          gra: "Accurate range: passive ('are forced to close', 'are replaced by'), 'By + -ing' to express method, relative clauses with 'which' and 'that', and comparison ('harder to reach… than…'). Error-free.",
        },
        study: {
          grammar: [
            ["'By' + -ing to show method", "By buying in bulk and operating efficient supply chains, they can sell food and household goods at prices that small shops cannot match", "Explains HOW something is achieved."],
            ["'those that' to refer back to a group", "the independent shops that survive are often those that offer something supermarkets cannot", "'those that' = 'the shops that'."],
            ["Passive 'are forced to'", "independent shopkeepers often struggle to compete and are forced to close", "Shows that the action is not their choice."],
          ],
          vocab: [
            ["dismissed", "treated as not important"],
            ["distinctive", "easy to recognise because it is special"],
            ["bulk", "large quantities"],
            ["stock", "keep goods available to sell"],
            ["inconvenience", "cause problems or difficulty for someone"],
          ],
          phrases: ["run the business for generations", "lose their character", "around the corner", "buying in bulk", "the cost of living", "within walking distance"],
          idioms: [["around the corner", "very near"]],
          sentences: ["First and most importantly, supermarkets significantly reduce the cost of living.", "The disadvantages should not be dismissed."],
        },
      },
    ],
  },
  {
    id: "t2-advantages-16",
    task: 2,
    type: "advantages",
    topic: "technology",
    title: "Robots caring for the elderly",
    prompt:
      "As populations age, some countries are developing robots to help care for elderly people.\n\nDo the advantages of this development outweigh the disadvantages?",
    plan: {
      thinking: [
        OUTWEIGH,
        "Advantages: fill a shortage of carers, help with lifting/reminders/safety alerts, independence at home. Disadvantages: loneliness, lack of human warmth, privacy and data, cost, errors.",
        "Decide: advantages outweigh if robots support, not replace, human carers.",
      ],
      thesis: "The advantages outweigh the disadvantages when robots take over physical and routine tasks so that human carers have more time for companionship.",
      paragraphs: [
        { role: "Introduction", idea: "Position.", develop: [] },
        { role: "Body 1", idea: "Disadvantages: loneliness, dignity, privacy.", develop: [] },
        { role: "Body 2", idea: "Advantages: carer shortage, safety, independence.", develop: [] },
        { role: "Conclusion", idea: "Weigh.", develop: [] },
      ],
      language: ["an ageing population", "a shortage of carers", "live independently", "routine tasks", "human contact", "dignity", "privacy concerns"],
    },
    samples: [
      {
        approach: "Advantages outweigh, if robots support human carers",
        text: `As the proportion of elderly people grows in many countries, engineers are designing robots that can lift patients, remind them to take medicine and alert doctors in an emergency. Although relying on machines for care raises serious concerns, I believe the advantages outweigh the disadvantages, provided that robots are used to support human carers rather than replace them.

The strongest objection to care robots is that they cannot provide the warmth and understanding that elderly people need. Many older people already suffer from loneliness, and there is a danger that families or care homes might use machines as an excuse to spend less time with them. A robot can be programmed to say kind words, but it cannot genuinely care, and being looked after mainly by machines could feel cold and undignified. There are also concerns about privacy, since robots that monitor people constantly collect sensitive information about their health and daily lives.

However, I believe these risks are outweighed by the benefits. Most importantly, many ageing societies simply do not have enough carers, and the gap is growing as the number of very old people rises. In this situation, the real choice is often not between a robot and a person, but between a robot and no help at all. Robots can take over physically demanding and repetitive tasks, such as lifting patients out of bed, which frequently cause back injuries among care workers, as well as routine reminders and monitoring. This frees human carers to spend more of their limited time talking, listening and providing emotional support. Robots can also help elderly people to stay in their own homes for longer: a device that detects a fall and calls for help immediately could allow someone to live independently who would otherwise have to move into a care home.

In conclusion, although care robots cannot replace human kindness and raise privacy concerns, I believe their advantages are greater, as long as they handle routine tasks and give human carers more time for genuine companionship.`,
        notes: {
          ta: "The writer weighs the two sides explicitly, with a precise condition (support, not replace). The disadvantages are taken seriously, and the advantages are developed with a key insight ('the real choice is often not between a robot and a person, but between a robot and no help at all').",
          cc: "Clear organisation and strong cohesion: 'The strongest objection…', 'However, I believe these risks are outweighed…', 'Most importantly…', 'In this situation…', 'This frees human carers…'. Each sentence builds on the one before.",
          lr: "Precise and sensitive vocabulary: 'alert doctors in an emergency', 'an excuse', 'undignified', 'sensitive information', 'physically demanding and repetitive tasks', 'detects a fall', 'genuine companionship'.",
          gra: "Accurate range: gerund subject ('being looked after mainly by machines could feel…'), 'not between X… but between Y', relative clause with 'who would otherwise have to…', passive and modal structures. Error-free.",
        },
        study: {
          grammar: [
            ["'not between … but between …' to reframe a choice", "the real choice is often not between a robot and a person, but between a robot and no help at all", "A powerful way to change how the reader sees the problem."],
            ["Passive gerund as subject", "being looked after mainly by machines could feel cold and undignified", "'being + past participle' describes something that happens to a person."],
            ["Relative clause separated from its noun", "could allow someone to live independently who would otherwise have to move into a care home", "The relative clause comes later for balance; common in formal writing."],
          ],
          vocab: [
            ["alert", "warn someone quickly"],
            ["undignified", "making someone feel embarrassed or not respected"],
            ["sensitive", "private and needing careful handling"],
            ["repetitive", "done again and again in the same way"],
            ["companionship", "the pleasure of having someone with you"],
          ],
          phrases: ["an excuse", "sensitive information", "physically demanding and repetitive tasks", "take over", "live independently", "genuine companionship"],
          sentences: ["In this situation, the real choice is often not between a robot and a person, but between a robot and no help at all.", "This frees human carers to spend more of their limited time talking, listening and providing emotional support."],
        },
      },
      {
        approach: "Disadvantages outweigh: care is human",
        text: `With populations ageing rapidly, some governments and companies see robots as a solution to the growing demand for elderly care. While these machines may offer practical help, I believe that the disadvantages of relying on robots to care for older people outweigh the advantages.

Supporters of care robots highlight several benefits. Robots do not get tired, can work twenty-four hours a day and can perform tasks such as lifting, cleaning and monitoring vital signs with great consistency. In countries facing a severe shortage of care workers, they could reduce pressure on overworked staff and lower the cost of care. Some robots can also hold simple conversations or play games, which may provide a degree of stimulation for people who live alone.

However, I believe these advantages are outweighed by the human costs. Care is not only a set of physical tasks but a relationship. For many elderly people, especially those living alone or with dementia, the daily visit of a carer may be their only human contact, and the conversation, touch and recognition it involves are essential to their wellbeing. Replacing even part of this contact with machines risks making old age lonelier and treating older people as problems to be managed rather than individuals to be respected. There is also a practical danger. Robots can misunderstand situations that a human would immediately recognise, such as signs of confusion, sadness or a sudden illness, and a technical fault could leave a vulnerable person without help. Finally, the money spent on developing and maintaining expensive robots might be better used to improve the pay and training of human carers, making the profession more attractive and addressing the shortage at its root.

In conclusion, although care robots can perform routine tasks tirelessly and ease staff shortages, I believe their disadvantages are greater, because elderly care depends on human relationships that machines cannot provide.`,
        notes: {
          ta: "The advantages are presented fairly, and the writer develops three disadvantages in depth, including an alternative solution. The position is clear and consistent, and the conclusion explicitly weighs both sides.",
          cc: "Logical progression with a strong central idea ('Care is not only a set of physical tasks but a relationship') that controls Body 2. Points are signalled clearly ('There is also a practical danger', 'Finally').",
          lr: "Precise, academic vocabulary: 'vital signs', 'consistency', 'overworked staff', 'a degree of stimulation', 'dementia', 'wellbeing', 'vulnerable', 'addressing the shortage at its root', 'tirelessly'.",
          gra: "Accurate range: 'not only… but…', gerund subject ('Replacing even part of this contact… risks making…'), infinitive phrases ('problems to be managed rather than individuals to be respected'), participle clause ('making the profession more attractive'). Error-free.",
        },
        study: {
          grammar: [
            ["Passive infinitives in contrast", "treating older people as problems to be managed rather than individuals to be respected", "'to be + past participle' shows how someone should be treated."],
            ["'risk' + -ing", "Replacing even part of this contact with machines risks making old age lonelier", "'risk doing' = might cause a bad result."],
            ["'not only … but …' to define a concept", "Care is not only a set of physical tasks but a relationship.", "A short, clear sentence that becomes the heart of the argument."],
          ],
          vocab: [
            ["consistency", "doing something the same way every time"],
            ["stimulation", "activity that keeps the mind active"],
            ["dementia", "an illness that affects memory and thinking"],
            ["vulnerable", "easily hurt or harmed"],
            ["tirelessly", "without getting tired"],
          ],
          phrases: ["vital signs", "overworked staff", "a degree of stimulation", "human contact", "at its root", "ease staff shortages"],
          idioms: [["at its root", "at the basic cause of the problem"]],
          sentences: ["Care is not only a set of physical tasks but a relationship.", "Replacing even part of this contact with machines risks making old age lonelier and treating older people as problems to be managed rather than individuals to be respected."],
        },
      },
    ],
  },
  {
    id: "t2-advantages-17",
    task: 2,
    type: "advantages",
    topic: "environment",
    title: "Genetically modified crops",
    prompt:
      "Some scientists believe that genetically modified (GM) crops are the answer to feeding the world's growing population.\n\nDo the advantages of growing GM crops outweigh the disadvantages?",
    plan: {
      thinking: [
        OUTWEIGH,
        "Advantages: higher yields, drought/pest resistance, fewer pesticides, added nutrients. Disadvantages: unknown long-term effects on ecosystems, corporate control of seeds, reduced diversity, public distrust.",
        "Decide; avoid exaggerated health claims. Food waste and distribution matter too.",
      ],
      thesis: "The advantages outweigh the disadvantages, provided GM crops are carefully tested and farmers are protected from corporate control.",
      paragraphs: [
        { role: "Introduction", idea: "Position.", develop: [] },
        { role: "Body 1", idea: "Disadvantages: environment, seeds owned by companies.", develop: [] },
        { role: "Body 2", idea: "Advantages: yields, climate resistance, nutrition.", develop: [] },
        { role: "Conclusion", idea: "Weigh.", develop: [] },
      ],
      language: ["crop yields", "drought-resistant", "pests", "pesticides", "biodiversity", "food security", "regulation"],
    },
    samples: [
      {
        approach: "Advantages outweigh with strict regulation",
        text: `With the world's population expected to keep growing and climate change threatening harvests, some scientists argue that genetically modified crops are essential for food security. Although these crops raise legitimate environmental and economic concerns, I believe their advantages outweigh their disadvantages, provided they are strictly tested and fairly regulated.

Critics of GM crops raise two main concerns. The first is environmental. Because these plants are relatively new, their long-term effects on ecosystems are not fully understood, and there is a risk that modified genes could spread to wild plants or that crops designed to resist pests could harm other insects. The second concern is economic. GM seeds are often developed and patented by a small number of large companies, and farmers in poorer countries may become dependent on buying expensive seeds every season, giving these corporations considerable power over the world's food supply.

However, I believe these problems can be addressed, while the benefits are too significant to ignore. Farmers in many regions face increasingly frequent droughts, floods and new pests as the climate changes, and crops that have been modified to tolerate dry conditions or resist disease could prevent harvests from failing and protect the incomes of millions of families. Some GM crops also require fewer chemical pesticides, which reduces pollution and protects farmers' health. In addition, crops can be modified to contain extra nutrients, such as varieties of rice enriched with vitamin A, which could reduce malnutrition among children whose diets depend heavily on a single staple food. The risks, meanwhile, are not reasons to reject the technology entirely but reasons to manage it carefully: independent long-term testing, clear labelling and public research programmes that provide seeds to small farmers at low cost would reduce both the environmental and the economic dangers.

In conclusion, although GM crops carry environmental uncertainties and the risk of corporate control, I believe their potential to protect harvests and improve nutrition makes them worthwhile, as long as they are carefully regulated.`,
        notes: {
          ta: "The writer explains both environmental and economic disadvantages fairly, then weighs them against significant advantages, showing how the risks can be managed. The position and its condition are clear and consistent from start to finish.",
          cc: "Clear organisation: 'The first is… The second concern is…' in Body 1; Body 2 opens with a weighing sentence and develops benefits before returning to the risks ('The risks, meanwhile, are not reasons to… but reasons to…'). Highly cohesive.",
          lr: "Precise, scientific vocabulary used naturally: 'food security', 'ecosystems', 'patented', 'tolerate dry conditions', 'chemical pesticides', 'enriched with vitamin A', 'malnutrition', 'staple food', 'clear labelling'.",
          gra: "Accurate range: 'With + noun + -ing' opening, passive structures ('are not fully understood', 'have been modified'), relative clauses with 'whose', and a colon introducing a list of solutions. Error-free.",
        },
        study: {
          grammar: [
            ["'With' + noun + -ing to set the context", "With the world's population expected to keep growing and climate change threatening harvests", "A compact way to give background at the start of an essay."],
            ["'not reasons to … but reasons to …'", "The risks, meanwhile, are not reasons to reject the technology entirely but reasons to manage it carefully", "Turns a disadvantage into a call for careful action."],
            ["Relative clause with 'whose'", "children whose diets depend heavily on a single staple food", "'whose' = belonging to whom."],
          ],
          vocab: [
            ["patented", "legally protected so others cannot copy it"],
            ["tolerate", "survive in difficult conditions"],
            ["enriched", "with something good added"],
            ["malnutrition", "poor health from not eating enough healthy food"],
            ["staple", "a basic food that people eat regularly"],
          ],
          phrases: ["food security", "too significant to ignore", "tolerate dry conditions", "chemical pesticides", "a single staple food", "clear labelling"],
          sentences: ["However, I believe these problems can be addressed, while the benefits are too significant to ignore.", "The risks, meanwhile, are not reasons to reject the technology entirely but reasons to manage it carefully"],
        },
      },
      {
        approach: "Disadvantages outweigh: hunger is about distribution",
        text: `Genetically modified crops are often promoted as the solution to world hunger, since they can be engineered to grow faster or survive harsh conditions. However, I believe that the disadvantages of relying on GM crops outweigh their advantages, largely because hunger is caused less by a lack of food than by poverty and waste.

There are certainly arguments in favour of GM technology. Modified crops can produce higher yields on the same amount of land, resist insects without heavy spraying and survive droughts that would destroy ordinary varieties. In theory, these qualities could help farmers in regions where the climate is becoming less predictable and reduce the need to clear forests for new farmland.

Nevertheless, I believe the disadvantages are more serious. First, the claim that GM crops are needed to feed the world misunderstands the problem. The world already produces enough food to feed everyone, yet a large share is wasted in fields, warehouses, shops and homes, while people go hungry because they cannot afford to buy food or lack the roads and storage to bring it to market. Focusing on new technology risks diverting attention and investment from these more fundamental causes. Second, GM agriculture often depends on large-scale farming of a single crop, which reduces biodiversity and makes harvests more vulnerable if a new disease appears. Third, the technology is largely controlled by a few multinational companies that hold patents on their seeds. Small farmers who adopt these seeds may have to buy new ones every year, along with the specific chemicals designed for them, which can leave them in debt and less independent than before. Finally, because the long-term ecological effects of GM crops are still uncertain, widespread planting involves risks that may be impossible to reverse.

In conclusion, although GM crops can increase yields and resist harsh conditions, I believe their disadvantages are greater, since they do little to address the real causes of hunger and create economic and environmental risks.`,
        notes: {
          ta: "The advantages are presented fairly, and four distinct disadvantages are developed, beginning with a strong argument that challenges the premise of the question (hunger is about distribution). The position is clear and fully supported.",
          cc: "Very clear organisation ('First… Second… Third… Finally…'), and each point includes explanation and consequence. The first point is longest because it is the most important, which shows good judgement in structuring the argument.",
          lr: "Precise, topic-specific vocabulary: 'engineered', 'harsh conditions', 'heavy spraying', 'clear forests', 'diverting attention', 'biodiversity', 'multinational companies', 'impossible to reverse'.",
          gra: "Accurate range: 'less by… than by…', gerund subject ('Focusing on new technology risks diverting…'), relative clauses, reduced relative clause ('the specific chemicals designed for them'), and modal passive. Error-free.",
        },
        study: {
          grammar: [
            ["'less by … than by …' comparison", "hunger is caused less by a lack of food than by poverty and waste", "A precise way to say which cause is more important."],
            ["'yet' to show contrast within a sentence", "The world already produces enough food to feed everyone, yet a large share is wasted", "Formal and concise way to show a surprising contrast."],
            ["Gerund subject + 'risks' + -ing", "Focusing on new technology risks diverting attention and investment from these more fundamental causes", "Shows a possible negative result of a policy."],
          ],
          vocab: [
            ["engineered", "changed using science"],
            ["harsh", "severe and difficult"],
            ["diverting", "moving to a different place or purpose"],
            ["biodiversity", "the variety of plants and animals in an area"],
            ["multinational", "operating in many countries"],
          ],
          phrases: ["harsh conditions", "heavy spraying", "clear forests", "bring it to market", "diverting attention", "impossible to reverse"],
          sentences: ["First, the claim that GM crops are needed to feed the world misunderstands the problem.", "The world already produces enough food to feed everyone, yet a large share is wasted in fields, warehouses, shops and homes"],
        },
      },
    ],
  },
  {
    id: "t2-advantages-18",
    task: 2,
    type: "advantages",
    topic: "cities",
    title: "Bike-sharing schemes",
    prompt:
      "Many cities have introduced bike-sharing schemes, where people can rent a bicycle for short journeys using a phone app.\n\nDo the advantages of these schemes outweigh the disadvantages?",
    plan: {
      thinking: [
        OUTWEIGH,
        "Advantages: cheap, healthy, low-emission short trips; connect to public transport; less traffic. Disadvantages: bikes left blocking pavements, vandalism, safety without bike lanes, cost to the city.",
        "Decide; a good argument links success to bike lanes and parking rules.",
      ],
      thesis: "The advantages outweigh the disadvantages, especially when cities provide safe cycle lanes and clear parking rules.",
      paragraphs: [
        { role: "Introduction", idea: "Position.", develop: [] },
        { role: "Body 1", idea: "Disadvantages: clutter, damage, safety.", develop: [] },
        { role: "Body 2", idea: "Advantages: health, environment, first/last mile.", develop: [] },
        { role: "Conclusion", idea: "Weigh.", develop: [] },
      ],
      language: ["short journeys", "cycle lanes", "emissions", "the last mile", "block pavements", "vandalism", "an active lifestyle"],
    },
    samples: [
      {
        approach: "Advantages outweigh with good infrastructure",
        text: `Over the past decade, bike-sharing schemes have appeared in cities around the world, allowing people to unlock a bicycle with their phone and leave it at their destination. Although these schemes have caused some problems, I believe their advantages clearly outweigh their disadvantages, particularly when cities support them with safe cycle lanes and sensible parking rules.

The disadvantages are visible on many streets. In some cities, shared bikes have been left lying across pavements, blocking the way for pedestrians, wheelchair users and parents with pushchairs. Others have been vandalised or thrown into rivers, wasting resources. There are also safety concerns, since many users are inexperienced cyclists who may ride in heavy traffic without helmets, and roads in many cities were designed for cars rather than bicycles.

However, I believe the benefits are more significant. Bike-sharing makes cycling available to people who do not own a bicycle or have nowhere to store one, and it is especially useful for short trips of a few kilometres, which are often made by car or taxi even though they can be cycled in a similar time. Every journey that switches from a car to a bike reduces traffic, noise and emissions, and gives the rider valuable exercise as part of their daily routine. Shared bikes also solve what transport planners call the 'last mile' problem: many people avoid public transport because the nearest station is a long walk from their home or office, but a bike can cover that distance in a few minutes, making trains and buses a realistic option for far more people. The problems, meanwhile, are largely solvable. Cities that have introduced designated parking zones, fines for careless parking and protected cycle lanes have seen both fewer complaints and more cyclists.

In conclusion, although bike-sharing schemes can clutter pavements and raise safety concerns, I believe their benefits for health, traffic and the environment are greater, especially where cities provide the right infrastructure and rules.`,
        notes: {
          ta: "The question is answered with a clear judgement, and both sides are fully developed. The 'last mile' argument is a sophisticated, well-explained advantage, and the writer shows that the disadvantages are largely solvable, which justifies the weighing.",
          cc: "Clear structure with logical sequencing; 'The problems, meanwhile, are largely solvable' links the advantages back to the disadvantages effectively. Cohesive devices are varied and unobtrusive.",
          lr: "Precise and natural: 'unlock a bicycle', 'blocking the way', 'pushchairs', 'vandalised', 'inexperienced cyclists', 'the last mile problem', 'designated parking zones', 'protected cycle lanes', 'clutter pavements'.",
          gra: "Accurate range: present perfect passive ('have been left lying', 'have been vandalised'), participle clauses ('blocking the way…', 'making trains and buses a realistic option…'), 'what transport planners call…'. Error-free.",
        },
        study: {
          grammar: [
            ["Nominal relative clause 'what … call'", "Shared bikes also solve what transport planners call the 'last mile' problem", "Introduces a technical term politely and clearly."],
            ["Present perfect passive + -ing", "shared bikes have been left lying across pavements", "Describes the result of careless actions without blaming one person."],
            ["Participle clause of result", "a bike can cover that distance in a few minutes, making trains and buses a realistic option for far more people", "Shows the wider effect of a small change."],
          ],
          vocab: [
            ["pedestrians", "people walking in the street"],
            ["vandalised", "damaged on purpose"],
            ["inexperienced", "without much experience"],
            ["designated", "chosen for a particular purpose"],
            ["clutter", "fill a place in an untidy way"],
          ],
          phrases: ["blocking the way", "inexperienced cyclists", "in heavy traffic", "part of their daily routine", "designated parking zones", "protected cycle lanes"],
          sentences: ["Every journey that switches from a car to a bike reduces traffic, noise and emissions, and gives the rider valuable exercise as part of their daily routine.", "The problems, meanwhile, are largely solvable."],
        },
      },
      {
        approach: "Disadvantages outweigh where cities are not ready",
        text: `Bike-sharing schemes, in which bicycles can be hired through a smartphone app and left almost anywhere, have been introduced in many cities as a green alternative to cars. While the idea is attractive, I believe that in many cities, particularly those without proper cycling infrastructure, the disadvantages currently outweigh the advantages.

The advantages are easy to appreciate. Shared bikes offer a cheap and flexible way to make short journeys, and every trip made by bicycle rather than by car produces no exhaust fumes and adds no traffic. Cycling is also good for physical and mental health, and the schemes give tourists and residents a convenient way to explore a city. In theory, they could change the way people move around urban areas.

In practice, however, the results have often been disappointing. In several cities, companies flooded the streets with tens of thousands of bikes in a short time, far more than people needed, and many were soon abandoned, broken or piled up on pavements and in parks. Clearing them cost local authorities considerable time and money, and the waste of metal and batteries undermined the environmental argument for the schemes. Furthermore, many shared-bike trips do not actually replace car journeys; research in some cities suggests they more often replace walking or public transport, which reduces the environmental benefit. The greatest concern, however, is safety. In cities where cyclists must share busy roads with buses and lorries, encouraging inexperienced riders onto the streets without helmets or training can lead to serious accidents. Until roads are redesigned with separated cycle lanes, it may be more responsible to invest in safer infrastructure first and introduce bike-sharing afterwards.

In conclusion, although bike-sharing schemes offer a healthy and low-emission way to travel, I believe that in cities without safe cycle lanes and proper regulation, their disadvantages are currently greater.`,
        notes: {
          ta: "The writer takes a clear, carefully limited position ('in cities without proper cycling infrastructure'), presents the advantages fairly, and develops several disadvantages with specific reasons. The conclusion restates the limited position precisely.",
          cc: "Effective contrast between 'In theory…' at the end of Body 1 and 'In practice, however…' at the start of Body 2. Points are ordered to build towards 'The greatest concern, however, is safety', followed by a practical recommendation.",
          lr: "Varied, precise vocabulary: 'exhaust fumes', 'flooded the streets', 'abandoned', 'piled up', 'local authorities', 'undermined the environmental argument', 'separated cycle lanes'.",
          gra: "Accurate range: relative clause with 'in which', 'far more than people needed', passive, gerund subject ('encouraging inexperienced riders… can lead to…'), and 'Until' clause. Error-free.",
        },
        study: {
          grammar: [
            ["'In theory … In practice, however, …'", "In theory, they could change the way people move around urban areas. In practice, however, the results have often been disappointing.", "A classic contrast between expectations and reality."],
            ["Gerund phrase as subject", "encouraging inexperienced riders onto the streets without helmets or training can lead to serious accidents", "Lets you judge an action as a whole."],
            ["'Until' clause with a recommendation", "Until roads are redesigned with separated cycle lanes, it may be more responsible to invest in safer infrastructure first", "Shows that your opinion depends on a future change."],
          ],
          vocab: [
            ["fumes", "harmful gas from cars or factories"],
            ["flooded", "filled with too many of something"],
            ["abandoned", "left behind and not used"],
            ["undermined", "made weaker"],
            ["authorities", "organisations that control an area, e.g. a city council"],
          ],
          phrases: ["exhaust fumes", "flooded the streets", "piled up", "local authorities", "undermined the environmental argument", "separated cycle lanes"],
          sentences: ["In practice, however, the results have often been disappointing.", "The greatest concern, however, is safety."],
        },
      },
    ],
  },
];
