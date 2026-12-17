/** B2 Unit 7, "Crime and justice". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_07: CourseUnit = {
  level: "B2",
  no: 7,
  code: "B2-07",
  title: "Crime and justice",
  theme: "Society",
  topic: "society",
  ielts: "Speaking Part 3: speculating about causes and the future; modals of deduction for careful reasoning",
  goals: [
    "read a news feature about a theft and how the case ended, and match headings to paragraphs",
    "use modals of deduction (must, might, can't) to talk about the present and the past",
    "follow a radio discussion in which people work out what has happened",
    "say must have, might have and can't have in their weak forms",
    "speculate about causes and the future in Speaking Part 3",
    "write a report on a table of crime figures and an opinion essay about punishment",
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
      "On a wet Monday morning in March, Trần Thị Ngọc unlocked the doors of the small ceramics museum that her family has run in Huế for three generations, and noticed immediately that something was wrong. A glass case in the main room was empty. The most valuable object in the collection, a blue-and-white bowl made around 1720, had disappeared. Her first thought was that she must have forgotten to lock the case, but the key was still in her desk drawer, where she always kept it. There was no broken glass, there was no damage to the doors, and nothing else was missing.",
      "Police officers who examined the scene quickly ruled out several possibilities. \"The thief can't have broken in,\" Inspector Lê Văn Đức told reporters that afternoon. \"All the locks were working and the alarm didn't go off. Whoever took the bowl must have had a key, or must have been inside the building when it closed.\" The museum's cameras offered only one clue. The camera in the main room had stopped recording at 6.15 on Sunday evening, which, the inspector said, \"can't have been a coincidence\".",
      "Over the following days, local newspapers and social media filled with theories. Some people suggested that a professional gang might have stolen the bowl to order for a foreign collector. Others thought it could have been an inside job. Ms Ngọc herself refused to guess. \"Twelve people have keys to this building, and I trust every one of them,\" she said. \"Someone may have copied a key without our knowledge. I simply don't know.\"",
      "The answer came eleven days later, when a young man walked into the city's main police station carrying a cardboard box. Inside, wrapped carefully in a towel, was the bowl. The man, a 22-year-old student who had volunteered at the museum the previous summer, confessed that he had kept a key when his placement ended. He had planned to sell the bowl to pay off debts from a failed online business, but he had not been able to sleep since taking it. \"He must have realised that the bowl would be impossible to sell,\" Inspector Đức said later. \"Every dealer in the country had seen its photo.\"",
      "The case might have ended with a prison sentence. Instead, the court chose a different route. Because the young man had confessed, had returned the bowl undamaged and had no criminal record, the judge sentenced him to 200 hours of community service and asked him to take part in a restorative justice meeting with Ms Ngọc. In such meetings, an offender sits down with the victim of the crime, listens to how it has affected them, and agrees on a way to repair the harm.",
      "Supporters of restorative justice argue that it reduces reoffending, especially among young people who have committed minor offences. One study of 1,500 young offenders in three countries found that those who took part in such meetings were about a quarter less likely to commit another crime within two years than those who received a short prison sentence. In some countries, such meetings are now offered to almost every young person who admits a first minor offence. Critics, however, say that the approach can seem too soft, and that it only works when the victim is willing to take part.",
      "For Ms Ngọc, the meeting was harder than she had expected. \"I was angry, and I wanted him to understand that this bowl is part of our family's history,\" she says. \"But he must have felt terrible, because at first he couldn't even look at me.\" Part of his community service was spent at the museum, cleaning and cataloguing the collection. \"He's actually very good at it,\" she admits with a smile. \"Perhaps he should have studied history instead of business.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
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
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the reading? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Ms Ngọc's family has run the museum for three generations.", answer: "TRUE" },
          { q: "Several objects were taken from the museum.", answer: "FALSE" },
          { q: "The camera in the main room was not recording on Sunday night.", answer: "TRUE" },
          { q: "The young man showed the bowl to a dealer before he returned it.", answer: "NOT GIVEN" },
          { q: "The judge sent the young man to prison for a short time.", answer: "FALSE" },
          { q: "Ms Ngọc has offered the young man a paid job at the museum.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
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
          "Minh got 98% in the test. He (find) [[can't have found|couldn't have found]] it very difficult.",
          "Lan isn't answering her phone. She (be) [[might be|may be|could be]] in a meeting, but I'm not sure.",
          "The parcel arrived without a name. Your aunt (send) [[might have sent|may have sent|could have sent]] it; she sometimes forgets to write her name.",
          "That can't be Mr Bình. He (be) [[must be]] in Huế today; he told me he was going there.",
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
    context: "You will hear part of a radio programme. The presenter, Thu, discusses a listener's problem with Mr Bình, a retired police detective.",
    speakers: {
      Thu: "female, Vietnamese, radio presenter, fluent English, lively",
      "Mr Bình": "male, Vietnamese, older man, retired police detective, calm and thoughtful",
    },
    script: [
      ["Thu", "Welcome back to Everyday Mysteries. With me again is retired detective Phạm Quốc Bình. Mr Bình, today's puzzle comes from Linh, who lives in a twenty-storey apartment block in Cầu Giấy. Over the last six weeks, eleven parcels have disappeared from the lobby of her building."],
      ["Mr Bình", "Eleven. That's a lot. When exactly did they go missing?"],
      ["Thu", "Always on weekdays, and always between two and half past two in the afternoon. That's when the security guard takes his lunch break."],
      ["Mr Bình", "Then whoever's taking them must know the guard's routine. It can't be a stranger walking in off the street. A stranger wouldn't know when the desk is empty."],
      ["Thu", "Some of Linh's neighbours think it might be a delivery driver."],
      ["Mr Bình", "It could be a driver, I suppose, but I doubt it. Drivers visit dozens of buildings a day. They'd have to watch this one for weeks to learn the guard's routine. No, it must be someone who lives or works in the building."],
      ["Thu", "OK, here's another detail. The cameras in the lobby don't show anybody leaving the building with a parcel."],
      ["Mr Bình", "Ah, that's important. Then the parcels must still be inside the building, or at least they must have left it another way. The person can't have walked out of the front door with them. What about the lift?"],
      ["Thu", "The lift has a camera too, and Linh says the management checked it."],
      ["Mr Bình", "Then they must have used the stairs. Where do the stairs go?"],
      ["Thu", "Up to the flats, of course, and down to the basement car park."],
      ["Mr Bình", "So the person might have taken them upstairs to a flat, or they might have gone down to the car park and driven away. What kind of things went missing?"],
      ["Thu", "Mostly small, cheap things. Phone cases, a few books and a pair of headphones."],
      ["Mr Bình", "That tells us something too. A professional thief wouldn't bother with phone cases. I'd say it's probably a young person, maybe a teenager who's bored, or someone who's testing whether they can get away with it."],
      ["Thu", "So what should Linh do?"],
      ["Mr Bình", "Three things. First, ask the management to put a camera in the stairwell. Second, ask the delivery companies to use the parcel lockers in the car park, not the lobby. And third, and this is important, don't post accusations online. She might be wrong, and a false accusation can do real harm to a family."],
      ["Thu", "And should she call the police, even though the things were cheap?"],
      ["Mr Bình", "Yes, she should definitely report it. If nobody reports small crimes, the police can't see the pattern."],
      ["Thu", "Wise words. Linh, let us know what happens!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Listen once. Choose the correct answer, A, B or C.",
        items: [
          { q: "Why does Mr Bình think a stranger is not responsible?", options: ["Strangers cannot enter the building.", "A stranger would not know the guard's routine.", "The guard knows every visitor."], answer: 1 },
          { q: "What does the type of missing item suggest to Mr Bình?", options: ["The thief is probably not a professional.", "The thief sells the items online.", "The thief works for a delivery company."], answer: 0 },
          { q: "What does Mr Bình warn Linh not to do?", options: ["call the police", "complain to the management", "accuse anyone online"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Listen again. Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        items: [
          "Building: [[twenty|20]] storeys, in Cầu Giấy",
          "Parcels missing in six weeks: [[eleven|11]]",
          "Time: while the security guard takes his lunch [[break]]",
          "The thief probably used the [[stairs]], not the lift",
          "Missing items: phone cases, books and [[headphones]]",
          "Advice 1: put a camera in the [[stairwell]]",
          "Advice 2: deliveries should go to the parcel [[lockers]] in the car park",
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
    part1: [
      "Do you feel safe in the area where you live? Why?",
      "Have you ever lost something valuable?",
      "Do you enjoy watching crime films or reading detective stories?",
      "How do people in your neighbourhood help each other?",
    ],
    card: {
      cue: "Describe a time when you lost something important.",
      points: ["what you lost", "when and where you lost it", "what you did to find it"],
      explain: "and explain how you felt about the experience.",
    },
    notes: [
      "wallet, first year at university",
      "Đồng Xuân market with friends; noticed at lunch",
      "worked it out: last used at T-shirt stall; zip closed",
      "walked back; stallholder had kept it",
      "relieved + embarrassed; inside pocket now",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'd like to talk about the time I lost my wallet, which happened about two years ago, when I was in my first year at university.\n\nIt was a Saturday, and I'd gone to Đồng Xuân market with two friends to buy some clothes. We spent the whole morning walking around, and when we stopped for lunch at a little phở place, I reached into my bag to pay and my wallet just wasn't there. It had my student card, my ID card and about five hundred thousand đồng inside.\n\nAt first, honestly, I panicked. Then my friends helped me think it through. I knew I'd had it at the last clothes stall, because I'd paid for a T-shirt there. So I must have lost it either at that stall or somewhere between there and the restaurant, which was only a few hundred metres. One friend said someone might have taken it from my bag in the crowd, but I didn't think so, because the zip was still closed. It can't have been stolen, I thought. I must have just dropped it.\n\nSo we walked back the same way, asking the stallholders. And amazingly, the woman at the T-shirt stall had it! She said I must have put it down on her table while I was looking at another shirt, and she'd kept it in case I came back.\n\nI felt hugely relieved, and also a bit embarrassed. Since then, I've been much more careful. I always keep my wallet in an inside pocket now.",
    },
    part3: [
      "Why do you think some young people break the law?",
      "How might crime change in the future as more people shop and bank online?",
      "Why do you think some people never report small crimes to the police?",
    ],
    phrases: [
      "I'd say it's probably …",
      "It might be because …",
      "I can't be sure, but I imagine …",
      "There must be a reason why …",
      "That can't be the only reason, though.",
      "In the future, it's quite likely that …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (table)",
        task: 1,
        prompt:
          "The table below shows the number of five types of offence reported to the police in the city of Westbrook in 2014 and 2024 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Offences reported to the police in Westbrook (number of cases)",
          head: ["Type of offence", "2014", "2024"],
          rows: [
            ["Online fraud", "1,200", "6,800"],
            ["Bicycle theft", "4,500", "2,100"],
            ["Shoplifting", "3,800", "3,600"],
            ["Burglary", "3,100", "1,700"],
            ["Car theft", "2,600", "900"],
            ["Total", "15,200", "15,100"],
          ],
        },
        target: "at least 150 words (model: about 165)",
        plan: [
          { role: "Intro", idea: "Say what the table shows, in your own words", develop: ["the number of … reported → how many cases of … were reported"] },
          { role: "Overview", idea: "Total almost the same, but a big shift", develop: ["online fraud: from least common to most common", "most traditional crimes fell"] },
          { role: "Body 1", idea: "The big rise", develop: ["online fraud 1,200 → 6,800 (more than fivefold)", "overtook bicycle theft (4,500 in 2014)"] },
          { role: "Body 2", idea: "The falls and the total", develop: ["bicycle theft, burglary, car theft (sharpest fall)", "shoplifting: little change", "total 15,200 → 15,100"] },
        ],
        model:
          "The table compares the number of five types of offence reported to the police in Westbrook in 2014 and 2024.\n\nOverall, while the total number of reported offences hardly changed, there was a dramatic shift away from traditional crimes towards online fraud, which went from being the least common offence to the most common.\n\nOnline fraud rose more than fivefold, from 1,200 cases in 2014 to 6,800 in 2024. As a result, it overtook bicycle theft, which had been the most frequently reported crime at the start of the period, with 4,500 cases.\n\nBy contrast, most other offences fell. Bicycle theft more than halved to 2,100, and burglary dropped from 3,100 to 1,700. In proportional terms, the sharpest decline was in car theft, which fell by around two thirds, from 2,600 to just 900 cases. Shoplifting, however, changed very little, decreasing only slightly from 3,800 to 3,600.\n\nTaken together, these changes meant that the total number of reported offences fell marginally, from 15,200 to 15,100.",
        trap: "Check every number against the table before you finish. Do not explain WHY online fraud rose (more people shopping online, for example): Task 1 reports the data only.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (opinion essay)",
        task: 2,
        prompt:
          "Some people believe that young people who commit minor crimes should do community service rather than be sent to prison. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "at least 250 words (model: about 295)",
        plan: [
          { role: "Introduction", idea: "Frame the question; give a clear position", develop: ["the aim of punishment: suffering or stopping reoffending?", "community service is far better for minor crimes"] },
          { role: "Body 1", idea: "Main reason: less reoffending", develop: ["prison: older criminals, a criminal record, no job", "community service: stays in education, sees the harm"] },
          { role: "Body 2", idea: "Second reason: society benefits", develop: ["prison places are expensive", "unpaid work produces something of value"] },
          { role: "Body 3 + Conclusion", idea: "Answer the other side; restate", develop: ["\"too soft\": supervised, demanding, stronger consequences", "a chance to repair the damage"] },
        ],
        model:
          "When a teenager is caught shoplifting or damaging property, society has to decide whether the main aim of punishment is to make the offender suffer or to stop them offending again. In my view, for minor crimes committed by young people, community service is a far better response than prison.\n\nThe strongest argument for community service is that it reduces the chance of reoffending. Young people who are sent to prison often meet older, more experienced criminals there, and they may leave with new contacts and fewer prospects than before. A criminal record can also make it very difficult to find work, which in turn makes further crime more likely. By contrast, an offender who spends weekends cleaning parks or helping at a care home can stay in education, keep in touch with family and see directly how their actions affect others.\n\nCommunity service also benefits society as a whole. Prison places are expensive, and every bed taken by a sixteen-year-old who stole a phone is a bed that is not available for a serious offender. Unpaid work, on the other hand, produces something of value for the local area.\n\nAdmittedly, some people feel that community service is too soft, and that victims deserve to see real punishment. This concern should be taken seriously. Community service must therefore be properly supervised and genuinely demanding, and offenders who repeatedly break the rules should face stronger consequences.\n\nIn conclusion, although it must not become an easy option, community service is a more effective and more humane punishment than prison for young people who commit minor offences. It gives them the chance to repair the damage they have done, rather than learning how to do more.",
        trap: "\"Admittedly, …\" introduces the other side, but you must then answer it (\"This concern should be taken seriously. … therefore …\"). Do not simply list the other view and move on.",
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

  vnTip: "Khi trả lời Speaking Part 3, đừng chỉ nói \"I think\". Hãy thay bằng các mức độ chắc chắn khác nhau: It must be…, It might be…, It can't be…, và với quá khứ: must have / might have / can't have + V3. Nói nhanh, nhẹ \"have\" thành /əv/.",
};
