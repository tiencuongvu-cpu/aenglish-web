/** B2 Unit 6, "Bright ideas". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_06: CourseUnit = {
  level: "B2",
  no: 6,
  code: "B2-06",
  title: "Bright ideas",
  theme: "Science and innovation",
  topic: "science",
  ielts: "Writing Task 1: describing a process; Listening Section 4: note completion in an academic lecture",
  goals: [
    "read an article about how inventions happen and find which paragraph contains specific information",
    "add extra information with non-defining relative clauses and shorten clauses with -ing and past participles",
    "follow a short university lecture about a new material and complete lecture notes",
    "use pauses to show where a non-defining clause begins and ends",
    "describe a useful invention for two minutes",
    "write a report on a process and an opinion essay about funding research",
  ],

  warmup: {
    intro: "Work in small groups. Look around the room and at the things in your bag.",
    questions: [
      "Which object here do you think was the most difficult to invent? Why?",
      "Do you know the name of the person who invented any of these things?",
      "Have you ever made or fixed something in a new way to solve a problem at home?",
    ],
  },

  reading: {
    title: "The inventor next door",
    lead: "We tend to imagine great inventions coming from huge laboratories. A growing body of research suggests that many of the most useful ideas start somewhere much more ordinary.",
    paras: [
      "Ask people to picture an inventor, and most will describe a lone genius in a white coat, working late in a laboratory full of expensive equipment. The picture is not entirely wrong: many important breakthroughs, from new medicines to faster computer chips, do depend on large research budgets. But a great deal of everyday innovation looks very different. It happens in garages, workshops and farmyards, and it is often driven not by curiosity but by a practical problem that someone is tired of living with.",
      "Đặng Minh Khoa, who grew up on a rice farm in Quảng Nam, is a good example. Every autumn, his parents dried their harvest on the road outside their house, a common practice in central Vietnam. When it rained unexpectedly, which happened several times each season, part of the crop was spoiled. After studying mechanical engineering in Đà Nẵng, Khoa returned home determined to find a cheaper alternative to the electric dryers sold in town, which most farmers could not afford.",
      "His solution, which he finished in 2021, is a solar dryer built from a steel frame, sheets of clear plastic and a small fan powered by a solar panel. Rice spread on trays inside the dryer stays dry even in a sudden shower, and air heated by the sun removes the moisture in about two days. The dryer costs roughly a tenth of an electric model, and because it uses no fuel, it is almost free to run. Getting there was not easy. Khoa built more than thirty prototypes, most of which failed in some way. \"One melted, one blew away in a storm, and one was so heavy that nobody could move it,\" he says, laughing.",
      "Stories like Khoa's interest Professor Ruth Adeyemi, whose team at a university in the north of England has spent six years studying where useful inventions come from. After analysing more than four hundred patents and products, the researchers found that a surprising number came from people working outside their own field. A nurse designed a better hospital bed; a farmer improved a water pump; a teacher invented a cheap tool for testing children's eyesight. \"People trained in one area often accept that things are done in a certain way,\" Professor Adeyemi explains. \"Outsiders ask questions that experts stopped asking years ago.\"",
      "Her research also highlights the importance of listening to users. Inventions designed without input from the people who will actually use them often end up unused, however clever they are. In the team's sample, products that had been tested with real users before they went on sale were almost twice as likely to still be in use five years later. Khoa learned this lesson early. His first design had a heavy glass lid that opened upwards, which seemed logical to him. Farmers, most of whom were working alone, found it too heavy to lift, so he replaced it with light sliding panels. \"The farmers taught me more than my lecturers did,\" he admits.",
      "Even good ideas, however, can fail to spread. Small inventors rarely have the money to manufacture in large numbers, and banks are often unwilling to lend to someone with no business experience. Khoa was lucky: a regional innovation competition, held every year in Đà Nẵng, gave him a prize of 200 million đồng, which paid for his first fifty dryers. Today, more than six hundred are in use across four provinces, and a farmers' cooperative in Quảng Ngãi has started building them under licence.",
      "Asked what advice he would give to young inventors, Khoa does not mention technology at all. \"Find a problem that makes people angry,\" he says. \"Then spend more time with those people than with your machine.\" It is advice that Professor Adeyemi, who has never met him, would almost certainly agree with.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "IELTS Reading: Matching information",
        instruction: "The reading has seven paragraphs, A–G. Which paragraph contains the following information? Choose the correct letter.",
        items: [
          { q: "an example of a design change made after feedback from users", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 4 },
          { q: "the number of attempts needed before a design worked", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 2 },
          { q: "how a prize helped an inventor to start production", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 5 },
          { q: "examples of people who invented something outside their profession", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 3 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the reading? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Khoa's parents used to dry their rice on the road.", answer: "TRUE" },
          { q: "Khoa's dryer dries rice more slowly than an electric dryer.", answer: "NOT GIVEN" },
          { q: "All of Khoa's early prototypes were too heavy to move.", answer: "FALSE" },
          { q: "Professor Adeyemi's team looked at more than four hundred inventions.", answer: "TRUE" },
          { q: "Khoa borrowed money from a bank to build his first fifty dryers.", answer: "FALSE" },
          { q: "The cooperative in Quảng Ngãi sells the dryers to other countries.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary of paragraph C. Choose NO MORE THAN TWO WORDS from the reading for each answer.",
        items: [
          "Khoa's dryer is made from a steel frame, sheets of [[clear plastic]] and a small fan.",
          "The fan gets its power from a [[solar panel]].",
          "The dryer costs about [[a tenth]] of the price of an electric model.",
          "It is almost free to run because it does not use any [[fuel]].",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["breakthrough", "noun", "an important new discovery or development", "Doctors say the new test is a real breakthrough for early diagnosis."],
      ["budget", "noun", "the amount of money available to spend on something", "The project ran out of money because the budget was too small."],
      ["driven by", "phrase", "caused or pushed forward by", "Her interest in robots was driven by a love of science fiction."],
      ["spoil", "verb", "damage something so that it cannot be used", "The heavy rain spoiled most of the mango crop."],
      ["alternative", "noun", "another possible choice", "Cycling is a cheap alternative to taking a taxi."],
      ["afford", "verb", "have enough money to pay for something", "Few students can afford a new laptop every year."],
      ["prototype", "noun", "the first model of a new product, made for testing", "The team tested the prototype on a small farm before selling it."],
      ["moisture", "noun", "a small amount of water in the air or in a material", "Keep the seeds in a box that stops moisture getting in."],
      ["patent", "noun", "an official right to be the only person who can make or sell an invention", "She applied for a patent for her new water filter."],
      ["field", "noun", "an area of study or work", "He is one of the best-known researchers in his field."],
      ["input", "noun", "ideas, advice or information that people give to help something", "We asked for input from teachers before we designed the app."],
      ["highlight", "verb", "show that something is especially important", "The report highlights the need for cleaner buses."],
      ["manufacture", "verb", "make goods in large numbers, usually in a factory", "The company manufactures bicycle parts for export."],
      ["unwilling", "adjective", "not wanting to do something", "Many shops are unwilling to sell products from unknown brands."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "The engineers built three [[prototypes|prototype]] before they found a design that worked.",
          "Online lessons are a useful [[alternative]] for students who live far from a school.",
          "Most families in the village could not [[afford]] a washing machine in the 1990s.",
          "Leaving bread in a plastic bag traps [[moisture]], so it goes mouldy faster.",
          "The factory [[manufactures]] about two thousand electric bikes a month.",
          "The survey [[highlights|highlighted]] how few young people read for pleasure.",
        ],
      },
    ],
  },

  grammar: {
    title: "Non-defining and reduced relative clauses",
    notice: "Look at paragraphs B and C. Find a clause between commas that gives extra information about a person, and one that gives extra information about a thing. Then find two phrases where who or which + be has been left out: Rice spread on trays inside the dryer … / air heated by the sun …",
    rules: [
      ["Non-defining clause: , who / which … ,", "Đặng Minh Khoa, who grew up on a rice farm in Quảng Nam, is a good example.", "Adds extra information about a person or thing we already know. Put commas around it. Never use that."],
      ["whose / most of which / most of whom", "Farmers, most of whom were working alone, found it too heavy to lift", "whose = belonging to. A quantity + of which (things) / of whom (people) talks about part of a group."],
      [", which … about a whole idea", "His first design had a heavy glass lid that opened upwards, which seemed logical to him.", "which can refer to the whole idea before it, not just one noun."],
      ["Reduced clause with -ing (active)", "a surprising number came from people working outside their own field", "people working = people who work / were working. Leave out who + be and keep the -ing form."],
      ["Reduced clause with a past participle (passive)", "a regional innovation competition, held every year in Đà Nẵng, gave him a prize", "held = which is held. Leave out which + be and keep the past participle."],
    ],
    signals: {
      head: ["Defining (no commas)", "Non-defining (commas)"],
      rows: [
        ["tells us WHICH one", "adds extra information"],
        ["The dryer that Khoa built is cheap.", "Khoa's dryer, which he finished in 2021, is cheap."],
        ["that / who / which; can be left out as object", "who / which / whose only; never left out; never that"],
        ["no pause when you speak", "a short pause at each comma"],
      ],
    },
    vn: "Tiếng Việt không có dấu phẩy để phân biệt hai loại mệnh đề này, nên người học hay viết \"Hà Nội that is the capital…\". Tên riêng (Hà Nội, my mother) luôn dùng mệnh đề không xác định: có dấu phẩy và dùng who / which, không dùng that.",
    trap: [
      { wrong: "My uncle, that is an engineer, designed this bridge.", right: "My uncle, who is an engineer, designed this bridge.", why: "Do not use that in a non-defining clause (between commas). Use who for people and which for things." },
      { wrong: "The dryer, which Khoa built it in 2021, is very cheap.", right: "The dryer, which Khoa built in 2021, is very cheap.", why: "which already stands for the dryer, so do not add it as well." },
      { wrong: "Students live far from the city need online classes.", right: "Students living far from the city need online classes.", why: "A reduced active clause needs the -ing form (or the full clause: students who live…)." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct word",
        instruction: "Choose the best answer.",
        items: [
          { q: "Marie, ___ sister is a scientist, wants to study chemistry.", options: ["who", "whose", "which"], answer: 1 },
          { q: "The telephone, ___ was invented in the 1870s, changed business for ever.", options: ["that", "who", "which"], answer: 2 },
          { q: "We interviewed forty inventors, most of ___ had no formal training.", options: ["whom", "who", "them"], answer: 0 },
          { q: "The machine broke down on the first day, ___ was very embarrassing.", options: ["what", "which", "that"], answer: 1 },
          { q: "Engineers ___ on the project say it will be finished next year.", options: ["working", "worked", "are working"], answer: 0 },
        ],
      },
      {
        kind: "open",
        title: "B. Join the sentences",
        instruction: "Join each pair of sentences with a non-defining relative clause. Use commas.",
        items: [
          { q: "Professor Adeyemi works in the north of England. She studies how inventions happen.", answer: "Professor Adeyemi, who works in the north of England, studies how inventions happen." },
          { q: "The solar dryer costs very little to run. It was finished in 2021.", answer: "The solar dryer, which was finished in 2021, costs very little to run." },
          { q: "Khoa's parents grew rice in Quảng Nam. Their crop was often spoiled by rain.", answer: "Khoa's parents, whose crop was often spoiled by rain, grew rice in Quảng Nam." },
          { q: "The team built thirty prototypes. Most of them failed.", answer: "The team built thirty prototypes, most of which failed." },
        ],
      },
      {
        kind: "gaps",
        title: "C. Make the relative clauses shorter",
        instruction: "Rewrite the words in brackets as a reduced clause (-ing form or past participle).",
        items: [
          "Bicycles (which are made) [[made]] in this factory are sold all over Asia.",
          "The woman (who is standing) [[standing]] next to the machine is the designer.",
          "Anyone (who wants) [[wanting]] to enter the competition must apply by May.",
          "The report, (which was published) [[published]] last week, has had a lot of attention.",
          "Tourists (who visit) [[visiting]] the museum can try the old printing press.",
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "Đà Nẵng, that hosts the competition, is in central Vietnam.", answer: "Đà Nẵng, which hosts the competition, is in central Vietnam." },
          { q: "The farmers who most of them work alone wanted a lighter lid.", answer: "The farmers, most of whom work alone, wanted a lighter lid." },
          { q: "Products designing without user input often fail.", answer: "Products designed without user input often fail." },
        ],
      },
    ],
  },

  listening: {
    title: "Lecture: plastic from cassava",
    context: "IELTS Listening Section 4. You will hear part of a lecture in an environmental science course. The lecturer is talking about a type of bioplastic made from cassava.",
    speakers: {
      Lecturer: "female, British, university lecturer, clear and measured",
    },
    script: [
      ["Lecturer", "Good afternoon, everyone. Today we're going to look at one material that many people believe could help reduce plastic waste, and that's bioplastic made from cassava. Cassava, which is grown widely across South-East Asia, is a root vegetable that's very rich in starch, and it's that starch we're interested in."],
      ["Lecturer", "So, first of all, why does it matter? Ordinary plastic, which is made from oil, can stay in the environment for hundreds of years. Cassava bioplastic, by contrast, can break down in soil within about six months, under the right conditions. That's the main attraction."],
      ["Lecturer", "Now, how is it made? The process begins at the farm, where the roots are harvested and taken to a processing plant within forty-eight hours, because cassava starts to go bad very quickly. At the plant, the roots are washed and peeled, and then they're crushed into a wet pulp. The pulp is mixed with water and passed through a fine screen, which separates the starch from the fibre. The starch, which looks a bit like milk at this stage, is left to settle, then dried and turned into a white powder."],
      ["Lecturer", "The next stage is where the chemistry happens. The powder is heated together with water and a substance called glycerol, which makes the final material flexible rather than brittle. Without glycerol, you'd get something that breaks like glass. The mixture is then pressed into thin sheets or shaped in moulds, depending on the final product."],
      ["Lecturer", "So what's it actually used for? At the moment, the most common products are shopping bags and food packaging, especially the trays used in supermarkets. Some companies are also experimenting with disposable cutlery. One factory I visited in Tây Ninh produces around eight tonnes of bags a day, most of which are exported."],
      ["Lecturer", "There are, of course, some problems. The first is cost: cassava bioplastic is still about three times more expensive than ordinary plastic. The second is strength. Bags made from cassava can tear more easily, particularly when they get wet. And the third issue, which is often ignored, is land. If demand grew very fast, farmers might start growing cassava for plastic instead of food, and that could push food prices up."],
      ["Lecturer", "Researchers working on these problems are trying several approaches. One team is adding fibres from banana plants, which are normally thrown away after the fruit is picked, to make the material stronger. Others are looking at using cassava peel, which is a waste product, rather than the root itself. So, to sum up, it isn't a perfect solution, but it's a promising one. For next week, I'd like you to read the article on the course website, which compares four different bioplastics."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Listen once. Choose the correct answer, A, B or C.",
        items: [
          { q: "According to the lecturer, what is the main advantage of cassava bioplastic?", options: ["It is cheaper than ordinary plastic.", "It stays strong when wet.", "It breaks down much faster."], answer: 2 },
          { q: "Why are the roots taken to the plant within forty-eight hours?", options: ["Cassava goes bad very quickly.", "The plant is close to the farms.", "Farmers are paid more for fresh roots."], answer: 0 },
          { q: "Which problem does the lecturer say people often ignore?", options: ["the strength of the bags", "the use of farmland", "the price of glycerol"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Listen again. Complete the lecture notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Breaks down in soil within about six [[months]]",
          "At the plant: roots washed, peeled and crushed into a wet [[pulp]]",
          "A fine screen separates the starch from the [[fibre]]",
          "Glycerol makes the material flexible, not [[brittle]]",
          "Products: shopping bags, food packaging and disposable [[cutlery]]",
          "Factory in Tây Ninh: about [[eight|8]] tonnes of bags a day",
          "To make it stronger: add fibres from [[banana]] plants",
        ],
      },
    ],
  },

  pron: {
    title: "Pausing in non-defining clauses",
    explain: [
      "When you read a non-defining clause aloud, make a short pause at each comma. Say the extra information a little lower and a little faster, then go back to your normal voice: Khoa | who grew up on a farm | is a good example.",
      "A defining clause has no pause, because it is part of the main idea: The farmers who work alone wanted a lighter lid. (only those farmers)",
      "The pause can change the meaning. My sister, who lives in Huế, is a doctor (I have one sister). My sister who lives in Huế is a doctor (I have more than one sister).",
    ],
    drill: [
      "Cassava | which is grown across Asia | is rich in starch.",
      "My mother | who works at a bank | uses the rice cooker every day.",
      "The lid | which was too heavy | was replaced.",
      "The students who finished early | went home.",
      "Professor Adeyemi | whose team studied four hundred patents | has never met him.",
      "The dryers that he sold in 2022 | are still working.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Pauses and meaning",
        instruction: "Read each sentence aloud with the pauses shown by the commas (or no pauses). Then choose what it means.",
        items: [
          { q: "The students, who had finished the test, went home.", options: ["All the students went home.", "Only some of the students went home."], answer: 0 },
          { q: "The students who had finished the test went home.", options: ["All the students went home.", "Only some of the students went home."], answer: 1 },
          { q: "My brother who works in Đà Nẵng is an engineer.", options: ["I have one brother.", "I have more than one brother."], answer: 1 },
          { q: "My brother, who works in Đà Nẵng, is an engineer.", options: ["I have one brother.", "I have more than one brother."], answer: 0 },
          { q: "The dryers, which use solar power, are cheap to run.", options: ["All the dryers use solar power.", "Only some of the dryers use solar power."], answer: 0 },
          { q: "The dryers which use solar power are cheap to run.", options: ["All the dryers use solar power.", "Only some of the dryers use solar power."], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "What kind of technology do you use most in your daily life?",
      "Is there any piece of technology you find difficult to use?",
      "Did you enjoy science lessons at school? Why or why not?",
      "Would you like to invent something one day?",
    ],
    card: {
      cue: "Describe a useful invention or machine that you use every day.",
      points: ["what it is", "how it works", "how often you use it and who else uses it"],
      explain: "and explain why it is so useful.",
    },
    notes: [
      "rice cooker: pot + heating plate + chip",
      "wash rice, add water to the line, button, 30 mins",
      "twice a day; Mum (bank) uses it after work",
      "grandmother: wood fire, watch it constantly",
      "saves time and attention; changed life quietly",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'm going to talk about something quite ordinary, which is the electric rice cooker. I know it doesn't sound very exciting, but in my family it's probably the machine we use most.\n\nBasically, it's a pot with a heating plate underneath and a small computer chip, which controls the temperature. You just wash the rice, add water up to a line marked inside the pot, and press a button. About thirty minutes later, the rice is perfectly cooked, and the cooker keeps it warm for hours.\n\nWe use it every single day, usually twice. My mum, who works long hours at a bank, puts the rice on as soon as she gets home, and while it's cooking she can prepare the other dishes. Ours is quite a modern one, made in Japan, so it can also cook porridge and even steam vegetables.\n\nWhat makes it so useful, I think, is that it saves both time and attention. My grandmother told me that when she was young, she had to cook rice over a wood fire, which meant watching it constantly so it didn't burn. If you looked away for a few minutes, the whole meal was ruined. These days, people living in busy cities simply don't have that kind of time.\n\nSo for me, it's a really good example of an invention that changed daily life quietly. Nobody really talks about it, but I honestly can't imagine our kitchen without it.",
    },
    part3: [
      "Which inventions of the last fifty years have changed family life the most?",
      "Do you think young people today are more creative than young people in the past?",
      "Should scientific research be paid for by governments or by private companies?",
    ],
    phrases: [
      "I'm going to talk about something quite ordinary, which is …",
      "Basically, it's a … with …",
      "My …, who …, uses it …",
      "What makes it so useful, I think, is that …",
      "…, which meant …",
      "I honestly can't imagine … without it.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (process)",
        task: 1,
        prompt:
          "The diagram below shows how used coffee grounds are made into fuel pellets for heating (practice data). Summarise the information by selecting and reporting the main features. Write at least 150 words.\n\nThe diagram shows eight stages in a line, with a picture and a short label for each: a café bin, a lorry, a heated drum, a bottle of oil, a mixer, a press, a cooling tray and a pile of bags. An arrow from the oil stage points to a bar of soap.",
        table: {
          caption: "Making fuel pellets from used coffee grounds (practice data)",
          head: ["Stage", "What happens"],
          rows: [
            ["1. Collection", "Used coffee grounds are collected from cafés in sealed bins."],
            ["2. Transport", "The grounds are taken by lorry to a factory."],
            ["3. Drying", "The grounds are dried in a heated drum; moisture falls from 60% to 10%."],
            ["4. Oil removal", "Oil is removed from the dry grounds and sold separately to soap makers."],
            ["5. Mixing", "The grounds are mixed with sawdust in a ratio of 3 to 1."],
            ["6. Pressing", "The mixture is pressed through small holes to form pellets about 6 mm wide."],
            ["7. Cooling", "The pellets are cooled for 20 minutes."],
            ["8. Packing and sale", "The pellets are packed into 15 kg bags and sold to homes and businesses for heating stoves."],
          ],
        },
        target: "at least 150 words (model: about 180)",
        plan: [
          { role: "Intro", idea: "Say what the diagram shows, in your own words", develop: ["shows how… → illustrates the process by which…"] },
          { role: "Overview", idea: "How many stages; first and last; anything special", develop: ["eight stages: collection → sale", "one by-product: oil for soap"] },
          { role: "Body 1", idea: "Stages 1 to 4", develop: ["passives: are collected, are transported, is extracted", "60% → 10% moisture"] },
          { role: "Body 2", idea: "Stages 5 to 8", develop: ["sequencers: After this, Next, Finally", "3 to 1; 6 mm; 20 minutes; 15 kg"] },
        ],
        model:
          "The diagram illustrates the process by which used coffee grounds are made into pellets that can be burnt for heating.\n\nOverall, there are eight stages, beginning with the collection of waste grounds from cafés and ending with the sale of the finished pellets. The process also produces one by-product, oil, which is used to make soap.\n\nFirst, used coffee grounds are collected from cafés in sealed bins and transported by lorry to a factory. There, they are dried in a heated drum, which lowers their moisture content from 60% to just 10%. Next, the oil contained in the dry grounds is extracted and sold separately to soap makers.\n\nAfter this, the grounds are combined with sawdust in a ratio of three to one. The resulting mixture is pressed through small holes, forming pellets measuring approximately 6 mm in width. These are left to cool for 20 minutes before being packed into 15 kg bags. Finally, the bags are sold to households and businesses, which use the pellets as fuel in heating stoves.",
        trap: "A process report uses the present simple passive (are collected, is extracted), not the past. Do not copy the labels word for word: change some words (removed → extracted, mixed → combined) and join stages with which, before -ing and after this.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (opinion essay)",
        task: 2,
        prompt:
          "Some people believe that governments should only pay for scientific research that has clear practical benefits, such as new medicines or cleaner energy. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "at least 250 words (model: about 295)",
        plan: [
          { role: "Introduction", idea: "Paraphrase the view; give your position", develop: ["I understand it, but I disagree"] },
          { role: "Body 1", idea: "Why practical research is attractive", develop: ["disease, pollution, food: results now", "developing countries: hospitals and schools also need money"] },
          { role: "Body 2", idea: "Why basic research matters", develop: ["value becomes clear decades later: light → lasers, scanners", "companies, which must make a profit, won't pay for it"] },
          { role: "Body 3 + Conclusion", idea: "A balanced solution; restate your view", develop: ["fund both; ask scientists to explain their aims", "curiosity-driven science, which looks useless at first, …"] },
        ],
        model:
          "Public money is limited, and it is natural for taxpayers to ask what they get in return for funding science. Some argue that governments should support only research with obvious practical uses. Although I understand this view, I disagree with it, because many of the most useful discoveries began as research with no clear purpose.\n\nThere are reasonable arguments for focusing on practical research. Problems such as disease, air pollution and food shortages affect millions of people now, and research aimed directly at these problems can produce results within a few years. In a developing country, where hospitals and schools also need funding, spending on projects that may never lead anywhere can be difficult to justify.\n\nHowever, this approach misunderstands how science works. Researchers studying a basic question often discover something whose value only becomes clear decades later. The scientists who first investigated how light behaves were not trying to build anything, yet their work eventually made lasers, fibre-optic cables and modern medical scanners possible. If governments funded only research with a predictable outcome, such accidental breakthroughs would become far rarer. Moreover, private companies, which must make a profit for their shareholders, are unlikely to pay for long-term basic research, so if the state does not support it, nobody will.\n\nThat said, governments are right to expect value for money. A sensible approach would be to fund both types of research, while asking all scientists, whatever their field, to explain clearly what they hope to learn and to share their results openly.\n\nIn conclusion, practical research deserves strong support, but limiting public funding to it would be short-sighted. Curiosity-driven science, which often looks useless at first, is frequently the source of tomorrow's most important inventions.",
        trap: "Give a clear example to support each main idea. A general sentence such as \"Science is very important for the world\" does not prove anything; a specific example (light → lasers and medical scanners) does.",
      },
    ],
  },

  study: {
    grammar: [
      ["non-defining clause about a person (commas, who)", "Đặng Minh Khoa, who grew up on a rice farm in Quảng Nam, is a good example.", "extra information about someone we already know; never that"],
      ["quantity + of which / of whom", "Khoa built more than thirty prototypes, most of which failed in some way.", "most / some / all / none + of which (things) or of whom (people)"],
      ["reduced clause with -ing", "people living in busy cities simply don't have that kind of time", "people living = people who live"],
      ["reduced clause with a past participle", "a regional innovation competition, held every year in Đà Nẵng, gave him a prize of 200 million đồng", "held = which is held"],
    ],
    vocab: [
      ["breakthrough", "an important new discovery"],
      ["prototype", "the first model of a new product, made for testing"],
      ["alternative", "another possible choice"],
      ["input", "ideas or advice that help something"],
      ["manufacture", "make goods in large numbers"],
      ["unwilling", "not wanting to do something"],
    ],
    phrases: ["large research budgets", "driven not by curiosity but by a practical problem", "a cheaper alternative to", "almost free to run", "outside their own field", "input from the people who will actually use them", "under licence", "value for money"],
    sentences: [
      "Outsiders ask questions that experts stopped asking years ago.",
      "Find a problem that makes people angry.",
      "Curiosity-driven science, which often looks useless at first, is frequently the source of tomorrow's most important inventions.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "Professor Adeyemi, [[whose]] team studied four hundred patents, works in England.",
        "The team built thirty prototypes, most of [[which]] failed.",
        "Air [[heated]] by the sun removes the moisture from the rice.",
        "Small inventors often cannot [[afford]] to manufacture in large numbers.",
        "Electric dryers are expensive, so Khoa looked for a cheaper [[alternative]].",
        "People [[working]] outside their own field often have fresh ideas.",
      ],
    },
  ],

  vnTip: "Khi đọc to một câu có mệnh đề quan hệ, hãy dừng ngắn ở mỗi dấu phẩy. Thói quen này giúp bạn nghe Listening Section 4 tốt hơn, vì giảng viên thường thêm thông tin phụ giữa hai lần ngắt giọng, và đáp án hay nằm ngay sau đó.",
};
