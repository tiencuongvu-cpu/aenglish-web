/** Academic IELTS Band 5–7, Unit 9, "Powering the future". Original material. The researcher, the plant, the site, the lecture and all data are invented. */
import type { CourseUnit } from "../types";

export const I5_09: CourseUnit = {
  level: "I5",
  no: 9,
  code: "I5-09",
  title: "Powering the future",
  theme: "Energy",
  topic: "environment",
  ielts: "Reading diagram labelling · Listening Part 4 · Task 2 causes and solutions · Speaking Part 3",
  goals: [
    "label a diagram by finding the paragraph that describes it and matching each part by position and function",
    "use reason, result and contrast clauses correctly (because, due to, as a result, although, whereas, despite)",
    "follow a Listening Part 4 lecture on energy demand and complete notes with one word",
    "use rising and falling intonation to make lists clear and easy to follow",
    "give Part 3 answers that explain a cause, its effect and an example",
    "write a Task 2 causes-and-solutions essay and a Task 1 bar chart report",
  ],

  warmup: {
    intro: "Work in pairs. Discuss these questions, then tell the class the most interesting idea you heard.",
    questions: [
      "Which electrical appliances in your home do you use most? Which one do you think uses the most electricity?",
      "Have you noticed more solar panels on roofs or in the countryside in Vietnam? Where?",
      "Why is it difficult to rely only on the sun and the wind for electricity?",
    ],
  },

  reading: {
    title: "Saving the sun for later",
    lead: "Solar and wind power are cheaper than ever, but they do not always produce electricity when people need it. Could an old idea, moving water uphill, be part of the answer?",
    paras: [
      "On a clear afternoon in the dry coastal provinces of southern Spain, solar farms can produce more electricity than the local grid is able to carry. Because the sun is strongest at midday, when demand is relatively low, some of this power is simply wasted. Engineers call this curtailment: the panels are working perfectly, but operators have to switch some of them off so that the grid is not overloaded. A few hours later, the situation is reversed. As millions of people return home, turn on their air conditioners and start cooking, demand reaches its peak just as the sun is going down.",
      "This mismatch between supply and demand is the central problem of renewable energy. Coal and gas power stations can increase or reduce their output whenever operators choose, whereas sunshine and wind are intermittent: they come and go, and nobody can control them. Although solar power has become one of the cheapest sources of electricity in the world, its value falls sharply if it arrives at the wrong time. As a result, countries that want to rely more on renewables need ways of storing energy when it is plentiful and releasing it when it is scarce.",
      "The best-known solution is the battery. Large lithium-ion batteries, similar to those in electric cars, are now installed beside many solar farms, and they can respond to a sudden change in demand in less than a second. However, they are still expensive, they lose some of their capacity every year, and most can supply power for only about four hours. \"Batteries are excellent for short gaps,\" says Dr Javier Morales, an energy researcher at a university in Seville. \"But they are not yet the answer when you need to store energy for a whole night, or for a week of cloudy weather.\"",
      "For longer periods, Dr Morales believes that an older technology deserves more attention: pumped-storage hydropower. A plant of this kind has two reservoirs at different heights. The upper reservoir sits on top of a hill, and the lower reservoir lies in the valley below. The two are linked by a long tunnel that runs down through the rock inside the hill. At the bottom of the tunnel, deep underground, is the powerhouse, where large machines work as pumps in one direction and as turbines in the other. When electricity is cheap and plentiful, usually around midday, the pumps push water up the tunnel into the upper reservoir. When demand rises in the evening, the water is released and flows back down, spinning the turbines, which generate electricity, before it enters the lower reservoir. The power then leaves the plant through a switchyard on the surface above the powerhouse and travels along transmission lines to the national grid.",
      "Because the same water is used again and again, a pumped-storage plant needs very little new water once it has been filled, although some is lost through evaporation in hot weather. Roughly three quarters of the electricity used for pumping is recovered when the water flows back down, so the plant is a store of energy rather than a source of it. Its great strength is its lifespan: a well-built plant can operate for eighty years or more, which is far longer than any battery. The main drawback is the initial cost. Digging the tunnel and building the dams can take eight to ten years, so investors must wait a long time before they see any return. Partly due to this delay, only a handful of such plants are being planned in the region.",
      "Dr Morales's team has surveyed a possible site in the hills about twenty kilometres inland from one of the largest solar farms on the coast. There, a narrow valley could be closed with a dam to form the upper reservoir, while an existing irrigation lake would serve as the lower one, so only one new dam would be needed. The team estimates that the plant could supply 1,200 megawatts for eight hours, which is enough to meet the evening demand of around one million homes. However, farmers in the area have raised concerns, since the irrigation lake supplies water to their rice fields during the dry season. The researchers have therefore proposed that the level of the lake should never be allowed to fall below an agreed minimum.",
      "Pumped storage will not solve every problem. Suitable sites are limited, and some people object to new dams in quiet rural areas. Even so, Dr Morales argues that a country cannot depend on a single type of storage. \"Batteries for minutes and hours, pumped storage for the night, and stronger links between regions for longer periods,\" he says. \"Since the sun and the wind will never follow our timetable, we have to build a system that can wait for them.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Reading: Diagram labelling",
        instruction:
          "Label the diagram of a pumped-storage plant. Choose NO MORE THAN TWO WORDS from the passage for each answer. The diagram (described in words): on the left is a hill with a lake on its top (1). A long passage runs diagonally down through the inside of the hill (2). At its lower end, deep underground, is a large chamber (3), and inside it are the machines that produce electricity when water flows down (4). On the ground directly above the chamber is a fenced area of electrical equipment (5), from which cables on tall towers lead away to the national grid. On the right, the passage ends in a second lake in the valley (6). Strategy: the answers to a diagram usually come from one paragraph, so find it first. Then match each part by its position (on top of, below, inside, above) and its job, and copy the words exactly.",
        items: [
          "1 · the lake on top of the hill: [[upper reservoir]]",
          "2 · the passage that runs down through the hill: [[tunnel]]",
          "3 · the large chamber deep underground: [[powerhouse]]",
          "4 · the machines inside the chamber that produce electricity as the water flows down: [[turbines]]",
          "5 · the fenced area of electrical equipment on the surface: [[switchyard]]",
          "6 · the lake in the valley on the right: [[lower reservoir]]",
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction: "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Some solar panels are switched off even when they are working normally.", answer: "TRUE" },
          { q: "Most of the large batteries beside Spanish solar farms are imported.", answer: "NOT GIVEN" },
          { q: "A pumped-storage plant needs a large supply of new water every year.", answer: "FALSE" },
          { q: "A pumped-storage plant can remain in use much longer than a battery.", answer: "TRUE" },
          { q: "The plan for the site surveyed by Dr Morales's team would involve building two new dams.", answer: "FALSE" },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "According to paragraph B, why can solar power lose much of its value?", options: ["It costs more to produce than coal or gas.", "It is sometimes produced when it is not needed.", "It can only be produced in a few provinces."], answer: 1 },
          { q: "What is Dr Morales's view of batteries?", options: ["They react too slowly to sudden changes in demand.", "They will soon be cheap enough to replace pumped storage.", "They work well for short gaps but not for long periods."], answer: 2 },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["renewable", "adj", "(of energy) coming from a source that does not run out, such as the sun or the wind", "The company plans to get half of its electricity from renewable sources by 2035."],
      ["demand", "noun", "the amount of something that people want or need", "Demand for fans and air conditioners always rises in June."],
      ["peak", "noun", "the time when something is at its highest level", "Traffic in Hà Nội reaches its peak between five and seven in the evening."],
      ["intermittent", "adj", "stopping and starting again, not continuous", "Wind power is intermittent, so it cannot be the only source of electricity."],
      ["output", "noun", "the amount that a machine, factory or person produces", "The factory increased its output by 20% last year."],
      ["generate", "verb", "produce something, especially electricity or heat", "A small wind turbine can generate enough power for a farmhouse."],
      ["capacity", "noun", "the amount that something can hold or produce", "The new battery has twice the capacity of the old one."],
      ["plentiful", "adj", "existing in large amounts; more than enough", "Fresh fruit is plentiful and cheap in the summer."],
      ["scarce", "adj", "existing only in small amounts; not enough", "Water becomes scarce in the Central Highlands during the dry season."],
      ["fossil fuels", "noun", "coal, oil and gas, which formed underground over millions of years", "Burning fossil fuels is the main source of carbon dioxide."],
      ["emissions", "noun", "gases that are sent out into the air, especially carbon dioxide", "Electric buses can help a city to cut its emissions."],
      ["consumption", "noun", "the amount of energy, food or another product that is used", "Our family reduced its electricity consumption by switching to LED bulbs."],
      ["contribute to", "phrasal verb", "be one of the causes of something", "Heavy traffic contributes to poor air quality in big cities."],
      ["lead to", "phrasal verb", "cause something to happen as a result", "Cutting down forests can lead to flooding."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Electricity use reaches its [[peak]] when people come home in the evening.",
          "Sunshine is [[plentiful]] in the dry season, but much less so in the rainy months.",
          "Most power stations in the region still burn [[fossil fuels]] such as coal.",
          "A large wind farm can [[generate]] enough electricity for a small city.",
          "Rising incomes have [[contributed]] to the growth in air conditioner sales.",
          "Water was so [[scarce]] that farmers could only grow one crop a year.",
          "New standards for fridges have reduced household energy [[consumption]].",
          "Higher temperatures often [[lead]] to more power cuts in summer.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "Carbon ___ from power stations rose by 5% last year.", options: ["emit", "emissions", "emitted"], answer: 1 },
          { q: "Demand ___ its peak at around eight o'clock.", options: ["reaches", "arrives", "makes"], answer: 0 },
          { q: "The country wants to reduce its ___ on imported gas.", options: ["depend", "dependent", "dependence"], answer: 2 },
          { q: "Solar farms now ___ about a tenth of the country's electricity.", options: ["generate", "do", "build"], answer: 0 },
          { q: "Wind and solar are ___ sources of energy.", options: ["renew", "renewable", "renewal"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Reason, result and contrast clauses",
    notice:
      "Find these sentences in the passage. Which word gives a reason, which gives a result, and which shows a contrast? Is it followed by a clause (subject + verb) or by a noun? Because the sun is strongest at midday, some of this power is simply wasted. / As a result, countries that want to rely more on renewables need ways of storing energy. / Coal and gas power stations can increase or reduce their output whenever operators choose, whereas sunshine and wind are intermittent. / Partly due to this delay, only a handful of such plants are being planned.",
    rules: [
      ["because / as / since + clause (reason)", "Because the sun is strongest at midday, when demand is relatively low, some of this power is simply wasted.", "Give a reason with a full clause (subject + verb). As and since are a little more formal. When the reason comes first, put a comma after it. In Task 2, a reason clause is the quickest way to explain a cause."],
      ["because of / due to / owing to + noun phrase", "Partly due to this delay, only a handful of such plants are being planned in the region.", "Give a reason with a noun, not a clause: due to rising incomes, because of the heat. Useful in Task 1 to explain a change: Sales rose due to the hot summer."],
      ["result: so / so … that / as a result / therefore", "As a result, countries that want to rely more on renewables need ways of storing energy when it is plentiful and releasing it when it is scarce.", "so joins two clauses in one sentence (…, so …). As a result and Therefore usually start a new sentence and take a comma. so + adjective + that shows a strong result: It was so hot that we went outside."],
      ["contrast: although / even though / while / whereas + clause", "Coal and gas power stations can increase or reduce their output whenever operators choose, whereas sunshine and wind are intermittent.", "Although and even though show a surprising contrast. While and whereas compare two different facts, which is very useful in Task 1 comparisons."],
      ["despite / in spite of + noun or -ing; However, + new sentence", "Despite these pressures, well-designed buildings, efficient appliances and fair pricing could make a significant difference.", "Despite is followed by a noun or -ing, never by a clause. However starts a new sentence (or follows a semicolon) and is followed by a comma."],
    ],
    signals: {
      head: ["Meaning", "+ clause", "+ noun / -ing", "starts a new sentence"],
      rows: [
        ["reason", "because, as, since", "because of, due to, owing to", "This is because …"],
        ["result", "so, so … that, such a … that", "", "As a result, Therefore, Consequently"],
        ["contrast", "although, even though, while, whereas", "despite, in spite of", "However, Nevertheless"],
      ],
    },
    vn: "Tiếng Việt nói \"Tuy … nhưng …\" và \"Vì … nên …\", nên người học hay viết \"Although it is cheap, but …\" hoặc \"Because it was hot, so we …\". Trong tiếng Anh chỉ dùng MỘT từ nối: \"Although it is cheap, it …\" hoặc \"It is cheap, but …\"; \"Because it was hot, we …\" hoặc \"It was hot, so we …\".",
    trap: [
      { wrong: "Although solar power is cheap, but it is not always available.", right: "Although solar power is cheap, it is not always available.", why: "Use although OR but, never both in the same sentence." },
      { wrong: "Because of the demand is high in the evening, prices rise.", right: "Because demand is high in the evening, prices rise. (or: Because of high demand in the evening, prices rise.)", why: "because + clause; because of + noun phrase." },
      { wrong: "Despite it is expensive, pumped storage lasts for decades.", right: "Despite being expensive, pumped storage lasts for decades. (or: Although it is expensive, …)", why: "despite + noun or -ing. If you want a clause, use although." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct linking word",
        instruction: "Choose the best answer.",
        items: [
          { q: "___ the high cost, many countries are building large batteries.", options: ["Although", "Despite", "Because"], answer: 1 },
          { q: "Solar power is cheap. ___, it is not available at night.", options: ["However", "Although", "Despite"], answer: 0 },
          { q: "Demand is highest in the evening ___ people return home and start cooking.", options: ["so", "despite", "because"], answer: 2 },
          { q: "Wind farms produce most in winter, ___ solar farms produce most in summer.", options: ["whereas", "so", "because of"], answer: 0 },
          { q: "It was ___ hot that the whole street went outside.", options: ["such", "so", "too"], answer: 1 },
          { q: "The project was delayed ___ protests by local farmers.", options: ["because", "although", "due to"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Reason, result or contrast?",
        instruction: "Complete each sentence with ONE word: although, as, because, despite, due, result, so, whereas.",
        items: [
          "The panels were switched off [[because|as]] the grid could not carry the extra power.",
          "Batteries respond very quickly. As a [[result]], they are useful for sudden changes in demand.",
          "[[Although]] the plant is expensive to build, it can operate for eighty years.",
          "Coal power can be controlled, [[whereas]] wind power cannot.",
          "Electricity prices rose sharply [[due]] to a shortage of gas.",
          "The farmers were worried about their water, [[so]] the researchers changed the plan.",
          "[[Despite]] heavy cloud, the solar farm still produced some power.",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from students' essays and Speaking answers. Each has one mistake with a reason, result or contrast word. Write the correct sentence.",
        items: [
          { q: "Although many people care about the environment, but they still use air conditioners all day.", answer: "Although many people care about the environment, they still use air conditioners all day." },
          { q: "Because of electricity is cheap, people waste it.", answer: "Because electricity is cheap, people waste it. (or: Because of cheap electricity, people waste it.)" },
          { q: "Despite the government has built new power stations, there are still power cuts.", answer: "Although the government has built new power stations, there are still power cuts. (or: Despite the new power stations, there are still power cuts.)" },
          { q: "Because the weather was very hot, so we used the fan all night.", answer: "Because the weather was very hot, we used the fan all night. (or: The weather was very hot, so we used the fan all night.)" },
          { q: "Cities are getting hotter, as a result people use more electricity.", answer: "Cities are getting hotter. As a result, people use more electricity." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 4: why cities need more power",
    context: "You will hear part of a university lecture about electricity demand in cities with hot climates. First you have some time to look at the notes and the questions.",
    speakers: {
      "Dr Carter": "female, British, university lecturer in energy studies, clear and steady",
    },
    script: [
      ["Dr Carter", "Good morning, everyone. In the last lecture we looked at how electricity is generated. Today I want to turn to the other side of the picture, which is demand. In other words, why are cities in hot countries using so much more electricity than before, and what can be done about it?"],
      ["Dr Carter", "I'll take this in three parts. First, the causes of rising demand; second, its effects; and finally, some of the solutions that cities are trying. I should say at the start that the figures I'll give you are averages, and they vary a great deal from one city to another, so please treat them as a guide rather than as exact values."],
      ["Dr Carter", "Let's start with the causes. Now, you might expect lighting or cooking to be the main factor, and they do matter, but the sharpest growth by far comes from cooling. As incomes rise, more and more households can afford an air conditioner, and in many cities in Southeast Asia the number of units has roughly tripled in fifteen years."],
      ["Dr Carter", "The second cause is the way cities are built. Concrete and asphalt absorb heat during the day and release it slowly at night, so a city centre can be three or four degrees warmer than the countryside around it. This is known as the urban heat island effect. And because there are fewer trees and less open water in the centre, there's very little to cool the air naturally."],
      ["Dr Carter", "So what are the effects? The first is a very high peak in demand. In a typical tropical city, consumption is highest not at midday, as many people assume, but between about seven and nine in the evening, when people come home. Power companies have to keep extra stations ready just for those two hours, which is extremely costly."],
      ["Dr Carter", "The second effect is environmental. Most of that extra evening power still comes from fossil fuels, mainly coal, so it leads to higher carbon emissions. And this creates what we call a feedback loop: emissions contribute to a warmer climate, a warmer climate means more cooling, and more cooling means more emissions. Partly due to this loop, demand is growing even faster than incomes."],
      ["Dr Carter", "Right, let's look at solutions. I'll mention three. The first is design. Buildings with shaded windows, good insulation and light-coloured roofs need far less cooling. In one study in a coastal city, painting roofs white reduced the temperature inside top-floor flats by about two degrees. Sorry, I should say up to two degrees. The average was nearer one and a half."],
      ["Dr Carter", "The second solution is efficiency. Modern inverter air conditioners use around thirty percent less electricity than older models. So governments can set minimum standards and, in some cases, offer people a discount when they replace an old unit."],
      ["Dr Carter", "The third solution is pricing. If electricity costs more in the evening peak and less at night, households have a reason to shift some of their use, for example by running washing machines later. Critics say this is unfair on poorer families, who may not be able to change their routines, so some schemes keep the first block of electricity each month at a low price."],
      ["Dr Carter", "There is also some evidence that simply giving people information makes a difference. In several trials, households that received a monthly report comparing their use with their neighbours' reduced their consumption by a few per cent, even though the price stayed exactly the same."],
      ["Dr Carter", "None of these is enough on its own. But together, design, efficiency and pricing could reduce peak demand significantly, and that means fewer power stations, lower costs and cleaner air. Next week we'll look at how city planners can build these ideas into new districts. Thank you."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Listening Part 4: Note completion",
        instruction:
          "Complete the notes. Write ONE WORD ONLY for each answer. Part 4 is a lecture with no break in the middle, so read all the notes first and use the headings to follow the speaker. The answers come in order. Listen for signposts such as Let's start with, The second cause, So what are the effects? and Right, let's look at solutions.",
        items: [
          "Causes: the sharpest growth in demand comes from [[cooling]]",
          "Concrete and asphalt [[absorb]] heat during the day and release it at night",
          "Effects: demand is highest between about 7 and 9 in the [[evening]]",
          "Most extra power comes from fossil fuels, mainly [[coal]]",
          "Emissions → warmer climate → more cooling: a [[feedback]] loop",
          "Solution 1, design: shaded windows, good [[insulation]] and light-coloured roofs",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 4: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "What was the average fall in temperature in top-floor flats with white roofs?", options: ["about two degrees", "about one and a half degrees", "three to four degrees"], answer: 1 },
          { q: "What does the lecturer say about modern inverter air conditioners?", options: ["Governments should ban older models immediately.", "They are too expensive for most households.", "They use around thirty percent less electricity than older models."], answer: 2 },
          { q: "What criticism of higher evening prices does the lecturer mention?", options: ["They may be unfair on poorer families.", "They make washing machines more expensive.", "They increase demand at night too much."], answer: 0 },
          { q: "How do some pricing schemes protect poorer families?", options: ["They keep the first block of electricity each month cheap.", "They give poorer families a discount on new air conditioners.", "They charge less in the evening than at night."], answer: 0 },
        ],
      },
    ],
  },

  pron: {
    title: "Intonation in lists",
    explain: [
      "In a list, your voice usually rises on each item and falls on the last one: coal ↗, gas ↗ and hydropower ↘. The fall tells the listener that the list is finished.",
      "If the list is not complete, keep your voice up at the end (lighting ↗, cooking ↗ …) or add a phrase such as and so on ↘. A flat voice on every item sounds like reading, and a fall too early sounds as if you have finished.",
      "Make a short pause after each item. Lists are very common in Part 3 answers and when you explain causes or solutions, and clear intonation makes them easy to follow, which helps both Fluency and Pronunciation.",
    ],
    drill: [
      "coal ↗ | gas ↗ | and hydropower ↘",
      "Batteries are expensive ↗ | they lose capacity ↗ | and they only last four hours ↘",
      "We use electricity for cooling ↗ | lighting ↗ | cooking ↗ | and so on ↘",
      "design ↗ | efficiency ↗ | and pricing ↘",
      "fewer power stations ↗ | lower costs ↗ | and cleaner air ↘",
      "Would you like tea ↗ or coffee ↘?",
      "The causes are rising incomes ↗ | hotter cities ↗ | and a lack of trees ↘",
    ],
    practice: [
      {
        kind: "choice",
        title: "Rise or fall?",
        instruction: "Say each sentence aloud. Then choose the best answer.",
        items: [
          { q: "\"Solar, wind and water are all renewable.\" Where does the voice fall in the list?", options: ["on solar", "on wind", "on water"], answer: 2 },
          { q: "Which list sounds finished?", options: ["coal ↗, gas ↗, oil ↗", "coal ↗, gas ↗ and oil ↘", "coal ↘, gas ↘ and oil ↗"], answer: 1 },
          { q: "\"Batteries are expensive, they lose capacity and they only last four hours.\" Which word has a rising tone?", options: ["expensive", "hours", "only"], answer: 0 },
          { q: "A speaker says \"We use power for cooling ↗, lighting ↗, cooking ↗ …\" and stops. What does the listener understand?", options: ["The list is complete.", "There may be more items.", "The speaker is asking a question."], answer: 1 },
          { q: "Why should you pause briefly after each item in a list?", options: ["It gives the examiner time to write.", "It shows that you are thinking hard.", "It divides the list into clear chunks for the listener."], answer: 2 },
          { q: "\"Would you like tea or coffee?\" (only two choices) Which intonation is right?", options: ["tea ↗ or coffee ↘", "tea ↘ or coffee ↗", "tea ↘ or coffee ↘"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you try to save electricity at home? How?",
      "Which electrical appliance could you not live without? Why?",
      "Do you prefer to use a fan or an air conditioner in summer?",
      "Has the way your family uses energy changed in recent years?",
    ],
    card: {
      cue: "Describe a time when the electricity went off where you were.",
      points: ["when and where it happened", "how long it lasted", "what you did during that time"],
      explain:
        "and explain how you felt about it. In your minute, write one key word for each point and decide the order: set the scene, say what happened, then say how you felt. In Part 3, this unit's focus, the examiner wants bigger ideas: give a cause, explain its effect, and add an example or a contrast (although, whereas). Two or three developed reasons are better than a long list.",
    },
    notes: [
      "June, final year of high school, Hà Nội, revising",
      "8 pm, lights + fan off, nearly 4 hours",
      "too hot → down to the street, neighbours outside",
      "chatting, children's games, iced tea, phone torch",
      "stressed (exams) → grateful, depend on electricity",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'd like to talk about a power cut that happened a few summers ago, when I was in my final year of high school. It was a really hot evening in June, and I was at home in Hà Nội, revising for my university entrance exams with my younger brother.\n\nAt about eight o'clock, all the lights suddenly went off, and the fan stopped as well. At first we thought it would only last a few minutes, but in the end the whole street was without electricity for nearly four hours. Because it was so hot, the flat became unbearable very quickly, so we took our books and went down to the street, where most of our neighbours were already sitting outside.\n\nWhat I remember most is how the atmosphere changed. Normally everyone is busy with their phones or the television, but that night people were chatting, the children were playing games, and an old man from the next building brought out a big flask of iced tea for everyone. I actually managed to do some revision by the light of my phone torch, although to be honest I didn't get very much done.\n\nI felt a bit stressed at the time, since my exams were only a week away. But looking back, I feel quite grateful for that evening. It made me realise how much we depend on electricity for almost everything, and also that our neighbours were much friendlier than I had thought.",
    },
    part3: [
      "Why do you think people today use more energy than people did in the past?",
      "What can ordinary people do to reduce the amount of energy they use at home?",
      "Should governments make electricity more expensive to stop people wasting it?",
      "Which sources of energy do you think will be most important in your country in the future?",
    ],
    phrases: [
      "The main reason is that …",
      "This is largely due to …",
      "As a result, …",
      "This often leads to …",
      "One effect of this is that …",
      "Although …, I think …",
      "In cities, …, whereas in the countryside, …",
      "In the long run, …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Causes and solutions",
        task: 2,
        prompt:
          "In many cities, the demand for electricity is rising rapidly. What are the causes of this trend, and what measures could be taken to reduce it? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–290 words",
        plan: [
          { role: "Intro", idea: "Paraphrase the question and answer both parts in one sentence", develop: ["demand for electricity rising fast", "causes: incomes, hot crowded cities; solutions: buildings, appliances, pricing"] },
          { role: "Body 1", idea: "Causes", develop: ["rising living standards → air conditioners, fridges", "hot cities: concrete, few trees → AC used for longer", "more people move to cities → more homes and offices"] },
          { role: "Body 2", idea: "Solutions that match the causes", develop: ["stricter building standards: insulation, shade, light roofs", "efficiency standards for appliances", "higher evening prices → shift use, e.g. washing machines"] },
          { role: "Conclusion", idea: "Summarise causes and solutions", develop: ["main causes in one sentence", "solutions benefit households and the environment"] },
        ],
        model:
          "In many cities around the world, the amount of electricity that people use is rising rapidly. This trend has several causes, but I believe that it can be slowed through a combination of better buildings, more efficient appliances and smarter pricing.\n\nThe main reason for the growth in demand is rising living standards. As incomes increase, more families can afford air conditioners, refrigerators and other appliances, and in hot countries cooling alone can account for a large share of a household's electricity bill. A second cause is the nature of modern cities. Because they are covered in concrete and have few trees, they stay hot even at night, so residents use their air conditioners for longer. Moreover, as more people move to urban areas, the total number of homes and offices that need power keeps increasing.\n\nAlthough demand is unlikely to stop growing completely, there are several practical ways to reduce it. Firstly, governments could introduce stricter building standards, so that new homes have better insulation, shaded windows and light-coloured roofs. Such buildings stay cooler naturally and therefore need far less air conditioning. Secondly, minimum efficiency standards for appliances would remove the most wasteful models from shops. Finally, electricity companies could charge more during the evening peak and less at night. This would encourage households to shift some of their use, for example by running washing machines later, which would reduce the pressure on power stations.\n\nIn conclusion, the rise in electricity consumption is mainly caused by higher incomes and the growth of hot, crowded cities. Despite these pressures, well-designed buildings, efficient appliances and fair pricing could make a significant difference, and they would benefit both households and the environment.",
        trap: "A causes-and-solutions question has two parts, and both must be answered fully. Many Band 5–6 essays list five or six causes in one line each and add one solution at the end. At Band 7, choose two or three causes, explain each with because, so or as a result, and make your solutions answer those causes. A solution that has nothing to do with the causes you gave makes the essay look unplanned.",
      },
      {
        label: "Writing Task 1 · Bar chart",
        task: 1,
        prompt:
          "The bar chart below shows the percentage of electricity generated from five sources in one country in 2015 and 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Share of electricity generated by source (%)",
          head: ["Source", "2015", "2025"],
          rows: [
            ["Coal", "45", "37"],
            ["Hydropower", "30", "25"],
            ["Gas", "20", "14"],
            ["Wind", "4", "9"],
            ["Solar", "1", "15"],
          ],
        },
        target: "170–190 words",
        plan: [
          { role: "Intro + overview", idea: "Paraphrase; coal still largest but falling; solar the biggest rise; all traditional sources down", develop: ["percentage → proportion, share", "no figures in the overview"] },
          { role: "Body 1", idea: "2015", develop: ["coal 45%, hydropower 30%, gas 20%", "wind 4%, solar 1%"] },
          { role: "Body 2", idea: "2025 and the changes", develop: ["coal 37%, hydropower 25%, gas 14%", "solar 1% → 15%, overtook gas; wind 4% → 9%", "solar + wind = almost a quarter"] },
        ],
        model:
          "The bar chart compares the proportion of electricity that was generated from five different sources in one country in 2015 and 2025.\n\nOverall, coal remained the most important source of electricity in both years, although its share fell noticeably. The most striking change was the rapid growth of solar power, which rose from almost nothing to become a significant source, while the shares of all three traditional sources declined.\n\nIn 2015, coal was by far the largest source, accounting for 45% of all electricity, followed by hydropower at 30% and gas at 20%. Wind and solar power, by contrast, made only a very small contribution, at just 4% and 1% respectively.\n\nBy 2025, the share of coal had decreased to 37%, and hydropower and gas had also fallen, to 25% and 14% respectively. In contrast, solar power increased fifteenfold to 15%, which meant that it overtook gas. Wind power also more than doubled, reaching 9%. As a result, solar and wind together produced almost a quarter of the country's electricity, compared with only 5% ten years earlier.",
      },
    ],
  },

  study: {
    grammar: [
      ["because + clause (reason first, then a comma)", "Because the sun is strongest at midday, when demand is relatively low, some of this power is simply wasted.", "a full clause after because"],
      ["whereas (two different facts in one sentence)", "Coal and gas power stations can increase or reduce their output whenever operators choose, whereas sunshine and wind are intermittent", "compare two things; very useful in Task 1"],
      ["As a result, + new sentence", "As a result, countries that want to rely more on renewables need ways of storing energy when it is plentiful and releasing it when it is scarce.", "a result of the sentence before"],
      ["despite + noun phrase", "Despite these pressures, well-designed buildings, efficient appliances and fair pricing could make a significant difference", "contrast with a noun, never a clause"],
    ],
    vocab: [
      ["intermittent", "stopping and starting, not continuous"],
      ["plentiful", "more than enough"],
      ["scarce", "not enough"],
      ["capacity", "the amount something can hold or produce"],
      ["generate", "produce electricity or heat"],
      ["emissions", "gases sent into the air"],
      ["consumption", "the amount that is used"],
      ["fossil fuels", "coal, oil and gas"],
    ],
    phrases: [
      "reaches its peak",
      "mismatch between supply and demand",
      "respond to a sudden change in demand",
      "store energy",
      "raised concerns",
      "the evening peak",
      "minimum efficiency standards",
      "make a significant difference",
    ],
    sentences: [
      "Since the sun and the wind will never follow our timetable, we have to build a system that can wait for them.",
      "Such buildings stay cooler naturally and therefore need far less air conditioning.",
      "It made me realise how much we depend on electricity for almost everything",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "Demand for electricity reaches its [[peak]] in the early evening.",
        "Solar and wind power are [[intermittent]]: they come and go.",
        "[[Although|Though]] batteries are expensive, they react very quickly.",
        "Most extra evening power still comes from [[fossil]] fuels such as coal.",
        "The plant was delayed [[due|owing]] to a lack of money.",
        "Burning coal [[leads]] to higher carbon emissions.",
        "Energy is [[plentiful]] at midday but scarce in the evening.",
        "[[Despite]] its high cost, pumped storage is attracting more interest.",
        "Cities are getting hotter. As a [[result]], people use more air conditioning.",
        "Light-coloured roofs can reduce energy [[consumption]] in hot weather.",
      ],
    },
  ],

  vnTip:
    "Với câu dán nhãn sơ đồ (diagram labelling), hãy tìm đoạn văn mô tả sơ đồ trước, rồi đọc theo thứ tự: đáp án thường đi theo đúng trình tự trong đoạn đó. Chú ý từ chỉ vị trí (on top of, below, inside, above) và chép đúng chính tả. Trong bài Task 2 nguyên nhân và giải pháp, mỗi giải pháp nên trả lời một nguyên nhân bạn đã nêu, đừng liệt kê quá nhiều ý mà không giải thích.",
};
