/** B2 Unit 7, "Crime and justice". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_07: CourseUnit = {
  level: "B2",
  no: 7,
  code: "B2-07",
  title: "Crime and justice",
  theme: "Society",
  topic: "society",
  ielts: "B2 First Writing: essay and report; B2 First Speaking: long turn and collaborative task",
  goals: [
    "read a news feature about a theft and how the case ended, and match headings to paragraphs",
    "use modals of deduction (must, might, can't) to talk about the present and the past",
    "follow a radio discussion in which people work out what has happened",
    "say must have, might have and can't have in their weak forms",
    "compare photographs of people dealing with crime, speculate about what happened, and discuss with a partner how to make a neighbourhood safer (B2 First Speaking)",
    "write a B2 First essay on crime and punishment and a report on making a town centre safer in the evenings",
  ],

  warmup: {
    intro: "Work in pairs. You come home and find your front door open, but nothing is missing.",
    questions: [
      "What are three possible explanations?",
      "Which explanation is the most likely? Which one is impossible?",
      "What would you do next?",
    ],
  },

  reading: {
    title: "The bowl that came home",
    lead: "When a 300-year-old bowl disappeared from a small museum in Huế, police had very little to go on. The way the case ended surprised almost everyone.",
    paras: [
      "On a wet Monday morning in March, Jade Taylor unlocked the doors of the small ceramics museum that her family has run in Huế for three generations, and noticed immediately that something was wrong. A glass case in the main room was empty. The most valuable object in the collection, a blue-and-white bowl made around 1720, had disappeared. Her first thought was that she must have forgotten to lock the case, but the key was still in her desk drawer, where she always kept it. There was no broken glass, there was no damage to the doors, and nothing else was missing.",
      "Police officers who examined the scene quickly ruled out several possibilities. \"The thief can't have broken in,\" Inspector Dylan Wilson told reporters that afternoon. \"All the locks were working and the alarm didn't go off. Whoever took the bowl must have had a key, or must have been inside the building when it closed.\" The museum's cameras offered only one clue. The camera in the main room had stopped recording at 6.15 on Sunday evening, which, the inspector said, \"can't have been a coincidence\".",
      "Over the following days, local newspapers and social media filled with theories. Some people suggested that a professional gang might have stolen the bowl to order for a foreign collector. Others thought it could have been an inside job. Ms Taylor herself refused to guess. \"Twelve people have keys to this building, and I trust every one of them,\" she said. \"Someone may have copied a key without our knowledge. I simply don't know.\"",
      "The answer came eleven days later, when a young man walked into the city's main police station carrying a cardboard box. Inside, wrapped carefully in a towel, was the bowl. The man, a 22-year-old student who had volunteered at the museum the previous summer, confessed that he had kept a key when his placement ended. He had planned to sell the bowl to pay off debts from a failed online business, but he had not been able to sleep since taking it. \"He must have realised that the bowl would be impossible to sell,\" Inspector Wilson said later. \"Every dealer in the country had seen its photo.\"",
      "The case might have ended with a prison sentence. Instead, the court chose a different route. Because the young man had confessed, had returned the bowl undamaged and had no criminal record, the judge sentenced him to 200 hours of community service and asked him to take part in a restorative justice meeting with Ms Taylor. In such meetings, an offender sits down with the victim of the crime, listens to how it has affected them, and agrees on a way to repair the harm.",
      "Supporters of restorative justice argue that it reduces reoffending, especially among young people who have committed minor offences. One study of 1,500 young offenders in three countries found that those who took part in such meetings were about a quarter less likely to commit another crime within two years than those who received a short prison sentence. In some countries, such meetings are now offered to almost every young person who admits a first minor offence. Critics, however, say that the approach can seem too soft, and that it only works when the victim is willing to take part.",
      "For Ms Jade, the meeting was harder than she had expected. \"I was angry, and I wanted him to understand that this bowl is part of our family's history,\" she says. \"But he must have felt terrible, because at first he couldn't even look at me.\" Part of his community service was spent at the museum, cleaning and cataloguing the collection. \"He's actually very good at it,\" she admits with a smile. \"Perhaps he should have studied history instead of business.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "headings",
        title: "Reading skills: Matching headings",
        instruction: "The reading has seven paragraphs, A–G. Choose the correct heading for paragraphs B, C, E and F from the list of headings. There are more headings than paragraphs.",
        headings: [
          "Public guesses and a cautious owner",
          "Clues that point to someone with access",
          "A dealer makes an offer",
          "A sentence focused on repairing harm",
          "Evidence and doubts about a different approach",
          "New security cameras for the museum",
          "Police ask the public for information",
        ],
        items: [
          { para: "Paragraph B", answer: 1 },
          { para: "Paragraph C", answer: 0 },
          { para: "Paragraph E", answer: 3 },
          { para: "Paragraph F", answer: 4 },
        ],
      },
      {
        kind: "match",
        title: "B2 First Reading Part 7: Multiple matching",
        instruction: "For questions 1–6, choose from the paragraphs (A–G). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        items: [
          {
            q: "In which paragraph does the writer describe how the theft was first noticed?",
            answer: 0,
          },
          {
            q: "explain why the police believed the thief did not force their way in?",
            answer: 1,
          },
          {
            q: "say that the museum owner would not suggest who might be responsible?",
            answer: 2,
          },
          {
            q: "explain why the stolen object could not easily be sold?",
            answer: 3,
          },
          {
            q: "describe what happens when an offender meets the person they harmed?",
            answer: 4,
          },
          {
            q: "give the results of research comparing two ways of dealing with offenders?",
            answer: 5,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the reading for each answer.",
        items: [
          "The missing bowl was made around [[1720]].",
          "The young man brought the bowl back in a [[cardboard box]].",
          "The court gave him [[200 hours]] of community service.",
          "Young offenders who took part in restorative meetings were about [[a quarter]] less likely to commit another crime.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["rule out", "phrasal verb", "decide that something is not possible", "Doctors have ruled out a serious illness."],
      ["clue", "noun", "a piece of information that helps you find an answer", "The footprints were the only clue to where the dog had gone."],
      ["coincidence", "noun", "two things that happen together by chance, not by plan", "It was a coincidence that we were on the same train."],
      ["theory", "noun", "an idea that tries to explain something", "My theory is that the cat opened the door itself."],
      ["inside job", "noun", "a crime done by someone who works in or belongs to the place", "The bank robbery was an inside job: an employee helped the thieves."],
      ["confess", "verb", "say that you have done something wrong", "He confessed that he had broken the window."],
      ["criminal record", "noun", "an official list of the crimes a person has committed", "You can't work as a teacher if you have a criminal record."],
      ["sentence", "verb / noun", "officially give a punishment in court; the punishment itself", "She was sentenced to two years in prison."],
      ["community service", "noun", "unpaid work for the local area, given as a punishment", "The teenagers did community service, cleaning the riverbank."],
      ["offender", "noun", "a person who has committed a crime", "Young offenders often need help with education."],
      ["victim", "noun", "a person who has been harmed by a crime", "The police asked victims of the scam to come forward."],
      ["reoffend", "verb", "commit another crime after being punished", "Education in prison makes people less likely to reoffend."],
      ["minor", "adjective", "small and not very serious", "He was fined for a minor traffic offence."],
      ["critic", "noun", "a person who says what is wrong with an idea or plan", "Critics say the new law is too strict."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Police have [[ruled out]] the idea that the fire was started on purpose.",
          "It was pure [[coincidence]] that the two thieves were caught on the same day.",
          "The judge [[sentenced]] him to six months in prison.",
          "Because she had no [[criminal record]], she was given a fine instead.",
          "The only [[clue]] was a muddy footprint on the kitchen floor.",
          "Programmes that teach job skills help offenders not to [[reoffend]].",
        ],
      },
    ],
  },

  grammar: {
    title: "Modals of deduction: present and past",
    notice: "Find these sentences in the reading. Which ones are about the present and which are about the past? How sure is the speaker in each one? The thief can't have broken in. / Whoever took the bowl must have had a key. / A professional gang might have stolen the bowl. / He must have realised that the bowl would be impossible to sell.",
    rules: [
      ["must / can't + infinitive (present)", "it must be someone who lives or works in the building", "You are almost sure about now. must = I'm sure it's true; can't = I'm sure it's not true."],
      ["might / may / could + infinitive (present)", "It could be a driver, I suppose", "Possible, but you are not sure."],
      ["must have + past participle", "Whoever took the bowl must have had a key", "You are almost sure something happened in the past, because of the evidence."],
      ["can't / couldn't have + past participle", "The thief can't have broken in", "You are almost sure something did NOT happen in the past."],
      ["might / may / could have + past participle", "a professional gang might have stolen the bowl to order", "It is possible that something happened in the past, but you don't know."],
    ],
    signals: {
      head: ["How sure?", "Present", "Past"],
      rows: [
        ["almost certainly true", "must be / must know", "must have been / must have known"],
        ["possibly true", "might / may / could be", "might / may / could have been"],
        ["almost certainly not true", "can't / couldn't be", "can't / couldn't have been"],
      ],
    },
    vn: "Người Việt hay nói \"He must stole it\" (chắc là đã lấy). Khi đoán về quá khứ, luôn dùng must / might / can't + have + V3: He must have stolen it. Và \"chắc chắn không\" là can't have, không phải mustn't have (mustn't = cấm).",
    trap: [
      { wrong: "He must took the key when he left.", right: "He must have taken the key when he left.", why: "For the past, use must have + past participle, not must + past simple." },
      { wrong: "She mustn't have known about the camera.", right: "She can't have known about the camera.", why: "In deduction, the negative of must is can't. mustn't means it is not allowed." },
      { wrong: "They could stole it to order.", right: "They could have stolen it to order.", why: "could + have + past participle for a past possibility." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the modal that fits the evidence.",
        items: [
          { q: "The lights are off and nobody answers the door. They ___ out.", options: ["must be", "can't be", "must have"], answer: 0 },
          { q: "He was in Đà Nẵng all weekend, so he ___ the money on Saturday in Hà Nội.", options: ["must have taken", "can't have taken", "might take"], answer: 1 },
          { q: "I'm not sure where my phone is. I ___ it on the bus.", options: ["can't have left", "might have left", "must leave"], answer: 1 },
          { q: "Her eyes are red. She ___ been crying.", options: ["can't have", "must have", "mustn't have"], answer: 1 },
          { q: "The window isn't broken, so the thief ___ in that way.", options: ["can't have got", "must have got", "might get"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the deductions",
        instruction: "Use must, might or can't and the correct form of the verb in brackets.",
        items: [
          "There's a wet umbrella by the door. Someone (come) [[must have come]] in from the rain.",
          "Max got 98% in the test. He (find) [[can't have found|couldn't have found]] it very difficult.",
          "Laura isn't answering her phone. She (be) [[might be|may be|could be]] in a meeting, but I'm not sure.",
          "The parcel arrived without a name. Your aunt (send) [[might have sent|may have sent|could have sent]] it; she sometimes forgets to write her name.",
          "That can't be Mr Johnson. He (be) [[must be]] in Huế today; he told me he was going there.",
        ],
      },
      {
        kind: "open",
        title: "C. Speculate",
        instruction: "Write one sentence with a modal of deduction for each situation.",
        items: [
          { q: "Your friend arrives at class with sand on her shoes.", answer: "She must have been to the beach. / She might have walked along the river." },
          { q: "Your neighbour's car has been outside his house all week, but his lights are never on.", answer: "He must be away on holiday. / He might have gone abroad." },
          { q: "Your brother says he did his homework, but his books are still in his bag, unopened.", answer: "He can't have done his homework." },
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "The thief must knew the museum very well.", answer: "The thief must have known the museum very well." },
          { q: "She mustn't have heard the alarm, because she didn't wake up.", answer: "She can't have heard the alarm, because she didn't wake up." },
          { q: "Someone might has copied the key.", answer: "Someone might have copied the key." },
        ],
      },
    ],
  },

  listening: {
    title: "Everyday Mysteries: the missing parcels",
    context: "You will hear part of a radio programme. The presenter, Kate, discusses a listener's problem with Mr Johnson, a retired police detective.",
    speakers: {
      Kate: "female, Vietnamese, radio presenter, fluent English, lively",
      "Mr Johnson": "male, Vietnamese, older man, retired police detective, calm and thoughtful",
    },
    script: [
      ["Kate", "Welcome back to Everyday Mysteries. With me again is retired detective Brian Johnson. Mr Johnson, today's puzzle comes from Lily, who lives in a twenty-storey apartment block in Cầu Giấy. Over the last six weeks, eleven parcels have disappeared from the lobby of her building."],
      ["Mr Johnson", "Eleven. That's a lot. When exactly did they go missing?"],
      ["Kate", "Always on weekdays, and always between two and half past two in the afternoon. That's when the security guard takes his lunch break."],
      ["Mr Johnson", "Then whoever's taking them must know the guard's routine. It can't be a stranger walking in off the street. A stranger wouldn't know when the desk is empty."],
      ["Kate", "Some of Lily's neighbours think it might be a delivery driver."],
      ["Mr Johnson", "It could be a driver, I suppose, but I doubt it. Drivers visit dozens of buildings a day. They'd have to watch this one for weeks to learn the guard's routine. No, it must be someone who lives or works in the building."],
      ["Kate", "OK, here's another detail. The cameras in the lobby don't show anybody leaving the building with a parcel."],
      ["Mr Johnson", "Ah, that's important. Then the parcels must still be inside the building, or at least they must have left it another way. The person can't have walked out of the front door with them. What about the lift?"],
      ["Kate", "The lift has a camera too, and Lily says the management checked it."],
      ["Mr Johnson", "Then they must have used the stairs. Where do the stairs go?"],
      ["Kate", "Up to the flats, of course, and down to the basement car park."],
      ["Mr Johnson", "So the person might have taken them upstairs to a flat, or they might have gone down to the car park and driven away. What kind of things went missing?"],
      ["Kate", "Mostly small, cheap things. Phone cases, a few books and a pair of headphones."],
      ["Mr Johnson", "That tells us something too. A professional thief wouldn't bother with phone cases. I'd say it's probably a young person, maybe a teenager who's bored, or someone who's testing whether they can get away with it."],
      ["Kate", "So what should Lily do?"],
      ["Mr Johnson", "Three things. First, ask the management to put a camera in the stairwell. Second, ask the delivery companies to use the parcel lockers in the car park, not the lobby. And third, and this is important, don't post accusations online. She might be wrong, and a false accusation can do real harm to a family."],
      ["Kate", "And should she call the police, even though the things were cheap?"],
      ["Mr Johnson", "Yes, she should definitely report it. If nobody reports small crimes, the police can't see the pattern."],
      ["Kate", "Wise words. Lily, let us know what happens!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "B2 First Listening Part 4: Multiple choice",
        instruction: "For each question, choose the best answer (A, B or C).",
        items: [
          { q: "Why does Mr Johnson think a stranger is not responsible?", options: ["Strangers cannot enter the building.", "A stranger would not know the guard's routine.", "The guard knows every visitor."], answer: 1 },
          { q: "What does the type of missing item suggest to Mr Johnson?", options: ["The thief is probably not a professional.", "The thief sells the items online.", "The thief works for a delivery company."], answer: 0 },
          { q: "What does Mr Johnson warn Lily not to do?", options: ["call the police", "complain to the management", "accuse anyone online"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B2 First Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence. Write ONE WORD AND/OR A NUMBER, or a short phrase, as you hear it.",
        items: [
          "The building in Cầu Giấy has [[twenty|20]] storeys.",
          "In six weeks, [[eleven|11]] parcels have gone missing.",
          "The parcels disappear while the security guard takes his lunch [[break]].",
          "The thief probably used the [[stairs]], not the lift.",
          "The missing items include phone cases, books and [[headphones]].",
          "The first suggestion is to put a camera in the [[stairwell]].",
          "The second suggestion is that deliveries go to the parcel [[lockers]] in the car park.",
        ],
      },
    ],
  },

  pron: {
    title: "Weak forms: must have, might have, can't have",
    explain: [
      "In natural speech, have after a modal is weak: must have = /ˈmʌstəv/, might have = /ˈmaɪtəv/, could have = /ˈkʊdəv/, can't have = /ˈkɑːntəv/. In fast speech, the /v/ can almost disappear: /ˈmʌstə/.",
      "Stress the modal and the main verb, not have: He MUST have TAKEN it. She CAN'T have KNOWN.",
      "The weak form sounds like of, but we never write must of or could of.",
    ],
    drill: [
      "He must have had a key.",
      "She can't have known.",
      "They might have used the stairs.",
      "It could have been a mistake.",
      "You must have been worried.",
      "He can't have walked out of the front door.",
      "Someone may have copied the key.",
    ],
    practice: [
      {
        kind: "gaps",
        title: "Write what you hear",
        instruction: "Your teacher reads each sentence fast. Write the full form of the words in brackets.",
        items: [
          "The thief (/ˈmʌstəv/) [[must have]] known the building well.",
          "She (/ˈkɑːntəv/) [[can't have|cannot have]] seen us.",
          "They (/ˈmaɪtəv/) [[might have]] taken the bus.",
          "It (/ˈkʊdəv/) [[could have]] been an accident.",
          "We (/ˈʃʊdəv/) [[should have]] locked the door.",
          "You (/ˈmʌstə/) [[must have]] been tired after the trip.",
        ],
      },
    ],
  },

  speaking: {
    exam: "B2 First",
    part1: [
      "Do you feel safe in the area where you live? Why?",
      "Have you ever lost something valuable?",
      "Do you enjoy watching crime films or reading detective stories?",
      "How do people in your neighbourhood help each other?",
    ],
    pictures: [
      "A police officer is talking to a woman outside a shop with a broken window. The woman is pointing down the street.",
      "Several teenagers in bright orange jackets are cleaning graffiti off a wall in a park, watched by an adult with a clipboard.",
    ],
    longTurn: {
      task: "Your photographs show people dealing with crime in different ways. Compare the photographs, and say what might have happened in each situation.",
      question: "What might have happened in each situation?",
      partner: "Which situation do you think is more serious? Why?",
    },
    collab: {
      task: "Here are some ideas for making a neighbourhood safer, and a question for you to discuss.",
      question: "How well might these ideas make a neighbourhood safer?",
      prompts: ["more street lights", "security cameras", "more police on foot", "youth clubs for teenagers", "neighbours who know each other"],
      decide: "Which idea would work best in the long term?",
    },
    model: {
      band: "B2 First: a strong answer (Grade A)",
      text:
        "In both pictures, people are dealing with the results of a crime. The first shows a police officer talking to a woman outside a shop, while in the second, some teenagers are cleaning graffiti off a wall.\n\nIn the first photo, the shop window is broken, so someone must have tried to break in, perhaps during the night. The woman is pointing down the street, so she might have seen the person running away. She can't be the owner, though, because she doesn't look upset enough. Maybe she's a witness.\n\nThe teenagers in the second picture must have done something wrong, perhaps painting the graffiti themselves. They're wearing orange jackets, which suggests this is community service. They don't look very happy, but at least they're repairing the damage.\n\nI'd say the first situation is more serious, because breaking into a shop can't be compared with painting a wall.",
    },
    part4: [
      "Why do you think some young people break the law?",
      "How might crime change in the future as more people shop and bank online?",
      "Why do you think some people never report small crimes to the police?",
    ],
    phrases: [
      "someone must have tried to …",
      "she might have seen …",
      "She can't be the owner, though.",
      "which suggests this is …",
      "They must have done something wrong.",
      "What do you think about …?",
      "I'm not convinced that would …",
      "In the long term, …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · B2 First Part 1 (essay)",
        task: 2,
        prompt:
          "In your English class you have been talking about crime and punishment. Now, your English teacher has asked you to write an essay.\n\nWrite an essay using all the notes and giving reasons for your point of view.\n\nShould young people who commit minor crimes do community service instead of going to prison?\n\nNotes. Write about:",
        notes: ["the effect of prison on young people", "repairing the harm they have done", "your own idea"],
        target: "Write your essay in 140–190 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "Agree: community service for minor crimes", develop: [] },
          { role: "Note 1", idea: "Prison", develop: ["meet older criminals; a record makes jobs hard; many reoffend"] },
          { role: "Note 2", idea: "Repairing harm", develop: ["clean graffiti, help in a park: see the effect of what they did"] },
          { role: "Own idea", idea: "Victims", develop: ["victims want to see justice; service must be properly supervised"] },
          { role: "Conclusion", idea: "Community service, with prison for serious or repeated crimes", develop: [] },
        ],
        model:
          "When a teenager is caught shoplifting or damaging property, should they be locked up? In my opinion, community service is a much better punishment for minor crimes.\n\nThe main problem with prison is that it can make young offenders worse. Inside, they spend their days with older criminals, and when they leave, a criminal record makes it very hard to find a job. It is hardly surprising that many of them reoffend.\n\nCommunity service, by contrast, asks young people to repair the harm they have done. Cleaning graffiti or working in a park shows them the effect of their actions on real people, and it keeps them in their families and schools.\n\nHowever, victims must also feel that justice has been done. For this reason, community service has to be properly supervised, and it cannot be a soft option that offenders can simply ignore.\n\nTo sum up, I believe community service should be the normal punishment for minor crimes, while prison should be kept for serious or repeated offences.",
        trap: "Keep to the question: it is about minor crimes by young people. Writing about murder or prison in general goes off the point.",
      },
      {
        label: "Writing 2 · B2 First Part 2 (report)",
        task: 2,
        prompt:
          "Your town council wants to make the town centre safer and more pleasant in the evenings. You have been asked to write a report for the council. In your report, you should describe the main problems in the town centre at night and suggest what could be done about them.\n\nWrite your report.",
        target: "Write your answer in 140–190 words in an appropriate style.",
        plan: [
          { role: "Introduction", idea: "Aim of the report; how the information was collected", develop: ["talked to 30 young people and shop owners"] },
          { role: "Problems", idea: "Heading: Main problems", develop: ["dark side streets", "bikes stolen near the station", "nothing for teenagers to do"] },
          { role: "Suggestions", idea: "Heading: Recommendations", develop: ["more lights", "guarded bike park", "a youth centre open until 10 pm"] },
          { role: "Conclusion", idea: "Which one first", develop: ["lights: cheapest and quickest"] },
        ],
        model:
          "Report on safety in the town centre\n\nIntroduction\nThis report describes the main problems in the town centre in the evenings and suggests some improvements. The information comes from conversations with thirty young people and several shop owners.\n\nMain problems\nMany people said they felt nervous in the side streets around the market, which are very dark after eight o'clock. Bicycles are often stolen near the station, and shop owners complained about groups of teenagers who gather outside their shops because there is nowhere else for them to go.\n\nRecommendations\nFirst of all, more street lights should be put up in the side streets, as most people felt this would make the biggest difference. Secondly, a guarded bicycle park near the station would reduce theft. Finally, the council could open a youth centre with sports and music until ten o'clock, giving teenagers somewhere to meet.\n\nConclusion\nThe new street lights would be the cheapest and quickest change, so I recommend starting with them.",
      },
    ],
  },

  study: {
    grammar: [
      ["must have + past participle (almost sure: past)", "Whoever took the bowl must have had a key", "the evidence makes you sure something happened"],
      ["can't have + past participle (almost sure: not true)", "The thief can't have broken in", "the evidence makes you sure something did NOT happen"],
      ["might have + past participle (possible: past)", "a professional gang might have stolen the bowl to order", "may have / could have mean the same"],
      ["must + infinitive (almost sure: present)", "it must be someone who lives or works in the building", "a deduction about now"],
    ],
    vocab: [
      ["rule out", "decide that something is not possible"],
      ["clue", "information that helps you find an answer"],
      ["confess", "say that you have done something wrong"],
      ["criminal record", "an official list of a person's crimes"],
      ["community service", "unpaid work given as a punishment"],
      ["reoffending", "committing another crime after punishment"],
    ],
    phrases: ["ruled out several possibilities", "the alarm didn't go off", "an inside job", "stolen the bowl to order", "pay off debts", "had no criminal record", "repair the harm", "get away with it"],
    sentences: [
      "The thief can't have broken in.",
      "He must have realised that the bowl would be impossible to sell.",
      "She might be wrong, and a false accusation can do real harm to a family.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "The door wasn't damaged, so the thief must [[have]] had a key.",
        "He was abroad at the time, so he [[can't|couldn't]] have taken it.",
        "The police have ruled [[out]] the idea of a professional gang.",
        "The student [[confessed]] that he had kept a key.",
        "Instead of prison, the judge gave him 200 hours of community [[service]].",
        "Nobody answers the phone. They [[might|may|could|must]] be on holiday.",
      ],
    },
  ],

  vnTip: "Khi thảo luận ở Speaking Part 3 và Part 4, đừng chỉ nói \"I think\". Hãy thay bằng các mức độ chắc chắn khác nhau: It must be…, It might be…, It can't be…, và với quá khứ: must have / might have / can't have + V3. Nói nhanh, nhẹ \"have\" thành /əv/.",
};
