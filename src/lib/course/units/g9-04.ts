/** Grade 10 Entrance English, Unit 4, "Saving energy". Original material for the Hà Nội Grade 10 entrance exam course. */
import type { CourseUnit } from "../types";

export const G9_04: CourseUnit = {
  level: "G9",
  no: 4,
  code: "G9-04",
  title: "Saving energy",
  theme: "Energy and the environment",
  topic: "environment",
  ielts: "Paragraph completion · Cloze passage · Closest meaning: active and passive",
  goals: [
    "read a school energy report and find the main idea, details and reference words",
    "use the passive in the present, past and future and with modal verbs",
    "understand an interview about how a wind farm makes electricity",
    "stress two-syllable nouns and verbs correctly (a REcord, to reCORD)",
    "talk for one minute about a way to save energy and describe how something is made",
    "answer paragraph completion, cloze and active–passive closest meaning questions",
  ],

  warmup: {
    intro: "Work with a partner. Look around your classroom and count everything that uses electricity.",
    questions: [
      "Which appliances in your home use the most electricity, do you think?",
      "What do you usually do with the lights and fans when you leave a room?",
      "Where does the electricity in your town come from?",
    ],
  },

  reading: {
    title: "Westfield High: our year of saving energy",
    lead: "Last year, a group of students at Westfield High School set out to cut their school's electricity bill. This is their report.",
    paras: [
      "Twelve months ago, our school paid more for electricity than for books. The Student Energy Team was set up in September to find out why. First, every classroom was checked after lessons, and the results surprised us. Lights were left on in empty rooms, computers were never shut down, and the projectors were kept on standby all night. A device on standby still uses power, so energy was wasted every night.",
      "Small changes came first. A sticker saying 'Last out? Lights out!' was put next to every light switch, and each class chose an energy monitor. The monitor's job is simple: before the class leaves, all appliances must be switched off at the wall. The old bulbs in the hall were replaced with LED bulbs, which use about 80 per cent less electricity and last much longer.",
      "The biggest project came in the spring. Thirty solar panels were installed on the roof of the sports hall. Half of the money was raised by students and parents, and the rest was donated by a local business. On a sunny day, the panels generate enough electricity to power the library and the computer room. Because they use a renewable source of energy, they produce no pollution while they are working.",
      "So what were the results? Our electricity consumption was reduced by 23 per cent in one year, and the money that was saved paid for two hundred new library books. Students have also changed their habits at home. In our survey, 70 per cent said they now unplug chargers when they are not in use.",
      "There is still a lot to do. Next year, the old classroom windows will be repaired so that less heat is lost in winter. More panels could be added if we find the money. For us, saving energy is not only about lower bills. It is about the planet we will all live on.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Exam-style reading questions",
        instruction: "Read the passage and choose the best answer to each question.",
        items: [
          {
            q: "Which of the following is the best title for the passage?",
            options: ["How one school cut its energy use", "Why solar panels are so expensive", "A new library for Westfield High", "How to become an energy monitor"],
            answer: 0,
            why: "The whole report is about the steps the school took to use less electricity; the other titles cover only one small detail.",
          },
          {
            q: "The word 'they' in paragraph C refers to ______.",
            options: ["students and parents", "the solar panels", "the library and the computer room", "local businesses"],
            answer: 1,
            why: "'Because they use a renewable source of energy, they produce no pollution' is about the panels that generate electricity.",
          },
          {
            q: "The word 'generate' in paragraph C is closest in meaning to ______.",
            options: ["save", "need", "produce", "waste"],
            answer: 2,
            why: "The panels 'generate enough electricity to power the library', so they make or produce it.",
          },
          {
            q: "Which of the following is TRUE according to the passage?",
            options: [
              "The school paid for all the solar panels itself.",
              "Electricity use fell by almost a quarter in one year.",
              "The new LED bulbs use more electricity than the old ones.",
              "The classroom windows were repaired last year.",
            ],
            answer: 1,
            why: "Consumption was reduced by 23 per cent, which is almost a quarter. A local business paid half, LED bulbs use less, and the windows will be repaired next year.",
          },
        ],
      },
      {
        kind: "tfng",
        title: "True or false?",
        instruction: "Read the report again. Write TRUE if the statement agrees with the text or FALSE if it does not.",
        items: [
          { q: "The Student Energy Team was set up in September.", answer: "TRUE" },
          { q: "Every class chose a student to check that appliances are switched off.", answer: "TRUE" },
          { q: "The solar panels were put on the roof of the library.", answer: "FALSE" },
          { q: "Fewer than half of the students in the survey said they unplug chargers.", answer: "FALSE" },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the sentences",
        instruction: "Complete each sentence with words from the report (no more than three words).",
        items: [
          "A device on [[standby]] still uses power.",
          "Before the class leaves, all appliances must be switched off at the [[wall]].",
          "The LED bulbs use about [[80 per cent|80%|eighty per cent]] less electricity than the old bulbs.",
          "The money that was saved paid for [[two hundred|200]] new library books.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["appliance", "noun", "a machine used in the home, such as a fridge, a kettle or a washing machine", "Our kitchen has too many electrical appliances."],
      ["standby", "noun", "the state of a device that is switched on but not being used", "Don't leave the television on standby overnight."],
      ["switch off", "phrasal verb", "stop a machine or a light from working by pressing a button", "Please switch off the fan before you go home."],
      ["waste", "verb", "use more of something than you need, or use it badly", "Don't waste water when you brush your teeth."],
      ["renewable", "adj", "(of energy) coming from a source that does not run out, such as the sun or the wind", "Sunlight and wind are renewable sources of energy."],
      ["solar panel", "noun", "a flat piece of equipment that changes sunlight into electricity", "My uncle has put two solar panels on his garage roof."],
      ["generate", "verb", "produce electricity or energy", "This small machine can generate power from moving water."],
      ["power", "verb", "give energy to a machine so that it works", "This torch is powered by the sun."],
      ["consumption", "noun", "the amount of energy, water or food that is used", "Our water consumption goes up in the summer."],
      ["reduce", "verb", "make something smaller or less", "Walking to school reduces traffic in the morning."],
      ["install", "verb", "put a machine or equipment in place so that it can be used", "A technician installed the new air conditioner yesterday."],
      ["unplug", "verb", "take a plug out of the socket in the wall", "Unplug the iron when you have finished."],
      ["fossil fuel", "noun", "coal, oil or gas, made from plants and animals that died millions of years ago", "Burning fossil fuels makes the air dirty."],
      ["efficient", "adj", "working well without wasting energy, time or money", "An efficient fridge costs less to run."],
    ],
    vn: "\"Switch off / turn off\" là tắt, \"switch on / turn on\" là bật. Không nói \"close the light\" hay \"open the fan\" (dịch từ \"đóng/mở đèn\"). Nhớ họ từ: consume (v) → consumption (n), efficient (adj) → efficiency (n), renew (v) → renewable (adj).",
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "Please [[unplug]] your phone charger when the battery is full.",
          "Coal and oil are [[fossil fuels|fossil fuel]], and they will run out one day.",
          "The town plans to [[install]] solar lights in the park next spring.",
          "If you leave the TV on [[standby]], it still uses a little electricity.",
          "A washing machine is a useful kitchen [[appliance]].",
          "Our new fridge is very [[efficient]], so our bill is lower now.",
          "Small changes at home can [[reduce]] the amount of energy we use.",
        ],
      },
      {
        kind: "choice",
        title: "B. Word forms and collocations",
        instruction: "Choose the best word to complete each sentence.",
        items: [
          { q: "Our school wants to cut its energy ______ by ten per cent.", options: ["consume", "consumption", "consumer", "consuming"], answer: 1 },
          { q: "LED bulbs are more energy-______ than the old bulbs.", options: ["efficient", "efficiency", "efficiently", "effect"], answer: 0 },
          { q: "The sun and the wind are ______ sources of energy.", options: ["renew", "renewal", "renewing", "renewable"], answer: 3 },
          { q: "Please ______ off the lights when you leave the room.", options: ["close", "switch", "open", "stop"], answer: 1 },
          { q: "A lot of heat is ______ through old windows in winter.", options: ["missed", "dropped", "lost", "failed"], answer: 2 },
          { q: "The wind farm ______ enough electricity for the whole town.", options: ["generates", "consumes", "wastes", "unplugs"], answer: 0 },
        ],
      },
    ],
  },

  grammar: {
    title: "The passive: present, past, future and with modal verbs",
    notice:
      "Find these sentences in the report. Who did each action? Does the writer tell us? Why not? The Student Energy Team was set up in September. / Thirty solar panels were installed on the roof of the sports hall. / The old classroom windows will be repaired. / All appliances must be switched off at the wall.",
    rules: [
      ["Present simple passive: am / is / are + past participle", "When the wind blows, the blades are turned.", "Facts, processes and things that happen regularly. We often use it to describe how something is made or how it works."],
      ["Past simple passive: was / were + past participle", "Thirty solar panels were installed on the roof of the sports hall.", "A finished action in the past, when the action matters more than the person who did it."],
      ["Future passive: will be + past participle", "Next year, the old classroom windows will be repaired.", "Plans and predictions about what will happen to something."],
      ["Modal passive: modal + be + past participle", "All appliances must be switched off at the wall.", "Rules, possibility and advice: must be done, can be saved, could be added, should be cleaned."],
      ["by + the doer (agent)", "The rest was donated by a local business.", "Add by + the doer only when it is new or important information. Leave it out when it is obvious or unknown."],
    ],
    signals: {
      head: ["Tense", "Active", "Passive"],
      rows: [
        ["present simple", "They check the panels every month.", "The panels are checked every month."],
        ["past simple", "They installed the panels in May.", "The panels were installed in May."],
        ["future", "They will add more panels.", "More panels will be added."],
        ["modal", "We must switch off the lights.", "The lights must be switched off."],
      ],
    },
    vn: "Câu bị động tiếng Anh luôn cần \"be\" chia theo thì và chủ ngữ + V3/V-ed. Lỗi hay gặp: quên \"be\" (The room cleaned every day), dùng V2 thay V3 (was wrote → was written), và chia \"be\" theo tân ngữ cũ thay vì chủ ngữ mới. Khi làm câu viết lại, giữ nguyên thì của câu gốc.",
    trap: [
      { wrong: "The panels was installed last year.", right: "The panels were installed last year.", why: "The subject 'the panels' is plural, so use were." },
      { wrong: "All the lights must switched off.", right: "All the lights must be switched off.", why: "After a modal verb, the passive needs be + past participle." },
      { wrong: "The power cut was happened at night.", right: "The power cut happened at night.", why: "Happen has no object, so it cannot be made passive." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the word or phrase that best completes each sentence.",
        items: [
          { q: "The lights in the hall ______ every evening by the caretaker.", options: ["switch off", "are switched off", "are switching off", "switched off"], answer: 1 },
          { q: "These solar panels ______ in 2024.", options: ["installed", "are installed", "were installed", "have installed"], answer: 2 },
          { q: "A new bus station ______ in our town next year.", options: ["will be built", "will build", "is building", "built"], answer: 0 },
          { q: "Phones must ______ off during the test.", options: ["switch", "be switch", "switched", "be switched"], answer: 3 },
          { q: "The wind farm was opened ______ the head of the town council.", options: ["from", "with", "by", "of"], answer: 2 },
          { q: "Paper and plastic ______ separately at our school.", options: ["are collected", "is collected", "collect", "are collecting"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Write the passive form",
        instruction: "Put the verb in brackets into the passive. Use the time words to choose the tense.",
        items: [
          "Electricity (produce) [[is produced]] by the turbines when the wind blows.",
          "The first solar panels on our roof (fit) [[were fitted]] two years ago.",
          "Next month, the old heaters (replace) [[will be replaced]] with efficient ones.",
          "Energy (can / save) [[can be saved]] in many simple ways.",
          "Water (should / not / waste) [[should not be wasted|shouldn't be wasted]] when you wash the dishes.",
          "This report (write) [[was written]] by the Student Energy Team last June.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite the sentences",
        instruction: "Rewrite the sentence so it means the same. Begin with the words given and use the passive.",
        items: [
          { q: "People waste a lot of energy every day. → A lot of energy …", answer: "A lot of energy is wasted every day." },
          { q: "The students planted fifty trees last spring. → Fifty trees …", answer: "Fifty trees were planted by the students last spring." },
          { q: "They will open the new sports hall in May. → The new sports hall …", answer: "The new sports hall will be opened in May." },
          { q: "You must turn off all the computers at night. → All the computers …", answer: "All the computers must be turned off at night." },
          { q: "A local company donated the new bikes. → The new bikes …", answer: "The new bikes were donated by a local company." },
        ],
      },
    ],
  },

  listening: {
    title: "School podcast: how a wind farm makes electricity",
    context: "You will hear Mia, a student presenter on her school's podcast, interviewing Mr Collins, an engineer at a wind farm near Lake Arden.",
    speakers: {
      Mia: "female, British, Year 10 student and podcast presenter, lively",
      "Mr Collins": "male, Scottish, wind farm engineer, calm and friendly",
    },
    script: [
      ["Mia", "Hello and welcome to Westfield Voices, the school podcast. Today I'm at the Lake Arden wind farm with Mr Collins, an engineer here. Mr Collins, how many turbines are there?"],
      ["Mr Collins", "There are twenty-four, Mia. Each one is about ninety metres tall, and the blades are almost fifty metres long."],
      ["Mia", "Wow! So how is the electricity actually made?"],
      ["Mr Collins", "It's quite simple, really. When the wind blows, the blades are turned, and they spin a shaft inside the turbine. That shaft is connected to a generator, which changes the movement into electricity. Then the electricity is sent along cables to the national grid, and from there it's carried to homes, schools and factories."],
      ["Mia", "What happens when there's no wind?"],
      ["Mr Collins", "If the wind is too weak, the turbines just stop. And if it's too strong, they're switched off automatically to protect them. That's why wind power is usually combined with other sources, like solar energy."],
      ["Mia", "Were the turbines built here?"],
      ["Mr Collins", "No, the parts were made in different factories. The blades were brought here by ship and then by road, at night, because they're so long. It took three months to put everything together."],
      ["Mia", "And is it really better than burning coal or gas?"],
      ["Mr Collins", "Definitely. Fossil fuels will run out one day, and they pollute the air. Wind is free, it's renewable and it doesn't produce any smoke. Our farm produces enough electricity for about thirty thousand homes."],
      ["Mia", "Last question. What can students do to help?"],
      ["Mr Collins", "Start at home. Turn off appliances you aren't using, and choose efficient ones when your family buys something new. Every unit of electricity that isn't used doesn't have to be produced."],
      ["Mia", "Thank you, Mr Collins. That's all from Lake Arden today!"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Listen once. Choose the best answer.",
        items: [
          { q: "Where is Mia recording the podcast?", options: ["at a factory that makes blades", "at a wind farm", "in the school library"], answer: 1 },
          { q: "What happens when the wind is too strong?", options: ["The turbines are switched off automatically.", "The blades turn faster and make more electricity.", "The solar panels are switched on."], answer: 0 },
          { q: "Why were the blades brought by road at night?", options: ["because the roads are cooler at night", "because the factory is closed in the day", "because the blades are very long"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Complete the notes",
        instruction: "Listen again. Complete the notes with words from the interview.",
        items: [
          "Number of turbines at the wind farm: [[twenty-four|24]]",
          "The shaft is connected to a [[generator]].",
          "The electricity is sent along [[cables]] to the national grid.",
          "Wind doesn't produce any [[smoke]].",
          "The farm produces enough electricity for about [[thirty thousand|30,000|30 000]] homes.",
        ],
      },
    ],
  },

  pron: {
    title: "Word stress in two-syllable words",
    explain: [
      "Most two-syllable nouns and adjectives are stressed on the first syllable: PAnel, SOlar, HEAter, CARbon, EMpty.",
      "Most two-syllable verbs are stressed on the second syllable: reDUCE, inSTALL, proTECT, unPLUG, rePAIR.",
      "Some words are both a noun and a verb, and the stress moves: a REcord / to reCORD, a PREsent / to preSENT, an EXport / to exPORT.",
    ],
    drill: [
      "PAnel, SOlar, HEAter, CARbon",
      "reDUCE, inSTALL, proTECT, unPLUG",
      "She broke the school REcord. – Can you reCORD the meeting?",
      "I bought her a PREsent. – We will preSENT our report on Friday.",
      "Tea is their main EXport. – They exPORT tea to many countries.",
      "Please unPLUG the HEAter before you leave.",
      "The SOlar PAnels reDUCE our bill.",
    ],
    vn: "Tiếng Việt không có trọng âm từ, nên học sinh hay đọc đều hai âm tiết. Mẹo: danh từ và tính từ hai âm tiết thường nhấn âm 1, động từ thường nhấn âm 2. Với từ như record, present, export, xem nó là danh từ hay động từ trong câu.",
    practice: [
      {
        kind: "choice",
        title: "A. Exam practice: word stress",
        instruction: "Choose the word that has its main stress on a different syllable from the other three.",
        items: [
          { q: "", options: ["panel", "solar", "machine", "standby"], answer: 2 },
          { q: "", options: ["unplug", "protect", "window", "provide"], answer: 2 },
          { q: "", options: ["climate", "result", "lighting", "basic"], answer: 1 },
          { q: "", options: ["carbon", "allow", "prevent", "become"], answer: 0 },
          { q: "", options: ["kettle", "button", "cooker", "receive"], answer: 3 },
        ],
      },
      {
        kind: "choice",
        title: "B. Noun or verb?",
        instruction: "Read the sentence. Choose where the stress falls on the word in capitals.",
        items: [
          { q: "Mia gave her teacher a small PRESENT.", options: ["PREsent", "preSENT"], answer: 0 },
          { q: "Can you RECORD the sound of the wind for our podcast?", options: ["REcord", "reCORD"], answer: 1 },
          { q: "The school keeps a RECORD of its electricity use.", options: ["REcord", "reCORD"], answer: 0 },
          { q: "Some countries EXPORT solar panels all over the world.", options: ["EXport", "exPORT"], answer: 1 },
          { q: "Rice is the region's most important EXPORT.", options: ["EXport", "exPORT"], answer: 0 },
          { q: "Our team will PRESENT the energy report on Friday.", options: ["PREsent", "preSENT"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you try to save energy at home? How?",
      "Which electrical appliance do you use most every day?",
      "Do you ever forget to switch things off?",
      "Is your school good at saving energy?",
    ],
    card: {
      cue: "Talk for one minute about a way your school or your family could save energy.",
      points: ["what the idea is", "how it could be done", "who would help"],
      explain: "and explain why it is a good idea.",
    },
    notes: [
      "idea: classroom lights off at lunchtime",
      "now: lights on for an hour, rooms empty",
      "how: one 'light monitor' per class; a small sign by every door",
      "help: teachers, the caretaker checks the rooms",
      "why: costs nothing, saves electricity and money, good habits",
    ],
    model: {
      band: "Grade 9 model (B1)",
      text:
        "I'd like to talk about a simple idea for my school: turning our classroom lights off at lunchtime. At the moment, the lights are left on for an hour while the rooms are empty, which is a real waste. First, one student in each class could be chosen as a 'light monitor'. Then a small sign could be put by every door to remind everyone. Our teachers would help, and the caretaker could check the rooms. I think it's a good idea because it costs nothing, and a lot of electricity would be saved every year. The money could be spent on something useful, like books or sports equipment. Best of all, it would teach us good habits for life.",
    },
    part3: [
      "Should every new school be built with solar panels on the roof? Why or why not?",
      "Is saving energy mainly the job of big companies, or is it everyone's job?",
      "How do you think homes will use energy differently in twenty years?",
    ],
    phrases: [
      "One simple idea is to …",
      "It could be done by …",
      "First, … Then …",
      "A lot of … would be saved every year.",
      "I think it's a good idea because …",
      "Best of all, …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing A · Email: ideas for Energy Week",
        task: 2,
        prompt:
          "Your English teacher, Ms Harper, is planning an Energy Week at your school and has asked students for ideas. Write an email to her. In your email, suggest two or three activities, say how they could be organised, and offer to help.",
        target: "100–130 words",
        plan: [
          { role: "Opening", idea: "Thank her and say why you are writing", develop: ["Thank you for asking for our ideas for …", "I have three suggestions."] },
          { role: "Ideas 1 and 2", idea: "What and how", develop: ["Use the passive for how things could be done: … could be organised, … should be done", "First, … Second, …"] },
          { role: "Idea 3", idea: "Share the results", develop: ["Finally, … could be shared …", "If …, the winning class might be given …"] },
          { role: "Close", idea: "Offer help and sign off", develop: ["I would be happy to help.", "Best wishes,"] },
        ],
        model:
          "Dear Ms Harper,\n\nThank you for asking for our ideas for Energy Week. I have three suggestions.\n\nFirst, a poster competition could be organised for every class. The best posters would be put up next to the light switches around the school.\n\nSecond, I think a 'switch-off check' should be done every afternoon. Two students from each class could be chosen to make sure that all appliances are unplugged before we go home.\n\nFinally, the results could be shared at the end of the week. If our electricity use is reduced, the class that saves the most energy might be given a small prize.\n\nI hope these ideas are useful. I would be happy to help.\n\nBest wishes,\nGrace",
        trap: "With a modal verb, the passive is modal + be + past participle: could be organised, should be done. Do not write \"could organised\" or \"should be do\".",
      },
      {
        label: "Writing B · Paragraph: how something works",
        task: 2,
        prompt:
          "Write a paragraph describing how a home solar system works, from the sunlight on the roof to the lights in your room. Use the passive where you can.",
        target: "100–130 words",
        plan: [
          { role: "Topic sentence", idea: "Say what you will describe", develop: ["Electricity from the sun is produced in a few simple steps."] },
          { role: "Steps 1–2", idea: "Panels and sunlight", develop: ["First, solar panels are fixed to the roof …", "When sunlight hits the panels, it is changed into …"] },
          { role: "Steps 3–4", idea: "Inverter, battery, sockets", develop: ["This electricity is then sent through cables to …", "Finally, the power is carried to …"] },
          { role: "Ending", idea: "Looking after the system", develop: ["The panels should be cleaned regularly, because …"] },
        ],
        model:
          "Electricity from the sun is produced in a few simple steps. First, solar panels are fixed to the roof, facing the sun. When sunlight hits the panels, it is changed into electricity. This electricity is then sent through cables to a small box called an inverter, where it is changed into the kind of electricity that home appliances use. Any electricity that is not needed straight away can be stored in a battery and used in the evening. Finally, the power is carried to the sockets in every room, so lights, fans and fridges can be switched on. The whole system is checked once a year, and the panels should be cleaned regularly, because dust reduces the amount of energy they produce.",
        trap: "Use sequence words (First, then, Finally) and keep the same tense all the way through. For a process, the present simple passive is best: panels are fixed, electricity is sent.",
      },
    ],
  },

  study: {
    grammar: [
      ["present simple passive: a process", "When the wind blows, the blades are turned", "describe how something works"],
      ["past simple passive: a finished action", "Thirty solar panels were installed on the roof of the sports hall", "the action matters more than who did it"],
      ["future passive: a plan", "the old classroom windows will be repaired", "will be + past participle"],
      ["modal passive: a rule", "all appliances must be switched off at the wall", "modal + be + past participle"],
    ],
    vocab: [
      ["appliance", "a machine used in the home"],
      ["standby", "switched on but not being used"],
      ["renewable", "from a source that does not run out"],
      ["generate", "produce electricity or energy"],
      ["consumption", "the amount of energy that is used"],
      ["efficient", "working well without wasting energy"],
    ],
    phrases: [
      "leave a device on standby",
      "switch off at the wall",
      "cut the electricity bill",
      "generate electricity",
      "a renewable source of energy",
      "fossil fuels run out",
      "unplug chargers",
      "save energy",
    ],
    sentences: [
      "A device on standby still uses power.",
      "Every unit of electricity that isn't used doesn't have to be produced.",
      "For us, saving energy is not only about lower bills.",
    ],
  },

  review: [
    {
      kind: "choice",
      title: "Exam practice A: Word stress",
      instruction: "Choose the word that has its main stress on a different syllable from the other three.",
      items: [
        { q: "", options: ["design", "cable", "supply", "complete"], answer: 1, why: "'Cable' is stressed on the first syllable (CAble); the others are stressed on the second: deSIGN, supPLY, comPLETE." },
        { q: "", options: ["reduce", "repair", "collect", "heater"], answer: 3, why: "'Heater' is a noun stressed on the first syllable (HEAter); the three verbs are stressed on the second." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice B: Sentence completion and responses",
      instruction: "Choose the word or phrase that best completes each sentence or exchange.",
      items: [
        { q: "Most of the town's electricity ______ by the wind farm on the hill.", options: ["is produced", "produces", "is producing", "has produced"], answer: 0, why: "The electricity does not produce anything; it is produced by the wind farm, so we need the present simple passive." },
        { q: "Our old classroom fans ______ with energy-efficient ones last summer.", options: ["replaced", "were replaced", "are replaced", "will be replaced"], answer: 1, why: "'Last summer' shows the past, and the fans did not replace anything themselves, so use the past simple passive." },
        { q: "If you leave your laptop on ______ all night, it still uses electricity.", options: ["standby", "stand up", "standstill", "stand out"], answer: 0, why: "'On standby' means switched on but not in use. 'Standstill' means not moving at all." },
        { q: "Fossil fuels such as coal and oil will ______ one day, so we need other sources of energy.", options: ["take off", "give in", "run over", "run out"], answer: 3, why: "'Run out' means be used up so that none is left." },
        { q: "Leo: \"Shall I turn off the projector? Nobody's using it.\" – Mia: \"______\"", options: ["You're welcome.", "Good idea. It's been on all morning.", "Yes, I shall.", "No, it isn't mine."], answer: 1, why: "Leo makes an offer, so Mia agrees with it. 'You're welcome' answers thanks, and 'Yes, I shall' answers the wrong question." },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice C: Closest meaning",
      instruction: "Choose the sentence that is closest in meaning to the given one.",
      items: [
        {
          q: "The school will install new solar panels next year.",
          options: [
            "New solar panels were installed by the school last year.",
            "The school was installed by new solar panels next year.",
            "New solar panels will be installed by the school next year.",
            "New solar panels are installing at the school next year.",
          ],
          answer: 2,
          why: "Active 'will install' becomes passive 'will be installed'. The tense and the meaning stay the same.",
        },
        {
          q: "The lights in the gym must be switched off after every match.",
          options: [
            "You can switch off the lights in the gym after every match if you like.",
            "The lights in the gym switched off after every match.",
            "You must switch off the lights in the gym after every match.",
            "You mustn't switch off the lights in the gym after every match.",
          ],
          answer: 2,
          why: "'Must be switched off' is the passive of 'must switch off'. 'Can … if you like' is not a rule, and 'mustn't' has the opposite meaning.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice D: Paragraph completion",
      instruction: "Read the paragraph and choose the sentence that best fills the gap.",
      passage: {
        paras: [
          "Many families are surprised when they see how much electricity their homes use. ______ For example, a television on standby, a phone charger left in the socket and an old fridge all use power quietly, day and night. Small changes, such as unplugging chargers and choosing efficient appliances, can make a real difference to the monthly bill.",
        ],
      },
      items: [
        {
          q: "",
          options: [
            "Solar panels are much cheaper now than they were ten years ago.",
            "Televisions were first sold in shops nearly a hundred years ago.",
            "Most families prefer to watch films together in the evening.",
            "A lot of this energy is used by devices that nobody is watching.",
          ],
          answer: 3,
          why: "The next sentence begins 'For example' and lists devices that use power when nobody uses them, so the gap must introduce that idea.",
        },
      ],
    },
    {
      kind: "choice",
      title: "Exam practice E: Cloze passage",
      instruction: "Read the passage and choose the word or phrase that best fits each numbered gap.",
      passage: {
        title: "An island that makes its own power",
        paras: [
          "Hollin Bay is a small island village (11) ______ is home to about four hundred people. Twenty years ago, all of its electricity (12) ______ from the mainland by an old cable under the sea, and power cuts were common during winter storms. Then the villagers decided to (13) ______ their own energy. With help from a local college, they built three wind turbines on the hill above the harbour and fitted solar panels to the school and the village hall. Building the turbines took almost two years.",
          "Today, the island produces more electricity than it needs, (14) ______ the extra power is sold back to the mainland. The money is used to improve the bus service and to help older people pay their heating bills. Visitors often ask how such a small community became so (15) ______. \"We just worked together,\" says Grace Doyle, who runs the village shop. \"Nobody can do it alone, but everyone can (16) ______ a difference.\"",
        ],
      },
      items: [
        { q: "", options: ["who", "where", "which", "whose"], answer: 2, why: "The gap needs a subject pronoun for a thing (the village): 'which is home to …'. 'Where' cannot be the subject of 'is'." },
        { q: "", options: ["brought", "was brought", "is brought", "has brought"], answer: 1, why: "'Twenty years ago' needs the past, and electricity does not bring anything, so use the past simple passive 'was brought'." },
        { q: "", options: ["produce", "product", "production", "productive"], answer: 0, why: "After 'decided to' we need a verb in the infinitive: 'to produce'." },
        { q: "", options: ["so", "but", "although", "because"], answer: 0, why: "Selling the extra power is the result of producing more than it needs, so 'so' is the linking word." },
        { q: "", options: ["success", "succeed", "successful", "successfully"], answer: 2, why: "After 'became so' we need an adjective: 'successful'." },
        { q: "", options: ["do", "take", "have", "make"], answer: 3, why: "The fixed phrase is 'make a difference'." },
      ],
    },
  ],

  vnTip:
    "Với câu chọn câu gần nghĩa nhất (chủ động ↔ bị động), kiểm tra lần lượt 3 điều: thì của động từ có giữ nguyên không (will install → will be installed), \"be\" có chia đúng với chủ ngữ mới không, và ai làm gì có bị đảo ngược không. Loại ngay đáp án sai thì hoặc sai nghĩa trước khi đọc kỹ các câu còn lại.",
};
