/** B2 Review 1 (after Unit 6). Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const B2_R1: CourseCheck = {
  level: "B2",
  kind: "review",
  code: "B2-R1",
  title: "Review 1: Units 1–6",
  covers: "Units 1–6",
  intro:
    "This review covers Units 1–6: narrative tenses, comparison, passives, future continuous and future perfect, conditionals and relative clauses, with the vocabulary of identity, education, health, work, the environment and innovation. Do it without looking back at the units, then check your answers and go back to any unit where you made several mistakes. Allow about 90 minutes: reading 20 minutes, language exercises 30 minutes and writing 40 minutes. Practise the speaking questions with a partner in class. The speaking and writing follow the Cambridge B2 First format.",

  reading: {
    title: "The clinic that comes to you",
    paras: [
      "Every Tuesday morning, a white van climbs the steep road from the district town to a small village in the hills of the Highlands. By the time it arrives, a queue of patients has already formed outside the village hall. Inside the van there is an examination room, a fridge full of vaccines and a nurse called Molly, who grew up in the next valley. \"People here had been travelling three hours to see a doctor,\" she says. \"Now the doctor travels to them.\"",
      "The idea came from a group of young engineers and health workers in London. In 2019, while they were visiting the area on a volunteer trip, they noticed that many older villagers had never had their blood pressure checked. Most of them had simply stopped going to the hospital because the journey was too long and too expensive. The team spent two years designing a vehicle that could carry basic equipment and still cope with mountain roads.",
      "The van, which runs on a mix of solar power and diesel, now visits eleven villages a month. Children are vaccinated, pregnant women are given check-ups, and patients with long-term conditions such as diabetes are seen regularly. Test results are uploaded to the regional hospital, where they are checked by a doctor the same day. It is said that the number of missed vaccinations in the area has fallen by half since the service began.",
      "The project has not been without difficulties. In winter, snow sometimes blocks the roads, and last year the van was stuck for two days in a village it had only planned to visit for an afternoon. Funding is another worry. The service is paid for partly by the local council and partly by donations, and nobody can be sure that the donations will continue.",
      "Health officials are watching closely. The more villages the van visits, the cheaper each visit becomes, because the fuel and staff costs are shared. A second van is being built at the moment, and by the end of next year the team hopes it will have reached another fifteen villages. If the trial had failed, officials admit, the idea would probably have been forgotten.",
      "For Molly, the work is personal. When she was a child, her grandmother, who had never learned to read, used plants from the hills to treat the family's illnesses. \"She was wise and patient, and she taught me to listen,\" Molly says. \"I use modern medicine, but I still listen first. That is what she gave me.\"",
    ],
    tasks: [
      {
        kind: "headings",
        title: "Reading skills: Matching headings",
        instruction: "Choose the correct heading for paragraphs B–F from the list of headings. There are more headings than paragraphs.",
        headings: [
          "Obstacles that remain",
          "Why villagers distrust modern medicine",
          "A lesson from an earlier generation",
          "The services offered on board",
          "How a volunteer trip led to a design",
          "The cost of building the first van",
          "A plan to grow",
        ],
        items: [
          { para: "Paragraph B", answer: 4 },
          { para: "Paragraph C", answer: 3 },
          { para: "Paragraph D", answer: 0 },
          { para: "Paragraph E", answer: 6 },
          { para: "Paragraph F", answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "Reading skills: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Molly grew up in the village that the van visits on Tuesdays.", answer: "FALSE" },
          { q: "The van uses solar power as well as diesel.", answer: "TRUE" },
          { q: "The engineers who designed the van had worked on medical vehicles before.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "Test results are checked by a doctor at the [[regional hospital]].",
          "Last year, the van was stuck in one village for [[two days|2 days]].",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "A. Grammar: choose the correct form",
      instruction: "Choose the best answer.",
      items: [
        { q: "When we got to the station, the train ___, so we had to wait an hour for the next one.", options: ["had left", "has left", "was leaving"], answer: 0 },
        { q: "I ___ along the river when I suddenly remembered that my keys were still in the door.", options: ["walked", "was walking", "had walked"], answer: 1 },
        { q: "The longer you put off revising, ___ it becomes.", options: ["the hardest", "harder", "the harder"], answer: 2 },
        { q: "Fees at some private schools are ___ higher than at state schools: often ten times as much.", options: ["far", "slightly", "a bit"], answer: 0 },
        { q: "A new vaccine ___ at the moment and should be ready next year.", options: ["is testing", "has tested", "is being tested"], answer: 2 },
        { q: "It ___ that regular exercise reduces the risk of heart disease.", options: ["is said", "says", "is saying"], answer: 0 },
        { q: "By 2035, robots ___ over half of the jobs in this factory.", options: ["will be taking", "will have taken", "are taking"], answer: 1 },
        { q: "This time next week, I ___ on a beach on the Isle of Wight.", options: ["will have lain", "will lie", "will be lying"], answer: 2 },
        { q: "If the city had planted more trees twenty years ago, the streets ___ so hot now.", options: ["wouldn't be", "wouldn't have been", "won't be"], answer: 0 },
        { q: "The microscope, ___ was invented over four hundred years ago, changed medicine for ever.", options: ["that", "what", "which"], answer: 2 },
      ],
    },
    {
      kind: "gaps",
      title: "B. Grammar: write the correct form",
      instruction: "Write the correct form of the verb in brackets.",
      items: [
        "By the time the ambulance arrived, a neighbour (already / call) [[had already called|'d already called]] the patient's family.",
        "The new metro line (build) [[is being built|'s being built]] at the moment.",
        "Over a thousand jobs (lose) [[have been lost]] since the factory installed robots last year.",
        "By the end of this course, you (write) [[will have written|'ll have written]] twelve essays.",
        "If farmers (not / cut down) [[hadn't cut down|had not cut down]] the forest, the floods last year would have been less serious.",
        "If I (be) [[were|was]] the mayor, I would close the city centre to cars.",
        "The vaccine, (develop) [[developed]] by a small team in Brighton, is now used across the region.",
        "The more you practise, the (confident) [[more confident]] you become.",
      ],
    },
    {
      kind: "gaps",
      title: "C. Vocabulary from Units 1–6",
      instruction:
        "Complete each sentence with a word from the box. There are two extra words. Box: upbringing, outgoing, curriculum, tuition, outbreak, vaccinated, automation, redundant, drought, deforestation, breakthrough, prototype.",
      items: [
        "She had a strict [[upbringing]]: her parents never let her stay out after nine.",
        "Tom is very [[outgoing]] and makes friends wherever he goes.",
        "The new [[curriculum]] includes coding from the age of eight.",
        "University [[tuition]] fees have risen sharply in many countries.",
        "An [[outbreak]] of flu closed three schools last winter.",
        "All the children in the village have now been [[vaccinated]] against measles.",
        "Thanks to [[automation]], one worker can now control ten machines.",
        "When the factory closed, two hundred workers were made [[redundant]].",
        "Months without rain caused a serious [[drought]] in the Central Highlands.",
        "The team built a [[prototype]] before they started mass production.",
      ],
    },
    {
      kind: "open",
      title: "D. Find and correct the mistake",
      instruction: "Each sentence has one mistake. Write the correct sentence.",
      items: [
        { q: "While I had walked home, it started to rain.", answer: "While I was walking home, it started to rain." },
        { q: "This school is much more better than my old one.", answer: "This school is much better than my old one." },
        { q: "The exam results will announce next week.", answer: "The exam results will be announced next week." },
        { q: "If I would have known about the test, I would have studied.", answer: "If I had known about the test, I would have studied." },
        { q: "My grandfather, that was a doctor, still reads about medicine every day.", answer: "My grandfather, who was a doctor, still reads about medicine every day." },
        { q: "By the time you get home, I will cook dinner.", answer: "By the time you get home, I will have cooked dinner." },
      ],
    },
  ],

  speaking: [
    "Part 1 (interview): Who do you take after more, your mother or your father? In what way?",
    "Part 1 (interview): What do you enjoy most about the place where you live?",
    "Part 2 (long turn, the pictures are described in words): Picture A shows a grandmother teaching her grandson to cook; picture B shows a student talking to a careers adviser at school. Compare the pictures and say how these people might be influencing the young person's future. Talk for about a minute. Your partner then answers: Who has influenced you most? (about 30 seconds)",
    "Part 3 (collaborative task): Here are some things that can affect young people's health: sleep, social media, exercise, diet and exam pressure. Talk together for two minutes about how much each one matters. Then you have one minute to decide which one schools should do most about.",
    "Part 4 (discussion): How will the job market in your country have changed by the time today's children finish school?",
    "Part 4 (discussion): If cities had been planned differently in the past, what problems might we have avoided?",
  ],

  writing: {
    prompt:
      "B2 First Part 2 (article). You see this announcement on an English-language website for young people.\n\nArticles wanted: The job of the future\nWhat job do you think will be important in twenty years' time? Why will it matter, and what will people need to learn to do it? The best articles will be published on our website.\n\nWrite your article.",
    target: "140–190 words in about 40 minutes (B2 First Part 2: the model has about 175 words)",
    model:
      "Tomorrow's most important job? Planet repairer\n\nIf you ask me which job will matter most in twenty years, my answer is simple: people who repair the damage we have done to the environment.\n\nBy 2045, many cities in Britain will have been fighting floods and heatwaves for years. We will need engineers who can design green roofs, drainage systems and cooler streets. Farmers will need experts who can help them grow food with less water. And every company will want someone who can reduce its waste and energy use.\n\nSo what will these planet repairers need to learn? Science and maths, of course, but that is not enough. They will also need to work in teams, explain their ideas clearly to ordinary people and keep learning, because the technology will change all the time.\n\nThe good news is that you don't have to wait. You can start by joining a local clean-up group or a school science club. Who knows? In twenty years, you might be the person who keeps your city cool.",
  },

  vnTip:
    "Trước khi làm bài ôn tập, hãy xem lại phần Language to remember của 6 bài. Câu nào làm sai, chép câu đúng vào sổ và ghi tên điểm ngữ pháp (ví dụ: quá khứ hoàn thành, câu bị động). Người Việt hay quên \"be\" trong câu bị động (\"The results will announce\"): hãy tự hỏi \"chủ ngữ tự làm hay bị làm?\". Nếu bị làm, cần be + V3.",
};
