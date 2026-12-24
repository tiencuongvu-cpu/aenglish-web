/** C1 Unit 2, "Megacities". Original material, written to the CEFR. All data and research described are invented. */
import type { CourseUnit } from "../types";

export const C1_02: CourseUnit = {
  level: "C1",
  no: 2,
  code: "C1-02",
  title: "Megacities",
  theme: "Urbanisation",
  topic: "places",
  ielts: "C1 Advanced Writing: essay and proposal; C1 Advanced Speaking: long turn and collaborative task",
  goals: [
    "read a long report on urban growth and follow its line of argument",
    "use nominalisation to write in a compact, academic style (the expansion of, a sharp rise in)",
    "take detailed notes on a lecture about infrastructure in a delta city",
    "stress compound nouns (TRAFFIC jam) and noun phrases (public TRANSPORT) correctly",
    "compare pictures of changing cities, and discuss with a partner the most serious problems of very large cities (C1 Advanced Speaking)",
    "write a C1 Advanced essay on where governments should invest in big cities and a proposal for improving a run-down area",
  ],

  warmup: {
    intro: "Work in pairs. Think about Hà Nội, Hồ Chí Minh City or another very large city you know.",
    questions: [
      "What is the first word that comes to mind when you think of a city of ten million people?",
      "Which has changed more in your city in the last ten years: the buildings, the transport or the people?",
      "Would you rather live in the centre of a megacity or in a small town an hour away? Why?",
    ],
  },

  reading: {
    title: "Growing up, growing out: the arithmetic of megacities",
    lead: "Cities of more than ten million people are no longer unusual. This report asks why the systems that keep them working so often fall behind, and what planners can do about it.",
    paras: [
      "Fifty years ago, the term \"megacity\" was rarely used, because very few places deserved it. Today, an urban area of more than ten million people no longer seems remarkable. The number of such cities has risen steadily, and the majority of the newest ones are in Asia and Africa rather than in Europe or North America. For urban planners, however, the most important question is not how large these cities are, but how quickly they have grown, and whether the systems that keep them working can grow at the same speed.",
      "The rapid expansion of these cities has been driven less by births than by migration. Young people leave the countryside in search of better-paid work, and many of them stay. The arrival of several million newcomers within a single generation places enormous pressure on housing, transport and water supply. It also changes the age structure of a city: in many fast-growing megacities, the proportion of residents in their twenties and thirties is considerably higher than in the country as a whole.",
      "The central difficulty is one of timing. Infrastructure is slow and expensive to build, whereas population growth is fast and difficult to predict. The construction of a metro line can take more than a decade from the first plans to the opening day, and by the time of its completion, the population it was designed to serve may have doubled. In the meantime, residents make their own arrangements. In Hà Nội and Hồ Chí Minh City, the motorbike became the obvious solution: cheap, flexible and able to squeeze through streets that were never designed for cars. The result, as anyone who has crossed a major road at rush hour knows, is a transport system that works remarkably well for individuals and rather badly for the city as a whole.",
      "Housing tells a similar story. The scarcity of affordable land near city centres pushes newcomers either into overcrowded rented rooms or out to the edges of the city, where land is cheaper but services are poor. In some megacities, a large share of residents live in informal settlements built without planning permission, often without reliable electricity, drainage or clean water. The provision of these services after the houses have been built is far more costly than it would have been if planning had come first. Once a neighbourhood has grown up in this way, even widening a lane for a fire engine or laying a sewage pipe beneath it means negotiating with hundreds of households.",
      "For cities built on river deltas, which include many of the fastest-growing megacities in Asia, there is an additional threat. Much of the land lies only slightly above sea level, and in several cities it is slowly sinking. This subsidence is caused partly by the weight of new buildings and partly by the extraction of groundwater, which local industries and households pump from beneath the city when the piped supply is unreliable. The combination of sinking land, heavier rainfall and higher tides means that streets which flooded once a year a generation ago may now flood several times a month.",
      "It would be a mistake, however, to treat megacities only as a list of problems. The concentration of people and businesses in one place also brings considerable advantages. Workers in large cities tend to be more productive, partly because companies can find staff with specialised skills and partly because ideas spread quickly when people work close together. High density also makes public transport viable in a way that it rarely is in scattered suburbs, and a resident of a crowded apartment block usually uses less energy for heating, cooling and travel than someone living in a large detached house.",
      "Faced with these pressures, some governments have tried to slow the growth of their largest cities by encouraging the development of satellite towns. The results have been mixed. Where jobs, schools and hospitals have moved along with housing, satellite towns have flourished. Where only housing has been built, they have tended to become dormitory towns, from which residents still travel long distances into the old centre every day, adding to the very congestion that the policy was meant to reduce. A successful satellite town, in other words, depends less on building apartments than on moving part of an economy.",
      "What, then, do planners most need? Many of them give the same answer: better data. Decisions about where to build a bridge, a school or a drainage channel depend on accurate estimates of how many people live in each district and how that number is changing. In fast-growing cities, official figures are often out of date before they are published. The collection of reliable, up-to-date information, from satellite images, anonymous mobile phone data and community surveys, may not sound as exciting as a new metro line, but without it, even the best-funded projects risk solving yesterday's problems.",
    ],
    words: 0,
    tasks: [
      {
        kind: "match",
        title: "C1 Advanced Reading Part 8: Multiple matching",
        instruction: "For questions 1–8, choose from the paragraphs (A–H). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        items: [
          {
            q: "In which paragraph does the writer note where most of the newest very large cities are located?",
            answer: 0,
          },
          {
            q: "identify the main cause of rapid urban growth?",
            answer: 1,
          },
          {
            q: "explain why new transport may be inadequate by the time it is finished?",
            answer: 2,
          },
          {
            q: "mention people living in homes built without official approval?",
            answer: 3,
          },
          {
            q: "describe a threat that affects cities on low-lying land?",
            answer: 4,
          },
          {
            q: "argue that large cities also bring economic benefits?",
            answer: 5,
          },
          {
            q: "explain why some attempts to reduce the growth of a city have failed?",
            answer: 6,
          },
          {
            q: "say what planners believe they need most?",
            answer: 7,
          },
        ],
      },
      {
        kind: "headings",
        title: "Reading skills: Matching headings",
        instruction: "The text has eight paragraphs, A–H. Choose the correct heading for paragraphs B, C, E and G from the list of headings. There are more headings than paragraphs.",
        headings: [
          "A city that grew too slowly",
          "Sinking land and rising water",
          "Who the newcomers are and why they come",
          "The benefits of crowding together",
          "Building too late for the people already there",
          "New towns that only partly succeeded",
          "The high cost of tall buildings",
        ],
        items: [
          { para: "Paragraph B", answer: 2 },
          { para: "Paragraph C", answer: 4 },
          { para: "Paragraph E", answer: 1 },
          { para: "Paragraph G", answer: 5 },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "The arrival of millions of young migrants changes the [[age structure]] of a city.",
          "In Vietnam's largest cities, the [[motorbike]] became residents' answer to slow-moving infrastructure.",
          "In delta cities, the land is sinking partly because of the extraction of [[groundwater]].",
          "Satellite towns that offer housing but few jobs often become [[dormitory towns]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["migration", "noun", "the movement of people from one place to another to live or work", "Seasonal migration leaves many villages almost empty in the dry months."],
      ["infrastructure", "noun", "the basic systems a city or country needs, such as roads, water and power", "The new airport will need better road infrastructure around it."],
      ["completion", "noun", "the point at which something is finished", "The bridge is due for completion next spring."],
      ["squeeze", "verb", "move or fit into a small space with difficulty", "We managed to squeeze six people into the lift."],
      ["scarcity", "noun", "a situation in which there is not enough of something", "The scarcity of parking spaces makes driving to work very stressful."],
      ["informal settlement", "noun", "an area of homes built without official permission or planning", "Many informal settlements have no proper roads or street lights."],
      ["drainage", "noun", "the system of pipes and channels that carries away water", "Poor drainage means that the car park floods after every storm."],
      ["subsidence", "noun", "the slow sinking of land or buildings", "Cracks in the walls were caused by subsidence."],
      ["extraction", "noun", "the process of taking something out, especially from the ground", "The extraction of sand from the river has damaged the banks."],
      ["concentration", "noun", "a large number of people or things in one place", "There is a high concentration of universities in this district."],
      ["viable", "adj", "able to work successfully, especially financially", "A bus route is only viable if enough people use it."],
      ["flourish", "verb", "grow and develop successfully", "Small cafés have flourished since the street became pedestrian-only."],
      ["congestion", "noun", "a situation in which roads are too full of traffic", "Congestion is worst on Friday evenings before a holiday."],
      ["density", "noun", "the number of people or buildings in a given area", "The old quarter has one of the highest population densities in the city."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "Without investment in [[infrastructure]], the new industrial park will not attract any companies.",
          "After a few years of support, the small craft businesses in the village began to [[flourish]].",
          "The [[scarcity]] of clean water is a serious problem in the dry season.",
          "Engineers say the [[completion]] of the ring road has been delayed until 2028.",
          "Building a metro is only [[viable]] in areas with a high population density.",
          "Heavy rain and poor [[drainage]] turned the main street into a river.",
        ],
      },
    ],
  },

  grammar: {
    title: "Nominalisation for academic style",
    notice: "Find these noun phrases in the text. What verb or adjective is hidden inside each one? The rapid expansion of these cities / The arrival of several million newcomers / The construction of a metro line / The scarcity of affordable land / the extraction of groundwater",
    rules: [
      ["verb → noun + of", "the extraction of groundwater", "Turn an action into a thing: extract → extraction, arrive → arrival, construct → construction, grow → growth."],
      ["adjective → noun + of", "The scarcity of affordable land near city centres", "Turn a quality into a thing: scarce → scarcity, dense → density, reliable → reliability."],
      ["a whole clause as the subject", "The rapid expansion of these cities has been driven less by births than by migration.", "\"These cities expanded rapidly\" becomes one noun phrase, so the sentence can say something new about it. The adverb (rapidly) becomes an adjective (rapid)."],
      ["noun phrase as the subject of a new verb", "the absence of street lighting means that few people walk there after dark", "\"There are no street lights, so few people walk there\" becomes one noun phrase (the absence of street lighting) that can be the subject of a new verb (means). Reports and proposals use this a lot."],
    ],
    signals: {
      head: ["Noun", "Preposition that follows"],
      rows: [
        ["a rise / an increase / a fall / a decline", "in + the thing (a rise in population); of + the amount (a rise of 2 million)"],
        ["pressure / a strain / an impact", "on (pressure on housing)"],
        ["a shortage / a lack / the provision", "of (a shortage of land)"],
        ["a reduction / a growth", "in (a reduction in the number of new arrivals)"],
      ],
    },
    trap: [
      { wrong: "The develop of the city was very fast.", right: "The development of the city was very rapid.", why: "develop is a verb. The noun needs the suffix -ment. Check the noun form in a dictionary before you use it." },
      { wrong: "There was an increase of population in Eastbay.", right: "There was an increase in the population of Eastbay.", why: "increase / rise / fall + in + the thing that changes; + of + the amount (an increase of 1.2 million)." },
      { wrong: "The growth of the city, it caused more traffic.", right: "The growth of the city caused more traffic.", why: "A nominalised subject is already the subject. Do not repeat it with it or they, as you might in Vietnamese." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct noun or preposition",
        instruction: "Choose the best answer.",
        items: [
          { q: "The ___ of the new bridge took four years.", options: ["construct", "construction", "constructive"], answer: 1 },
          { q: "There has been a sharp rise ___ the number of people using the metro.", options: ["of", "in", "on"], answer: 1 },
          { q: "The flood caused serious damage, and the ___ of the old houses has been slow.", options: ["repair", "repairing of", "repaired"], answer: 0 },
          { q: "Population growth has put enormous pressure ___ schools in the area.", options: ["on", "to", "for"], answer: 0 },
          { q: "The city's population reached a ___ of 7.2 million in 2010.", options: ["high", "peak", "top"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the noun form",
        instruction: "Complete each sentence with the noun form of the word in brackets.",
        items: [
          "The (arrive) [[arrival]] of the new metro line has changed the whole district.",
          "Planners are worried about the (reliable) [[reliability]] of the water supply.",
          "The (expand) [[expansion]] of the airport will create thousands of jobs.",
          "High population (dense) [[density]] makes public transport cheaper to run.",
          "The (provide) [[provision]] of clean water is the city's first priority.",
        ],
      },
      {
        kind: "open",
        title: "C. Make it more academic",
        instruction: "Rewrite each sentence. Start with the words given and use a noun instead of the main verb or adjective.",
        items: [
          { q: "The city grew rapidly, so the roads became congested. (The rapid …)", answer: "The rapid growth of the city led to congestion on the roads." },
          { q: "Land is scarce, so housing is expensive. (The scarcity …)", answer: "The scarcity of land makes housing expensive." },
          { q: "Lakeside's population fell slightly after 2010. (There was …)", answer: "There was a slight fall in Lakeside's population after 2010." },
          { q: "When they built the ring road, traffic in the centre decreased. (The construction …)", answer: "The construction of the ring road led to a decrease in traffic in the centre." },
        ],
      },
    ],
  },

  listening: {
    title: "Lecture: keeping a delta city dry",
    context: "You will hear part of a lecture on urban planning. A visiting lecturer talks about drainage in a fast-growing city built on a river delta. A student asks a question near the end.",
    speakers: {
      Lecturer: "female, Vietnamese accent, urban engineer and visiting lecturer, clear and lively",
      Student: "male, British, undergraduate student, polite",
    },
    script: [
      ["Lecturer", "Good afternoon, everyone. Last week we looked at megacities from the point of view of housing. Today I want to focus on something less visible but just as important: water, and in particular drainage. I'll use the example of the delta city where I've been working for the past eight years. I won't name it, but you'll recognise the pattern from many cities in the region."],
      ["Lecturer", "Let me start with a little history. The city's main drainage network was planned in the nineteen-eighties for a population of around two million. Today, more than eight million people live there. So the first problem is simple arithmetic: the pipes and channels are carrying water from four times as many roofs, roads and car parks as they were designed for."],
      ["Lecturer", "The second problem is what's happened to the ground itself. Most of you will know the word subsidence. In our city, the main cause is groundwater extraction. When the piped supply is unreliable, factories and households drill their own wells, and as the water is pumped out, the soil above it compresses. In some districts, we've measured the land sinking by up to three centimetres a year. That doesn't sound like much, but over twenty years it's sixty centimetres, and that's the difference between a dry street and a flooded one."],
      ["Lecturer", "So what's being done? For a long time, the standard response was to build bigger concrete channels to carry the water away faster. The trouble is that faster water simply moves the flood downstream, to somebody else's neighbourhood. The approach we've been testing instead is what's sometimes called a sponge park. The idea is to create green spaces, often on unused land beside rivers, that soak up rainwater during storms and then release it slowly afterwards."],
      ["Lecturer", "Our first pilot park opened four years ago. It covers about twelve hectares, and during the heavy rain last September it held back enough water to keep three neighbouring streets dry. Just as importantly, it cost roughly a third of what an equivalent concrete channel would have cost, and local residents now use it for exercise in the mornings."],
      ["Lecturer", "Now, I don't want to give you the impression that it's a perfect solution. The biggest obstacle is land. In a crowded city, every empty plot is wanted for housing or commercial development, and persuading the authorities to leave land green is a constant battle. Maintenance is the other issue. A sponge park that's full of rubbish doesn't absorb very much water."],
      ["Lecturer", "Finally, a word about data, which links back to last week. We can't plan drainage if we don't know where the water goes. So we've recruited around two hundred volunteers, many of them secondary school students, who report flooding on their street through a simple phone app. Within a year, their reports had given us a more detailed flood map than the official one."],
      ["Student", "Sorry, can I ask a question? How do you check that the volunteers' reports are accurate?"],
      ["Lecturer", "Good question. Each report has to include a photo, and we compare reports from the same street. If three people report flooding at the same time, we can be fairly confident it's real."],
      ["Lecturer", "Right. For next week, please read the chapter on transport, and think about how the same problem, infrastructure arriving later than the people who need it, shows up there too."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "C1 Advanced Listening Part 3: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          { q: "What is the main topic of the lecture?", options: ["housing in delta cities", "drainage in a fast-growing city", "the history of concrete channels", "the cost of flood insurance"], answer: 1 },
          { q: "What is the main problem with bigger concrete channels, according to the lecturer?", options: ["They move the flood problem to other areas.", "They are too expensive to maintain.", "They take too long to build.", "They damage the river's wildlife."], answer: 0 },
          { q: "What does the lecturer see as the biggest obstacle to sponge parks?", options: ["the cost of maintenance", "opposition from local residents", "finding enough land", "a lack of trained engineers"], answer: 2 },
          { q: "How are the volunteers' reports checked?", options: ["by visiting each street in person", "by asking for a photo and comparing several reports", "by comparing them with the official flood map", "by checking rainfall records for the same day"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "C1 Advanced Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "The drainage network was planned in the 1980s for about [[two million|2 million]] people.",
          "The main cause of subsidence is groundwater [[extraction]].",
          "In some districts, the land is sinking by up to [[three centimetres|3 centimetres|3 cm]] a year.",
          "The first pilot park covers about [[twelve hectares|12 hectares]].",
          "A sponge park costs roughly a [[third]] of an equivalent concrete channel.",
          "Many of the 200 volunteers are [[secondary school]] students.",
        ],
      },
    ],
  },

  pron: {
    title: "Stress in compound nouns",
    explain: [
      "In most compound nouns (noun + noun), the main stress falls on the FIRST part: TRAFfic jam, RUSH hour, CAR park, WAter supply, DRAINage channel.",
      "In an adjective + noun phrase, the main stress usually falls on the noun, the SECOND part: public TRANSport, green SPACes, high DENsity. Some fixed place phrases also stress the second part: city CENtre.",
      "Getting this right matters: a GREENhouse is a building for plants, but a green HOUSE is a house painted green.",
    ],
    drill: [
      "We got stuck in a TRAFfic jam at RUSH hour.",
      "The WAter supply is unreliable in the dry season.",
      "The CAR park floods after every storm.",
      "We need more public TRANSport and more green SPACes.",
      "There's a new DRAINage channel near the city CENtre.",
      "Many residents still use GROUNDwater.",
      "The SPONGE park opened four years ago.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Which part is stressed?",
        instruction: "Say each phrase aloud. Choose the part that carries the main stress.",
        items: [
          { q: "rush hour", options: ["rush", "hour"], answer: 0 },
          { q: "public transport", options: ["public", "transport"], answer: 1 },
          { q: "water supply", options: ["water", "supply"], answer: 0 },
          { q: "green spaces", options: ["green", "spaces"], answer: 1 },
          { q: "car park", options: ["car", "park"], answer: 0 },
          { q: "city centre", options: ["city", "centre"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    exam: "C1 Advanced",
    part1: [
      "Do you live in a big city or a small town?",
      "What do you like most about the place where you live?",
      "How do most people in your city get to work or school?",
      "Has your city become more crowded in recent years? In what way?",
    ],
    pictures: [
      "Workers are building a new elevated metro line above a busy road in a huge city. The traffic below has almost stopped.",
      "Families are relaxing in a new riverside park that has been created where old warehouses used to stand.",
      "Two young people are carrying furniture up the stairs of an old apartment block, moving into a tiny flat in the city centre.",
    ],
    longTurn: {
      task: "Your pictures show changes in big cities. Look at two of the pictures.",
      question: "How might these changes affect people's lives? Who might benefit most from them?",
      partner: "Which change do you think would make the biggest difference to a city? Why?",
    },
    collab: {
      task: "Here are some problems that people living in very large cities often face, and a question for you to discuss.",
      question: "How serious are these problems for people living in very large cities?",
      prompts: ["the cost of housing", "traffic and long commutes", "air pollution", "flooding", "feeling lonely"],
      decide: "Which problem should city governments deal with first?",
    },
    model: {
      band: "C1 Advanced: a strong answer (Grade A)",
      text:
        "I'm going to compare the metro construction and the new riverside park. Both are large investments in a city's infrastructure, but they affect people's lives in quite different ways.\n\nThe metro will probably cause enormous disruption while it's being built. You can see the traffic has practically stopped underneath it. Once it's finished, though, the reduction in congestion could be dramatic, and people who currently spend two hours a day commuting might get some of their lives back. I'd say the biggest winners would be people living on the edges of the city, who have no real alternative to the roads at the moment.\n\nThe park is a smaller-scale change, but its effect on wellbeing shouldn't be underestimated. In a city with such high density, a green space by the river gives families somewhere to breathe. I suspect, however, that it might also push up property prices nearby, so the people who benefit most may not be the ones who lived there before.",
    },
    part4: [
      "Why do people continue to move to very large cities, despite the problems?",
      "What can governments do to reduce congestion in megacities?",
      "Do you think cities will keep growing in the future, or will more people choose to live in smaller towns?",
    ],
    phrases: [
      "a large investment in the city's infrastructure",
      "The reduction in congestion could be dramatic.",
      "its effect on wellbeing shouldn't be underestimated",
      "might push up property prices",
      "the people who benefit most may not be …",
      "Where shall we begin?",
      "I take your point, but …",
      "If we had to pick just one, …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C1 Advanced Part 1 (essay)",
        task: 2,
        prompt:
          "Your class has attended a panel discussion on life in very large cities. You have made the notes below.\n\nWhich areas should governments invest in to improve life in very large cities?",
        notes: ["public transport", "affordable housing", "green spaces"],
        opinions: [
          "Nothing will change until people can get around without a car.",
          "Young people simply can't afford to live in the city where they work.",
          "Parks are a luxury when people need homes.",
        ],
        instruction:
          "Write an essay discussing two of the areas in your notes. You should explain which area you think is more important, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible.",
        target: "Write your essay in 220–260 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "Megacities growing; transport and housing compared", develop: [] },
          { role: "Area 1", idea: "Public transport", develop: ["congestion costs time and health", "metro lines take a decade to build"] },
          { role: "Area 2", idea: "Affordable housing", develop: ["key workers priced out; long commutes follow"] },
          { role: "Which matters more", idea: "Transport, because it widens where people can afford to live", develop: [] },
          { role: "Conclusion", idea: "Transport first; housing near stations", develop: [] },
        ],
        model:
          "The rapid growth of megacities has placed enormous pressure on their infrastructure. Of the many areas that need investment, public transport and affordable housing are arguably the most urgent, since both determine whether ordinary people can live decent lives in the city.\n\nThe case for public transport rests largely on the cost of congestion. In cities such as Hà Nội or Jakarta, millions of people lose hours every day in traffic, and the resulting pollution damages their health. An efficient metro system reduces both problems at once. Its main drawback is the time it takes: a single line can take a decade to complete, and costs frequently rise far beyond the original estimates.\n\nAffordable housing addresses a different but related problem. As rents rise, nurses, teachers and young workers are forced further and further from the city centre. Some commentators argue that young people can no longer afford to live where they work, and in many cities this is hardly an exaggeration. Yet building cheap homes in central districts is extremely difficult when land is so scarce.\n\nIn my view, public transport deserves priority, precisely because it widens the area in which people can realistically live. A fast train line turns a distant suburb with low rents into a practical place to live, which eases the housing shortage without requiring land in the centre. The most effective strategy would therefore be to invest in transport first and then encourage affordable housing around the new stations, so that the two kinds of investment support each other.",
        trap: "Use your own words for the opinions. Copying a quotation into your essay word for word shows the examiner nothing about your language.",
      },
      {
        label: "Writing 2 · C1 Advanced Part 2 (proposal)",
        task: 2,
        prompt:
          "Your city council has asked residents to suggest how a run-down area near the river could be improved. Write a proposal for the council. In your proposal, you should describe the area as it is now, suggest how it could be changed, and explain how local people would benefit.\n\nWrite your proposal.",
        target: "Write your answer in 220–260 words in an appropriate style.",
        plan: [
          { role: "Introduction", idea: "Heading; purpose", develop: [] },
          { role: "The area now", idea: "Nominalisation for formal style", develop: ["empty warehouses, broken pavements, no lighting"] },
          { role: "Proposed changes", idea: "Two or three changes", develop: ["riverside park; small market in one warehouse; cycle path"] },
          { role: "Benefits", idea: "Who gains", develop: ["families, small traders, commuters"] },
          { role: "Conclusion", idea: "Persuade", develop: ["low cost, quick results"] },
        ],
        model:
          "Proposal for the improvement of the Riverside district\n\nIntroduction\nThe purpose of this proposal is to suggest how the area between Bến Street and the river could be transformed into a space that local residents would use and value.\n\nThe area at present\nAt present, the district is largely abandoned. Four large warehouses have stood empty for several years, the pavements are broken, and the absence of street lighting means that few people walk there after dark. As a result, one of the most attractive parts of the city, its riverbank, is effectively closed to the public.\n\nProposed changes\nI would suggest three changes. Firstly, the land along the water could be turned into a park with trees, benches and a children's playground. Secondly, one of the warehouses could be converted into a covered market, offering low rents to small traders and food stalls. Finally, a cycle path along the river would connect the area to the city centre.\n\nBenefits for local people\nThe park would give families in this densely populated district a safe outdoor space, which they currently lack. The market would create jobs and attract visitors, providing a boost for local businesses. In addition, the cycle path would offer commuters a pleasant and healthy alternative to the main road.\n\nConclusion\nThese changes would require relatively modest investment, yet they would bring a neglected area back to life. I strongly recommend that the council considers them when planning next year's budget.",
      },
    ],
  },

  study: {
    grammar: [
      ["nominalised subject", "The rapid expansion of these cities has been driven less by births than by migration.", "a whole idea becomes the subject of a new sentence"],
      ["verb → noun + of", "the extraction of groundwater", "an action described as a thing; typical of academic writing"],
      ["adjective → noun + of", "The scarcity of affordable land near city centres", "a quality described as a thing"],
      ["nominalisation as the subject", "the absence of street lighting means that few people walk there after dark", "there are no street lights → the absence of street lighting; the noun phrase becomes the subject of means"],
    ],
    vocab: [
      ["infrastructure", "basic systems such as roads, water and power"],
      ["scarcity", "not having enough of something"],
      ["subsidence", "the slow sinking of land"],
      ["viable", "able to work successfully"],
      ["congestion", "roads too full of traffic"],
      ["density", "how many people live in an area"],
    ],
    phrases: [
      "places enormous pressure on",
      "the age structure of a city",
      "the central difficulty is one of timing",
      "make their own arrangements",
      "planning permission",
      "slightly above sea level",
      "makes public transport viable",
      "out of date before they are published",
    ],
    sentences: [
      "The central difficulty is one of timing.",
      "It would be a mistake, however, to treat megacities only as a list of problems.",
      "In my view, public transport deserves priority, precisely because it widens the area in which people can realistically live.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "The rapid [[growth|expansion]] of the city has caused serious traffic problems.",
        "There was a sharp rise [[in]] the number of people using buses last year.",
        "The slow sinking of land, known as [[subsidence]], makes flooding more likely.",
        "Rising house prices place enormous pressure [[on]] young families.",
        "A metro line is only [[viable]] where enough people live close to the stations.",
        "Lakeside's population reached a [[peak]] of 7.2 million in 2010.",
      ],
    },
  ],

  vnTip: "Người Việt hay viết \"the develop of\" hoặc \"an increase of population\". Hãy làm một bảng nhỏ trong vở: động từ → danh từ (develop → development, expand → expansion, arrive → arrival) và giới từ đi kèm (a rise in, pressure on, a shortage of). Mỗi lần viết Task 1, dùng ít nhất 3 cụm danh từ như vậy.",
};
