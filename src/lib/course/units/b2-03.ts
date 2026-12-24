/** B2 Unit 3, "Global health". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_03: CourseUnit = {
  level: "B2",
  no: 3,
  code: "B2-03",
  title: "Global health",
  theme: "Health",
  topic: "health",
  ielts: "B2 First Writing: essay and report; B2 First Speaking: long turn and collaborative task; B2 First Reading Part 7: multiple matching; B2 First Listening Parts 2 and 4",
  goals: [
    "read an academic-style article and match headings to paragraphs",
    "use the passive in all tenses and structures such as It is said that and is believed to have",
    "follow a talk about a community health event and complete notes",
    "stress long medical and scientific words correctly",
    "compare photographs of people looking after their health, and discuss ideas for healthier living with a partner (B2 First Speaking)",
    "write a B2 First essay on spending more on preventing illness and a report on students' lifestyle",
  ],

  warmup: {
    intro: "Work with a partner. Think about health in your family and in your community.",
    questions: [
      "What simple things do people in your family do to stay healthy?",
      "How has healthcare in Vietnam changed since your grandparents were young?",
      "Which is more important for a country: more hospitals or healthier habits?",
    ],
  },

  reading: {
    title: "Small measures, large effects",
    lead: "Some of the greatest advances in public health have come not from expensive new medicines but from surprisingly simple ideas.",
    paras: [
      "When people think about progress in medicine, they usually picture high-tech hospitals, complex surgery or newly discovered drugs. These are important, of course. However, it is widely agreed among public health experts that many of the largest improvements in human health have been achieved by far simpler means. Clean water, soap, vaccines and clear information are cheap compared with hospital care, yet together they are thought to have saved more lives than almost any other medical development.",
      "Take handwashing. Today it is taught to children in nursery school, but its importance was not understood until the nineteenth century. In the 1840s, a doctor working in a large European hospital noticed that far more mothers were dying after childbirth on wards where doctors also came straight from other work in the hospital, including the examination of patients who had died. When the doctors were made to wash their hands in a cleaning solution, the death rate fell dramatically. Surprisingly, his ideas were rejected by many colleagues at the time, and it was several decades before they were widely accepted.",
      "Clean water has had an even greater effect. Diseases such as cholera are spread through water that has been polluted by human waste. In many cities in the nineteenth century, drinking water was taken directly from rivers, and outbreaks were common. Once proper sewage systems had been built and water began to be filtered, these diseases almost disappeared from those cities. In many parts of the world, this work is still being done today: it is estimated that hundreds of millions of people still have no safe drinking water close to their homes.",
      "Vaccination is perhaps the best-known example of prevention. Smallpox, a disease that had killed millions of people over many centuries, was declared eradicated in 1980 after a long global campaign. Since then, several other diseases have been greatly reduced in the same way. In Vietnam, for example, millions of children have been vaccinated through national programmes since the 1980s, and some illnesses that were once common in villages are now rarely seen. It is often said that a vaccine protects not only the person who receives it but also the people around them, because the disease has fewer chances to spread.",
      "Simple treatments can also make a huge difference. For decades, diarrhoea was one of the main causes of death among young children around the world. Then, in the 1960s and 1970s, a treatment called oral rehydration solution was developed. It is made from clean water, salt and sugar in exact amounts, and it can be given at home by parents. The solution is believed to have saved tens of millions of lives, and it costs very little to produce.",
      "None of these measures works without public trust, however. A new clinic will not be used if people do not believe it can help them, and advice about handwashing will be ignored if it is not explained clearly. For this reason, community health workers are now seen as one of the most valuable parts of any health system. They are usually chosen from the local community, they speak the local language, and they are trusted in a way that a visiting doctor may not be. In many countries, it is these workers who are being asked to explain new health campaigns to families.",
      "Looking ahead, experts warn that new challenges will have to be faced. Diseases can now be carried around the world within hours by air travel, and some medicines are becoming less effective because they have been overused. Yet the lesson of the past two centuries is encouraging. Many of the greatest gains in health were made not in the laboratory but in kitchens, classrooms and village meetings, and the same may well be true in the future.",
    ],
    words: 0,
    tasks: [
      {
        kind: "headings",
        title: "Reading skills: Matching headings",
        instruction: "The text has seven paragraphs, A to G. Choose the correct heading for each paragraph from the list of headings. There are more headings than paragraphs.",
        headings: [
          "A discovery that was ignored at first",
          "Protecting individuals and those around them",
          "Cheap solutions with enormous results",
          "The importance of local people",
          "Why hospitals matter more than prevention",
          "A low-cost cure that parents can give",
          "From polluted rivers to safe drinking water",
          "Reasons for hope despite new problems",
          "The rising cost of modern medicine",
        ],
        items: [
          { para: "Paragraph A", answer: 2 },
          { para: "Paragraph B", answer: 0 },
          { para: "Paragraph C", answer: 6 },
          { para: "Paragraph D", answer: 1 },
          { para: "Paragraph E", answer: 5 },
          { para: "Paragraph F", answer: 3 },
          { para: "Paragraph G", answer: 7 },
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
            q: "In which paragraph does the writer give an example of an idea that was rejected at first?",
            answer: 1,
          },
          {
            q: "mention a problem that still affects many people today?",
            answer: 2,
          },
          {
            q: "explain how protecting one person can also protect others?",
            answer: 3,
          },
          {
            q: "describe a cheap treatment that parents can give at home?",
            answer: 4,
          },
          {
            q: "explain why local people may be trusted more than visitors?",
            answer: 5,
          },
          {
            q: "warn about difficulties that may lie ahead?",
            answer: 6,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "Cholera almost disappeared from many cities once sewage systems were built and water was [[filtered]].",
          "Oral rehydration solution is made from clean water, salt and [[sugar]].",
          "Community health workers are trusted partly because they speak the [[local language]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["public health", "noun", "the health of a whole population, and the work done to protect it", "She works for the city's public health department."],
      ["vaccine", "noun", "a substance given to people to protect them from a disease", "A new flu vaccine is offered every autumn."],
      ["prevention", "noun", "stopping something bad from happening", "Regular exercise plays an important part in the prevention of heart disease."],
      ["outbreak", "noun", "the sudden start of a disease in a place", "There has been an outbreak of flu at the school."],
      ["sewage", "noun", "dirty water and human waste carried away in pipes", "The new sewage system has made the river much cleaner."],
      ["eradicate", "verb", "destroy a disease or problem completely", "Health workers hope to eradicate the disease within ten years."],
      ["campaign", "noun", "a planned set of activities to achieve a goal", "The campaign encourages people to eat less salt."],
      ["treatment", "noun", "medical care for an illness or injury", "The treatment for a broken arm usually takes six weeks."],
      ["dramatically", "adv", "suddenly and by a large amount", "The number of cases fell dramatically after the campaign."],
      ["spread", "verb", "move to more people or places", "Colds spread quickly in crowded classrooms."],
      ["clinic", "noun", "a place where people see a doctor or nurse, smaller than a hospital", "My grandmother goes to the clinic every month."],
      ["overuse", "verb", "use something too much", "If antibiotics are overused, they stop working."],
      ["symptom", "noun", "a sign of an illness, such as a high temperature", "A sore throat is a common symptom of a cold."],
      ["check-up", "noun", "a general medical examination to see if you are healthy", "I have a dental check-up twice a year."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "There has been an [[outbreak]] of flu at my brother's school, so half the class is at home.",
          "My uncle goes to the [[clinic]] every month to have his blood pressure checked.",
          "Antibiotics should not be [[overused]], or they will stop working.",
          "A high temperature is a common [[symptom]] of many illnesses.",
          "The city has started a new [[campaign]] to encourage people to walk more.",
          "Thanks to vaccination, some childhood diseases have almost been [[eradicated]].",
        ],
      },
    ],
  },

  grammar: {
    title: "Passives in all tenses; It is said that …",
    notice:
      "Find these passive verbs in paragraphs B to D. Which tense is each one? it is taught to children / its importance was not understood / Once proper sewage systems had been built / this work is still being done today / millions of children have been vaccinated. Then find two sentences in the text that begin with It is … that.",
    rules: [
      ["Form: be (in any tense) + past participle", "Today it is taught to children in nursery school", "use the passive when the action matters more than who does it, or when the doer is unknown or obvious"],
      ["Tenses: is being done / has been done / had been done", "this work is still being done today", "only the form of be changes; the past participle stays the same"],
      ["Modal passive: modal + be + past participle", "it can be given at home by parents", "add by + the doer only when the doer is important or new information"],
      ["It is said / believed / estimated that + clause", "it is estimated that hundreds of millions of people still have no safe drinking water", "reports a general opinion or a figure without naming who says it; common in academic writing"],
      ["subject + is believed / thought + to have + past participle", "The solution is believed to have saved tens of millions of lives", "the same idea, starting with the subject; to have + past participle for an earlier action"],
    ],
    signals: {
      head: ["Active", "Passive"],
      rows: [
        ["They are building a clinic.", "A clinic is being built."],
        ["They have vaccinated the children.", "The children have been vaccinated."],
        ["They had built sewers.", "Sewers had been built."],
        ["People say that it works.", "It is said that it works. / It is said to work."],
      ],
    },
    vn: "Tiếng Việt dùng \"bị\" hoặc \"được\" cho câu bị động, nên người học hay quên \"be\" (\"The vaccine developed in 1960\") hoặc quên V3 (\"It is make from water\"). Câu bị động tiếng Anh luôn cần đủ hai phần: be + V3.",
    trap: [
      { wrong: "The new hospital built last year.", right: "The new hospital was built last year.", why: "The passive needs be + past participle; without was, the hospital seems to do the building." },
      { wrong: "It is said that vaccines protecting whole communities.", right: "It is said that vaccines protect whole communities.", why: "After It is said that, use a full clause with a normal verb." },
      { wrong: "The patients are being treat in the new ward.", right: "The patients are being treated in the new ward.", why: "Every passive form needs the past participle (-ed or the irregular form)." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "The results of the study ___ next month.", options: ["will publish", "will be published", "are publishing"], answer: 1 },
          { q: "Smallpox ___ in 1980.", options: ["was declared eradicated", "declared eradicated", "has been declared eradicated"], answer: 0 },
          { q: "The new clinic ___ at the moment, so patients are using the old one.", options: ["is building", "has been built", "is being built"], answer: 2 },
          { q: "By the time the doctor arrived, the patient ___ to hospital.", options: ["had already been taken", "has already been taken", "had already taken"], answer: 0 },
          { q: "___ that walking for thirty minutes a day is good for the heart.", options: ["It says", "It is said", "It is saying"], answer: 1 },
          { q: "Clean water is thought ___ more lives than any single medicine.", options: ["to save", "to have saved", "having saved"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Make it passive",
        instruction: "Complete the second sentence so that it means the same as the first. Use a passive form.",
        items: [
          "Nurses measure every patient's blood pressure. → Every patient's blood pressure [[is measured]] by nurses.",
          "They have vaccinated over 90% of children in the district. → Over 90% of children in the district [[have been vaccinated]].",
          "Someone was cleaning the waiting room when we arrived. → The waiting room [[was being cleaned]] when we arrived.",
          "They will open a new health centre next year. → A new health centre [[will be opened]] next year.",
          "People say that green tea is good for you. → It [[is said]] that green tea is good for you.",
        ],
      },
      {
        kind: "gaps",
        title: "C. It is … that / is … to have",
        instruction: "Complete the second sentence so that it means the same as the first.",
        items: [
          "Experts estimate that two million people use the new health app. → It [[is estimated]] that two million people use the new health app.",
          "People believe that the old doctor treated thousands of patients. → The old doctor [[is believed to have treated]] thousands of patients.",
          "People think that the campaign reduced smoking among teenagers. → The campaign [[is thought to have reduced]] smoking among teenagers.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "This medicine must keep in a cool place.", answer: "This medicine must be kept in a cool place." },
          { q: "Many new hospitals have built in Hà Nội since 2010.", answer: "Many new hospitals have been built in Hà Nội since 2010." },
          { q: "It is believed that regular exercise improving sleep.", answer: "It is believed that regular exercise improves sleep." },
        ],
      },
    ],
  },

  listening: {
    title: "Healthy Family Day: a talk at the health station",
    context: "You will hear a community health officer talking to local residents at a ward health station in Hà Nội about a free health event.",
    speakers: {
      "Dr Thornton": "female, Vietnamese, community health officer, clear and friendly",
      Resident: "male, Vietnamese, older resident, polite",
    },
    script: [
      ["Dr Thornton", "Good morning, everyone, and thank you for coming. My name's Dr Thornton, and I'm the community health officer here at the ward health station. I'd like to tell you about our Healthy Family Day, which will be held next month. It's completely free, and everyone in the ward is welcome."],
      ["Dr Thornton", "First, the date. The event will take place on Sunday the twelfth of October, from half past seven in the morning until eleven. Please note that it won't be held here at the health station, because we simply don't have enough space. Instead, it'll be in the hall of the primary school across the road."],
      ["Dr Thornton", "So, what will be offered on the day? Every adult will be given a basic check-up. Your blood pressure will be measured, and your weight and height will be recorded. If you're over forty, a simple blood test for sugar levels will also be carried out. You don't need to bring anything for that, but please don't eat breakfast before the test. A glass of water is fine."],
      ["Dr Thornton", "For children, there'll be eye tests, and our nurses will check that their vaccinations are up to date. So please remember to bring your child's vaccination book. We've also invited a dentist from the district hospital, who'll be giving short talks on looking after children's teeth. Those talks will be repeated every hour, starting at eight."],
      ["Dr Thornton", "Now, a lot of people have asked me why we're doing this. Well, it's been shown again and again that many serious illnesses can be prevented if they're found early. High blood pressure, for example, often has no symptoms at all. Last year, at a similar event in a neighbouring ward, nearly one in five of the adults who were tested were told that their blood pressure was too high, and most of them had no idea."],
      ["Resident", "Excuse me, doctor. Do we need to book in advance?"],
      ["Dr Thornton", "Good question. You don't have to, but it's strongly recommended, because we can only see about three hundred people. You can book by phone or in person at the reception desk here."],
      ["Resident", "And what if we can't come on that day?"],
      ["Dr Thornton", "Then don't worry. The station is open for check-ups every Wednesday afternoon, and the tests are exactly the same. The only difference is that there won't be a dentist."],
      ["Dr Thornton", "One last thing. We're looking for volunteers to help on the day, mainly to welcome people and to help older residents fill in their forms. If you're interested, please speak to my colleague Mr Fraser after this meeting. All volunteers will be given lunch and a T-shirt! Thank you."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "B2 First Listening Part 4: Multiple choice",
        instruction: "For each question, choose the best answer (A, B or C).",
        items: [
          { q: "Why will the event not be held at the health station?", options: ["The station is closed on Sundays.", "There is not enough space there.", "The school has offered its hall for free."], answer: 1 },
          { q: "Who will have a blood test for sugar levels?", options: ["everyone who books in advance", "children under twelve", "adults over forty"], answer: 2 },
          { q: "What did last year's event in a neighbouring ward show?", options: ["Many people had high blood pressure without knowing it.", "Most adults had not been vaccinated.", "Few people were interested in check-ups."], answer: 0 },
          { q: "What is different about the Wednesday check-ups?", options: ["They are not free.", "There is no dentist.", "Booking is required."], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B2 First Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence. Write ONE WORD AND/OR A NUMBER, or a short phrase, as you hear it.",
        items: [
          "The health day takes place on Sunday [[12|12th|twelfth]] October.",
          "It will be held in the hall of the [[primary school]] across the road.",
          "People having a blood test should not eat [[breakfast]].",
          "Parents should bring their child's [[vaccination book]].",
          "The dentist's talk is repeated every [[hour]], starting at 8 a.m.",
          "The organisers can see about [[300|three hundred]] people on the day.",
        ],
      },
    ],
  },

  pron: {
    title: "Stress in medical and scientific words",
    explain: [
      "Long medical words have one main stressed syllable. If you stress the wrong syllable, people may not understand you, even if every sound is correct.",
      "Many words are stressed on the syllable just before these endings: -tion (preVENtion, vacciNAtion), -ic (CLINic, epiDEMic), -ity (imMUnity), -ical (MEDical), -ogy (biOLogy).",
      "Stress can move inside a word family: MEDicine, meDIcinal; VACcine, vacciNAtion; DIagnose, diagNOsis.",
    ],
    drill: [
      "PreVENtion is better than cure.",
      "The vacciNAtion campaign starts in MAY.",
      "She works at a small CLINic near the HOSpital.",
      "Doctors need to make a diagNOsis QUICKly.",
      "An epiDEMic can spread very FAST.",
      "Good HYgiene is the best proTECtion.",
      "The VACcine gives children imMUnity.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where is the main stress?",
        instruction: "Say each word aloud. Choose the correct stress pattern.",
        items: [
          { q: "prevention", options: ["PRE-ven-tion", "pre-VEN-tion", "pre-ven-TION"], answer: 1 },
          { q: "clinic", options: ["CLIN-ic", "clin-IC"], answer: 0 },
          { q: "epidemic", options: ["EP-i-dem-ic", "ep-I-dem-ic", "ep-i-DEM-ic"], answer: 2 },
          { q: "diagnosis", options: ["DI-ag-no-sis", "di-ag-NO-sis", "di-AG-no-sis"], answer: 1 },
          { q: "hygiene", options: ["HY-giene", "hy-GIENE"], answer: 0 },
          { q: "immunity", options: ["IM-mu-ni-ty", "im-MU-ni-ty", "im-mu-NI-ty"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    exam: "B2 First",
    part1: [
      "What do you do to stay healthy?",
      "How often do you go to the doctor?",
      "Do people in your country eat more healthily than in the past?",
      "Is it easy to get good healthcare where you live?",
    ],
    pictures: [
      "A nurse is giving an injection to a small child in a busy village health centre. The child's mother is holding his hand.",
      "A group of older people are doing exercises together in a park early in the morning, led by a woman with a loudspeaker.",
    ],
    longTurn: {
      task: "Your photographs show people looking after their health in different ways. Compare the photographs, and say how these activities might help people stay healthy.",
      question: "How might these activities help people stay healthy?",
      partner: "Which of these activities do you think is more important? Why?",
    },
    collab: {
      task: "Here are some ways a city could help people to be healthier, and a question for you to discuss.",
      question: "How useful would these ideas be in helping people to be healthier?",
      prompts: ["free health check-ups", "more cycle lanes", "a tax on sugary drinks", "healthy school lunches", "public sports facilities"],
      decide: "Which idea should the city spend most money on?",
    },
    model: {
      band: "B2 First: a strong answer (Grade A)",
      text:
        "In both photographs, people are doing something for their health. The first one shows a child being given an injection at a health centre, while the second shows a group of older people exercising in a park.\n\nThe injection is probably a vaccination, so it will protect the boy from a serious disease. It's the kind of thing that is organised by the government, and it's done once or twice, but the effect lasts for years. The boy doesn't look very happy about it, though!\n\nThe exercise in the park is different, because people have to do it every day for it to work. It's said to be very good for older people's hearts and joints, and it's also a chance to meet friends, which is good for their mental health.\n\nI'd say the vaccination is more urgent, but the exercise probably makes a bigger difference to how people feel every day.",
    },
    part4: [
      "Should governments spend more on preventing illness or on treating it?",
      "Why do some people ignore advice from doctors?",
      "How might healthcare change in the next twenty years?",
    ],
    phrases: [
      "In both photographs, people are …",
      "a child being given an injection",
      "It's said to be very good for …",
      "It's the kind of thing that is organised by …",
      "What about …?",
      "That's true, but don't you think …?",
      "I'm not sure that would work, because …",
      "Let's go for …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · B2 First Part 1 (essay)",
        task: 2,
        prompt:
          "In your English class you have been talking about public health. Now, your English teacher has asked you to write an essay.\n\nWrite an essay using all the notes and giving reasons for your point of view.\n\nShould governments spend more money on preventing illness than on treating it?\n\nNotes. Write about:",
        notes: ["the cost of treatment", "people's own responsibility for their health", "your own idea"],
        target: "Write your essay in 140–190 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "Both matter; prevention deserves more", develop: [] },
          { role: "Note 1", idea: "Cost", develop: ["treating heart disease or diabetes costs far more than a campaign", "vaccination: a few dollars, saves years of care"] },
          { role: "Note 2", idea: "Personal responsibility", develop: ["people choose what they eat; but they need information and safe places to exercise"] },
          { role: "Own idea", idea: "Some illnesses cannot be prevented", develop: ["accidents, many cancers: hospitals must still be funded"] },
          { role: "Conclusion", idea: "More for prevention, never at the expense of hospitals", develop: [] },
        ],
        model:
          "Every country has to decide how to divide its health budget. Although treatment will always be necessary, I believe more money should be spent on preventing illness.\n\nThe main reason is cost. Treating a patient with heart disease or diabetes for many years is extremely expensive, whereas a campaign that persuades people to eat less sugar costs very little. Vaccinations are an even clearer example: a single injection can protect a child from a disease that might otherwise need months of hospital care.\n\nSome people argue that our health is our own responsibility, so governments should not interfere. It is true that we choose what we eat. However, people can only make good choices if they are given clear information and have safe places to exercise, and these are things that only a government can provide.\n\nOn the other hand, many illnesses and accidents cannot be prevented, so hospitals must still be properly funded.\n\nIn conclusion, prevention should receive a larger share of the budget, but never at the expense of the care that sick people need.",
        trap: "Write about the question on the paper. Here it is about spending, so every paragraph should come back to money and choices, not to health in general.",
      },
      {
        label: "Writing 2 · B2 First Part 2 (report)",
        task: 2,
        prompt:
          "Your college wants to help students live more healthily. The principal has asked you to write a report on the students' lifestyle. In your report, you should say what students do well, describe what is not so healthy, and recommend one or two changes the college could make.\n\nWrite your report.",
        target: "Write your answer in 140–190 words in an appropriate style.",
        plan: [
          { role: "Title and aim", idea: "Report headings; say what the report is for", develop: ["based on a survey of 60 students"] },
          { role: "What is good", idea: "Heading: Strengths", develop: ["most walk or cycle; sports clubs well attended"] },
          { role: "What is not", idea: "Heading: Problems", develop: ["fried food and sweet drinks in the canteen", "late nights before exams"] },
          { role: "Recommendations", idea: "Heading: Recommendations, with passives", develop: ["fruit and water should be offered at lower prices", "study rooms could be opened earlier"] },
        ],
        model:
          "Report on students' health\n\nIntroduction\nThe aim of this report is to describe students' lifestyle and suggest how it could be improved. It is based on a survey of sixty students and on my own observations.\n\nWhat students do well\nMost students walk or cycle to college, and the sports clubs are well attended, especially football and badminton. Smoking is rare, and nearly everyone said they knew it was harmful.\n\nWhat is less healthy\nThe main problem is food. The canteen mainly sells fried snacks and sweet drinks, which are cheaper than healthier choices. In addition, many students said they slept fewer than six hours a night before exams.\n\nRecommendations\nFirstly, fruit and bottled water should be offered at lower prices, so that the healthy choice is also the cheap one. Secondly, I suggest that the library is opened earlier in the morning, so students can study at the start of the day rather than late at night. If these changes are made, I believe students will feel healthier and study better.",
      },
    ],
  },

  study: {
    grammar: [
      ["present perfect passive", "many of the largest improvements in human health have been achieved by far simpler means", "a result now; the doer is not important"],
      ["present continuous passive", "this work is still being done today", "an action in progress now"],
      ["It is estimated that …", "it is estimated that hundreds of millions of people still have no safe drinking water", "reports a figure without naming the source"],
      ["is believed to have + past participle", "The solution is believed to have saved tens of millions of lives", "a general belief about a past action"],
    ],
    vocab: [
      ["outbreak", "the sudden start of a disease in a place"],
      ["eradicate", "destroy a disease completely"],
      ["prevention", "stopping something bad from happening"],
      ["symptom", "a sign of an illness"],
      ["campaign", "a planned set of activities with a goal"],
      ["overuse", "use something too much"],
    ],
    phrases: ["public health experts", "carry out a blood test", "national programmes", "have no symptoms", "measure blood pressure", "be up to date", "make a huge difference", "public trust"],
    sentences: ["Take handwashing.", "None of these measures works without public trust, however.", "In conclusion, prevention should receive a larger share of the budget, but never at the expense of the care that sick people need."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "The new hospital [[was]] opened in 2019.",
        "Your blood pressure will [[be]] checked by a nurse.",
        "It is [[said|believed|thought]] that laughing is good for your heart.",
        "The hospital is [[being]] painted at the moment, so please use the side entrance.",
        "Some childhood diseases have almost been [[eradicated]].",
        "High blood pressure often has no [[symptoms]] at all.",
      ],
    },
  ],

  vnTip: "Khi đọc bài học thuật, gạch chân mọi động từ bị động (be + V3) và tự hỏi: ai làm việc này, vì sao tác giả không nói? Khi học từ y khoa mới, luôn ghi kèm trọng âm (ví dụ: preVENtion, CLINic) và tra phát âm trước khi dùng.",
};
