/** C1 Unit 10, "People on the move". Original material, written to the CEFR. The study, its researchers and all figures are invented. */
import type { CourseUnit } from "../types";

export const C1_10: CourseUnit = {
  level: "C1",
  no: 10,
  code: "C1-10",
  title: "People on the move",
  theme: "Migration",
  topic: "society",
  ielts: "Reading: matching features and matching information",
  goals: [
    "read a long research summary and locate specific information quickly",
    "build and understand complex noun phrases with pre-modifiers, prepositional phrases and reduced clauses",
    "use the right preposition after common nouns (a rise in, the reason for, access to)",
    "follow a research talk about language and identity and complete IELTS-style notes",
    "stress the last content word in long noun phrases and keep a natural rhythm",
    "write a Band 8 report on a table and a problem and solution essay about rural migration",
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
      "Perhaps the most surprising result concerns return migration. By 2024, 38 per cent of participants had moved back to their home provinces, far more than the team had expected. Dr Lê Thu Trang, the sociologist who led the study, points out that return was rarely a sign of failure. The most common reason was the need to care for ageing parents, followed by the wish to start a business using skills learned elsewhere. Returnees opened motorbike repair shops, small garment workshops and, in one Đồng Tháp village, a language centre teaching Japanese to the next generation of migrants.",
      "The study also sheds light on the communities left behind. In many villages, grandparents had become the main carers for grandchildren whose parents worked far away, a responsibility that some found deeply rewarding and others found exhausting. At the same time, money from migrants had paid for new houses, better roads and, in several districts, extra classes at local schools. Lê argues that it is misleading to describe these villages simply as emptying. \"They are being reshaped by people who are absent most of the year,\" she says, \"but who remain very much part of village life.\"",
      "The researchers acknowledge the limitations of their work. Three provinces cannot represent the whole country, and participants who dropped out may have had quite different experiences from those who stayed in the study. Nevertheless, the findings have clear implications for planners. If a large proportion of migrants eventually return, then training programmes, savings schemes and support for small businesses in home provinces may be as important as services in the cities themselves. Migration, the study suggests, is less a single journey than a long conversation between two homes.",
    ],
    words: 0,
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Reading: Matching information",
        instruction: "The text has eight paragraphs, A–H. Which paragraph contains the following information? Write the correct letter, A–H.",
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
        title: "IELTS Reading: Matching features",
        instruction: "Look at the following statements and the list of researchers. Match each statement with the correct researcher. You may choose any researcher more than once.",
        items: [
          { q: "Families often support migrants financially at the start.", options: ["Dr Lê Thu Trang", "Professor Tomás Varga", "Dr Hanna Lindqvist"], answer: 1 },
          { q: "Going back home does not usually mean that migration has failed.", options: ["Dr Lê Thu Trang", "Professor Tomás Varga", "Dr Hanna Lindqvist"], answer: 0 },
          { q: "The feeling of being distant from both places becomes weaker over time.", options: ["Dr Lê Thu Trang", "Professor Tomás Varga", "Dr Hanna Lindqvist"], answer: 2 },
          { q: "It is wrong to see rural communities only as places that people leave.", options: ["Dr Lê Thu Trang", "Professor Tomás Varga", "Dr Hanna Lindqvist"], answer: 0 },
          { q: "Migrants abroad send a larger share of their earnings home than migrants within the country.", options: ["Dr Lê Thu Trang", "Professor Tomás Varga", "Dr Hanna Lindqvist"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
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
      "You will hear a guest talk at a university research seminar. Dr Nguyễn Hải Yến presents her study of language use in Vietnamese families in Germany, then answers a question from a student.",
    speakers: {
      Chair: "male, British, university lecturer chairing the seminar, friendly",
      "Dr Yến": "female, Vietnamese, researcher, fluent and clear English with a light Vietnamese accent",
      Student: "female, British, postgraduate student, curious",
    },
    script: [
      ["Chair", "Good afternoon, everyone. Today's guest is Dr Nguyễn Hải Yến, who has spent the last six years studying language use in Vietnamese families in Germany. Dr Yến, over to you."],
      ["Dr Yến", "Thank you. So, I'd like to start with a simple question I asked every family: which language do you speak at dinner? It sounds trivial, but the answers told me a great deal about how families actually live."],
      ["Dr Yến", "I worked with forty-two families, mostly in Leipzig and Berlin. In each family, at least one parent had moved from Vietnam as an adult, and there was at least one child aged between eight and sixteen. I visited each family three times, recorded mealtime conversations, and interviewed parents and children separately."],
      ["Dr Yến", "The first pattern was what I call split conversation. Parents spoke Vietnamese, and the children answered in German. Nobody found this strange; it simply worked. In fact, in about two thirds of the families, this was the normal way of talking at dinner."],
      ["Dr Yến", "Now, many parents told me they felt guilty about this. They believed they'd failed to pass on their language. But when I tested the children, their understanding of Vietnamese was surprisingly strong. The problem wasn't understanding; it was confidence in speaking. Children said they were afraid of making mistakes, especially with tones, and of being laughed at by relatives on visits to Vietnam."],
      ["Dr Yến", "The second pattern concerns grandparents. In families where a grandparent lived nearby, or even just called regularly by video, the children's spoken Vietnamese was noticeably better. Grandparents, it seems, are more patient listeners than parents. They don't correct every mistake, and they're genuinely curious about the child's life. One grandmother in Berlin told me she'd never once corrected her grandson's tones. She just asked him about football, every single day."],
      ["Dr Yến", "The third finding surprised me most. Weekend Vietnamese classes, which many families pay for, had less effect than I'd expected. Children who'd attended for several years did better at reading and writing, certainly, but not at everyday conversation. What made the biggest difference to speaking was something much simpler: a reason to use the language. Children who had a cousin of the same age in Vietnam, for example, and who chatted with them online, made the fastest progress."],
      ["Dr Yến", "So what does all this mean for identity? Several teenagers told me that they felt too German in Vietnam and too Vietnamese in Germany. But, and this is important, most of them described being bilingual as a strength rather than a burden, especially once they'd reached secondary school. One girl put it beautifully: she said she didn't have half of two identities, she had two whole ones. I'll stop there and take a question or two."],
      ["Chair", "Thank you very much. Yes, at the back?"],
      ["Student", "Hi, thanks for a really interesting talk. Did you find any difference between boys and girls?"],
      ["Dr Yến", "Good question. Not really, in terms of ability. The bigger difference was birth order. Older children usually spoke more Vietnamese than their younger brothers and sisters, because they'd spent more time alone with their parents before German took over at home."],
      ["Chair", "Fascinating. I'm afraid that's all we have time for, so please join me in thanking Dr Yến."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Questions 1–4",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "Why does Dr Yến begin with the question about dinner?", options: ["It revealed a lot about everyday language use.", "It helped her choose which families to study.", "Dinner was the only time she could visit families."], answer: 0 },
          { q: "According to Dr Yến, what was the main problem for the children?", options: ["They understood very little Vietnamese.", "They did not want to visit Vietnam.", "They were not confident when speaking."], answer: 2 },
          { q: "Why does Dr Yến think grandparents help children's speaking?", options: ["They correct children's mistakes carefully.", "They are patient and interested listeners.", "They teach children to read and write."], answer: 1 },
          { q: "What made the biggest difference to children's spoken Vietnamese?", options: ["attending weekend classes for several years", "spending long holidays in Vietnam", "having a real reason to use the language"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Questions 5–10",
        instruction: "Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        items: [
          "Number of families in the study: [[42|forty-two]]",
          "Age of children: between eight and [[16|sixteen]]",
          "Split conversation: normal in about two [[thirds]] of families",
          "Children were afraid of mistakes, especially with [[tones]]",
          "Weekend classes helped mainly with reading and [[writing]]",
          "Older children spoke more Vietnamese: the key factor was [[birth order]]",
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
    part1: [
      "Have you ever lived anywhere other than your hometown?",
      "Do many people from your area move away to work?",
      "Would you like to live in another country one day? Why or why not?",
      "What do you miss most when you are away from home?",
    ],
    card: {
      cue: "Describe someone you know who has moved to live in another city or country.",
      points: ["who this person is", "where and why they moved", "how their life has changed"],
      explain: "and explain how you feel about their decision.",
    },
    notes: [
      "cousin Hằng, 6 yrs older, from Nam Định",
      "2019 → Osaka, care worker; parents' debt + 'prove herself'",
      "1st year: work Japanese, lonely, cold winter",
      "now: fluent, promoted, trains new staff; parents paid off debt, new roof",
      "feel: proud, miss her; 'a bit Japanese'; makes me think of studying abroad",
    ],
    model: {
      band: "around Band 8",
      text:
        "I'm going to talk about my cousin Hằng, who's about six years older than me and who I've always looked up to. She grew up in a small town in Nam Định, and in 2019 she moved to Osaka to work as a care worker in a home for elderly people.\n\nThe main reason she went was financial, to be honest. Her parents had borrowed money to open a shop, and the salary she was offered in Japan was roughly four times what she could earn at home. But she also told me she wanted to prove to herself that she could survive somewhere completely unfamiliar.\n\nThe first year was really tough. Although she'd studied Japanese for eight months before she left, she said it was nothing like the Japanese people actually speak at work, and she felt lonely, especially during her first winter, which was far colder than anything she was used to. There were times when she seriously considered coming home.\n\nThings are completely different now, though. She's fluent, she's been promoted to a senior position, and she's even training newer staff from Vietnam. Thanks to the money she sends home, her parents have paid off their debts and put a new roof on their house. What I find most interesting is how she's changed as a person. When she comes back for Tết, she's more direct and more organised, and she jokes that she's become a bit Japanese.\n\nAs for how I feel, I'm incredibly proud of her, but I do miss her, because we used to be very close. I think her decision was a brave one, and it's made me think much more seriously about studying abroad myself.",
    },
    part3: [
      "Why do people choose to move abroad for work, and what do they give up?",
      "How does migration change the places that people leave behind?",
      "Is it possible to belong fully to two countries at the same time?",
    ],
    phrases: [
      "The main reason … was …, to be honest.",
      "There were times when …",
      "Things are completely different now, though.",
      "Thanks to …, …",
      "What I find most interesting is …",
      "As for how I feel, …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (table)",
        task: 1,
        prompt:
          "The table below shows the main reasons for moving given by people who arrived in three cities in 2024 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Main reason for moving given by new arrivals, 2024 (% of respondents)",
          head: ["Reason", "Northport", "Eastvale", "Southbay"],
          rows: [
            ["Job opportunities", "46", "38", "29"],
            ["Higher wages", "21", "27", "18"],
            ["Education", "15", "8", "24"],
            ["Joining family", "10", "17", "14"],
            ["Better public services", "8", "10", "15"],
          ],
        },
        target: "170–200 words (the test asks for at least 150)",
        plan: [
          { role: "Intro", idea: "Paraphrase the table", develop: ["main reasons for moving", "new arrivals, three cities, 2024"] },
          { role: "Overview", idea: "Two key features, no numbers", develop: ["jobs: top reason everywhere", "jobs + wages = majority in Northport and Eastvale; Southbay more balanced"] },
          { role: "Body 1", idea: "Northport and Eastvale", develop: ["Northport 46% + 21% = 67%", "Eastvale 65%; wages 27%; family 17% (highest)"] },
          { role: "Body 2", idea: "Southbay", develop: ["jobs 29%, wages 18%", "education 24% = 3 × Eastvale (8%); services 15% vs 8% and 10%"] },
        ],
        model:
          "The table shows the main reasons that people who moved to three cities, Northport, Eastvale and Southbay, gave for their move in 2024.\n\nOverall, job opportunities were the most frequently cited reason in all three cities, and economic motives (jobs and wages together) accounted for the majority of responses in Northport and Eastvale. Southbay, however, stood out because education and public services played a much larger role there.\n\nIn Northport, almost half of newcomers (46%) said they had moved for work, while a further 21% mentioned higher wages, giving a combined total of 67%. The equivalent figure for Eastvale was 65%, although wages mattered more there (27%), and the proportion who came to join family, at 17%, was the highest of the three cities.\n\nSouthbay presented a more balanced picture. Only 29% of arrivals moved for jobs and 18% for wages, whereas education accounted for 24%, three times the figure for Eastvale (8%). Better public services were also cited by 15% of respondents, compared with 8% in Northport and 10% in Eastvale. Finally, joining family was mentioned by between 10% and 17% of newcomers in every city.",
        trap:
          "Do not describe every number in the same order as the table. Group the data: here, the two economic reasons together, and Southbay as the city that breaks the pattern. Grouping is what lifts Coherence and Cohesion to Band 7+.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (problem and solution)",
        task: 2,
        prompt:
          "In many countries, large numbers of young people are leaving rural areas to live and work in cities. What problems does this cause for rural communities? What measures could be taken to solve these problems? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "270–320 words (the test asks for at least 250)",
        plan: [
          { role: "Introduction", idea: "Background + say the essay covers problems and measures", develop: ["income for families, but difficulties for those left behind"] },
          { role: "Body 1", idea: "Two problems, explained", develop: ["demographic: elderly + children left; grandparents as carers; farms short of workers", "loss of skills and leadership: the likely innovators leave"] },
          { role: "Body 2", idea: "Three measures, each linked to a problem", develop: ["loans + training for returnees", "rural internet and roads → jobs in the countryside", "care services for the elderly"] },
          { role: "Conclusion", idea: "Summarise problems and solutions", develop: ["migration will not stop; make it benefit the countryside"] },
        ],
        model:
          "In many developing economies, including Vietnam, the steady movement of young adults from the countryside to the cities has become one of the defining trends of the past thirty years. While this migration brings income to rural families, it also creates serious difficulties for the communities left behind, which call for action from both national and local authorities.\n\nThe most visible problem is demographic. When most people aged between twenty and forty leave a village, those who remain are mainly elderly people and young children. Grandparents often become full-time carers for their grandchildren at an age when they themselves need support, and farms may be left without enough workers at harvest time. A second, less obvious consequence is the loss of skills and leadership. The young, educated residents most likely to start businesses or modernise farming methods are precisely those most likely to leave, so rural economies can become trapped in low-productivity activities.\n\nSeveral measures could reduce these problems. First, governments could encourage return migration by offering low-interest loans and business training to migrants who come home with savings and urban experience, since many already wish to return to care for ageing parents. Second, investment in rural infrastructure, particularly reliable internet connections and better roads, would allow some jobs, such as online sales or software support, to be done from the countryside. Finally, local authorities could strengthen care services for the elderly, so that the burden on grandparents is shared more fairly.\n\nIn conclusion, rural depopulation leaves villages short of both workers and future leaders, and places heavy demands on older residents. Although migration to the cities is unlikely to stop, well-designed support for returnees, better rural infrastructure and stronger care services could ensure that the countryside benefits from migration rather than simply losing its young people.",
        trap:
          "Answer BOTH questions with roughly equal weight, and link each measure to a problem you have described. A long list of problems with one short line of solutions loses marks for Task Response.",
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
