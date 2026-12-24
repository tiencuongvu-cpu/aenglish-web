/** B2 Unit 10, "Moving cities". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_10: CourseUnit = {
  level: "B2",
  no: 10,
  code: "B2-10",
  title: "Moving cities",
  theme: "Transport and urban planning",
  topic: "places",
  ielts: "B2 First Writing: essay and report; B2 First Speaking: long turn and collaborative task",
  goals: [
    "read an article about city transport and match headings to paragraphs",
    "use reference words (this, these, it, such) and substitution (one, ones, do so) to avoid repetition",
    "follow a talk about a new bus line and complete notes",
    "link words together in fast, natural speech",
    "compare photographs of people travelling to work, and discuss with a partner ideas to reduce traffic in a city (B2 First Speaking)",
    "write a B2 First essay on banning cars from city centres and a report on how students travel to school",
  ],

  warmup: {
    intro: "Work with a partner. Think about how you get around your town or city.",
    questions: [
      "How do you usually get to school or work, and how long does it take?",
      "What is the worst traffic you have ever been stuck in?",
      "If you could change one thing about transport in your city, what would it be?",
    ],
  },

  reading: {
    title: "Moving cities",
    lead: "Cities around the world are trying to move people rather than cars. Transport writer Leo Johnson looks at what works, and why.",
    paras: [
      "For most of the twentieth century, city planners asked a simple question: how can we move more cars? The answer was nearly always the same: wider roads, bigger junctions and more car parks. This approach seemed logical at the time, but it rested on a mistake. Whenever a new road opened, more people decided to drive, and within a few years the traffic was as heavy as it had been before. Transport experts call this effect \"induced demand\". It helps to explain why so many cities tried to build their way out of congestion and only built their way further into it.",
      "Today, a growing number of cities are asking a different question: how can we move more people? The change sounds small, but it affects almost every decision a planner makes. A lane full of private cars, most of them carrying only one person, moves surprisingly few people in an hour. The same lane, given to buses, can carry several times as many, and a metro line many more again. Seen in this way, a crowded bus is not a sign of failure but of success, and a quiet one is a waste of valuable road space.",
      "The port city of Ferrington offers a useful example. Ten years ago, its centre was jammed every evening, and the council had plans for a second ring road. Instead of building it, the council created four bus corridors with their own lanes, raised parking charges in the centre and used the extra income to build safe, shaded cycle paths. These measures were unpopular at first. Shop owners in particular feared that customers would stay away. Their fears proved unfounded: footfall in the main shopping street rose by 12% over five years, and the average bus journey into the centre fell from 41 minutes to 28.",
      "Vietnam's large cities face similar choices, though on a far bigger scale. In Hà Nội and Hồ Chí Minh City, the motorbike remains the most convenient way to get around, because it can go almost anywhere and park almost anywhere. Any new system has to compete with that. The first metro lines have shown that commuters will switch when a service is fast, clean and reliable. However, they have also shown that a station is only as useful as the journey to and from it. If passengers must walk for twenty minutes in the heat along a broken pavement, many will decide that the metro is not for them and go back to their motorbikes.",
      "Planners call this the problem of the \"last kilometre\", and there are several ways to solve it. Feeder buses can link quiet neighbourhoods to the nearest station, and bike-sharing docks can be placed outside every exit. Safe, shaded walkways matter more than many engineers expect, since almost every journey begins and ends on foot. A bolder idea is to build homes, offices and schools around the stations themselves. Where population density is high, a short walk replaces a long ride, and fewer people need a vehicle at all.",
      "None of this is cheap, and critics are right to ask who pays. Rail projects often take longer and cost more than planned, and families who lose land to new stations deserve fair compensation. Fares are another concern. If tickets are too expensive, only better-off residents will use the new lines, while poorer ones stay on crowded roads. Ferrington tried to avoid this by using parking income to keep bus fares low, and other cities have done so with taxes on property near new stations, which usually rises in value once a line opens.",
      "Perhaps the clearest lesson is that transport and planning cannot be separated. A metro line built through empty fields will carry few passengers, and a dense new district without good public transport will soon fill its streets with cars. The cities that succeed treat the two as one problem. In the words of one Ferrington planner, \"Every road we decided not to build gave us room for something better.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "headings",
        title: "Reading skills: Matching headings",
        instruction: "The reading has seven paragraphs, A–G. Choose the correct heading for paragraphs B–F from the list of headings below. There are more headings than paragraphs.",
        headings: [
          "Why bigger roads made traffic worse",
          "A new way of measuring success",
          "A city that decided not to build",
          "A hard rival to beat",
          "Getting passengers to the platform",
          "Paying for change fairly",
          "Shop owners win lower parking charges",
          "Why metro trains are often late",
        ],
        items: [
          { para: "Paragraph B", answer: 1 },
          { para: "Paragraph C", answer: 2 },
          { para: "Paragraph D", answer: 3 },
          { para: "Paragraph E", answer: 4 },
          { para: "Paragraph F", answer: 5 },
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
            q: "In which paragraph does the writer explain why building new roads did not solve traffic problems?",
            answer: 0,
          },
          {
            q: "compare how many people different kinds of transport can carry?",
            answer: 1,
          },
          {
            q: "describe opposition to changes that later proved successful?",
            answer: 2,
          },
          {
            q: "explain why a new transport system must compete with a popular vehicle?",
            answer: 3,
          },
          {
            q: "suggest ways of helping people reach a station from their homes?",
            answer: 4,
          },
          {
            q: "raise the concern that new services may be too expensive for some people?",
            answer: 5,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.",
        items: [
          "Experts use the term [[induced demand]] for the extra traffic that new roads create.",
          "In Ferrington, money from higher [[parking charges]] paid for new cycle paths.",
          "Footfall in Ferrington's main shopping street went up by [[12%|12 per cent]] in five years.",
          "After the changes, the average bus journey into Ferrington's centre took [[28]] minutes.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["congestion", "noun", "a situation where there is too much traffic and it moves slowly", "Congestion on the bridge is worst between five and seven."],
      ["junction", "noun", "a place where two or more roads meet", "Turn left at the next junction and you'll see the hospital."],
      ["lane", "noun", "one part of a road, marked for one line of vehicles", "Motorbikes must stay in the right-hand lane on this road."],
      ["footfall", "noun", "the number of people who visit a shop or area", "The new metro station has doubled footfall in the market."],
      ["unfounded", "adj", "not based on facts", "Rumours that the bus service would close were completely unfounded."],
      ["convenient", "adj", "easy to use or reach; suiting your plans", "The flat is small, but it's convenient for the university."],
      ["commuter", "noun", "a person who travels regularly between home and work or school", "Thousands of commuters cross the river every morning."],
      ["switch (to)", "verb", "to change from one thing to another", "My father switched to the bus when petrol prices went up."],
      ["reliable", "adj", "that you can trust to work well or arrive on time", "We need a reliable internet connection for online classes."],
      ["pavement", "noun", "the path at the side of a road for people to walk on", "Please don't park your motorbike on the pavement."],
      ["density", "noun", "how many people or things there are in an area", "The old quarter has one of the highest population densities in the country."],
      ["compensation", "noun", "money paid to someone for a loss or damage", "The airline offered us compensation for the six-hour delay."],
      ["fare", "noun", "the money you pay for a journey", "Bus fares are half price for students."],
      ["infrastructure", "noun", "the basic systems a city needs, such as roads, water and power", "The new town needs better infrastructure before more families move in."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "A taxi from the airport costs a lot, but the bus [[fare]] is very low.",
          "Most of the [[commuters]] on this train work in the city centre.",
          "The council promised fair [[compensation]] to families who lost their gardens to the new road.",
          "There is so much [[congestion]] at rush hour that walking is often faster.",
          "Fears that the cycle lane would hurt local shops proved [[unfounded]].",
          "Old people need wide, flat [[pavements]] so they can walk safely.",
        ],
      },
    ],
  },

  grammar: {
    title: "Cohesion: reference words and substitution",
    notice:
      "Find these phrases in the text. What does each word in capitals refer to? THIS approach seemed logical at the time. / Instead of building IT, the council created four bus corridors. / THESE measures were unpopular at first. / a quiet ONE is a waste of valuable road space / other cities have DONE SO with taxes on property near new stations.",
    rules: [
      ["this / these + summary noun", "This approach seemed logical at the time", "Points back to a whole idea in the previous sentence and names it (approach, problem, effect, measures). Clearer than this alone."],
      ["it / they / their", "Their fears proved unfounded", "Points back to one noun or group already mentioned. Make sure there is only one possible noun it could mean."],
      ["one / ones", "while poorer ones stay on crowded roads", "Replaces a countable noun so that you don't repeat it: a crowded bus … a quiet one; better-off residents … poorer ones."],
      ["do so / do the same", "other cities have done so with taxes on property near new stations", "Replaces a whole verb phrase (keep fares low). Formal and useful in writing."],
      ["the two / the former / the latter", "The cities that succeed treat the two as one problem", "Points back to two things just mentioned (here: transport and planning)."],
    ],
    signals: {
      head: ["To refer back to …", "Use"],
      rows: [
        ["a whole idea or situation", "this / that + noun: this trend, this problem, such changes"],
        ["one thing or person", "it, he, she, its, his, her"],
        ["a group", "they, them, their, these, those"],
        ["a countable noun, without repeating it", "one, ones, the one that …"],
        ["a verb phrase", "do so, do the same, so (I think so), not (I hope not)"],
      ],
    },
    vn: "Người Việt hay lặp lại nguyên danh từ (\"The bus ... The bus ... The bus\") hoặc dùng \"it\" mà không rõ chỉ cái gì. Khi viết IELTS, hãy dùng \"this + danh từ tóm tắt\" (this increase, this problem) và \"one / ones\" để tránh lặp, nhưng luôn kiểm tra \"it\" chỉ đúng một danh từ.",
    trap: [
      { wrong: "Bus fares in Hà Nội are lower than Hồ Chí Minh City.", right: "Bus fares in Hà Nội are lower than those in Hồ Chí Minh City.", why: "Compare like with like: fares with fares. Use that (singular) or those (plural) to replace the noun." },
      { wrong: "The city built a metro line and three new bridges. It has reduced traffic.", right: "The city built a metro line and three new bridges. These projects have reduced traffic.", why: "it can only mean one thing; use this / these + a summary noun for several things or a whole idea." },
      { wrong: "Some cities keep fares low, and Ferrington did it so.", right: "Some cities keep fares low, and Ferrington has done so too.", why: "The substitute is do so (or do the same), not do it so." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. What does it refer to?",
        instruction: "Look at the reading again. Choose what the word in capitals refers to.",
        items: [
          { q: "Paragraph C: \"Instead of building IT, the council created four bus corridors.\"", options: ["the city centre", "a second ring road", "a bus corridor"], answer: 1 },
          { q: "Paragraph D: \"Any new system has to compete with THAT.\"", options: ["the convenience of the motorbike", "the first metro lines", "the heat"], answer: 0 },
          { q: "Paragraph F: \"Ferrington tried to avoid THIS.\"", options: ["rail projects costing more than planned", "families losing land", "only better-off residents using the new lines"], answer: 2 },
          { q: "Paragraph F: \"… property near new stations, WHICH usually rises in value …\"", options: ["the tax", "the property", "the new line"], answer: 1 },
          { q: "Paragraph G: \"The cities that succeed treat THE TWO as one problem.\"", options: ["metro lines and empty fields", "cars and streets", "transport and planning"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete with a substitute",
        instruction: "Complete each sentence with one, ones, so, not, do so or those. Use each answer once.",
        items: [
          "The old buses were noisy, but the new [[ones]] are electric and quiet.",
          "We asked the council to repair the pavement, and they promised to [[do so]] by June.",
          "\"Will the metro open on time?\" \"I hope [[so]], but I'm not sure.\"",
          "\"Is the bridge closed today?\" \"I hope [[not]]. I need to cross it.\"",
          "This cycle path is safer than the [[one]] near the river.",
          "Fares in the centre are higher than [[those]] in the suburbs.",
        ],
      },
      {
        kind: "open",
        title: "C. Avoid the repetition",
        instruction: "Rewrite the second sentence so that it does not repeat the words in italics. Use a reference word or a substitute.",
        items: [
          { q: "The city raised parking charges and built bus lanes. Raising parking charges and building bus lanes made many drivers angry.", answer: "These measures made many drivers angry. / This made many drivers angry." },
          { q: "I don't like the blue tickets. I prefer the green tickets.", answer: "I prefer the green ones." },
          { q: "Ferrington used parking income to keep fares low. Other cities have also used parking income to keep fares low.", answer: "Other cities have also done so. / Other cities have done the same." },
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake with a reference word or substitute. Write the correct sentence.",
        items: [
          { q: "Motorbikes are popular because it can park almost anywhere.", answer: "Motorbikes are popular because they can park almost anywhere." },
          { q: "The new station is much bigger than the old.", answer: "The new station is much bigger than the old one." },
          { q: "Traffic in the centre fell by 20%. This fall it surprised the planners.", answer: "Traffic in the centre fell by 20%. This fall surprised the planners." },
        ],
      },
    ],
  },

  listening: {
    title: "Community meeting: the new Green Line",
    context:
      "You will hear an official from the city transport department talking to residents of Vân Sơn, a new town, about a bus line that opens next month.",
    speakers: {
      Host: "male, Vietnamese, community centre manager, friendly",
      "Ms Foster": "female, Vietnamese, transport department official, clear and professional",
      Resident: "female, Vietnamese, older resident, polite",
    },
    script: [
      ["Host", "Good evening, everyone, and thanks for coming out on such a wet night. As you know, the new bus line through Vân Sơn opens next month, and here to tell us about it is Ms Foster from the city transport department."],
      ["Ms Foster", "Thank you, and good evening. I know a lot of you have been asking about the new line, so I'll go through the main points and then take your questions."],
      ["Ms Foster", "So, the Green Line will run from Vân Sơn bus station all the way to Central Station. It's eighteen kilometres long, with twenty-two stops, and for most of the route the buses will have their own lane, separated from the other traffic by a low kerb. That's the main reason the journey will be much quicker. At the moment, the trip into the centre takes about seventy minutes at peak times. On the Green Line, it should take around forty."],
      ["Ms Foster", "Now, a lot of you have asked about frequency. In the rush hour, that's six to nine in the morning and four to seven in the evening, there'll be a bus every five minutes. At other times, it'll be one every twelve minutes, and the last bus leaves Central Station at eleven p.m."],
      ["Ms Foster", "Fares. A single journey costs the same whatever the distance, and there's a monthly pass as well, which is half price for students and for anyone over sixty."],
      ["Ms Foster", "We've also improved the infrastructure around the stops. Every stop will have a roof, seating and a screen showing when the next bus is due. And, um, at the four biggest stops there'll be secure parking for motorbikes and bicycles, so you can park and ride."],
      ["Ms Foster", "I should be honest about one thing, though. The section near the market, between Hòa Bình Street and the river, won't be finished until March. So for the first few weeks, buses there will share the road with other traffic, and we do expect some delays on that part."],
      ["Ms Foster", "Last thing. We want the line to be affordable and easy for everyone, so there's a free trial week. From the first to the seventh of next month, all journeys are free. Just get on and give it a try. OK, are there any questions?"],
      ["Resident", "Yes, hi. Will the buses be suitable for wheelchairs? My husband uses one, and the old buses are really difficult for him."],
      ["Ms Foster", "Yes, every bus has a low floor and a ramp, and the stops are at the same height as the bus floor, so there's no step at all."],
      ["Resident", "Oh, that's great. Thank you."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "B2 First Listening Part 4: Multiple choice",
        instruction: "For each question, choose the best answer (A, B or C).",
        items: [
          { q: "1. Why will the Green Line be faster than the present journey?", options: ["It has fewer stops.", "The buses mostly have their own lane.", "The buses run more often."], answer: 1 },
          { q: "2. How often will buses run outside the rush hour?", options: ["every twelve minutes", "every five minutes", "every twenty minutes"], answer: 0 },
          { q: "3. What does Ms Foster say about the section near the market?", options: ["It will be closed to motorbikes.", "It will have two extra stops.", "Buses there may be delayed at first."], answer: 2 },
          { q: "4. What does the resident want to know?", options: ["whether the buses have free wifi", "whether the buses are suitable for wheelchairs", "whether the buses stop at the hospital"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B2 First Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence. Write ONE WORD AND/OR A NUMBER, or a short phrase, as you hear it.",
        items: [
          "The new route is [[18|eighteen]] kilometres long.",
          "At peak times, the journey to the centre takes around [[40|forty]] minutes.",
          "The last bus leaves Central Station at [[11|eleven]] p.m.",
          "The monthly pass is half price for students and people over [[60|sixty]].",
          "Every stop will have a roof, seating and a [[screen]].",
          "All journeys will be free for the first [[week]] of next month.",
        ],
      },
    ],
  },

  pron: {
    title: "Linking and catenation",
    explain: [
      "In natural speech, words in a phrase are joined, not separated. When a word ends in a consonant and the next word begins with a vowel, the consonant moves across: park and ride sounds like \"par-kand-ride\"; get on sounds like \"ge-ton\". This is called catenation.",
      "When one word ends in a vowel sound and the next begins with a vowel, we add a small sound to join them: /w/ after oo, oh and ow sounds (go on = \"go-won\"), /j/ after ee, ay and eye sounds (the end = \"thee-yend\"), and in British English /r/ after words written with r (far away = \"fa-raway\").",
      "Linking makes you easier to understand, not harder. Practise slowly first, then at normal speed.",
    ],
    drill: [
      "Get on at the next stop.",
      "Park and ride is cheaper than a taxi.",
      "It takes about an hour and a half.",
      "Go out of the station and turn left.",
      "The bus stops at the end of the line.",
      "There are two or three buses an hour.",
      "Far away from the centre, the roads are empty.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Which sound joins the words?",
        instruction: "Say each phrase aloud, joining the words. Which extra sound links them?",
        items: [
          { q: "go on", options: ["/w/", "/j/", "/r/"], answer: 0 },
          { q: "the end", options: ["/w/", "/j/", "/r/"], answer: 1 },
          { q: "far away", options: ["/w/", "/j/", "/r/"], answer: 2 },
          { q: "two hours", options: ["/w/", "/j/", "/r/"], answer: 0 },
          { q: "I always", options: ["/w/", "/j/", "/r/"], answer: 1 },
          { q: "more often", options: ["/w/", "/j/", "/r/"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    exam: "B2 First",
    part1: [
      "How do you usually travel to school or work?",
      "Do you prefer travelling by motorbike or by public transport? Why?",
      "Has transport in your area improved in recent years?",
      "Do you ever walk long distances in your city?",
    ],
    pictures: [
      "Hundreds of motorbikes and cars are stuck in a traffic jam on a wide city road in the rain at rush hour.",
      "Commuters are getting off a clean, modern metro train at an underground station. Some are holding coffee cups.",
    ],
    longTurn: {
      task: "Your photographs show people travelling to work in different ways. Compare the photographs, and say how the people might be feeling about their journey.",
      question: "How might the people be feeling about their journey?",
      partner: "How do you usually get to school or work? Do you enjoy it?",
    },
    collab: {
      task: "Here are some ideas for reducing traffic in a city centre, and a question for you to discuss.",
      question: "How well might these ideas reduce traffic in a city centre?",
      prompts: ["a charge for driving into the centre", "cheaper bus tickets", "more cycle lanes", "working from home", "fewer car parks"],
      decide: "Which idea would be most popular with people who live in the city?",
    },
    model: {
      band: "B2 First: a strong answer (Grade A)",
      text:
        "Both photographs show people travelling to work, but their journeys look very different. The first shows a huge traffic jam on a city road in the rain, whereas the second shows commuters getting off a modern metro train.\n\nThe people in the traffic jam are probably feeling frustrated and stressed. They can't move, they're getting wet, and they might be late for work. Many of them must do this every day, which makes it even worse.\n\nThe metro passengers, on the other hand, seem quite relaxed. Some of them are holding coffee, so they've probably had time to read or rest during the journey. The metro is also far more reliable, because it doesn't get stuck in traffic.\n\nIf I had to choose, I'd definitely take the metro. The only advantage of the motorbike is that you can go door to door, but that doesn't make up for an hour in the rain.",
    },
    part4: [
      "Why do many people in Vietnamese cities still prefer motorbikes to public transport?",
      "Should governments spend more money on roads or on public transport?",
      "How do you think people will travel around cities fifty years from now?",
    ],
    phrases: [
      "their journeys look very different",
      "which makes it even worse",
      "The metro passengers, on the other hand, …",
      "The only advantage of … is that …",
      "that doesn't make up for …",
      "Let's start with this one.",
      "That would be the most popular one.",
      "We could both live with that.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · B2 First Part 1 (essay)",
        task: 2,
        prompt:
          "In your English class you have been talking about transport in cities. Now, your English teacher has asked you to write an essay.\n\nWrite an essay using all the notes and giving reasons for your point of view.\n\nShould private cars be banned from city centres?\n\nNotes. Write about:",
        notes: ["pollution and noise", "shops and businesses", "your own idea"],
        target: "Write your essay in 140–190 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "Yes, if public transport is good", develop: [] },
          { role: "Note 1", idea: "Pollution and noise", develop: ["cleaner air, quieter streets"] },
          { role: "Note 2", idea: "Shops", develop: ["owners fear fewer customers; but walkers spend more; footfall rises"] },
          { role: "Own idea", idea: "People who need cars", develop: ["disabled people, deliveries: exceptions"] },
          { role: "Conclusion", idea: "Ban, with good buses and exceptions", develop: [] },
        ],
        model:
          "Several cities have closed their centres to private cars, and others are considering it. I believe this is a good idea, as long as public transport is reliable.\n\nThe clearest benefit is cleaner, quieter streets. Traffic is the main cause of air pollution in most city centres, and without it, people can walk and sit outside without breathing in fumes.\n\nShop owners often worry that a ban will keep customers away. However, this fear is usually unfounded. Studies of car-free streets show that pedestrians visit shops more often than drivers do, so footfall tends to rise rather than fall.\n\nNevertheless, a ban must not make life impossible for people who really need a car. Disabled people, delivery vans and emergency vehicles should all be allowed in, and these exceptions need to be clear.\n\nIn conclusion, banning private cars from city centres would make them healthier and more pleasant places, provided that good buses and trains are available and those who depend on cars are not forgotten.",
        trap: "Link paragraphs with reference words (this fear, these exceptions) rather than repeating whole phrases. It is one of the things examiners mean by \"organisation\".",
      },
      {
        label: "Writing 2 · B2 First Part 2 (report)",
        task: 2,
        prompt:
          "The director of your language school wants to know how students travel to the school and whether this could be improved. You have been asked to write a report. In your report, you should describe how students travel to the school, say what problems they have, and recommend how the school could help.\n\nWrite your report.",
        target: "Write your answer in 140–190 words in an appropriate style.",
        plan: [
          { role: "Introduction", idea: "Aim; survey of 50 students", develop: [] },
          { role: "How students travel", idea: "Numbers in words", develop: ["over half by motorbike, a quarter by bus, the rest walk or cycle"] },
          { role: "Problems", idea: "What students said", develop: ["motorbike park full; buses unreliable at 6 pm"] },
          { role: "Recommendations", idea: "Two ideas", develop: ["rent the car park next door", "move evening classes 15 minutes later"] },
        ],
        model:
          "Travelling to school: a report\n\nIntroduction\nThis report describes how students get to the school and suggests some improvements. It is based on a questionnaire completed by fifty students.\n\nHow students travel\nMore than half of the students come by motorbike, and about a quarter take the bus. The rest either walk or cycle, as they live nearby.\n\nProblems\nThe motorbike park is the biggest problem. It is full by half past five, so students who come to evening classes often have to park in the street and pay a fee. Those who come by bus said that it is unreliable in the rush hour, which means they often arrive late.\n\nRecommendations\nThe school could rent part of the car park next door, which is almost empty in the evenings. This would solve the parking problem at a low cost. In addition, starting evening classes fifteen minutes later would help bus users, who would then miss the worst traffic. I believe both changes would make students' journeys much easier.",
      },
    ],
  },

  study: {
    grammar: [
      ["this + summary noun", "This approach seemed logical at the time", "names the whole idea in the previous sentence"],
      ["these + summary noun", "These measures were unpopular at first", "points back to several actions listed before"],
      ["ones instead of a repeated noun", "while poorer ones stay on crowded roads", "replaces a plural countable noun (residents)"],
      ["do so instead of a verb phrase", "other cities have done so with taxes on property near new stations", "replaces \"kept bus fares low\""],
    ],
    vocab: [
      ["congestion", "too much traffic moving slowly"],
      ["commuters", "people who travel to work or school regularly"],
      ["reliable", "that you can trust to work well"],
      ["footfall", "the number of people who visit a place"],
      ["unfounded", "not based on facts"],
      ["density", "how many people live in an area"],
    ],
    phrases: [
      "induced demand",
      "bus corridors",
      "raised parking charges",
      "Their fears proved unfounded",
      "the most convenient way to get around",
      "fair compensation",
      "rises in value",
      "transport and planning cannot be separated",
    ],
    sentences: [
      "Any new system has to compete with that.",
      "Every road we decided not to build gave us room for something better.",
      "However, this fear is usually unfounded.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "Traffic [[congestion]] in the centre is worst between five and seven in the evening.",
        "The council built two new bus lanes. [[These|These lanes]] have cut journey times by ten minutes.",
        "The old ticket machines were slow, but the new [[ones]] accept phone payments.",
        "Many commuters will [[switch]] to the metro if it is fast and reliable.",
        "Ferrington kept fares low, and other cities have [[done so|done the same]] too.",
        "Bus [[fares]] are half price for students and people over sixty.",
      ],
    },
  ],

  vnTip:
    "Khi viết xong một bài luận, báo cáo hay bài báo, hãy gạch chân mọi chữ \"it\", \"this\", \"they\" và tự hỏi: từ này chỉ đúng danh từ nào? Nếu có hai cách hiểu, thay bằng \"this + danh từ\" (this increase, these changes). Đồng thời, khi nói, hãy nối phụ âm cuối với nguyên âm đầu của từ sau (get on, park and ride) để nghe tự nhiên hơn.",
};
