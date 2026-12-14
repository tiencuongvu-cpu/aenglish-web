/** B2 Unit 10, "Moving cities". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_10: CourseUnit = {
  level: "B2",
  no: 10,
  code: "B2-10",
  title: "Moving cities",
  theme: "Transport and urban planning",
  topic: "places",
  ielts: "Writing Task 1: two different charts in one report; cohesion with reference words and substitution",
  goals: [
    "read an article about city transport and match headings to paragraphs",
    "use reference words (this, these, it, such) and substitution (one, ones, do so) to avoid repetition",
    "follow a talk about a new bus line and complete notes",
    "link words together in fast, natural speech",
    "describe a journey you make regularly and say how it could be improved",
    "write a report on two different charts and an advantages and disadvantages essay",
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
    lead: "Cities around the world are trying to move people rather than cars. Transport writer Phạm Quốc Bảo looks at what works, and why.",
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
        title: "IELTS Reading: Matching headings",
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
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "In the twentieth century, building wider roads usually reduced traffic in the long term.", answer: "FALSE" },
          { q: "Most private cars in city traffic carry only one person.", answer: "TRUE" },
          { q: "Ferrington built a second ring road ten years ago.", answer: "FALSE" },
          { q: "More people in Ferrington now travel by bicycle than by bus.", answer: "NOT GIVEN" },
          { q: "Property near a new station usually becomes more valuable after the line opens.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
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
      "You will hear an official from the city transport department talking to residents of Vân Sơn, a new town, about a bus line that opens next month. (IELTS Listening Section 2 style)",
    speakers: {
      Host: "male, Vietnamese, community centre manager, friendly",
      "Ms Quỳnh": "female, Vietnamese, transport department official, clear and professional",
      Resident: "female, Vietnamese, older resident, polite",
    },
    script: [
      ["Host", "Good evening, everyone, and thanks for coming out on such a wet night. As you know, the new bus line through Vân Sơn opens next month, and here to tell us about it is Ms Quỳnh from the city transport department."],
      ["Ms Quỳnh", "Thank you, and good evening. I know a lot of you have been asking about the new line, so I'll go through the main points and then take your questions."],
      ["Ms Quỳnh", "So, the Green Line will run from Vân Sơn bus station all the way to Central Station. It's eighteen kilometres long, with twenty-two stops, and for most of the route the buses will have their own lane, separated from the other traffic by a low kerb. That's the main reason the journey will be much quicker. At the moment, the trip into the centre takes about seventy minutes at peak times. On the Green Line, it should take around forty."],
      ["Ms Quỳnh", "Now, a lot of you have asked about frequency. In the rush hour, that's six to nine in the morning and four to seven in the evening, there'll be a bus every five minutes. At other times, it'll be one every twelve minutes, and the last bus leaves Central Station at eleven p.m."],
      ["Ms Quỳnh", "Fares. A single journey costs the same whatever the distance, and there's a monthly pass as well, which is half price for students and for anyone over sixty."],
      ["Ms Quỳnh", "We've also improved the infrastructure around the stops. Every stop will have a roof, seating and a screen showing when the next bus is due. And, um, at the four biggest stops there'll be secure parking for motorbikes and bicycles, so you can park and ride."],
      ["Ms Quỳnh", "I should be honest about one thing, though. The section near the market, between Hòa Bình Street and the river, won't be finished until March. So for the first few weeks, buses there will share the road with other traffic, and we do expect some delays on that part."],
      ["Ms Quỳnh", "Last thing. We want the line to be affordable and easy for everyone, so there's a free trial week. From the first to the seventh of next month, all journeys are free. Just get on and give it a try. OK, are there any questions?"],
      ["Resident", "Yes, hi. Will the buses be suitable for wheelchairs? My husband uses one, and the old buses are really difficult for him."],
      ["Ms Quỳnh", "Yes, every bus has a low floor and a ramp, and the stops are at the same height as the bus floor, so there's no step at all."],
      ["Resident", "Oh, that's great. Thank you."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Questions 1–4. Choose the correct letter, A, B or C.",
        items: [
          { q: "1. Why will the Green Line be faster than the present journey?", options: ["It has fewer stops.", "The buses mostly have their own lane.", "The buses run more often."], answer: 1 },
          { q: "2. How often will buses run outside the rush hour?", options: ["every twelve minutes", "every five minutes", "every twenty minutes"], answer: 0 },
          { q: "3. What does Ms Quỳnh say about the section near the market?", options: ["It will be closed to motorbikes.", "It will have two extra stops.", "Buses there may be delayed at first."], answer: 2 },
          { q: "4. What does the resident want to know?", options: ["whether the buses have free wifi", "whether the buses are suitable for wheelchairs", "whether the buses stop at the hospital"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Questions 5–10. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Length of the route: [[18|eighteen]] kilometres",
          "Journey to the centre at peak times: around [[40|forty]] minutes",
          "Last bus from Central Station: [[11|eleven]] p.m.",
          "Monthly pass: half price for students and people over [[60|sixty]]",
          "Every stop: a roof, seating and a [[screen]]",
          "All journeys free for the first [[week]] of next month",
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
    part1: [
      "How do you usually travel to school or work?",
      "Do you prefer travelling by motorbike or by public transport? Why?",
      "Has transport in your area improved in recent years?",
      "Do you ever walk long distances in your city?",
    ],
    card: {
      cue: "Describe a journey that you make regularly.",
      points: ["where you go and why", "how you travel", "what usually happens on the way"],
      explain: "and explain how this journey could be improved.",
    },
    notes: [
      "Hà Đông → office near Cát Linh, five days a week",
      "used to ride motorbike; switched to metro last year",
      "walk 10 min to station, metro, then short walk",
      "read or listen to podcasts; crowded at 7.30",
      "improve: shade on the walk, bike-sharing at stations",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'd like to talk about my journey to work, which I make five days a week. I live in Hà Đông, and my office is near Cát Linh, so it's about twelve kilometres each way.\n\nUntil last year, I always went by motorbike, but to be honest, it was exhausting. The traffic on Nguyễn Trãi Street in the morning is terrible, and on rainy days I used to arrive at work completely soaked. So when my colleague told me the metro was actually faster, I decided to give it a try, and I've used it ever since.\n\nThese days, I walk about ten minutes to the station, take the metro, and then walk a short distance to my office. The whole journey takes roughly forty minutes, which is about the same as before, but it's much less stressful. On the train I usually read the news or listen to a podcast, so I feel like I'm getting that time back. The only problem is that it's quite crowded at around half past seven, so sometimes I have to stand the whole way.\n\nIf I could improve one thing, it would be the walk at each end. The pavements near my home are narrow and there's almost no shade, so in summer you arrive at the station already hot and sweaty. I think if the city planted more trees and put bike-sharing stations outside each exit, a lot more people would leave their motorbikes at home and do the same as me.",
    },
    part3: [
      "Why do many people in Vietnamese cities still prefer motorbikes to public transport?",
      "Should governments spend more money on roads or on public transport?",
      "How do you think people will travel around cities fifty years from now?",
    ],
    phrases: [
      "I'd like to talk about …, which I make …",
      "Until last year, I always …, but to be honest, …",
      "I decided to give it a try, and I've … ever since.",
      "The whole journey takes roughly …",
      "The only problem is that …",
      "If I could improve one thing, it would be …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (two different charts)",
        task: 1,
        prompt:
          "The pie chart shows how commuters in Ferrington travelled to work in 2025, and the bar chart shows the average time each type of journey took (practice data). Both data sets are given in the table below. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Commuting in Ferrington, 2025: Chart 1 (pie) = share of commuters; Chart 2 (bar) = average journey time",
          head: ["", "Car", "Bus", "Motorbike", "Bicycle", "Walking"],
          rows: [
            ["Chart 1: share of commuters (%)", "34", "26", "22", "10", "8"],
            ["Chart 2: average journey time (minutes)", "38", "31", "24", "19", "14"],
          ],
        },
        target: "160–190 words",
        plan: [
          { role: "Intro", idea: "Say what EACH chart shows", develop: ["the pie chart shows … , while the bar chart compares …"] },
          { role: "Overview", idea: "Link the two charts", develop: ["car: most popular but slowest", "the less common the mode, the shorter the journey"] },
          { role: "Body 1", idea: "The three main modes", develop: ["car 34% / 38 min", "bus 26% / 31 min (seven minutes less than car)", "motorbike 22% / 24 min"] },
          { role: "Body 2", idea: "The two least common modes", develop: ["bicycle 10% / 19 min, walking 8% / 14 min", "walking: less than half the car time"] },
        ],
        model:
          "The pie chart shows how commuters in Ferrington got to work in 2025, while the bar chart compares the average length of time that each type of journey took.\n\nOverall, the car was the most popular way of travelling to work, but it was also the slowest. In fact, the less common a form of transport was, the shorter the average journey.\n\nJust over a third of commuters (34%) drove to work, and their journeys lasted 38 minutes on average. Buses were the second most common choice, used by 26% of workers, and a bus journey took 31 minutes, which was seven minutes less than a car journey. Motorbikes accounted for a slightly smaller share, at 22%, with an average time of only 24 minutes.\n\nCycling and walking were much less popular, at 10% and 8% respectively. However, these were by far the quickest trips. Cyclists spent 19 minutes getting to work, and those who walked needed just 14 minutes, which was less than half the time of the average car journey.",
        trap: "With two charts, the overview must connect them. Do not write one paragraph about the pie chart and a separate paragraph about the bar chart without ever comparing them.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (advantages and disadvantages)",
        task: 2,
        prompt:
          "Some cities have banned private cars from their central areas. Do the advantages of this policy outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–300 words",
        plan: [
          { role: "Introduction", idea: "Explain the policy; give your answer", develop: ["only buses, bicycles, deliveries and pedestrians", "benefits are considerably greater"] },
          { role: "Body 1", idea: "The disadvantages", develop: ["elderly and disabled residents; tradespeople", "shops fear losing customers"] },
          { role: "Body 2", idea: "Why they can be reduced", develop: ["exceptions; park-and-ride", "pedestrians often spend more"] },
          { role: "Body 3", idea: "The advantages", develop: ["cleaner air, e.g. Hà Nội", "quieter, safer streets; new public space; habits change"] },
          { role: "Conclusion", idea: "Repeat the answer", develop: ["inconvenience can be managed → advantages clearly outweigh"] },
        ],
        model:
          "In recent years, a number of cities have closed their central areas to private cars, allowing only buses, bicycles, delivery vehicles and pedestrians. Although this policy creates some real difficulties, I believe its benefits are considerably greater.\n\nThe main disadvantages affect people who depend on driving. Elderly or disabled residents, for instance, may find it harder to reach shops and clinics in the centre, and tradespeople who carry heavy tools cannot easily switch to a bus. Some businesses also worry that customers who used to drive in will simply go to out-of-town shopping centres instead. These concerns are understandable, and a city that ignores them is likely to face strong opposition.\n\nHowever, most of these problems can be reduced through careful planning. Exceptions can be made for disabled drivers and essential services, and park-and-ride sites on the edge of the city allow drivers to leave their cars and finish the journey by bus. As for shops, the experience of several cities suggests that people on foot tend to spend more time in a car-free street than drivers do on a busy road, so trade often improves rather than declines.\n\nMeanwhile, the advantages are significant and affect everyone. Fewer cars mean cleaner air, which matters greatly in cities such as Hà Nội, where pollution is a serious health risk. Streets become quieter and safer, especially for children, and space once used for parking can be turned into trees, benches and cycle lanes. Over time, a car-free centre can also change people's habits, encouraging them to use public transport for other journeys too.\n\nIn conclusion, while banning cars from city centres may cause inconvenience for some groups, these difficulties can largely be managed. For this reason, I am convinced that the advantages clearly outweigh the disadvantages.",
        trap: "\"Do the advantages outweigh the disadvantages?\" is a direct question: answer it in the introduction and again in the conclusion. Listing advantages and disadvantages without deciding which are greater will lower your Task Response score.",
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
      "These concerns are understandable, and a city that ignores them is likely to face strong opposition.",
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
    "Khi viết xong một bài Task 1 hoặc Task 2, hãy gạch chân mọi chữ \"it\", \"this\", \"they\" và tự hỏi: từ này chỉ đúng danh từ nào? Nếu có hai cách hiểu, thay bằng \"this + danh từ\" (this increase, these changes). Đồng thời, khi nói, hãy nối phụ âm cuối với nguyên âm đầu của từ sau (get on, park and ride) để nghe tự nhiên hơn.",
};
