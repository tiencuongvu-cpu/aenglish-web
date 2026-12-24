/** C1 Unit 10, "People on the move". Original material, written to the CEFR. The study, its researchers and all figures are invented. */
import type { CourseUnit } from "../types";

export const C1_10: CourseUnit = {
  level: "C1",
  no: 10,
  code: "C1-10",
  title: "People on the move",
  theme: "Migration",
  topic: "society",
  ielts: "C1 Advanced Writing: essay and email; C1 Advanced Speaking: long turn and collaborative task; C1 Advanced Reading Part 8: multiple matching; C1 Advanced Listening Part 2: sentence completion",
  goals: [
    "read a long research summary and locate specific information quickly",
    "build and understand complex noun phrases with pre-modifiers, prepositional phrases and reduced clauses",
    "use the right preposition after common nouns (a rise in, the reason for, access to)",
    "follow a research talk about language and identity and complete C1 Advanced Listening Part 2 sentences",
    "stress the last content word in long noun phrases and keep a natural rhythm",
    "write a C1 Advanced essay on helping rural areas keep young people and an email advising a friend about working abroad",
  ],

  warmup: {
    intro: "Work in small groups. Think about people in your family or neighbourhood who have moved away.",
    questions: [
      "Do you know anyone who has moved to another province or another country for work? Why did they go?",
      "What do people gain when they move away from home, and what do they lose?",
      "When someone has lived in two places for many years, where is 'home'?",
    ],
  },

  reading: {
    title: "Between two homes: findings from a ten-year migration study",
    lead: "For a decade, a team of researchers followed more than a thousand people who left their villages to work in cities and abroad. Their findings challenge several common assumptions about migration.",
    paras: [
      "Every year, hundreds of thousands of young Vietnamese leave the provinces where they grew up in search of work in large cities, industrial zones or other countries. Yet surprisingly little is known about what happens to them over the longer term, and much of what is believed rests on the assumption that migration is a one-way journey. The Two Homes Study set out to test that belief. Beginning in 2014, a team of three researchers followed 1,200 migrants from rural districts in Thanh Hóa, Nghệ An and Đồng Tháp: 900 who moved within Vietnam and 300 who went to work in Japan, South Korea or Germany.",
      "Unlike earlier surveys, which tended to capture migrants at a single moment, the study combined several methods over a long period. Participants were interviewed in depth every two years, wherever they happened to be living, and a smaller group kept monthly diaries recording their spending, their contact with home and their feelings about the future. The team also interviewed the families left behind in the villages, which allowed them to compare two sides of the same story. By the end of the decade, 81 per cent of the original participants were still taking part, an unusually high retention rate for research of this kind.",
      "One of the clearest findings concerns money. Professor Tomás Varga, the economist on the team, found that internal migrants sent home an average of 22 per cent of their income in remittances, while those working abroad sent closer to 40 per cent. However, Varga warns against the common image of money flowing in only one direction. In the first year after moving, nearly half of the internal migrants received financial support from their families, usually to cover a deposit on a rented room or the cost of a training course. \"Migration is an investment made by the whole household,\" he argues, \"and the returns arrive only after several years.\"",
      "The diaries reveal the high cost of the first years in the city. Rent for a shared room near the industrial zones of Bình Dương or on the edges of Hà Nội typically consumed a third of a new arrival's wages, and many participants described working long overtime hours in order to send any money home at all. Despite these pressures, very few regretted moving. When asked in the final interview whether they would make the same decision again, 74 per cent said yes, most of them citing the skills and confidence they had gained rather than the money itself.",
      "Dr Hanna Lindqvist, a psychologist, focused on the question of identity. She found that most migrants did not experience a simple shift from villager to city dweller. Instead, they described a sense of belonging to both places, which often depended on who was asking. Several participants said they felt like outsiders in the city but also, increasingly, in their home villages, where relatives teased them about their new accents or clothes. Lindqvist calls this experience \"double distance\", and she found it was strongest among those who had moved abroad. Interestingly, it tended to fade after about five years, as participants built networks of friends from similar backgrounds.",
      "Perhaps the most surprising result concerns return migration. By 2024, 38 per cent of participants had moved back to their home provinces, far more than the team had expected. Dr Rachel Wilson, the sociologist who led the study, points out that return was rarely a sign of failure. The most common reason was the need to care for ageing parents, followed by the wish to start a business using skills learned elsewhere. Returnees opened motorbike repair shops, small garment workshops and, in one Đồng Tháp village, a language centre teaching Japanese to the next generation of migrants.",
      "The study also sheds light on the communities left behind. In many villages, grandparents had become the main carers for grandchildren whose parents worked far away, a responsibility that some found deeply rewarding and others found exhausting. At the same time, money from migrants had paid for new houses, better roads and, in several districts, extra classes at local schools. Wilson argues that it is misleading to describe these villages simply as emptying. \"They are being reshaped by people who are absent most of the year,\" she says, \"but who remain very much part of village life.\"",
      "The researchers acknowledge the limitations of their work. Three provinces cannot represent the whole country, and participants who dropped out may have had quite different experiences from those who stayed in the study. Nevertheless, the findings have clear implications for planners. If a large proportion of migrants eventually return, then training programmes, savings schemes and support for small businesses in home provinces may be as important as services in the cities themselves. Migration, the study suggests, is less a single journey than a long conversation between two homes.",
    ],
    words: 0,
    tasks: [
      {
        kind: "gaps",
        title: "C1 Advanced Reading Part 8: Multiple matching",
        instruction: "For each question, choose from the paragraphs (A–H). Write the letter. The paragraphs may be chosen more than once.",
        items: [
          "a description of how the researchers collected their data: Paragraph [[B]]",
          "an example of a business started by returnees that helps future migrants: Paragraph [[F]]",
          "the share of income that new arrivals spent on accommodation: Paragraph [[D]]",
          "a reason why the findings may not apply to the whole country: Paragraph [[H]]",
          "how relatives reacted to changes in the way migrants spoke or dressed: Paragraph [[E]]",
        ],
      },
      {
        kind: "choice",
        title: "Reading skills: Matching features",
        instruction: "Look at the following statements and the list of researchers. Match each statement with the correct researcher. You may choose any researcher more than once.",
        items: [
          { q: "Families often support migrants financially at the start.", options: ["Dr Rachel Wilson", "Professor Tomás Varga", "Dr Hanna Lindqvist"], answer: 1 },
          { q: "Going back home does not usually mean that migration has failed.", options: ["Dr Rachel Wilson", "Professor Tomás Varga", "Dr Hanna Lindqvist"], answer: 0 },
          { q: "The feeling of being distant from both places becomes weaker over time.", options: ["Dr Rachel Wilson", "Professor Tomás Varga", "Dr Hanna Lindqvist"], answer: 2 },
          { q: "It is wrong to see rural communities only as places that people leave.", options: ["Dr Rachel Wilson", "Professor Tomás Varga", "Dr Hanna Lindqvist"], answer: 0 },
          { q: "Migrants abroad send a larger share of their earnings home than migrants within the country.", options: ["Dr Rachel Wilson", "Professor Tomás Varga", "Dr Hanna Lindqvist"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
        instruction: "Complete the summary. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "Few migrants regretted their decision; most valued the [[skills]] and confidence they had gained more than the money.",
          "Return was far more common than expected, and the main reason was the need to care for [[ageing parents]].",
          "In many villages, [[grandparents]] became the main carers for children whose parents worked far away.",
          "Money from migrants paid for new houses, better roads and extra classes at [[local schools]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["migrant", "noun", "a person who moves to another place to live or work", "Seasonal migrants come to the city after the rice harvest."],
      ["in search of", "phrase", "trying to find", "Many graduates move to Đà Nẵng in search of a calmer life."],
      ["remittance", "noun", "money that a migrant sends home to their family", "Remittances helped the family rebuild their house after the flood."],
      ["household", "noun", "all the people who live together in one home", "The average household in the survey had four members."],
      ["deposit", "noun", "money you pay at the start, for example before you rent a room", "The landlord asked for a deposit of two months' rent."],
      ["overtime", "noun", "extra hours worked after normal working time", "Factory workers often do overtime before the Tết holiday."],
      ["consume", "verb", "use up time, money or energy", "Travelling to and from work consumes almost two hours of her day."],
      ["city dweller", "noun", "a person who lives in a city", "Most city dwellers rarely see the stars at night."],
      ["sense of belonging", "noun phrase", "the feeling that you are accepted as part of a group or place", "Joining the football club gave him a real sense of belonging."],
      ["outsider", "noun", "a person who is not accepted as part of a group", "At first, the new teacher felt like an outsider in the village."],
      ["fade", "verb", "slowly become weaker and then disappear", "The pain faded after a few days."],
      ["shed light on", "phrase", "help to explain something that was not clear", "The old letters shed light on how ordinary families lived in the 1950s."],
      ["reshape", "verb", "change the form or structure of something", "Online shopping is reshaping the way small shops do business."],
      ["implication", "noun", "a possible effect or result of something", "The findings have important implications for teachers."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Rent and food [[consume|consumed]] most of his wages in the first year.",
          "She moved to Hồ Chí Minh City in [[search]] of a better-paid job.",
          "The memory of that difficult winter slowly [[faded]].",
          "Volunteering at the community centre gave the newcomers a [[sense of belonging]].",
          "The interviews [[shed light on]] why so many workers return home after a few years.",
          "Without a [[deposit]], it is very hard to rent a room near the industrial zone.",
        ],
      },
    ],
  },

  grammar: {
    title: "Complex noun phrases and prepositional phrases",
    notice:
      "Academic texts pack a lot of information into noun phrases. Find these phrases in the text and underline the head noun (the main noun) in each: the families left behind in the villages / an unusually high retention rate for research of this kind / the need to care for ageing parents / the assumption that migration is a one-way journey. What comes before the head? What comes after it?",
    rules: [
      ["adverb + adjective + noun + HEAD", "an unusually high retention rate for research of this kind", "Pre-modifiers before the head noun add description: retention rate, rural districts, small garment workshops. Keep them short; put longer details after the head."],
      ["HEAD + prepositional phrase", "the high cost of the first years in the city", "Prepositional phrases after the noun add detail. Many nouns take a fixed preposition: cost of, support for, rise in, access to."],
      ["HEAD + -ing / -ed phrase", "the families left behind in the villages", "A reduced relative clause: the families (who were) left behind; a language centre (which is) teaching Japanese."],
      ["HEAD + to-infinitive", "the wish to start a business using skills learned elsewhere", "Nouns such as need, wish, decision, attempt and ability are often followed by to + verb."],
      ["HEAD + that-clause", "the assumption that migration is a one-way journey", "Nouns such as assumption, belief, fact, idea and evidence can be followed by a that-clause that gives their content."],
    ],
    signals: {
      head: ["Nouns", "Preposition", "Example"],
      rows: [
        ["rise, fall, increase, change", "in", "a sharp rise in rents"],
        ["cost, lack, number, proportion", "of", "the cost of a training course"],
        ["support, demand, need, reason", "for", "support for small businesses"],
        ["access, attitude, approach, return", "to", "access to local schools"],
        ["effect, impact, influence", "on", "the impact of migration on village life"],
      ],
    },
    trap: [
      { wrong: "The reason of their return was their parents' health.", right: "The reason for their return was their parents' health.", why: "reason takes for, not of." },
      { wrong: "There was an increase of the number of migrants.", right: "There was an increase in the number of migrants.", why: "increase, rise and fall take in before the thing that changes." },
      { wrong: "Migrants who working abroad send more money home.", right: "Migrants working abroad send more money home.", why: "Either use a full clause (who work) or reduce it (working). Do not mix the two." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct preposition",
        instruction: "Choose the best answer.",
        items: [
          { q: "There has been a sharp rise ___ the cost of renting a room.", options: ["in", "of", "on"], answer: 0 },
          { q: "The study examined the impact of migration ___ family life.", options: ["for", "on", "in"], answer: 1 },
          { q: "Many returnees still lack access ___ bank loans.", options: ["for", "with", "to"], answer: 2 },
          { q: "The main reason ___ moving was the lack of jobs at home.", options: ["for", "of", "to"], answer: 0 },
          { q: "There is growing demand ___ Japanese teachers in the province.", options: ["of", "for", "on"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the noun phrase",
        instruction: "Use the verb in brackets: an -ing form, an -ed form or to + verb.",
        items: [
          "Workers (employ) [[employed]] in the industrial zones often share rooms.",
          "The decision (return) [[to return]] home was not an easy one.",
          "Families (live) [[living]] apart may speak every day by video.",
          "Money (send) [[sent]] home by migrants paid for a new school roof.",
          "Her ability (speak) [[to speak]] three languages helped her find work in Germany.",
        ],
      },
      {
        kind: "open",
        title: "C. Make it academic",
        instruction: "Rewrite the first three items as one sentence with a noun phrase, beginning with the words given. In the last item, correct the mistake.",
        items: [
          { q: "Many young people left the villages. This changed village life. (The departure of …)", answer: "The departure of many young people from the villages changed village life." },
          { q: "Rents rose quickly in 2023. This worried new arrivals. (The rapid …)", answer: "The rapid rise in rents in 2023 worried new arrivals." },
          { q: "Many people believe that life is easier in the city. This is not always true. (The belief that …)", answer: "The belief that life is easier in the city is not always true." },
          { q: "The number of migrant returning home has increased.", answer: "The number of migrants returning home has increased." },
        ],
      },
    ],
  },

  listening: {
    title: "Research talk: languages at the dinner table",
    context:
      "You will hear a guest talk at a university research seminar. Dr Ella Smith presents her study of language use in Vietnamese families in Germany, then answers a question from a student.",
    speakers: {
      Chair: "male, British, university lecturer chairing the seminar, friendly",
      "Dr Smith": "female, Vietnamese, researcher, fluent and clear English with a light Vietnamese accent",
      Student: "female, British, postgraduate student, curious",
    },
    script: [
      ["Chair", "Good afternoon, everyone. Today's guest is Dr Ella Smith, who has spent the last six years studying language use in Vietnamese families in Germany. Dr Smith, over to you."],
      ["Dr Smith", "Thank you. So, I'd like to start with a simple question I asked every family: which language do you speak at dinner? It sounds trivial, but the answers told me a great deal about how families actually live."],
      ["Dr Smith", "I worked with forty-two families, mostly in Leipzig and Berlin. In each family, at least one parent had moved from Vietnam as an adult, and there was at least one child aged between eight and sixteen. I visited each family three times, recorded mealtime conversations, and interviewed parents and children separately."],
      ["Dr Smith", "The first pattern was what I call split conversation. Parents spoke Vietnamese, and the children answered in German. Nobody found this strange; it simply worked. In fact, in about two thirds of the families, this was the normal way of talking at dinner."],
      ["Dr Smith", "Now, many parents told me they felt guilty about this. They believed they'd failed to pass on their language. But when I tested the children, their understanding of Vietnamese was surprisingly strong. The problem wasn't understanding; it was confidence in speaking. Children said they were afraid of making mistakes, especially with tones, and of being laughed at by relatives on visits to Vietnam."],
      ["Dr Smith", "The second pattern concerns grandparents. In families where a grandparent lived nearby, or even just called regularly by video, the children's spoken Vietnamese was noticeably better. Grandparents, it seems, are more patient listeners than parents. They don't correct every mistake, and they're genuinely curious about the child's life. One grandmother in Berlin told me she'd never once corrected her grandson's tones. She just asked him about football, every single day."],
      ["Dr Smith", "The third finding surprised me most. Weekend Vietnamese classes, which many families pay for, had less effect than I'd expected. Children who'd attended for several years did better at reading and writing, certainly, but not at everyday conversation. What made the biggest difference to speaking was something much simpler: a reason to use the language. Children who had a cousin of the same age in Vietnam, for example, and who chatted with them online, made the fastest progress."],
      ["Dr Smith", "So what does all this mean for identity? Several teenagers told me that they felt too German in Vietnam and too Vietnamese in Germany. But, and this is important, most of them described being bilingual as a strength rather than a burden, especially once they'd reached secondary school. One girl put it beautifully: she said she didn't have half of two identities, she had two whole ones. I'll stop there and take a question or two."],
      ["Chair", "Thank you very much. Yes, at the back?"],
      ["Student", "Hi, thanks for a really interesting talk. Did you find any difference between boys and girls?"],
      ["Dr Smith", "Good question. Not really, in terms of ability. The bigger difference was birth order. Older children usually spoke more Vietnamese than their younger brothers and sisters, because they'd spent more time alone with their parents before German took over at home."],
      ["Chair", "Fascinating. I'm afraid that's all we have time for, so please join me in thanking Dr Smith."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "C1 Advanced Listening Part 3: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          { q: "Why does Dr Smith begin with the question about dinner?", options: ["It revealed a lot about everyday language use.", "It helped her choose which families to study.", "Dinner was the only time she could visit families.", "It was a question the families had asked her."], answer: 0 },
          { q: "According to Dr Smith, what was the main problem for the children?", options: ["They understood very little Vietnamese.", "They did not want to visit Vietnam.", "They were not confident when speaking.", "They had no time to practise."], answer: 2 },
          { q: "Why does Dr Smith think grandparents help children's speaking?", options: ["They correct children's mistakes carefully.", "They are patient and interested listeners.", "They teach children to read and write.", "They speak more slowly than parents."], answer: 1 },
          { q: "What made the biggest difference to children's spoken Vietnamese?", options: ["attending weekend classes for several years", "spending long holidays in Vietnam", "having a real reason to use the language", "watching Vietnamese television at home"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "C1 Advanced Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "The study included [[42|forty-two]] families.",
          "The children were between eight and [[16|sixteen]] years old.",
          "Split conversation was normal in about two [[thirds]] of families.",
          "Children were afraid of making mistakes, especially with [[tones]].",
          "Weekend classes helped mainly with reading and [[writing]].",
          "Older children spoke more Vietnamese, and the key factor was [[birth order]].",
        ],
      },
    ],
  },

  pron: {
    title: "Stress and rhythm in long noun phrases",
    explain: [
      "In a long noun phrase, the main stress usually falls on the last content word: the high cost of the first years in the CITY. Earlier content words keep a lighter stress.",
      "Compound nouns are different. The stress goes on the FIRST part: RETENTION rate, BIRTH order, LANGUAGE centre.",
      "English keeps a regular beat between stressed words. The small words in between (of, the, a, for, to) are short and weak: of /əv/, for /fə/, to /tə/. Listen to the beat: the COST of a ROOM in the CIty.",
    ],
    drill: [
      "the COST of a ROOM",
      "the COST of a ROOM in the CIty",
      "the HIGH COST of a SHARED ROOM in the CIty",
      "the FAMilies left beHIND in the VILLages",
      "a LANGuage centre teaching JapaNESE",
      "an unUSually high reTENtion rate for research of this KIND",
      "supPORT for SMALL BUSinesses in their HOME PROvinces",
    ],
    practice: [
      {
        kind: "choice",
        title: "Find the main stress",
        instruction: "Say each phrase aloud. Which word carries the main stress?",
        items: [
          { q: "retention rate", options: ["retention", "rate"], answer: 0 },
          { q: "a rise in the cost of housing", options: ["rise", "cost", "housing"], answer: 2 },
          { q: "language centre", options: ["centre", "language"], answer: 1 },
          { q: "the families left behind in the villages", options: ["families", "behind", "villages"], answer: 2 },
          { q: "birth order", options: ["birth", "order"], answer: 0 },
          { q: "support for small businesses", options: ["support", "businesses", "small"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    exam: "C1 Advanced",
    part1: [
      "Have you ever lived anywhere other than your hometown?",
      "Do many people from your area move away to work?",
      "Would you like to live in another country one day? Why or why not?",
      "What do you miss most when you are away from home?",
    ],
    pictures: [
      "A young man is saying goodbye to his parents at a bus station in a small town, carrying a large suitcase.",
      "A woman is studying for a professional exam in a shared flat in a foreign city, with notes in two languages on the wall.",
      "An older couple are working in a village shop that has new solar panels and a sign advertising fast internet.",
    ],
    longTurn: {
      task: "Your pictures show people whose lives are affected by people moving away. Look at two of the pictures.",
      question: "What might be difficult for the people in these situations? How might their lives change in the future?",
      partner: "Would you like to live and work in another country? Why or why not?",
    },
    collab: {
      task: "Here are some things that could encourage young people to stay in rural areas, and a question for you to discuss.",
      question: "How effective would these things be in encouraging young people to stay in rural areas?",
      prompts: ["fast internet", "new local businesses", "better schools and hospitals", "cheaper housing", "transport links to cities"],
      decide: "Which one would make the biggest difference?",
    },
    model: {
      band: "C1 Advanced: a strong answer (Grade A)",
      text:
        "I'll talk about the young man at the bus station and the woman studying abroad. For the young man, the most difficult thing is probably the separation itself. His parents look worried, and he's leaving behind his whole support network for a city where he may not know anyone. There's also the pressure to succeed and send money home, which can be a considerable burden.\n\nThe woman seems to be further along in the process. She's settled enough to be studying for a professional qualification, but the notes in two languages suggest she's still working hard to cope with the language. I imagine her biggest challenge is a lack of a sense of belonging, being neither fully at home there nor quite at home in her own country any more.\n\nIn the future, I suspect the woman's life will become easier once she's qualified, whereas the young man's situation is much harder to predict, because it depends on what kind of work he finds.",
    },
    part4: [
      "Why do people choose to move abroad for work, and what do they give up?",
      "How does migration change the places that people leave behind?",
      "Is it possible to belong fully to two countries at the same time?",
    ],
    phrases: [
      "leaving behind his whole support network",
      "the pressure to succeed and send money home",
      "a lack of a sense of belonging",
      "neither fully at home there nor …",
      "much harder to predict",
      "Thanks to …, …",
      "That would only work if …",
      "I'd still go with …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C1 Advanced Part 1 (essay)",
        task: 2,
        prompt:
          "Your class has attended a panel discussion on young people leaving the countryside. You have made the notes below.\n\nWhat could governments do to help rural communities that young people are leaving?",
        notes: ["improve internet access", "create local jobs", "improve schools and hospitals"],
        opinions: [
          "With a good connection, you can work for a city company from anywhere.",
          "Young people leave because there is no work, not because they want to.",
          "Families won't stay where their children can't get a good education.",
        ],
        instruction:
          "Write an essay discussing two of the measures in your notes. You should explain which measure you think would be more effective, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible.",
        target: "Write your essay in 220–260 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "Ageing villages; internet and jobs", develop: [] },
          { role: "Measure 1", idea: "Internet", develop: ["remote work, online sales for farmers", "only some jobs can be done online"] },
          { role: "Measure 2", idea: "Local jobs", develop: ["food processing, tourism; incentives for firms"] },
          { role: "Which more effective", idea: "Internet, because it makes jobs possible", develop: [] },
          { role: "Conclusion", idea: "Connection first, then support local businesses", develop: [] },
        ],
        model:
          "Across much of rural Việt Nam, villages are increasingly made up of grandparents and young children, as people of working age move to the cities. Two measures that could slow this trend are improving internet access and creating jobs in the countryside.\n\nReliable high-speed internet has the potential to change the economic geography of a country. A designer, programmer or translator with a good connection can work for a city company while living in a village, and farmers can sell their produce directly to customers online rather than through middlemen. The limitation is that only a minority of jobs can be done remotely, and many young people lack the skills to compete for them.\n\nCreating local jobs addresses the main reason most young people leave: the absence of paid work. Food-processing plants, tourism and small manufacturing businesses could all provide employment close to home, particularly if governments offered tax incentives to companies willing to locate in rural areas. However, such schemes are expensive, and businesses may leave as soon as the incentives end.\n\nIn my view, improving internet access would be the more effective measure, largely because it makes many other developments possible. A fast connection allows existing businesses to reach new markets, makes it easier to start new ones, and gives young people access to online training. Without it, rural communities remain cut off, however many factories are built. Governments should therefore treat rural internet as essential infrastructure, and then support the local businesses that it enables to grow.",
        trap: "Long noun phrases (\"the absence of paid work\", \"tax incentives to companies willing to locate in rural areas\") pack in information, but each sentence still needs a clear main verb.",
      },
      {
        label: "Writing 2 · C1 Advanced Part 2 (email)",
        task: 2,
        prompt:
          "You have received this email from an English-speaking friend.\n\nI've just been offered a job in your country for two years! I'm excited but also a bit nervous, as I've never lived abroad before. What do you think I'll find hardest about settling in? What could I do to feel at home more quickly? And is there anything I should do before I arrive?\n\nWrite your email in reply.",
        target: "Write your answer in 220–260 words in an appropriate style.",
        plan: [
          { role: "Opening", idea: "Congratulate", develop: [] },
          { role: "Hardest things", idea: "Honest", develop: ["traffic, the language outside the office, loneliness at first"] },
          { role: "Feeling at home", idea: "Practical tips", develop: ["learn 50 phrases, join a club, eat at local places"] },
          { role: "Before arriving", idea: "Prepare", develop: ["documents, a SIM, accommodation near work"] },
          { role: "Close", idea: "Offer help", develop: [] },
        ],
        model:
          "Hi Jamie,\n\nCongratulations! That's brilliant news, and I'm so glad you'll be living just a few hours away from me.\n\nTo be honest, I think you'll find the first few weeks quite overwhelming. The traffic is the first thing that shocks most newcomers, and crossing the road will feel like a test of nerve! You'll probably manage fine with English at work, but outside the office, in markets or with your landlord, very few people will speak it. And although people are friendly, it can feel lonely at first, especially in the evenings.\n\nThe best way to feel at home is to stop being a tourist as quickly as possible. Learn fifty or so everyday phrases before you come; even a few words of Vietnamese make people warm to you immediately. Then find something regular to do, whether it's a running club, a language exchange or volunteering. That's how you'll make friends outside work. And eat where the locals eat: the small family places are far better than anything in the tourist areas.\n\nBefore you arrive, make sure your visa and work permit documents are in order, as they can take longer than you'd expect. It's also worth finding a flat close to your office, so you don't spend two hours a day commuting.\n\nI'll take you out for a proper welcome dinner as soon as you've settled in. Let me know your dates!\n\nTake care,\nMia",
      },
    ],
  },

  study: {
    grammar: [
      ["pre-modifiers + head + prepositional phrase", "an unusually high retention rate for research of this kind", "pack description before and after the main noun"],
      ["head + -ed phrase (reduced relative clause)", "the families left behind in the villages", "= the families who were left behind"],
      ["head + to-infinitive", "the wish to start a business using skills learned elsewhere", "need, wish, decision, ability + to + verb"],
      ["head + that-clause", "the assumption that migration is a one-way journey", "assumption, belief, fact, idea + that + clause"],
    ],
    vocab: [
      ["remittances", "money that migrants send home"],
      ["consumed", "used up (time, money, energy)"],
      ["sense of belonging", "the feeling of being part of a place or group"],
      ["outsiders", "people not accepted as part of a group"],
      ["sheds light on", "helps to explain"],
      ["implications", "possible effects or results"],
    ],
    phrases: [
      "in search of work",
      "the communities left behind",
      "a sense of belonging",
      "return migration",
      "the next generation of migrants",
      "support for small businesses",
      "low-interest loans",
      "rural infrastructure",
    ],
    sentences: [
      "Migration, the study suggests, is less a single journey than a long conversation between two homes.",
      "The problem wasn't understanding; it was confidence in speaking.",
      "What made the biggest difference to speaking was something much simpler: a reason to use the language.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "There has been a steady rise [[in]] the number of people moving to the industrial zones.",
        "Many young people leave the countryside in [[search]] of better-paid work.",
        "Workers [[living]] far from home often feel lonely in their first year.",
        "Money sent home by migrants, known as [[remittances]], paid for the new school roof.",
        "Her decision [[to]] return home was harder than she had expected.",
        "Joining a club for people from her province gave her a [[sense]] of belonging.",
      ],
    },
  ],

  vnTip:
    "Người Việt hay dùng sai giới từ sau danh từ: \"increase of\", \"reason of\", \"impact to\". Hãy học theo cả cụm: a rise in, the reason for, the impact on, access to. Mỗi tuần chép 10 cụm danh từ dài từ bài đọc, gạch chân danh từ chính, rồi đọc to và nhấn vào từ nội dung cuối cùng của cụm.",
};
