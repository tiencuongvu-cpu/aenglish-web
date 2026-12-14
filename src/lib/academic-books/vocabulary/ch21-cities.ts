/** Vocabulary book, Chapter 21: Cities, housing and transport. */
import type { LangChapterBody } from "../types";

export const CITIES: LangChapterBody = {
  kicker: "Part D · Topic vocabulary",
  intro: [
    "City questions are some of the most common in IELTS: traffic congestion, banning cars, free public transport, tall apartment towers and young people who cannot afford a home. They also suit Vietnamese learners, because Hanoi and Ho Chi Minh City give you real examples. Band 9 answers explain the cause precisely (supply and demand, rush hours, separate zones for homes and offices) before offering a solution that matches it.",
    "V-58 covers urban growth, housing and planning. V-59 covers transport and traffic. V-60 is the spoken language of your hometown.",
  ],
  covers: [
    "Housing: high-rise, density, affordable, a deposit, landlords, tenants, social housing.",
    "Planning: urban sprawl, green space, within walking distance, build upwards.",
    "Transport: congestion, commuters, rush hour, a congestion charge, pedestrianised streets.",
    "Speaking: where you are from, how it has changed and whether you would live there.",
  ],
  sources: [
    { label: "Writing Task 2", codes: ["T2-26", "T2-63", "T2-82", "T2-83"] },
    { label: "Speaking", codes: ["P1-05", "P2-09"] },
  ],
  units: [
    {
      code: "V-58",
      title: "Urban growth, housing and planning",
      kicker: "Writing Task 2 · Cities",
      topic: "Housing",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Improve: **“House price is very expensive so young people cannot buy house.”**" },
            { k: "p", text: "Compare with T2-83 · Model A: **“The most fundamental cause is that the supply of housing has failed to keep up with demand.”** Notice: the exact economic cause (supply and demand), and the correct collocation (high prices, not expensive prices)." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "words",
              rows: [
                ["high-rise", "adjective / noun", "a very tall building with many floors", "[[high-rise]] apartment blocks"],
                ["density", "noun", "the number of people in an area", "this [[density]] makes public transport more efficient"],
                ["urban sprawl", "noun", "a city spreading outwards into the countryside", "cities spread outwards, causing [[urban sprawl]]"],
                ["affordable", "adjective", "cheap enough for ordinary people", "a home they can [[afford]] / [[affordable]] housing"],
                ["deposit", "noun", "the first part of the price, paid at the start", "the large [[deposit]] required to buy a home"],
                ["landlord / tenant", "noun", "the owner who rents out a home / the person who rents it", "[[landlords]] prefer [[tenants]] with stable jobs"],
                ["social housing", "noun", "homes owned by the state and rented at low prices", "building more [[social housing]]"],
                ["isolating", "adjective", "making people feel alone", "life in a tower block can be [[isolating]]"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                {
                  code: "T2-63",
                  where: "A",
                  quote: "The greatest advantage of tall buildings is that they allow cities to house large populations on a small amount of land.",
                  mark: ["house large populations on a small amount of land"],
                },
                {
                  code: "T2-63",
                  where: "A",
                  quote: "This density makes public transport, shops and schools more efficient, because many people live within walking distance of each station or service.",
                  mark: ["This density", "within walking distance"],
                },
                {
                  code: "T2-63",
                  where: "B",
                  quote: "By building upwards rather than outwards, cities can protect green space on their edges and keep journeys to work short.",
                  mark: ["building upwards rather than outwards", "protect green space"],
                },
                {
                  code: "T2-63",
                  where: "A",
                  quote: "However, these problems are mainly the result of poor design rather than height itself.",
                  mark: ["poor design rather than height itself"],
                },
                {
                  code: "T2-83",
                  where: "A",
                  quote: "Meanwhile, the wages of young workers have not risen nearly as fast as property prices, so the gap between what they earn and what homes cost continues to widen.",
                  mark: ["property prices", "continues to widen"],
                },
                {
                  code: "T2-83",
                  where: "B",
                  quote: "Laws could limit the amount of rent that landlords can demand in advance and offer longer, more secure tenancies, giving young renters stability.",
                  mark: ["more secure tenancies", "young renters"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "T2-63 · Model A admits that tower life can be isolating, then narrows the cause: “these problems are mainly the result of poor design rather than height itself.” The pattern **X rather than Y** lets a writer accept a fact and reject a wrong explanation for it in one sentence. Examiners reward this kind of precise distinction under both Lexical Resource and Task Response." },
          ],
        },
        {
          k: "panel",
          tone: "colloc",
          title: "Collocations",
          body: [
            {
              k: "colloc",
              items: [
                { before: ["rising", "soaring", "high"], word: "property prices", after: [] },
                { before: ["build", "provide", "invest in"], word: "affordable housing", after: [] },
                { before: ["be priced out of", "get on"], word: "the housing market", after: [] },
                { before: ["protect", "create", "lose"], word: "green space", after: [] },
                { before: ["supply", "fail to keep up with"], word: "demand", after: [] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["House price is very expensive.", "House prices are very high. / Houses are very expensive.", "Prices are high; things are expensive."],
                ["Young people cannot buy house.", "Young people cannot afford to buy a home.", "afford to + verb; house needs an article."],
                ["People live in apartment.", "People live in flats / apartments.", "Countable nouns need an article or plural."],
                ["The city is more and more crowded people.", "The city is becoming more and more crowded.", "crowded is the adjective; no extra noun."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "21.1",
              title: "Housing words",
              instr: "Complete each sentence with one word.",
              items: [
                "The supply of housing has failed to keep up with __.",
                "Young people struggle to save for the __ on a home.",
                "Landlords prefer __ with stable jobs.",
                "Building upwards rather than __ protects farmland.",
                "Many young people are priced __ of the housing market.",
              ],
              answers: ["demand", "deposit", "tenants", "outwards", "out"],
            },
          ],
        },
        {
          k: "panel",
          tone: "learn",
          title: "Sentences to learn by heart",
          body: [
            {
              k: "learn",
              items: [
                { text: "The most fundamental cause is that the supply of housing has failed to keep up with demand.", code: "T2-83 A" },
                { text: "However, these problems are mainly the result of poor design rather than height itself.", code: "T2-63 A" },
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-59",
      title: "Transport and traffic",
      kicker: "Writing Task 2 · Transport",
      topic: "Traffic",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Improve: **“There is a lot of traffic jam in the city because people use too many motorbike.”**" },
            { k: "p", text: "Compare with T2-82 · Model A: **“The most obvious cause of congestion is the rising number of private vehicles.”** Notice the formal noun (congestion) and the precise phrase (the rising number of private vehicles)." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "words",
              rows: [
                ["congestion", "noun", "too much traffic on the roads", "the most obvious cause of [[congestion]]"],
                ["commuter", "noun", "a person who travels to work every day", "[[commuters]] prefer their own vehicle"],
                ["rush hour / peak time", "noun", "the busiest times of the day for traffic", "the roads are overloaded during [[rush hours]]"],
                ["congestion charge", "noun", "a fee for driving into a city centre at busy times", "introduce [[congestion charges]]"],
                ["pedestrianise", "verb", "close a street to traffic so only people can walk there", "when streets are [[pedestrianised]]"],
                ["footfall", "noun", "the number of people who visit a shop or area", "[[footfall]] in shops increased"],
                ["fumes", "noun", "harmful gas from engines", "the [[fumes]] from thousands of cars"],
                ["an outright ban", "noun", "a complete ban with no exceptions", "more realistic than [[an outright ban]]"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                {
                  code: "T2-82",
                  where: "A",
                  quote: "If buses are slow, crowded and unpredictable because they are stuck in the same traffic as everyone else, commuters naturally prefer the comfort and flexibility of their own vehicle.",
                  mark: ["stuck in the same traffic as everyone else", "the comfort and flexibility"],
                },
                {
                  code: "T2-82",
                  where: "A",
                  quote: "The problem is made worse by the fact that most people start and finish work at the same times, so the roads are overloaded during rush hours and relatively empty for much of the day.",
                  mark: ["overloaded during rush hours"],
                },
                {
                  code: "T2-82",
                  where: "B",
                  quote: "New housing estates are built on the edge of the city, while offices remain concentrated in the centre and large shopping centres are placed beside motorways.",
                  mark: ["housing estates", "concentrated in the centre"],
                },
                {
                  code: "T2-26",
                  where: "A",
                  quote: "When streets are pedestrianised, people tend to walk slowly, look in shop windows and stop at cafés, so they spend more time and money than drivers who are looking for a parking space.",
                  mark: ["pedestrianised", "a parking space"],
                },
                {
                  code: "T2-26",
                  where: "B",
                  quote: "Cities could introduce charges for entering the centre at busy times, reduce parking spaces gradually and use the income to build cycle lanes and increase the frequency of buses and trains.",
                  mark: ["build cycle lanes", "increase the frequency of buses and trains"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "T2-82 · Model A gives three causes (more private vehicles, weak public transport, everyone travelling at the same times) and then one solution for each: faster buses, congestion charges, flexible working hours. The vocabulary of the solutions mirrors the vocabulary of the causes. That match is what examiners mean by a fully developed response, and it is easy to plan: write your causes first, then answer each one." },
          ],
        },
        {
          k: "panel",
          tone: "colloc",
          title: "Collocations",
          body: [
            {
              k: "colloc",
              items: [
                { before: ["ease", "reduce", "tackle"], word: "congestion", after: [] },
                { before: ["be stuck in", "sit in"], word: "traffic", after: [] },
                { before: ["reliable", "frequent", "affordable"], word: "public transport", after: [] },
                { before: ["build", "widen"], word: "cycle lanes", after: [] },
                { before: ["leave", "give up"], word: "the car", after: ["at home"] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["There is a lot of traffic jam.", "There are a lot of traffic jams. / There is a lot of traffic.", "traffic is uncountable; a traffic jam is countable."],
                ["people use too many motorbike", "people use too many motorbikes", "many + plural noun."],
                ["The government should build more road.", "The government should build more roads.", "road is countable."],
                ["Public transports are crowded.", "Public transport is crowded.", "public transport is uncountable in British English."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "21.2",
              title: "Transport words",
              instr: "Complete each sentence with one word.",
              items: [
                "The rising number of private vehicles causes __.",
                "Drivers pay a congestion __ to enter the centre.",
                "When streets are __, shops often have more customers.",
                "Most __ travel at the same times every day.",
                "Cities should increase the __ of buses.",
              ],
              answers: ["congestion", "charge", "pedestrianised", "commuters", "frequency"],
            },
          ],
        },
        {
          k: "panel",
          tone: "learn",
          title: "Sentences to learn by heart",
          body: [
            {
              k: "learn",
              items: [
                { text: "The most obvious cause of congestion is the rising number of private vehicles.", code: "T2-82 A" },
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-60",
      title: "Speaking about your hometown",
      kicker: "Speaking Parts 1 to 3 · Hometown",
      topic: "Hometown",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Answer: **Where are you from? Has it changed much in recent years?** Give one fact about the place and one specific change." },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                { code: "P1-05", where: "Q1B", quote: "It used to be the imperial capital, so the whole city is dotted with old palaces and royal tombs.", mark: ["is dotted with"] },
                { code: "P1-05", where: "Q1B", quote: "Growing up there, I sort of took all that history for granted.", mark: ["took all that history for granted"] },
                { code: "P1-05", where: "Q2A", quote: "It's a big city, but it doesn't feel as hectic as Hanoi or Ho Chi Minh City.", mark: ["as hectic as"] },
                {
                  code: "P1-05",
                  where: "Q3A",
                  quote: "When I was a child, most buildings were only two or three storeys high, but now there are shopping malls and apartment blocks everywhere.",
                  mark: ["two or three storeys high"],
                },
                {
                  code: "P1-05",
                  where: "Q3B",
                  quote: "Some older people complain that it's losing its character, but I think most of the changes have made life more convenient.",
                  mark: ["losing its character"],
                },
                {
                  code: "P2-09",
                  where: "A",
                  quote: "My only piece of advice would be to avoid the peak season, because the old town can get extremely crowded.",
                  mark: ["avoid the peak season"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Why this is Band 9",
          body: [
            { k: "p", text: "In P1-05 the change is never “it is more developed”. It is measured: buildings “two or three storeys high” then, “shopping malls and apartment blocks” now, a bridge that “cut the journey to the airport in half”. Band 9 speakers make change visible with numbers and named things. Prepare two concrete before-and-after details about your own hometown." },
          ],
        },
        {
          k: "panel",
          tone: "idiom",
          title: "Written to spoken: say it naturally",
          body: [
            {
              k: "register",
              head: ["In a Task 2 essay", "In the Speaking test"],
              rows: [
                ["the city has undergone rapid development", "it's changed beyond recognition"],
                ["the pace of life is fast", "it's really hectic"],
                ["the area has lost its traditional character", "it's losing its character"],
                ["residents commute long distances", "it takes ages to get anywhere"],
                ["I did not appreciate it", "I took it for granted"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["My hometown is very develop.", "My hometown has developed a lot.", "Use the verb, in the present perfect."],
                ["I live in Hanoi since 2020.", "I've lived in Hanoi since 2020.", "since needs the present perfect."],
                ["It has many tall building.", "There are lots of tall buildings.", "Use there are + plural noun."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "21.3",
              title: "Your answers",
              instr: "Answer in two or three sentences. Sample answers are in the key.",
              lines: true,
              items: ["Where is your hometown?", "How has it changed?", "Would you like to live there in the future?"],
              answers: [
                "I'm from Nam Dinh, a small city about two hours south of Hanoi. It's best known for its textile industry and the Tran Temple festival.",
                "It's changed a lot. When I was little, the main road was lined with low shophouses, but now there are a couple of shopping centres and a new ring road, so it's much busier.",
                "Probably not for the next few years, because most jobs in my field are in Hanoi. But I can see myself moving back when I want a quieter life.",
              ],
            },
          ],
        },
      ],
    },
  ],
  review: [
    {
      k: "panel",
      tone: "try",
      title: "Chapter review",
      body: [
        {
          k: "exercise",
          id: "21.4",
          title: "Topic paragraph",
          instr: "Question: Traffic congestion is a serious problem in many cities. What are the causes, and what can be done? Write a paragraph about the causes, using at least five words from this chapter. A model answer is in the key.",
          lines: true,
          items: ["Causes of congestion"],
          answers: [
            "The most obvious cause of congestion is the rising number of private vehicles, as more families can now afford a car or motorbike. This is made worse by weak public transport: when buses are stuck in the same traffic as everyone else, commuters naturally prefer their own vehicle. In addition, because most people start and finish work at the same times, the roads are overloaded during rush hours. Finally, new housing estates are often built far from the offices in the centre, which makes long daily journeys unavoidable.",
          ],
        },
      ],
    },
  ],
};
