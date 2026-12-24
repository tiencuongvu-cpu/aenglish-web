/** Academic IELTS Band 5–7, Unit 5, "From waste to resource". Original material. The schemes, the companies, the people and all data are invented. */
import type { CourseUnit } from "../types";

export const I5_05: CourseUnit = {
  level: "I5",
  no: 5,
  code: "I5-05",
  title: "From waste to resource",
  theme: "Environment",
  topic: "environment",
  ielts: "Reading summary completion · Listening Part 2 flow chart · Task 1 process · Speaking Part 2",
  goals: [
    "complete a Reading summary by predicting the kind of word each gap needs and finding it in the right paragraph",
    "use the present simple passive, sequencers and modal passives to describe the stages of a process",
    "follow a Listening Part 2 talk and complete a flow chart with words from the recording",
    "pronounce -ed endings correctly as /t/, /d/ or /ɪd/",
    "give a clear two-minute Part 2 talk about something you repaired or reused",
    "write a Task 1 process report with an overview, and a Task 2 opinion essay on packaging waste",
  ],

  warmup: {
    intro: "Work in pairs. Talk about the rubbish in your own home, then share the most surprising answer with the class.",
    questions: [
      "What do you throw away most often: food, plastic, paper or something else?",
      "Who collects the rubbish in your street, and what do you think happens to it next?",
      "Have you ever sold old newspapers, bottles or metal to a collector? What happened?",
    ],
  },

  reading: {
    title: "Nothing goes to waste",
    lead: "Indonesian cities produce more rubbish every year. A growing number of projects now treat that rubbish not as a problem to bury, but as a resource to use.",
    paras: [
      "Every morning before sunrise, the streets of a large Indonesian city are cleared of the waste that its residents produced the day before. Bags of food scraps, plastic bottles, broken toys and old newspapers are collected from the pavements, loaded into lorries and taken out of the city. For most of the past thirty years, the journey has ended in the same place: a landfill site, where the waste is tipped onto the ground, pressed flat by heavy machines and covered with a layer of soil. Once it is buried, it is out of sight and, for most people, out of mind.",
      "Landfill, however, is far from a perfect solution. As food waste breaks down without air, it releases methane, a gas that traps heat in the atmosphere far more effectively than carbon dioxide. Liquid from rotting rubbish can leak into rivers and wells if a site is badly managed, and landfills take up land that growing cities can no longer spare. One regional study estimated that more than half of the household waste buried in the area could have been recycled or composted instead. In other words, valuable materials are thrown away at the same time as new ones are dug up, grown or manufactured at great cost.",
      "Food is the largest part of the problem, and one of the easiest to solve. In a pilot scheme in one district of Jakarta, 4,000 households were given two bins: a green one for food scraps and a grey one for everything else. The green bins are emptied three times a week, and the contents are taken to a small composting site on the edge of the district. There, the waste is shredded, mixed with rice straw to let air in and piled into long rows. The rows are turned by machine once a week so that the material breaks down evenly. After about ten weeks, the dark, crumbly compost is screened to remove any stones or plastic and then sold to vegetable farmers nearby. In its first year, the scheme reduced the amount of rubbish that the district sent to landfill by 38%.",
      "Plastic is a harder case. Clean bottles made of a single type of plastic are easy to recycle: they are sorted by colour, washed, chopped into small flakes and melted, and the liquid plastic is then formed into pellets that factories can use to make new bottles, fibres for clothing or garden furniture. The difficulty is that much of the plastic people throw away is neither clean nor simple. Food packaging often combines several thin layers of different materials, which cannot be separated cheaply. When such items are mixed with recyclable bottles, they contaminate the whole load, and the value of the material falls sharply.",
      "In Indonesia, a large share of this sorting is still done not by machines but by people. Informal collectors, many of them women from rural provinces, travel the streets on bicycles, buying old paper, metal and plastic from households and selling them on to dealers. Their work is hard and poorly paid, and it is rarely counted in official statistics, yet without it far less material would be recovered. Some cities are now trying to bring these workers into the formal system by giving them protective equipment, regular collection routes and a guaranteed minimum price for what they gather.",
      "Some of the most interesting ideas come from small businesses. On the island of Java, huge quantities of rice husks are left over after every harvest, and a company in Yogyakarta has developed a way to turn this by-product into building material. The husks are dried in the sun, ground into a fine powder and mixed with a natural glue. The mixture is then pressed into flat boards at a high temperature. The finished boards are lighter than ordinary wood panels and, the company claims, more resistant to damp. They are now used for furniture, classroom walls and temporary housing.",
      "Projects like these show that rubbish can be turned into something useful, but experts warn against seeing recycling as the whole answer. Every recycling process uses energy and water, and some materials can only be recycled a few times before their quality becomes too low. For that reason, most environmental scientists put reduction first: the waste that causes the least harm is the waste that is never produced. Buying less, repairing more and choosing durable products will always do more good than the most efficient recycling plant.",
    ],
    words: 0,
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction:
          "Complete the summary of paragraph C. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer. Before you look at the passage, read the summary and decide what kind of word each gap needs (a noun, a past participle, a number). The answers come in the same order as the passage, and you must use the words exactly as they are written there.",
        items: [
          "In a district of Jakarta, households in a pilot scheme put their food scraps into a [[green]] bin, which is emptied three times a week.",
          "At the composting site, the waste is first [[shredded]].",
          "It is then mixed with [[rice straw]] so that air can get in, and piled into long rows.",
          "To make sure the material breaks down evenly, the rows are [[turned]] by machine every week.",
          "After about ten weeks, the compost is screened and sold to [[vegetable farmers]] in the area.",
          "In its first year, the scheme cut the amount of the district's rubbish going to landfill by [[38%|38 per cent]].",
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction: "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Methane holds heat in the atmosphere better than carbon dioxide does.", answer: "TRUE" },
          { q: "Bottles made of several different types of plastic are the easiest kind to recycle.", answer: "FALSE" },
          { q: "The composting scheme has now been extended to every district of Jakarta.", answer: "NOT GIVEN" },
          { q: "Some cities now promise informal collectors a fixed lowest price for the materials they collect.", answer: "TRUE" },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "Why does food packaging cause problems for plastic recycling?", options: ["It is much heavier than ordinary bottles.", "It reduces the value of a whole load of recyclable plastic.", "It melts at a lower temperature than other plastics."], answer: 1 },
          { q: "What does the company in Yogyakarta say about its boards?", options: ["They are stronger than any wood panel.", "They are mainly used for roofs.", "They cope with damp better than ordinary wood panels."], answer: 2 },
          { q: "What is the writer's main point in paragraph G?", options: ["Producing less waste is better than recycling it.", "Recycling plants need to become more efficient.", "Recycling uses too much water to be worth doing."], answer: 0 },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["landfill", "noun", "a place where rubbish is buried in the ground", "The new landfill outside the city will be full within ten years."],
      ["compost", "noun / verb", "a mixture of decayed food and plants used to feed soil; make this mixture", "My aunt composts all her vegetable peelings and uses them in her garden."],
      ["break down", "phrasal verb", "decay slowly and change into simpler substances", "Paper breaks down in a few months, but a plastic bag can last for centuries."],
      ["manufacture", "verb", "make goods in large numbers, usually in a factory", "The factory manufactures plastic chairs for schools and cafés."],
      ["pilot scheme", "noun", "a small first project that tests an idea before it is used more widely", "The pilot scheme will run in two schools before it is introduced across the city."],
      ["shred", "verb", "cut or tear something into very small pieces", "Old office documents are shredded before they are recycled."],
      ["sort", "verb", "put things into groups according to their type", "Please sort your rubbish into paper, plastic and food waste."],
      ["contaminate", "verb", "make something dirty or unusable by adding a harmful or unwanted substance", "One greasy food box can contaminate a whole bag of clean paper."],
      ["recover", "verb", "get back something useful from waste", "Valuable metals can be recovered from old mobile phones."],
      ["by-product", "noun", "something extra that is produced while you are making something else", "Sawdust is a by-product of furniture making."],
      ["resistant to", "adjective phrase", "not easily harmed or affected by something", "These boots are resistant to water and mud."],
      ["reduction", "noun", "making something smaller in size or amount", "The city has set a target of a 20% reduction in household waste."],
      ["dispose of", "phrasal verb", "get rid of something, especially in a planned way", "Batteries should be disposed of at special collection points."],
      ["raw materials", "noun", "natural substances such as wood, oil or metal used to make products", "Recycling cuts the amount of raw materials that factories need."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Most of the city's rubbish still goes to a [[landfill]] about forty kilometres away.",
          "Food waste [[breaks down]] much faster when air can reach it.",
          "Before recycling, the bottles have to be [[sorted]] by colour.",
          "A few dirty containers can [[contaminate]] a whole lorry of recyclable plastic.",
          "Coffee grounds are a [[by-product]] of every café, and some farmers use them on their fields.",
          "The new rule led to a 30% [[reduction]] in the use of plastic bags.",
          "How should we [[dispose of]] old paint safely?",
          "The council is running a [[pilot scheme]] in three wards before it decides whether to expand it.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "The new boards are highly ___ to heat and damp.", options: ["resistant", "resist", "resistance"], answer: 0 },
          { q: "About 80% of the metal in old cars can be ___.", options: ["recovery", "recovered", "recovering"], answer: 1 },
          { q: "Paper mills depend on a steady supply of ___ materials.", options: ["rough", "crude", "raw"], answer: 2 },
          { q: "These bags are ___ from recycled plastic in a factory in Bình Dương.", options: ["manufactured", "manufacture", "manufacturer"], answer: 0 },
          { q: "Many families now ___ their food scraps instead of throwing them away.", options: ["compost", "composition", "composed"], answer: 0 },
        ],
      },
    ],
  },

  grammar: {
    title: "The passive in processes",
    notice:
      "Find these sentences in paragraphs C, D and F. Who does each action? Why does the writer not say? The green bins are emptied three times a week. / They are sorted by colour, washed, chopped into small flakes and melted. / The mixture is then pressed into flat boards at a high temperature. Now find one verb in paragraph B or C that describes a natural change and is NOT passive.",
    rules: [
      ["present simple passive: am / is / are + past participle", "The green bins are emptied three times a week", "The normal form for the stages of a process. The material, not the person, is the subject, because the reader cares what happens to it. This is the main tense of a Task 1 process report."],
      ["several stages, one subject: are + p.p., p.p. and p.p.", "they are sorted by colour, washed, chopped into small flakes and melted", "Do not repeat the subject and is / are for every stage. Join two or three stages with commas and and. This improves Coherence and Cohesion."],
      ["sequencer + passive: is then + p.p.", "The mixture is then pressed into flat boards at a high temperature.", "First, Next, After that, Once …, Finally organise the stages. then usually goes between is / are and the participle."],
      ["modal passive: can / must / should + be + p.p.", "some materials can only be recycled a few times", "Possibility, rules and advice in processes and essays: Batteries must be disposed of carefully."],
      ["active verbs for natural changes", "As food waste breaks down without air, it releases methane", "break down, rise, become, grow, happen and occur have no object, so they are never passive. Do not write is broken down by itself or is happened."],
    ],
    signals: {
      head: ["Stage", "Useful sequencers"],
      rows: [
        ["the start", "First, / To begin with, / The process begins when …"],
        ["the middle", "Next, / Then, / After that, / Once this has been done, / At the same time, / Meanwhile,"],
        ["the end", "Finally, / In the last stage, / The process ends when …"],
      ],
    },
    trap: [
      { wrong: "The bottles are wash and chop into small flakes.", right: "The bottles are washed and chopped into small flakes.", why: "The passive needs the past participle (-ed or an irregular form). Vietnamese verbs never change form, so the ending is easy to forget, in writing and in speech." },
      { wrong: "After ten weeks, the compost is become dark and crumbly.", right: "After ten weeks, the compost becomes dark and crumbly.", why: "become, happen, occur, rise and break down have no object, so they cannot be passive." },
      { wrong: "The husks are dried. The husks are ground. The husks are mixed with glue.", right: "The husks are dried, ground into a fine powder and mixed with a natural glue.", why: "Repeating the same subject in every sentence sounds like a list and lowers your Coherence score. Join stages and use it or they." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "First, the used paper ___ by hand into different grades.", options: ["sorts", "is sorted", "is sorting"], answer: 1 },
          { q: "The plastic flakes ___ and formed into pellets.", options: ["are melted", "melted", "are melt"], answer: 0 },
          { q: "As the waste ___, it gives off heat.", options: ["is broken down", "is breaking down by itself", "breaks down"], answer: 2 },
          { q: "Old batteries must ___ at a special collection point.", options: ["dispose", "be disposed of", "be dispose of"], answer: 1 },
          { q: "The mixture ___ into flat boards at a high temperature.", options: ["is then pressed", "then is pressing", "is pressed then by"], answer: 0 },
          { q: "In the last stage, the temperature of the tank ___ to 40°C.", options: ["is risen", "rises", "is rose"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Active or passive?",
        instruction: "Complete the description of how glass is recycled. Use the correct form of the verb in brackets: present simple active or passive.",
        items: [
          "First, used glass bottles [[are collected]] from bottle banks. (collect)",
          "At the plant, the glass [[is sorted]] by colour. (sort)",
          "It [[is then crushed|is crushed]] into small pieces called cullet. (then / crush)",
          "Metal caps [[are removed]] with a magnet. (remove)",
          "The cullet [[is melted|melts]] in a furnace at about 1,500°C. (melt)",
          "Finally, the liquid glass [[is poured]] into moulds to make new bottles. (pour)",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from students' Task 1 process reports. Each has one mistake with the passive. Write the correct sentence.",
        items: [
          { q: "The waste is collect from homes every morning.", answer: "The waste is collected from homes every morning." },
          { q: "Next, the plastic is chopped into flakes and wash in hot water.", answer: "Next, the plastic is chopped into flakes and washed in hot water." },
          { q: "During the process, a lot of heat is happened inside the tank.", answer: "During the process, a lot of heat is produced inside the tank. (or: … a lot of heat builds up inside the tank.)" },
          { q: "The finished compost sold to farmers in the area.", answer: "The finished compost is sold to farmers in the area." },
          { q: "Glass can recycled many times without losing quality.", answer: "Glass can be recycled many times without losing quality." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 2: a visit to a paper recycling plant",
    context: "You will hear a guide talking to a group of visitors at a paper recycling plant before a tour. First, look at the flow chart and the questions.",
    speakers: {
      Mark: "male, Australian, visitor manager at a recycling plant, clear and friendly",
    },
    script: [
      ["Mark", "Good morning, everyone, and welcome to Northfield Paper Recovery. My name's Mark Ellis, and I look after visitors here. Before we go into the plant, I'm going to explain what happens to the paper that arrives here, so you'll know what you're looking at once we're inside."],
      ["Mark", "First, a few safety points. You've all been given a hard hat, so please keep it on at all times in the building. You'll also need ear protection in the pulping hall, because it gets very noisy in there. And you're welcome to take photos in most areas, including the pulping hall, but not in the control room, I'm afraid. That's company policy."],
      ["Mark", "Right, so how does it all work? Every day, around 300 tonnes of used paper are delivered here. Most of it comes from schools and offices, and we also get a lot from printing companies. Some people expect to see cardboard boxes from supermarkets too, but we don't take cardboard. That's sent to our sister plant in Doncaster, which is set up for it."],
      ["Mark", "When the lorries arrive, they're weighed at the gate, both full and empty, so we know exactly how much paper each customer has brought. The paper is then tipped out in the yard and sorted by hand into different grades. We keep white office paper separate from newspapers and magazines, for example, because it's worth more and it makes better-quality paper at the end."],
      ["Mark", "The next stage is the pulper. You can think of it as a giant kitchen blender. The paper is mixed with warm water and turned round and round until the fibres separate, and it becomes a thick grey liquid called pulp. That only takes about twenty minutes."],
      ["Mark", "Of course, people don't just throw away paper. We find staples, paper clips, bits of plastic, even the odd mobile phone. So the pulp is passed through a series of screens, which are basically metal plates full of tiny holes. The fibres go through, and anything larger is caught and removed. We dispose of that material separately, and most of the metal is sold for recycling."],
      ["Mark", "After screening, we have to deal with the ink. Until last year, we used a chemical wash for this, but we've changed the system. Now air is pumped into the pulp, and the ink sticks to the air bubbles and rises to the surface as a grey foam, which is then skimmed off. It uses far less water than the old method."],
      ["Mark", "Now the pulp is almost ready. It's spread onto a moving belt, and most of the water is pressed out. Then the sheet passes over a line of heated rollers, which dry it in a matter of seconds. Finally, the finished paper is wound onto large reels, each weighing about two tonnes, and the reels are stored in the warehouse until our customers collect them."],
      ["Mark", "A question I'm often asked is how many times paper can be recycled. You'll sometimes hear people say ten times, but in practice it's about five to seven. Each time paper goes through the process, the fibres get shorter and weaker, until eventually they're too short to hold together. That's why some new wood fibre always has to be added. Recycling reduces the demand for raw materials, but it can't replace them completely."],
      ["Mark", "Altogether, the plant employs about a hundred and twenty people, working in three shifts, so the machines run day and night. The only time they stop is for two days of maintenance at the start of every month, and the whole building is surprisingly quiet then."],
      ["Mark", "Most of what we produce here ends up as paper for school notebooks, and the rest is used for egg boxes and packaging. Right, if you'd like to follow me, we'll start in the yard."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Part 2: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "Where are visitors NOT allowed to take photographs?", options: ["the pulping hall", "the yard", "the control room"], answer: 2 },
          { q: "Where does most of the paper delivered to the plant come from?", options: ["printing companies", "schools and offices", "supermarkets"], answer: 1 },
          { q: "What happens to cardboard from supermarkets?", options: ["It is recycled at another plant.", "It is mixed with office paper.", "It is used to make egg boxes."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening Part 2: Flow-chart completion",
        instruction:
          "Complete the flow chart. Write ONE WORD ONLY for each answer. The stages come in the same order as the talk, so follow the arrows as you listen. Listen for sequencers (the next stage, after that, then, finally): they tell you which box you are on.",
        items: [
          "Arrival → lorries are [[weighed]] at the gate, full and empty",
          "Yard → paper is sorted by hand into different [[grades]]",
          "Pulper → paper and warm water become a thick liquid called [[pulp]]",
          "Cleaning → pulp passes through [[screens]] that remove staples and plastic",
          "Ink removal → ink sticks to air [[bubbles]] and is skimmed off as foam",
          "Drying → water is pressed out and the sheet passes over heated [[rollers]]",
          "Storage → finished paper is wound onto large [[reels]]",
        ],
      },
    ],
    pause: 3,
  },

  pron: {
    title: "-ed endings: /t/, /d/ and /ɪd/",
    explain: [
      "After a voiceless sound (/p/, /k/, /s/, /ʃ/, /tʃ/, /f/), -ed is a short /t/: washed, chopped, mixed, reduced, pumped.",
      "After a vowel or a voiced sound (/b/, /g/, /v/, /z/, /l/, /m/, /n/, /r/), -ed is /d/: recycled, delivered, cleaned, burned, dried.",
      "Only after /t/ or /d/ does -ed add a syllable, /ɪd/: sorted, collected, treated, shredded, added. In a process description, almost every verb has an -ed ending, so dropping it (or saying wash-id) is very noticeable to the examiner.",
    ],
    drill: [
      "/t/ washed · chopped · mixed · pressed · reduced",
      "/d/ recycled · delivered · cleaned · dried · stored",
      "/ɪd/ sorted · collected · treated · shredded · added",
      "The bottles are washed, chopped and melted.",
      "The paper is delivered, weighed and sorted.",
      "The waste is collected, shredded and mixed with straw.",
      "I cleaned it, painted it and finally fixed the brakes.",
    ],
    vn: "Người Việt hay bỏ âm cuối, nên \"washed\" nghe thành \"wash\" và người nghe tưởng bạn dùng thì hiện tại. Một lỗi khác là đọc mọi đuôi -ed thành /ɪd/ (\"wash-id\", \"clean-id\"). Chỉ thêm âm tiết /ɪd/ khi động từ kết thúc bằng /t/ hoặc /d/; các trường hợp khác chỉ là một âm /t/ hoặc /d/ rất ngắn nối vào từ.",
    practice: [
      {
        kind: "choice",
        title: "Which sound is the -ed ending?",
        instruction: "Say each word aloud. Choose the sound of the -ed ending.",
        items: [
          { q: "shredded", options: ["/t/", "/d/", "/ɪd/"], answer: 2 },
          { q: "pumped", options: ["/t/", "/d/", "/ɪd/"], answer: 0 },
          { q: "recycled", options: ["/t/", "/d/", "/ɪd/"], answer: 1 },
          { q: "treated", options: ["/t/", "/d/", "/ɪd/"], answer: 2 },
          { q: "mixed", options: ["/t/", "/d/", "/ɪd/"], answer: 0 },
          { q: "delivered", options: ["/t/", "/d/", "/ɪd/"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you recycle anything at home? Why or why not?",
      "Is there a lot of rubbish in the streets where you live?",
      "Have you ever bought anything second-hand?",
      "Do you think people throw away too many things these days?",
    ],
    card: {
      cue: "Describe something old that you repaired or reused instead of throwing it away.",
      points: ["what it was", "where it came from", "how you repaired or reused it"],
      explain:
        "and explain how you felt about it. In your minute, choose a real object and write two or three key words for each point. For the 'how' point, plan a short sequence (first, then, after that) and use the passive where the object is the focus: the tyres were replaced, the frame was painted. Keep the last point for your feelings, so your talk has a clear ending.",
    },
    notes: [
      "grandfather's bicycle, 1980s, storeroom",
      "rusty chain; Mum → scrap collector",
      "repair stall: tyres, chain, sanding, green paint",
      "a third of the price of a new bike",
      "proud; grandfather delighted",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'd like to talk about my grandfather's old bicycle, which I repaired a couple of years ago instead of letting it be thrown away.\n\nIt was a heavy black bicycle that he bought in the 1980s, and he rode it to the factory where he worked for nearly thirty years. After he retired, it was left in the storeroom at the back of our house, and when I found it, it was covered in dust and the chain was completely rusty. My mum wanted to sell it to the scrap collector, but I thought it deserved a second chance.\n\nI didn't know much about bikes, so I asked a man who runs a small repair stall near my house for help. First, the old tyres were taken off and replaced, and the chain was soaked in oil and cleaned. Then we sanded down the frame, and I painted it dark green, which took a whole weekend because I had to do three coats. The repairer let me do most of the work myself, and he explained every step, so I learned a lot.\n\nIn the end, the whole thing cost me less than a third of the price of a new bike, and now I ride it to university almost every day. What I like most is that it still feels like my grandfather's bike, even though it looks quite different.\n\nHonestly, I felt really proud the first time I rode it. And my grandfather was delighted. He said it looked better than when it was new, which I'm sure isn't true, but it was nice to hear.",
    },
    part3: [
      "Why do you think people today throw away things that could be repaired?",
      "Should schools teach children practical skills such as repairing clothes or bicycles?",
      "Who should pay for recycling: governments, companies or ordinary people?",
      "Do you think there will be less waste in cities in the future? Why or why not?",
    ],
    phrases: [
      "I'd like to talk about …, which I …",
      "It was left in … and when I found it, …",
      "I thought it deserved a second chance.",
      "First, … was taken off and replaced.",
      "Then we …, which took …",
      "In the end, the whole thing cost me …",
      "What I like most is that …",
      "I felt really proud the first time I …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 1 · Process",
        task: 1,
        prompt:
          "The diagram shows how food waste from homes is turned into biogas and compost at a district treatment plant (practice data). The diagram is described in the table below. Summarise the information by selecting and reporting the main features. Write at least 150 words.",
        table: {
          caption: "From food waste to biogas and compost: the stages shown in the diagram",
          head: ["Stage", "What the diagram shows", "Time"],
          rows: [
            ["1 Collection", "food waste collected from homes in sealed green bins", "every day"],
            ["2 Sorting", "plastic and metal removed by hand and with a magnet", "–"],
            ["3 Shredding", "waste cut into small pieces", "–"],
            ["4 Digestion", "pieces placed in a sealed tank, heated to 40°C; bacteria break the waste down without air", "three weeks"],
            ["5a Biogas (gas)", "gas collected and burned to generate electricity for the plant", "–"],
            ["5b Composting (solid)", "solid material dried and laid out in open rows, turned once a week", "six weeks"],
            ["6 Sale", "finished compost packed into bags and sold to local farmers", "–"],
          ],
        },
        target: "170–190 words",
        plan: [
          { role: "Intro", idea: "Paraphrase the prompt", develop: ["shows how → illustrates how", "turned into → processed to produce"] },
          { role: "Overview", idea: "Number of stages, start and end, the two products", develop: ["six main stages, from collection at homes to sale to farmers", "two useful products: biogas and compost", "no small details in the overview"] },
          { role: "Body 1", idea: "Stages 1 to 4: from the bin to the tank", develop: ["collected daily in sealed green bins", "plastic and metal removed by hand and with a magnet", "shredded, then heated to 40°C for three weeks"] },
          { role: "Body 2", idea: "Stages 5 and 6: the two outputs and the end of the process", develop: ["gas → electricity for the plant itself", "solid material: rows turned weekly for six weeks", "bagged and sold to local farmers"] },
        ],
        model:
          "The diagram illustrates how food waste from households is processed at a district treatment plant to produce two useful products, biogas and compost.\n\nOverall, there are six main stages, beginning with the collection of waste from homes and ending with the sale of compost to farmers. Along the way, the plant also generates its own electricity.\n\nFirst, food waste is collected from homes every day in sealed green bins and taken to the plant, where any plastic and metal is removed by hand and with a magnet. The remaining waste is then shredded into small pieces and placed in a sealed tank. Here it is heated to 40°C and left for three weeks while bacteria break it down without air.\n\nThis stage produces two outputs. The gas that is released, known as biogas, is collected and burned to generate electricity for the plant. Meanwhile, the solid material is dried and laid out in open rows, which are turned once a week for six weeks. Finally, the finished compost is packed into bags and sold to local farmers.",
        trap:
          "A process has no trends and no numbers to compare, so the overview gives the number of stages, the start and the end. Use the present simple passive for stages done by people or machines, but keep natural changes active (bacteria break it down). Do not copy the table as a list of notes and do not add opinions such as 'This is a very good process'.",
      },
      {
        label: "Writing Task 2 · Opinion",
        task: 2,
        prompt:
          "Some people believe that manufacturers, not consumers, should be responsible for collecting and recycling the packaging of their products. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–290 words",
        plan: [
          { role: "Intro + Body 1", idea: "Position: largely agree; manufacturers choose the packaging", develop: ["paying for collection → less material, easier to recycle", "cost of waste built into the price, not paid by taxpayers"] },
          { role: "Body 2 + 3", idea: "Manufacturers can run collection; concession: consumers still matter", develop: ["return points in shops, small refund per bottle", "people must separate rubbish and buy less"] },
          { role: "Conclusion", idea: "Restate: main responsibility on manufacturers, with consumers' help", develop: ["control design + can afford it", "works only if consumers take part"] },
        ],
        model:
          "Every year, households throw away huge quantities of packaging, from plastic bottles to cardboard boxes. Some people argue that the companies which make these products, rather than the people who buy them, should be responsible for collecting and recycling this packaging. I largely agree with this view, although I believe consumers still have a part to play.\n\nThe main reason for my position is that manufacturers decide what packaging is used in the first place. If a company knows that it will have to pay for collecting and recycling its bottles and boxes, it has a strong reason to use less material or to choose materials that are easier to recycle. In this way, the cost of waste would be built into the price of a product instead of being paid by governments and taxpayers.\n\nSecondly, manufacturers have the money and the organisation to run collection systems on a large scale. For example, a drinks company could set up return points in supermarkets and offer a small refund for every empty bottle. A scheme like this gives people a clear reason to bring bottles back, so far more of them are recovered than through ordinary household bins.\n\nOn the other hand, it would be wrong to say that consumers have no responsibility. Even the best collection system fails if people do not separate their rubbish or return their bottles. Individuals can also reduce waste by choosing products with little packaging and by refusing items they do not need.\n\nIn conclusion, I agree that manufacturers should take the main responsibility for the packaging they produce, because they control its design and can afford to collect it. However, the system will only work well if consumers play their part as well.",
        trap:
          "Keep the same position from the introduction to the conclusion. A concession paragraph (On the other hand, …) is fine at Band 7, but it must not change your opinion: show that you have thought about the other side, then return to your view.",
      },
    ],
  },

  study: {
    grammar: [
      ["present simple passive for a stage", "The green bins are emptied three times a week", "the material is the subject; who does it is not important"],
      ["several stages with one subject", "they are sorted by colour, washed, chopped into small flakes and melted", "join stages with commas and and; do not repeat are"],
      ["sequencer + passive", "The mixture is then pressed into flat boards at a high temperature.", "then goes between is / are and the participle"],
      ["active verb for a natural change", "As food waste breaks down without air, it releases methane", "break down, rise and become are never passive"],
    ],
    vocab: [
      ["landfill", "a place where rubbish is buried"],
      ["breaks down", "decays and changes into simpler substances"],
      ["contaminate", "make something dirty or unusable"],
      ["recover", "get back something useful from waste"],
      ["by-product", "something extra produced while making something else"],
      ["resistant to", "not easily harmed by"],
      ["dispose of", "get rid of something in a planned way"],
      ["raw materials", "natural substances used to make products"],
    ],
    phrases: [
      "at great cost",
      "far from a perfect solution",
      "a pilot scheme",
      "a guaranteed minimum price",
      "turn this by-product into building material",
      "put reduction first",
      "in the first place",
      "play their part",
    ],
    sentences: [
      "the waste that causes the least harm is the waste that is never produced",
      "Recycling reduces the demand for raw materials, but it can't replace them completely.",
      "Overall, there are six main stages, beginning with the collection of waste from homes and ending with the sale of compost to farmers.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "At the plant, the bottles [[are sorted]] by colour and then washed. (sort)",
        "The mixture is [[then]] pressed into flat boards.",
        "As food waste [[breaks]] down, it releases methane.",
        "Old batteries must [[be disposed]] of carefully.",
        "Most of the city's rubbish is still buried in a [[landfill]].",
        "Greasy food boxes can [[contaminate]] a whole load of clean paper.",
        "Rice husks are a [[by-product]] of the rice harvest.",
        "The boards are more [[resistant]] to damp than ordinary wood.",
        "Recycling reduces the demand for [[raw]] materials.",
      ],
    },
  ],

  vnTip:
    "Với dạng Summary completion, đọc tóm tắt trước và đoán loại từ cần điền (danh từ, phân từ quá khứ, con số). Đáp án nằm theo thứ tự của bài đọc và phải chép đúng từng chữ, kể cả số ít hay số nhiều. Khi viết Task 1 dạng quy trình, hãy dùng bị động \"is/are + V3\" cho các bước do người hoặc máy làm, và kiểm tra lại đuôi -ed trước khi nộp bài.",
};
