/** Academic IELTS Band 5–7, Unit 2, "Cities and the way we live". Original material. The study, the neighbourhoods, the new town, the people and all data are invented. */
import type { CourseUnit } from "../types";

export const I5_02: CourseUnit = {
  level: "I5",
  no: 2,
  code: "I5-02",
  title: "Cities and the way we live",
  theme: "Urban life",
  topic: "places",
  ielts: "Reading headings · Listening Part 2 map · Task 1 bar chart · Speaking Part 2",
  goals: [
    "match headings to paragraphs by finding the main idea of each paragraph",
    "compare places and data with comparatives, superlatives and as … as",
    "follow a Listening Part 2 talk and label places on a map",
    "use the weak forms of than, as and a so that comparisons sound natural",
    "describe a place you like for two minutes in Speaking Part 2",
    "write a Task 1 report on a bar chart and a Task 2 essay on moving to the suburbs",
  ],

  warmup: {
    intro: "Work in small groups. Think about the street or area where you live now.",
    questions: [
      "What can you walk to in less than ten minutes from your home?",
      "How long does it take you to get to work or school? How do you travel?",
      "Would you rather live in a small home in the centre or a bigger one far from it? Why?",
    ],
  },

  reading: {
    title: "Where would you rather live?",
    lead: "As Asia's cities grow, more families are leaving crowded old districts for new high-rise suburbs. A study of three neighbourhoods asks whether they are happier as a result.",
    paras: [
      "Every year, tens of thousands of families in Asia's largest cities face the same decision. Should they stay in the crowded inner-city districts where their parents grew up, or move to one of the new suburbs that are rising on the edge of the city? The new developments promise bigger homes, cleaner air and quieter streets. The older districts offer something that is less easy to measure: everything you need is close by. To find out which choice makes people more satisfied, a team of urban researchers recently interviewed 1,200 residents in three very different neighbourhoods of one fast-growing city.",
      "The first was an old inner-city ward, where narrow terraced houses stand side by side along streets that are busy from early morning until late at night. Homes here are the smallest of the three areas: the average family lives in just 38 square metres, often spread over three or four floors. Yet daily life is remarkably convenient. Most residents can walk to a market, a school and a health centre in less than ten minutes, and nearly half of them said they never needed a motorbike for their weekday errands.",
      "The second neighbourhood, which the researchers call Sunrise City, is a new high-rise suburb fourteen kilometres from the centre. Its apartments are almost twice as large as homes in the old ward, and they are cheaper per square metre than in any other part of the city. The towers are surrounded by lawns, a lake and a running track. However, the suburb was built faster than the roads and services around it. Its first school opened three years after the first residents arrived, and the nearest hospital is still a forty-minute drive away.",
      "The third area lies between the other two, both on the map and in character. It is a district of six-storey apartment blocks built in the late 1990s, with small shops on the ground floor and a market, two schools and a bus interchange within walking distance. Homes are not as large as those in Sunrise City, but they are considerably bigger than those in the old ward. When residents were asked to rate their overall satisfaction from 1 to 10, it was this ordinary district, not the modern suburb, that came top, with an average score of 7.6, compared with 6.9 in the old ward and 6.1 in Sunrise City.",
      "The researchers found that the length of the daily commute explained more of the difference than any other factor, including the size of people's homes. Residents of Sunrise City spent an average of 84 minutes a day travelling to work and school, more than three times as long as people in the old ward, who spent just 26 minutes. In the mid-rise district, the figure was 41 minutes. \"Every extra half an hour on the road reduced satisfaction by about the same amount as losing ten square metres of living space,\" explains Dr Helen Carter, who led the study. \"People tend to underestimate this when they buy a flat. The bigger the home, the happier they expect to be, but the journey wears them down every single day.\"",
      "Social life also played a part. In the old ward, 72% of residents said they knew most of their neighbours by name, but in Sunrise City the figure was only 23%. Older residents were the most affected. Many had moved to the suburb to help with their grandchildren, only to find that they spent long days alone in a flat on the twentieth floor. \"In my old street, I talked to ten people before breakfast,\" one retired teacher told the researchers. \"Here, I sometimes don't speak to anyone until my son comes home.\"",
      "None of this means that new suburbs are a mistake. Cities need far more affordable housing, and the best suburbs can be as convenient as any central district. The lesson, Dr Carter argues, is about timing: schools, clinics, shops and public transport should arrive at the same time as the residents, not years later. A metro line to Sunrise City is due to open next year, and the researchers plan to repeat their survey afterwards. \"If journey times fall,\" she says, \"I expect satisfaction there to rise faster than anywhere else in the city.\"",
    ],
    words: 0,
    tasks: [
      {
        kind: "headings",
        title: "IELTS Reading: Matching headings",
        instruction:
          "Choose the correct heading for paragraphs B–F from the list. There are more headings than paragraphs. Read the whole paragraph and ask: what is it mainly about? A heading that matches only one detail or one word is usually a trap.",
        headings: [
          "Why the daily journey matters most",
          "Young families prefer the suburbs",
          "Small homes, short journeys",
          "Knowing the people next door",
          "A plan to rebuild the old ward",
          "An ordinary district comes first",
          "Bigger flats, but services came late",
          "The rising price of land in the centre",
        ],
        items: [
          { para: "Paragraph B", answer: 2 },
          { para: "Paragraph C", answer: 6 },
          { para: "Paragraph D", answer: 5 },
          { para: "Paragraph E", answer: 0 },
          { para: "Paragraph F", answer: 3 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction: "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Almost half of the residents of the old ward do not need a motorbike for errands on weekdays.", answer: "TRUE" },
          { q: "Homes in the mid-rise district are larger than homes in Sunrise City.", answer: "FALSE" },
          { q: "Residents of Sunrise City were the least satisfied of the three groups.", answer: "TRUE" },
          { q: "Most residents of Sunrise City borrowed money from a bank to buy their flats.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
        items: [
          "In the old ward, the average family home has an area of [[38 square metres|38]].",
          "In Sunrise City, the first school opened [[three years]] after people moved in.",
          "Residents of Sunrise City spend an average of [[84 minutes|84]] a day travelling.",
          "A [[metro line]] to Sunrise City is expected to open next year.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["inner-city", "adj", "in or near the centre of a large city, often old and crowded", "Many inner-city schools have very small playgrounds."],
      ["suburb", "noun", "an area where people live on the edge of a city", "My aunt moved to a quiet suburb when she retired."],
      ["high-rise", "adj", "(of a building) very tall, with many floors", "The old market was replaced by a high-rise office block."],
      ["development", "noun", "a group of new buildings built on the same piece of land", "The new housing development has its own swimming pool."],
      ["convenient", "adj", "easy to use or reach; saving you time", "The flat is small, but it's very convenient for the station."],
      ["errand", "noun", "a short trip to buy or do something, such as going to the bank", "I usually run my errands on Saturday morning."],
      ["interchange", "noun", "a place where people change from one bus, train or road to another", "Get off at the interchange and take the number 32."],
      ["commute", "noun / verb", "(make) the regular journey between home and work or school", "My commute takes about forty minutes each way."],
      ["underestimate", "verb", "think that something is smaller or less important than it really is", "Don't underestimate how tiring a long journey can be."],
      ["wear (someone) down", "phrasal verb", "make someone tired or weak, little by little", "The noise from the building site slowly wore us down."],
      ["affordable", "adj", "cheap enough for ordinary people to buy or pay for", "Young couples are struggling to find affordable flats."],
      ["amenities", "noun (plural)", "useful places and services such as shops, parks and clinics", "The area has excellent amenities, including two parks and a sports centre."],
      ["pedestrian", "adj / noun", "for people who are walking; a person who is walking", "The lake road becomes a pedestrian area at weekends."],
      ["congestion", "noun", "too much traffic in a place, so that movement is slow", "Congestion is worst between seven and nine in the morning."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Traffic [[congestion]] doubles the time it takes to cross the city at rush hour.",
          "We moved to a [[suburb]] because we wanted a garden for the children.",
          "My [[commute]] used to take an hour, but now I can cycle to work in fifteen minutes.",
          "The old [[inner-city]] districts have narrow streets and very small houses.",
          "Many young people cannot find [[affordable]] housing near their offices.",
          "Living above a supermarket is very [[convenient]].",
          "The new town has good [[amenities]], such as a clinic, a library and two parks.",
          "Buyers often [[underestimate]] the cost of travelling from a distant suburb.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "I need to ___ a few errands before lunch.", options: ["make", "run", "do up"], answer: 1 },
          { q: "The city plans to build a new ___ interchange near the stadium.", options: ["bus", "walk", "drive"], answer: 0 },
          { q: "Older residents often find long journeys very ___.", options: ["tire", "tiredness", "tiring"], answer: 2 },
          { q: "The council wants to make the old quarter more ___-friendly.", options: ["pedestrian", "pedestrianise", "pedestrians"], answer: 0 },
          { q: "Long commutes slowly ___ people down.", options: ["take", "wear", "fall"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Comparatives, superlatives and as … as",
    notice:
      "Find these phrases in the passage. Which ones compare two things? Which one compares three or more? Which ones say two things are equal or not equal? the smallest of the three areas / almost twice as large as / not as large as / considerably bigger than / more than three times as long as",
    rules: [
      ["short adjective + -er (than) / the + -est", "Homes here are the smallest of the three areas.", "One-syllable adjectives (and two-syllable ones ending in -y: busier, the busiest). Use the superlative when you compare three or more things."],
      ["more / the most + longer adjective", "Older residents were the most affected.", "Adjectives of two or more syllables: more convenient, the most expensive. Never use more and -er together."],
      ["(not) as + adjective + as", "Homes are not as large as those in Sunrise City.", "Equal (as … as) or not equal (not as … as). Useful in Task 1 when two figures are the same or close."],
      ["much / far / considerably / slightly + comparative", "they are considerably bigger than those in the old ward", "Shows HOW big the difference is. Task 1 needs this: slightly higher, much lower, far more popular. Not very + comparative."],
      ["twice / three times as … as; half as … as", "Its apartments are almost twice as large as homes in the old ward", "Multiples. Very useful in Task 1: three times as long as, less than half as long as."],
    ],
    signals: {
      head: ["You want to say …", "Useful pattern"],
      rows: [
        ["a small difference", "slightly / a little / a bit + comparative"],
        ["a big difference", "much / far / considerably / significantly + comparative"],
        ["the same", "as … as; the same as; similar to"],
        ["a change that grows together", "the + comparative, the + comparative: The bigger the home, the happier they expect to be."],
      ],
    },
    vn: "Người Việt hay dịch \"gấp đôi\" thành \"twice bigger than\" hoặc \"two times more big\". Trong bài Task 1, hãy dùng \"twice as large as\" (gấp đôi) và \"three times as long as\" (gấp ba). Muốn nói \"lớn hơn nhiều\", dùng much / far bigger, không dùng very bigger hay more bigger.",
    trap: [
      { wrong: "Flats in the suburbs are more cheaper than flats in the centre.", right: "Flats in the suburbs are much cheaper than flats in the centre.", why: "cheap is a short adjective: add -er. Do not use more and -er together. Use much or far to make the difference bigger." },
      { wrong: "The commute from Sunrise City is three times longer as the commute from the old ward.", right: "The commute from Sunrise City is three times as long as the commute from the old ward.", why: "Use as … as with multiples (three times as long as). If you use the comparative, use than: three times longer than." },
      { wrong: "This is the most big park in the city.", right: "This is the biggest park in the city.", why: "big is a short adjective, so the superlative is the biggest (double the g)." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "The old ward is the ___ of the three neighbourhoods.", options: ["noisier", "noisiest", "most noisy"], answer: 1 },
          { q: "Homes in the suburb are ___ than homes in the centre.", options: ["far larger", "very larger", "more larger"], answer: 0 },
          { q: "The bus journey is not ___ the metro journey.", options: ["as fast than", "so fast like", "as fast as"], answer: 2 },
          { q: "Rents in the centre are almost ___ in the suburbs.", options: ["twice as high as", "twice higher as", "two times high than"], answer: 0 },
          { q: "This is ___ area of the city to find a flat.", options: ["the more expensive", "the most expensive", "most expensive"], answer: 1 },
          { q: "The ___ the journey, the more tired people feel.", options: ["long", "longest", "longer"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the comparison",
        instruction: "Complete each sentence with the correct form of the adjective in brackets. Add than, as or the where needed.",
        items: [
          "The mid-rise district had [[the highest]] satisfaction score of the three areas. (high)",
          "Life in the old ward is [[busier than]] life in the suburb. (busy)",
          "Sunrise City is [[more modern than]] the old ward. (modern)",
          "The commute from the mid-rise district is not [[as long as]] the commute from Sunrise City. (long)",
          "For many families, the [[best]] option is a district with schools and shops nearby. (good)",
          "Traffic is [[worse]] in the morning than in the afternoon. (bad)",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from students' Task 1 reports and Speaking answers. Each has one mistake. Write the correct sentence.",
        items: [
          { q: "The number of car users was more higher in 2025.", answer: "The number of car users was higher (much higher) in 2025." },
          { q: "Journeys by bus were twice longer than journeys on foot.", answer: "Journeys by bus were twice as long as journeys on foot." },
          { q: "My hometown is not as big than Hà Nội.", answer: "My hometown is not as big as Hà Nội." },
          { q: "Hải Phòng is one of the most nice cities in the north.", answer: "Hải Phòng is one of the nicest cities in the north." },
          { q: "The motorbike was the more popular way of travelling of the five.", answer: "The motorbike was the most popular way of travelling of the five." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 2: a new town centre",
    context: "You will hear a community officer welcoming new residents to Lake View, a new town on the edge of the city. She describes the town centre map and gives some practical information.",
    speakers: {
      Hannah: "female, Australian, community officer, warm and clear",
    },
    script: [
      ["Hannah", "Good morning, everyone, and welcome to Lake View. My name's Hannah Reid, and I'm the community officer for the new town. Most of you have moved in over the last few months, so I thought it would be useful to walk you through the town centre map and tell you what's open now and what's still to come."],
      ["Hannah", "So, we're standing at the Visitor Centre, at the west end of Main Street. Main Street is the long road that runs east from here, right through the middle of the town, and the lake, as you can see, is to the north."],
      ["Hannah", "Lake View was planned for about thirty thousand people, and at the moment around eight thousand of you live here, so the town is still very much growing. That means some of the buildings I'll point out are finished, some are being built, and one or two have changed since the first plans were published, so please don't rely on the old leaflets. The new ones are free at the desk behind me, and they were printed only last week."],
      ["Hannah", "Let's start with the building that matters most to many of you: the health centre. It's right next door to us, on this side of the street, so it's the first building you come to. It opened last month, and it's already much busier than we expected, so please book your appointments online if you can."],
      ["Hannah", "Directly opposite us, on the south side of Main Street, you can see the cranes. When the plans were first published, that site was going to be the primary school. However, the school has been moved to a quieter spot, down on the lake shore in the north-east corner, where the children will have more space to play. So the building opposite us will now be the community hall, which should be finished by the summer."],
      ["Hannah", "If you walk along Main Street to the middle of the town, you'll come to the square, which is on the north side. Directly across the street from the square, on the south side, is where the weekend market is held every Saturday and Sunday morning. It's not as big as the markets in the old city yet, but it's growing quickly, and the vegetables are some of the freshest you'll find anywhere."],
      ["Hannah", "Now, transport. At the far east end of Main Street, on the north side, right beside the path to the lake, is the bus interchange. Buses to the city centre leave every twelve minutes at peak times, and every twenty minutes for the rest of the day. The metro station will be at the same end of the street, but on the south side. It was meant to open in June, but it's now expected to open in September. When it does, the journey to the centre should take about twenty-five minutes, which is less than half as long as the bus journey in the rush hour."],
      ["Hannah", "A couple of other things. We've introduced a cycle hire scheme to help with congestion, and the first thirty minutes of every ride are free. You only pay if you keep the bike for longer than that. And Main Street becomes a pedestrian zone every evening from six o'clock. So there are no cars or motorbikes after that time, which makes it the safest place in town for children to play."],
      ["Hannah", "Finally, the library. It's in the north-west corner, on the lake shore, and it's easily the quietest place in Lake View to study. It's open every day until eight in the evening, and on Fridays it stays open even later, until ten. So all in all, the amenities here are already much better than they were a year ago, and they'll keep improving. Right, does anyone have any questions?"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Part 2: Map labelling",
        instruction:
          "Label the map. Choose the correct letter, A–H. The map: Main Street runs west to east across the middle; the lake is in the north; you are at the Visitor Centre at the west end of Main Street. A = north side of Main Street, next to the Visitor Centre. B = north side, in the middle. C = north side, at the east end, beside the lake path. D = south side, opposite the Visitor Centre. E = south side, in the middle. F = south side, at the east end. G = lake shore, north-west corner. H = lake shore, north-east corner. Before you listen, find the starting point and listen for opposite, next to, across from and at the far end.",
        items: [
          { q: "health centre", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 0 },
          { q: "community hall", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 3 },
          { q: "primary school", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 7 },
          { q: "weekend market", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 4 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening Part 2: Note completion",
        instruction: "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Bus interchange: at the far [[east]] end of Main Street, on the north side",
          "Buses to the city centre at peak times: every [[twelve|12]] minutes",
          "Metro station: now expected to open in [[September]]",
          "Cycle hire: the first [[thirty|30]] minutes are free",
          "Main Street: no cars or motorbikes from [[six|6]] o'clock every evening",
          "Library on Fridays: open until [[ten|10]] pm",
        ],
      },
    ],
    pause: 6,
  },

  pron: {
    title: "Weak forms of than, as and a",
    explain: [
      "In comparisons, the important words are the adjectives and the things you compare. Small words like than, as and a are usually weak: than /ðən/, as /əz/, a /ə/. They are short, quiet and use the schwa sound /ə/.",
      "Say the whole phrase as one group: BIGger thən ə FLAT, əz FAST əz ə TAXi. If you stress every word, your speech sounds slow and unnatural, which can lower your Pronunciation and Fluency scores.",
      "These words are strong only when they are stressed for a special reason: I said A bus, not two buses.",
    ],
    drill: [
      "BIGger thən MINE · CHEAPer thən the CENtre",
      "əz BIG əz · əz FAST əz · əz CONvenient əz",
      "It's ə LOT QUIeter thən ə FLAT in the CENtre.",
      "The BUS isn't əz FAST əz the MEtro.",
      "The FLATS are TWICE əz LARGE əz the OLD ones.",
      "It's the BEST place in TOWN for ə WALK.",
      "The BIGger the HOME, the HAPpier they FEEL.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Strong or weak?",
        instruction: "Say each sentence aloud and choose the best answer.",
        items: [
          { q: "It's bigger than my flat. How is than usually pronounced?", options: ["/ðæn/, strong", "/ðən/, weak"], answer: 1 },
          { q: "It isn't as big as the old one. How are the two as words pronounced?", options: ["both strong /æz/", "both weak /əz/", "the first strong, the second weak"], answer: 1 },
          { q: "It's a lot cheaper than the centre. Which word has the main stress?", options: ["a", "cheaper", "than"], answer: 1 },
          { q: "In which sentence is a pronounced /eɪ/ (strong)?", options: ["It's a lovely area.", "There's a market nearby.", "I said a bus, not two buses."], answer: 2 },
          { q: "Which is the most natural way to say better than a car?", options: ["BET-ter THAN A CAR", "BET-ter thən ə CAR", "bet-TER than a car"], answer: 1 },
          { q: "Which words are weak in as quick as a taxi?", options: ["as, as, a", "quick, taxi", "as, quick"], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Where is your hometown, and what is it like?",
      "Is your hometown a good place for young people? Why or why not?",
      "How do people usually travel around your city?",
      "Has your neighbourhood changed much in recent years?",
    ],
    card: {
      cue: "Describe a place in your city where you like to spend time.",
      points: ["where it is", "what it looks like", "what you do there"],
      explain:
        "and explain why you like it. In your minute, write two or three key words for each point and one comparison you can make (busier than, not as … as, the best place to …). Then speak for the full two minutes: follow the points in order, and if you finish early, add a short story about one visit.",
    },
    notes: [
      "Ngọc Khánh Lake, 10 minutes from my flat",
      "small, path round it, old trees, benches",
      "walk after dinner; Sundays: coffee with friends",
      "not as famous as Hoàn Kiếm, but quieter and less crowded",
      "noisy, crowded city → only calm place; helps me think",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'd like to describe a small lake called Ngọc Khánh, which is about ten minutes from my flat in Ba Đình district. It's definitely not as famous as Hoàn Kiếm Lake, and most tourists have never heard of it, but for me it's the best place in the city to relax.\n\nIt isn't very big. You can walk all the way round it in about fifteen minutes. There's a path along the water with some really old trees, and quite a lot of benches where people sit and chat. In the early morning it's full of older people doing exercises, and in the evening it gets busier, with families and groups of friends walking around.\n\nI usually go there after dinner, maybe three or four times a week, just to walk and clear my head. On Sunday mornings I sometimes meet a couple of friends at one of the little cafés on the corner, and we sit outside for hours.\n\nThe main reason I like it is that it's much quieter than most of the city. Hà Nội is an exciting place to live, but it can be exhausting, with the traffic and the noise and the crowds. The lake feels like a different world, even though it's surrounded by busy roads. I remember one evening before my university entrance exam, I was so stressed that I couldn't study, so I went for a walk there, and after half an hour I felt much calmer. So I'd say it's not just a nice place, it's actually quite important for me.",
    },
    part3: [
      "What are the main differences between living in a city and living in the countryside?",
      "Why do so many young people move to big cities?",
      "Do you think cities will be better or worse places to live in the future?",
      "What could local governments do to reduce traffic in cities?",
    ],
    phrases: [
      "I'd like to describe …, which is about … from …",
      "It's definitely not as … as …, but …",
      "for me it's the best place in the city to …",
      "It gets busier in the evening, with …",
      "The main reason I like it is that …",
      "It's much quieter than most of …",
      "I remember one evening when …",
      "So I'd say it's not just …, it's actually …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 1 · Bar chart",
        task: 1,
        prompt:
          "The bar chart below shows the average time, in minutes, of a one-way journey to work by five types of transport in a large Vietnamese city in 2015 and 2025 (practice data; the figures are given in the table). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Average one-way journey time to work (minutes)",
          head: ["Type of transport", "2015", "2025"],
          rows: [
            ["Car", "32", "47"],
            ["Motorbike", "24", "31"],
            ["Bus", "46", "39"],
            ["Bicycle", "21", "23"],
            ["Walking", "15", "15"],
          ],
        },
        target: "170–190 words",
        plan: [
          { role: "Intro", idea: "Paraphrase the prompt", develop: ["shows → compares how long", "five types of transport, two years"] },
          { role: "Overview", idea: "Most journeys got longer, especially by car; the bus was the only one to get faster; walking the shortest", develop: ["no figures in the overview", "the car replaced the bus as the slowest"] },
          { role: "Body 1", idea: "The big increases", develop: ["car 32 → 47 (the largest rise)", "motorbike 24 → 31"] },
          { role: "Body 2", idea: "The exception and the small changes", develop: ["bus 46 → 39", "bicycle 21 → 23; walking 15 both years"] },
        ],
        model:
          "The bar chart compares how long it took people in a large Vietnamese city to travel to work by five different types of transport in 2015 and 2025.\n\nOverall, most journeys became longer over the ten-year period, and the increase was greatest for car users. The bus was the only form of transport that became faster, and as a result, the car replaced the bus as the slowest way to get to work. Walking remained the quickest option in both years.\n\nIn 2015, a car journey took 32 minutes on average, but by 2025 this figure had risen sharply to 47 minutes, the highest of all five types. Journeys by motorbike also became considerably longer, increasing from 24 to 31 minutes.\n\nBy contrast, the average bus journey fell from 46 minutes, the longest in 2015, to 39 minutes in 2025. Cycling times changed only slightly, from 21 to 23 minutes, while walking took exactly the same time in both years, at 15 minutes. In 2025, therefore, a journey on foot was less than a third as long as a journey by car.",
        trap: "Do not describe the bars one by one in the order of the chart. Start with an overview that names the biggest change (cars) and the exception (the bus), with no figures. Then group the categories that behave in the same way. Check every figure against the chart: one wrong number lowers your Task Achievement score.",
      },
      {
        label: "Writing Task 2 · Advantages and disadvantages",
        task: 2,
        prompt:
          "More and more families are moving from city centres to new suburbs on the edge of the city. Do the advantages of this trend outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–290 words",
        plan: [
          { role: "Intro", idea: "Paraphrase; position: the disadvantages outweigh the advantages unless services come first", develop: ["state the position clearly"] },
          { role: "Body 1", idea: "The advantages", develop: ["more space, more affordable", "cleaner air, parks for children"] },
          { role: "Body 2 + conclusion", idea: "The disadvantages and why they are heavier", develop: ["long commutes every day", "services arrive late; older people isolated", "restate: worth it only with transport and services"] },
        ],
        model:
          "In many cities, a growing number of families are leaving crowded central districts and buying homes in newly built suburbs. Although this move brings some clear benefits, I believe that, in most cases, the disadvantages are greater than the advantages.\n\nThe main attraction of the suburbs is space. For the same price as a small, dark house in the city centre, a family can often buy an apartment that is twice as large, with a balcony and a view. The air is usually cleaner, and many new developments include parks and playgrounds, which are far safer for children than busy inner-city streets. For young couples who could never afford a home in the centre, the suburbs may be the only realistic option.\n\nHowever, these benefits come at a high price. The most serious problem is the daily commute. If parents spend more than an hour on the road every day, they have less time for their children, for exercise and for rest, and this cost is paid every single day. In addition, schools, hospitals and public transport often arrive years after the residents, so families have to travel back into the city for almost everything. Older relatives who move with them can also become isolated, since they no longer have neighbours and markets on their doorstep.\n\nIn conclusion, moving to the suburbs offers more space and a healthier environment, but for most families these advantages are outweighed by long journeys and poor services. Suburbs will only be a better choice when governments make sure that transport, schools and clinics are ready before people move in.",
      },
    ],
  },

  study: {
    grammar: [
      ["the + superlative", "Homes here are the smallest of the three areas", "compare three or more things"],
      ["not as … as", "Homes are not as large as those in Sunrise City", "say that two things are not equal"],
      ["multiples with as … as", "Its apartments are almost twice as large as homes in the old ward", "very useful in Task 1"],
      ["the + comparative, the + comparative", "The bigger the home, the happier they expect to be", "two things that change together"],
    ],
    vocab: [
      ["inner-city", "in the old, crowded centre of a city"],
      ["suburb", "an area where people live on the edge of a city"],
      ["convenient", "easy to reach; saving time"],
      ["commute", "the regular journey to work or school"],
      ["underestimate", "think something is less important than it is"],
      ["affordable", "cheap enough for ordinary people"],
      ["amenities", "useful places such as shops, parks and clinics"],
      ["congestion", "too much traffic"],
    ],
    phrases: [
      "within walking distance",
      "per square metre",
      "rate their overall satisfaction",
      "a forty-minute drive away",
      "run errands",
      "on their doorstep",
      "the daily commute",
      "a pedestrian zone",
    ],
    sentences: [
      "The bigger the home, the happier they expect to be, but the journey wears them down every single day.",
      "Suburbs will only be a better choice when governments make sure that transport, schools and clinics are ready before people move in.",
      "In 2025, therefore, a journey on foot was less than a third as long as a journey by car.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "The old ward had the [[smallest]] homes of the three areas.",
        "The bus is not as fast [[as]] the metro.",
        "Flats in Sunrise City are almost twice [[as]] large as those in the old ward.",
        "Car journeys became [[much|far|considerably]] longer between 2015 and 2025.",
        "The [[longer]] the journey, the more tired people feel.",
        "We live within walking [[distance]] of a market and two schools.",
        "Traffic [[congestion]] is worst in the rush hour.",
        "I usually run my [[errands]] on Saturday mornings.",
        "Young couples need more [[affordable]] housing.",
      ],
    },
  ],

  vnTip:
    "Khi làm bài Matching headings, đừng chọn tiêu đề chỉ vì có một từ giống trong đoạn văn. Đọc câu đầu và câu cuối của đoạn, rồi tự hỏi: cả đoạn chủ yếu nói về điều gì? Trong Task 1, luôn viết một đoạn tổng quan (overview) không có số liệu, nêu xu hướng lớn nhất và ngoại lệ.",
};
