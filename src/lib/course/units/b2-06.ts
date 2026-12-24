/** B2 Unit 6, "Bright ideas". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_06: CourseUnit = {
  level: "B2",
  no: 6,
  code: "B2-06",
  title: "Bright ideas",
  theme: "Science and innovation",
  topic: "science",
  ielts: "B2 First Writing: essay and review; B2 First Speaking: long turn and collaborative task; B2 First Reading Part 7: multiple matching; B2 First Listening Part 2: sentence completion in a talk",
  goals: [
    "read an article about how inventions happen and find which paragraph contains specific information",
    "add extra information with non-defining relative clauses and shorten clauses with -ing and past participles",
    "follow a short university lecture about a new material and complete lecture notes",
    "use pauses to show where a non-defining clause begins and ends",
    "compare photographs of people working with machines, and discuss with a partner how inventions have changed our lives (B2 First Speaking)",
    "write a B2 First essay on funding scientific research and a review of a useful app or gadget",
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
      "Adam Turner, who grew up on a herb farm in Lincolnshire, is a good example. Every summer, his parents dried their harvest on wooden racks in the yard outside their house, a common practice among small growers in the county. When it rained unexpectedly, which happened several times each season, part of the crop was spoiled. After studying mechanical engineering in Brighton, Adam returned home determined to find a cheaper alternative to the electric dryers sold in town, which most small growers could not afford.",
      "His solution, which he finished in 2021, is a solar dryer built from a steel frame, sheets of clear plastic and a small fan powered by a solar panel. Herbs spread on trays inside the dryer stays dry even in a sudden shower, and air heated by the sun removes the moisture in about two days. The dryer costs roughly a tenth of an electric model, and because it uses no fuel, it is almost free to run. Getting there was not easy. Adam built more than thirty prototypes, most of which failed in some way. \"One melted, one blew away in a storm, and one was so heavy that nobody could move it,\" he says, laughing.",
      "Stories like Adam's interest Professor Ruth Adeyemi, whose team at a university in the north of England has spent six years studying where useful inventions come from. After analysing more than four hundred patents and products, the researchers found that a surprising number came from people working outside their own field. A nurse designed a better hospital bed; a farmer improved a water pump; a teacher invented a cheap tool for testing children's eyesight. \"People trained in one area often accept that things are done in a certain way,\" Professor Adeyemi explains. \"Outsiders ask questions that experts stopped asking years ago.\"",
      "Her research also highlights the importance of listening to users. Inventions designed without input from the people who will actually use them often end up unused, however clever they are. In the team's sample, products that had been tested with real users before they went on sale were almost twice as likely to still be in use five years later. Adam learned this lesson early. His first design had a heavy glass lid that opened upwards, which seemed logical to him. Farmers, most of whom were working alone, found it too heavy to lift, so he replaced it with light sliding panels. \"The farmers taught me more than my lecturers did,\" he admits.",
      "Even good ideas, however, can fail to spread. Small inventors rarely have the money to manufacture in large numbers, and banks are often unwilling to lend to someone with no business experience. Adam was lucky: a regional innovation competition, held every year in Brighton, gave him a prize of £20,000, which paid for his first fifty dryers. Today, more than six hundred are in use across four counties, and a farmers' cooperative in Devon has started building them under licence.",
      "Asked what advice he would give to young inventors, Adam does not mention technology at all. \"Find a problem that makes people angry,\" he says. \"Then spend more time with those people than with your machine.\" It is advice that Professor Adeyemi, who has never met him, would almost certainly agree with.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Reading skills: Matching information",
        instruction: "The reading has seven paragraphs, A–G. Which paragraph contains the following information? Choose the correct letter.",
        items: [
          { q: "an example of a design change made after feedback from users", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 4 },
          { q: "the number of attempts needed before a design worked", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 2 },
          { q: "how a prize helped an inventor to start production", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 5 },
          { q: "examples of people who invented something outside their profession", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 3 },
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
            q: "In which paragraph does the writer challenge a common idea of what an inventor is like?",
            answer: 0,
          },
          {
            q: "explain why an expensive product was not a practical option for most farmers?",
            answer: 1,
          },
          {
            q: "describe several failed attempts before a design worked?",
            answer: 2,
          },
          {
            q: "suggest that people from outside a field may see problems more clearly?",
            answer: 3,
          },
          {
            q: "describe a change made after users found part of a design difficult?",
            answer: 4,
          },
          {
            q: "explain how an inventor paid to produce his first products?",
            answer: 5,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
        instruction: "Complete the summary of paragraph C. Choose NO MORE THAN TWO WORDS from the reading for each answer.",
        items: [
          "Adam's dryer is made from a steel frame, sheets of [[clear plastic]] and a small fan.",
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
    notice: "Look at paragraphs B and C. Find a clause between commas that gives extra information about a person, and one that gives extra information about a thing. Then find two phrases where who or which + be has been left out: Herbs spread on trays inside the dryer … / air heated by the sun …",
    rules: [
      ["Non-defining clause: , who / which … ,", "Adam Turner, who grew up on a herb farm in Lincolnshire, is a good example.", "Adds extra information about a person or thing we already know. Put commas around it. Never use that."],
      ["whose / most of which / most of whom", "Farmers, most of whom were working alone, found it too heavy to lift", "whose = belonging to. A quantity + of which (things) / of whom (people) talks about part of a group."],
      [", which … about a whole idea", "His first design had a heavy glass lid that opened upwards, which seemed logical to him.", "which can refer to the whole idea before it, not just one noun."],
      ["Reduced clause with -ing (active)", "a surprising number came from people working outside their own field", "people working = people who work / were working. Leave out who + be and keep the -ing form."],
      ["Reduced clause with a past participle (passive)", "a regional innovation competition, held every year in Brighton, gave him a prize", "held = which is held. Leave out which + be and keep the past participle."],
    ],
    signals: {
      head: ["Defining (no commas)", "Non-defining (commas)"],
      rows: [
        ["tells us WHICH one", "adds extra information"],
        ["The dryer that Adam built is cheap.", "Adam's dryer, which he finished in 2021, is cheap."],
        ["that / who / which; can be left out as object", "who / which / whose only; never left out; never that"],
        ["no pause when you speak", "a short pause at each comma"],
      ],
    },
    vn: "Tiếng Việt không có dấu phẩy để phân biệt hai loại mệnh đề này, nên người học hay viết \"Hà Nội that is the capital…\". Tên riêng (Hà Nội, my mother) luôn dùng mệnh đề không xác định: có dấu phẩy và dùng who / which, không dùng that.",
    trap: [
      { wrong: "My uncle, that is an engineer, designed this bridge.", right: "My uncle, who is an engineer, designed this bridge.", why: "Do not use that in a non-defining clause (between commas). Use who for people and which for things." },
      { wrong: "The dryer, which Adam built it in 2021, is very cheap.", right: "The dryer, which Adam built in 2021, is very cheap.", why: "which already stands for the dryer, so do not add it as well." },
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
          { q: "Adam's parents grew herbs in Lincolnshire. Their crop was often spoiled by rain.", answer: "Adam's parents, whose crop was often spoiled by rain, grew rice in Lincolnshire." },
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
          { q: "Brighton, that hosts the competition, is on the south coast.", answer: "Brighton, which hosts the competition, is on the south coast." },
          { q: "The farmers who most of them work alone wanted a lighter lid.", answer: "The farmers, most of whom work alone, wanted a lighter lid." },
          { q: "Products designing without user input often fail.", answer: "Products designed without user input often fail." },
        ],
      },
    ],
  },

  listening: {
    title: "Lecture: plastic from cassava",
    context: "You will hear part of a lecture in an environmental science course. The lecturer is talking about a type of bioplastic made from cassava.",
    speakers: {
      Lecturer: "female, British, university lecturer, clear and measured",
    },
    script: [
      ["Lecturer", "Good afternoon, everyone. Today we're going to look at one material that many people believe could help reduce plastic waste, and that's bioplastic made from cassava. Cassava, which is grown widely across South-East Asia, is a root vegetable that's very rich in starch, and it's that starch we're interested in."],
      ["Lecturer", "So, first of all, why does it matter? Ordinary plastic, which is made from oil, can stay in the environment for hundreds of years. Cassava bioplastic, by contrast, can break down in soil within about six months, under the right conditions. That's the main attraction."],
      ["Lecturer", "Now, how is it made? The process begins at the farm, where the roots are harvested and taken to a processing plant within forty-eight hours, because cassava starts to go bad very quickly. At the plant, the roots are washed and peeled, and then they're crushed into a wet pulp. The pulp is mixed with water and passed through a fine screen, which separates the starch from the fibre. The starch, which looks a bit like milk at this stage, is left to settle, then dried and turned into a white powder."],
      ["Lecturer", "The next stage is where the chemistry happens. The powder is heated together with water and a substance called glycerol, which makes the final material flexible rather than brittle. Without glycerol, you'd get something that breaks like glass. The mixture is then pressed into thin sheets or shaped in moulds, depending on the final product."],
      ["Lecturer", "So what's it actually used for? At the moment, the most common products are shopping bags and food packaging, especially the trays used in supermarkets. Some companies are also experimenting with disposable cutlery. One factory I visited in Kent produces around eight tonnes of bags a day, most of which are exported."],
      ["Lecturer", "There are, of course, some problems. The first is cost: cassava bioplastic is still about three times more expensive than ordinary plastic. The second is strength. Bags made from cassava can tear more easily, particularly when they get wet. And the third issue, which is often ignored, is land. If demand grew very fast, farmers might start growing cassava for plastic instead of food, and that could push food prices up."],
      ["Lecturer", "Researchers working on these problems are trying several approaches. One team is adding fibres from banana plants, which are normally thrown away after the fruit is picked, to make the material stronger. Others are looking at using cassava peel, which is a waste product, rather than the root itself. So, to sum up, it isn't a perfect solution, but it's a promising one. For next week, I'd like you to read the article on the course website, which compares four different bioplastics."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "B2 First Listening Part 4: Multiple choice",
        instruction: "For each question, choose the best answer (A, B or C).",
        items: [
          { q: "According to the lecturer, what is the main advantage of cassava bioplastic?", options: ["It is cheaper than ordinary plastic.", "It stays strong when wet.", "It breaks down much faster."], answer: 2 },
          { q: "Why are the roots taken to the plant within forty-eight hours?", options: ["Cassava goes bad very quickly.", "The plant is close to the farms.", "Farmers are paid more for fresh roots."], answer: 0 },
          { q: "Which problem does the lecturer say people often ignore?", options: ["the strength of the bags", "the use of farmland", "the price of glycerol"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B2 First Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence. Write ONE WORD AND/OR A NUMBER, or a short phrase, as you hear it.",
        items: [
          "The material breaks down in soil within about six [[months]].",
          "At the plant, the roots are washed, peeled and crushed into a wet [[pulp]].",
          "A fine screen separates the starch from the [[fibre]].",
          "Glycerol makes the material flexible rather than [[brittle]].",
          "Products include shopping bags, food packaging and disposable [[cutlery]].",
          "The factory in Kent produces about [[eight|8]] tonnes of bags a day.",
          "To make the material stronger, fibres from [[banana]] plants can be added.",
        ],
      },
    ],
  },

  pron: {
    title: "Pausing in non-defining clauses",
    explain: [
      "When you read a non-defining clause aloud, make a short pause at each comma. Say the extra information a little lower and a little faster, then go back to your normal voice: Adam | who grew up on a farm | is a good example.",
      "A defining clause has no pause, because it is part of the main idea: The farmers who work alone wanted a lighter lid. (only those farmers)",
      "The pause can change the meaning. My sister, who lives in York, is a doctor (I have one sister). My sister who lives in York is a doctor (I have more than one sister).",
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
          { q: "My brother who works in Brighton is an engineer.", options: ["I have one brother.", "I have more than one brother."], answer: 1 },
          { q: "My brother, who works in Brighton, is an engineer.", options: ["I have one brother.", "I have more than one brother."], answer: 0 },
          { q: "The dryers, which use solar power, are cheap to run.", options: ["All the dryers use solar power.", "Only some of the dryers use solar power."], answer: 0 },
          { q: "The dryers which use solar power are cheap to run.", options: ["All the dryers use solar power.", "Only some of the dryers use solar power."], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    exam: "B2 First",
    part1: [
      "What kind of technology do you use most in your daily life?",
      "Is there any piece of technology you find difficult to use?",
      "Did you enjoy science lessons at school? Why or why not?",
      "Would you like to invent something one day?",
    ],
    pictures: [
      "A group of university students are testing a small robot they have built in a laboratory. One of them is writing notes.",
      "An old man is mending a broken radio at a market stall. There are tools and old electrical parts all around him.",
    ],
    longTurn: {
      task: "Your photographs show people working with machines. Compare the photographs, and say what the people might enjoy about what they are doing.",
      question: "What might the people enjoy about what they are doing?",
      partner: "Are you good at fixing things? Why or why not?",
    },
    collab: {
      task: "Here are some inventions that have changed people's lives, and a question for you to discuss.",
      question: "How have these inventions changed people's lives?",
      prompts: ["the smartphone", "the washing machine", "the bicycle", "the internet", "the refrigerator"],
      decide: "Which invention would be the hardest to live without?",
    },
    model: {
      band: "B2 First: a strong answer (Grade A)",
      text:
        "Both photographs show people working with machines, but the machines are very different. In the first picture, some students are testing a robot, which they've probably built themselves, while in the second, an old man is repairing a radio at a market stall.\n\nThe students probably enjoy the challenge of creating something completely new. It looks as if the robot is working, so this might be a breakthrough moment for them, after weeks of trying.\n\nThe man, who has probably been doing this job for many years, might enjoy something different: the satisfaction of making an old thing useful again. I imagine his customers are very grateful, because a repair is much cheaper than a new radio.\n\nIn both cases, I think they enjoy solving problems with their hands. But if I had to choose, I'd prefer the man's job, because you meet people every day.",
    },
    part4: [
      "Which inventions of the last fifty years have changed family life the most?",
      "Do you think young people today are more creative than young people in the past?",
      "Should scientific research be paid for by governments or by private companies?",
    ],
    phrases: [
      "a robot, which they've probably built themselves",
      "the man, who has probably been doing this job for years",
      "a breakthrough moment",
      "the satisfaction of making … useful again",
      "In both cases, …",
      "Why don't we start with …?",
      "It's hard to imagine life without …",
      "I'd rather go for …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · B2 First Part 1 (essay)",
        task: 2,
        prompt:
          "In your English class you have been talking about science and research. Now, your English teacher has asked you to write an essay.\n\nWrite an essay using all the notes and giving reasons for your point of view.\n\nShould governments only pay for research that has clear practical benefits?\n\nNotes. Write about:",
        notes: ["new medicines and technology", "research to understand the world", "your own idea"],
        target: "Write your essay in 140–190 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "Understandable idea; I disagree", develop: [] },
          { role: "Note 1", idea: "Practical research", develop: ["medicines, cleaner energy: obvious value"] },
          { role: "Note 2", idea: "Research to understand the world", develop: ["the laser: pure physics first, later used everywhere"] },
          { role: "Own idea", idea: "Nobody can predict what will be useful", develop: [] },
          { role: "Conclusion", idea: "Fund both", develop: [] },
        ],
        model:
          "Governments have limited budgets, so it is understandable that some people want them to pay only for research with obvious benefits. However, I do not agree with this idea.\n\nResearch into new medicines and cleaner energy is clearly valuable. Projects like these improve people's lives quickly, and taxpayers can easily see what their money has paid for.\n\nNevertheless, many of the most important breakthroughs began as research which seemed to have no practical use at all. The laser, which is now used in everything from eye surgery to supermarket tills, was first developed by physicists who simply wanted to understand how light behaves. Nobody at the time could have predicted how useful it would become.\n\nIn addition, research that helps us understand the world, such as studying distant stars or ancient languages, has a value of its own. It inspires young people to become scientists and makes a country a more interesting place to live.\n\nIn conclusion, governments should certainly fund practical research, but they should keep some money for curiosity too.",
        trap: "Use your own idea to add something new. Here the third body paragraph is about inspiration and culture, which neither note mentions.",
      },
      {
        label: "Writing 2 · B2 First Part 2 (review)",
        task: 2,
        prompt:
          "You see this announcement on a technology website for young people.\n\nReviews wanted: an app or gadget that makes life easier\nWrite a review of an app or gadget you use. Tell us what it does, what is good and not so good about it, and whether you would recommend it to other people.\n\nWrite your review.",
        target: "Write your answer in 140–190 words in an appropriate style.",
        plan: [
          { role: "Title", idea: "Name it", develop: ["StudyTimer: small app, big difference"] },
          { role: "What it is", idea: "Relative clauses to describe", develop: ["a timer app which splits study time into 25-minute blocks"] },
          { role: "Good points", idea: "What works", develop: ["locks social media", "shows a weekly chart"] },
          { role: "Not so good", idea: "One weakness", develop: ["free version shows adverts"] },
          { role: "Recommend?", idea: "Who it is for", develop: ["anyone who gets distracted by their phone"] },
        ],
        model:
          "StudyTimer: a small app that makes a big difference\n\nLike many students, I used to sit down to study and then spend an hour on my phone. That changed when a friend, who had the same problem, showed me StudyTimer.\n\nStudyTimer is a simple app which divides your study time into twenty-five-minute blocks, with a five-minute break after each one. The clever part is that while the timer is running, it blocks social media, so you simply cannot check your messages. At the end of each week, it shows you a chart of how many hours you have studied, which I find surprisingly motivating.\n\nThe app is not perfect. The free version shows quite a lot of adverts, and some of the sounds it makes are rather annoying. However, you can turn the sounds off, and the full version costs less than a coffee.\n\nOverall, I would definitely recommend StudyTimer to anyone who finds it hard to concentrate. It won't do your homework for you, but it will help you stop avoiding it!",
      },
    ],
  },

  study: {
    grammar: [
      ["non-defining clause about a person (commas, who)", "Adam Turner, who grew up on a herb farm in Lincolnshire, is a good example.", "extra information about someone we already know; never that"],
      ["quantity + of which / of whom", "Adam built more than thirty prototypes, most of which failed in some way.", "most / some / all / none + of which (things) or of whom (people)"],
      ["reduced clause with -ing", "a surprising number came from people working outside their own field", "people working = people who work"],
      ["reduced clause with a past participle", "a regional innovation competition, held every year in Brighton, gave him a prize of £20,000", "held = which is held"],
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
      "Nevertheless, many of the most important breakthroughs began as research which seemed to have no practical use at all.",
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
        "Air [[heated]] by the sun removes the moisture from the herbs.",
        "Small inventors often cannot [[afford]] to manufacture in large numbers.",
        "Electric dryers are expensive, so Adam looked for a cheaper [[alternative]].",
        "People [[working]] outside their own field often have fresh ideas.",
      ],
    },
  ],

  vnTip: "Khi đọc to một câu có mệnh đề quan hệ, hãy dừng ngắn ở mỗi dấu phẩy. Thói quen này giúp bạn nghe Listening Part 4 tốt hơn, vì giảng viên thường thêm thông tin phụ giữa hai lần ngắt giọng, và đáp án hay nằm ngay sau đó.",
};
