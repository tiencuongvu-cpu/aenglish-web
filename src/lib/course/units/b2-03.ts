/** B2 Unit 3, "Global health". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_03: CourseUnit = {
  level: "B2",
  no: 3,
  code: "B2-03",
  title: "Global health",
  theme: "Health",
  topic: "health",
  ielts: "Reading: matching headings; the passive in academic texts",
  goals: [
    "read an academic-style article and match headings to paragraphs",
    "use the passive in all tenses and structures such as It is said that and is believed to have",
    "follow a talk about a community health event and complete notes",
    "stress long medical and scientific words correctly",
    "talk about health habits and healthcare in IELTS Speaking Parts 2 and 3",
    "write a Task 1 report on health data and a Task 2 opinion essay on prevention",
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
        title: "IELTS Reading: Matching headings",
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
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "In the nineteenth century, many cities took their drinking water straight from rivers.", answer: "TRUE" },
          { q: "Oral rehydration solution can only be given safely in a hospital.", answer: "FALSE" },
          { q: "Community health workers are usually paid more than visiting doctors.", answer: "NOT GIVEN" },
          { q: "Some medicines have become less effective because they have been used too much.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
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
      "Dr Lan": "female, Vietnamese, community health officer, clear and friendly",
      Resident: "male, Vietnamese, older resident, polite",
    },
    script: [
      ["Dr Lan", "Good morning, everyone, and thank you for coming. My name's Dr Lan, and I'm the community health officer here at the ward health station. I'd like to tell you about our Healthy Family Day, which will be held next month. It's completely free, and everyone in the ward is welcome."],
      ["Dr Lan", "First, the date. The event will take place on Sunday the twelfth of October, from half past seven in the morning until eleven. Please note that it won't be held here at the health station, because we simply don't have enough space. Instead, it'll be in the hall of the primary school across the road."],
      ["Dr Lan", "So, what will be offered on the day? Every adult will be given a basic check-up. Your blood pressure will be measured, and your weight and height will be recorded. If you're over forty, a simple blood test for sugar levels will also be carried out. You don't need to bring anything for that, but please don't eat breakfast before the test. A glass of water is fine."],
      ["Dr Lan", "For children, there'll be eye tests, and our nurses will check that their vaccinations are up to date. So please remember to bring your child's vaccination book. We've also invited a dentist from the district hospital, who'll be giving short talks on looking after children's teeth. Those talks will be repeated every hour, starting at eight."],
      ["Dr Lan", "Now, a lot of people have asked me why we're doing this. Well, it's been shown again and again that many serious illnesses can be prevented if they're found early. High blood pressure, for example, often has no symptoms at all. Last year, at a similar event in a neighbouring ward, nearly one in five of the adults who were tested were told that their blood pressure was too high, and most of them had no idea."],
      ["Resident", "Excuse me, doctor. Do we need to book in advance?"],
      ["Dr Lan", "Good question. You don't have to, but it's strongly recommended, because we can only see about three hundred people. You can book by phone or in person at the reception desk here."],
      ["Resident", "And what if we can't come on that day?"],
      ["Dr Lan", "Then don't worry. The station is open for check-ups every Wednesday afternoon, and the tests are exactly the same. The only difference is that there won't be a dentist."],
      ["Dr Lan", "One last thing. We're looking for volunteers to help on the day, mainly to welcome people and to help older residents fill in their forms. If you're interested, please speak to my colleague Mr Tùng after this meeting. All volunteers will be given lunch and a T-shirt! Thank you."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Choose the correct letter, a, b or c.",
        items: [
          { q: "Why will the event not be held at the health station?", options: ["The station is closed on Sundays.", "There is not enough space there.", "The school has offered its hall for free."], answer: 1 },
          { q: "Who will have a blood test for sugar levels?", options: ["everyone who books in advance", "children under twelve", "adults over forty"], answer: 2 },
          { q: "What did last year's event in a neighbouring ward show?", options: ["Many people had high blood pressure without knowing it.", "Most adults had not been vaccinated.", "Few people were interested in check-ups."], answer: 0 },
          { q: "What is different about the Wednesday check-ups?", options: ["They are not free.", "There is no dentist.", "Booking is required."], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
        items: [
          "Date: Sunday [[12|12th|twelfth]] October",
          "Place: the hall of the [[primary school]] across the road",
          "Before the blood test: do not eat [[breakfast]]",
          "Children: bring the child's [[vaccination book]]",
          "Dentist's talks: repeated every [[hour]], starting at 8 a.m.",
          "Maximum number of people: about [[300|three hundred]]",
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
    part1: [
      "What do you do to stay healthy?",
      "How often do you go to the doctor?",
      "Do people in your country eat more healthily than in the past?",
      "Is it easy to get good healthcare where you live?",
    ],
    card: {
      cue: "Describe something you did that was good for your health.",
      points: ["what you did", "when and why you started doing it", "how it affected your health"],
      explain: "and explain whether you would recommend it to other people.",
    },
    notes: [
      "walk to work, not motorbike, about 2 years",
      "why: company check-up, blood pressure a bit high, no symptoms",
      "3 km, 40 minutes, part of the route along West Lake",
      "after 3 months: lost 4 kilos, sleep better, blood pressure normal",
      "recommend: yes, but pavements blocked by motorbikes",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'm going to talk about a habit I started about two years ago, which is walking to work instead of riding my motorbike.\n\nIt actually started because of a health check-up at my company. Every year, all the staff are given a free check-up, and that year the doctor told me that my blood pressure was a bit higher than it should be for someone my age. I was quite surprised, because I didn't have any symptoms at all. She asked me how much exercise I did, and honestly, the answer was almost none. I was sitting at a desk all day and then sitting on a motorbike.\n\nSo she advised me to walk for at least thirty minutes a day. My office is about three kilometres from my flat, so I decided to leave the motorbike at home and walk. It takes me around forty minutes, and part of the route goes along West Lake, which is really pleasant early in the morning.\n\nThe effects were much bigger than I expected. After about three months, I'd lost four kilos, I was sleeping better, and when my blood pressure was checked again, it was completely normal. I also feel calmer when I get to work, because I'm not stuck in traffic.\n\nWould I recommend it? Definitely, although I have to admit it isn't always easy in Hà Nội. Some pavements are blocked by parked motorbikes, so you have to walk on the road. If the pavements were improved, I think a lot more people would walk.",
    },
    part3: [
      "Should governments spend more on preventing illness or on treating it?",
      "Why do some people ignore advice from doctors?",
      "How might healthcare change in the next twenty years?",
    ],
    phrases: [
      "It actually started because of …",
      "The doctor told me that …",
      "I have to admit …",
      "The effects were much bigger than I expected.",
      "Would I recommend it? Definitely, although …",
      "If … were improved, I think …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (table)",
        task: 1,
        prompt:
          "The table below shows the percentage of children who were fully vaccinated in four regions of a country in 2000, 2010 and 2020 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Children fully vaccinated, by region (%)",
          head: ["Region", "2000", "2010", "2020"],
          rows: [
            ["Northern", "78", "89", "96"],
            ["Central", "70", "84", "93"],
            ["Southern", "74", "86", "95"],
            ["Highland", "52", "68", "85"],
          ],
        },
        target: "160–190 words (at least 150 in the test)",
        plan: [
          { role: "Intro", idea: "Say what the table shows, in your own words", develop: ["shows the percentage → what proportion of children were fully vaccinated"] },
          { role: "Overview", idea: "Two main features", develop: ["rates rose in every region", "Highland lowest, but biggest rise: the gap narrowed"] },
          { role: "Body 1", idea: "2000 and 2010", develop: ["2000: Northern 78, Southern 74, Central 70; Highland 52", "2010: 84–89 in the other three; Highland 68"] },
          { role: "Body 2", idea: "2020 and the gap", develop: ["96, 95, 93; Highland 85 (+33 points)", "gap: 26 points → 11 points"] },
        ],
        model:
          "The table shows what proportion of children were fully vaccinated in four regions of a country in 2000, 2010 and 2020.\n\nOverall, vaccination rates increased in every region over the twenty-year period. The Highland region had the lowest rate in all three years, but it also saw the largest rise, so the gap between the regions became much narrower.\n\nIn 2000, the Northern region had the highest rate, at 78%, followed by the Southern and Central regions, with 74% and 70% respectively. In the Highland region, however, just over half of children (52%) were fully vaccinated. By 2010, the figures had risen to between 84% and 89% in the other three regions, and to 68% in the Highland region.\n\nBy 2020, more than nine in ten children were fully vaccinated in the Northern, Southern and Central regions, at 96%, 95% and 93% respectively. The Highland figure had increased by 33 percentage points over the period to reach 85%. As a result, the difference between the highest and lowest rates fell from 26 points in 2000 to just 11 points in 2020.",
        trap: "The difference between two percentages is measured in percentage points: from 52% to 85% is a rise of 33 percentage points, not 33%.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (opinion)",
        task: 2,
        prompt:
          "Some people think that governments should spend more money on preventing illness, for example through public health campaigns, than on treating people who are already ill. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–300 words (at least 250 in the test)",
        plan: [
          { role: "Introduction", idea: "Paraphrase; give a clear position", develop: ["largely agree, but treatment must not be cut"] },
          { role: "Body 1", idea: "Why prevention deserves more", develop: ["cheaper in the long run: heart disease, diabetes linked to lifestyle", "a campaign reaches millions at low cost; better quality of life"] },
          { role: "Body 2", idea: "The limit: treatment is still needed", develop: ["some illnesses cannot be prevented; accidents happen", "overcrowded hospitals: cuts would put lives at risk"] },
          { role: "Conclusion", idea: "Repeat the position with the condition", develop: ["more on prevention, but not by cutting hospitals"] },
        ],
        model:
          "Every government has to decide how to divide its health budget between treatment on the one hand and prevention on the other. I largely agree that more money should be spent on prevention, although treatment must never be neglected.\n\nThe main argument for prevention is that it is far cheaper in the long run. Many of the most common serious illnesses today, such as heart disease and type 2 diabetes, are closely linked to lifestyle, and they could often be avoided if people were given better information about diet and exercise. Treating these conditions in hospital for many years costs a huge amount, whereas a campaign that encourages people to eat less salt or to walk more can reach millions of people at a low cost. In addition, prevention protects people's quality of life, not only the national budget. It is clearly better never to develop an illness than to be cured of it.\n\nHowever, it would be wrong to suggest that spending on treatment can be reduced. Some illnesses cannot be prevented, and accidents will always happen. People who are already sick need good hospitals, modern equipment and well-trained staff, and they cannot be told to wait while prevention programmes take effect. In many areas, hospitals are already overcrowded, so cutting their budgets would put lives at risk.\n\nIn conclusion, I believe that governments should increase spending on prevention, since it is more cost-effective and leads to healthier societies. At the same time, this extra money should come from new sources or careful savings rather than from hospitals, because a fair health system must care for those who are ill today as well as protect the healthy people of tomorrow.",
        trap: "\"I largely agree\" is a clear position, but you must show where you stop agreeing. Give the limit its own paragraph, and repeat the same position in the conclusion.",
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
    sentences: ["Take handwashing.", "None of these measures works without public trust, however.", "It is clearly better never to develop an illness than to be cured of it."],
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
