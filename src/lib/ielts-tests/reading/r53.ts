import type { ReadingTest } from "../types";

/** Academic Reading Test 53. Original passages written for Aenglish. */
export const R53: ReadingTest = {
  "id": "reading-53",
  "skill": "reading",
  "title": "Academic Reading Test 53",
  "topics": [
    "The building of the Panama Canal",
    "How sharks sense their prey",
    "Do zoos still have a place?"
  ],
  "level": "Band 6–7",
  "passages": [
    {
      "title": "The Building of the Panama Canal",
      "subtitle": "How a narrow strip of land in Central America was finally cut in two.",
      "paragraphs": [
        {
          "text": "For almost four hundred years, the narrow strip of land joining North and South America was both an opportunity and an obstacle. At its narrowest point, in Panama, less than 80 kilometres of land separate the Atlantic and Pacific Oceans, yet a ship sailing from New York to San Francisco had to travel around the southern tip of South America, a voyage of more than 20,000 kilometres through some of the stormiest waters in the world. As early as 1534, the Spanish king Charles V ordered a survey to find out whether a waterway could be cut across the isthmus, but the engineering skills of the time made the idea impossible."
        },
        {
          "text": "The first modern link across Panama was not a canal but a railway. Built by an American company and completed in 1855, the Panama Railroad was only about 75 kilometres long, but it took five years to construct and cost the lives of thousands of workers. It was hugely profitable, carrying passengers who were rushing to the goldfields of California, and it showed that the jungle could be crossed. Decades later, the railway would also prove essential to the canal builders, who used it to move equipment and to carry away the rock and soil they dug out."
        },
        {
          "text": "The first serious attempt to build a canal was made by France. In 1881 a French company led by Ferdinand de Lesseps, who had earlier built the Suez Canal in Egypt, began work. De Lesseps was determined to build a canal at sea level, without locks, just as he had done at Suez. But Panama was very different from the flat, dry desert of Egypt. Heavy tropical rain caused constant landslides, and the Chagres River flooded without warning. Worst of all were tropical diseases. Yellow fever and malaria killed workers in enormous numbers, and estimates suggest that about 22,000 people died during the French years. At the time, nobody understood that both diseases were spread by mosquitoes. In the company's hospitals, the legs of beds were stood in bowls of water to keep ants away, unintentionally providing ideal places for mosquitoes to breed. Only in 1887 did the company accept that locks would be needed, and by then it was too late. In 1889, after spending a vast sum, it went bankrupt."
        },
        {
          "text": "The United States took up the project at the beginning of the twentieth century. In 1903 Panama, which until then had been part of Colombia, declared its independence with American support, and soon afterwards it signed a treaty giving the United States control of a strip of land across the country, known as the Canal Zone. The Americans bought the French company's equipment and excavations for 40 million dollars and began work in 1904. The early months went badly. Workers lived in poor conditions, an outbreak of yellow fever in 1905 caused many of them to flee, and the first chief engineer resigned after barely a year."
        },
        {
          "text": "The turning point came with two decisions. The first was to give priority to health. William Gorgas, an army doctor, was convinced that mosquitoes carried both yellow fever and malaria, and he organised a massive campaign against them. His teams drained swamps, cut back long grass, spread oil on standing water to kill mosquito larvae, and fitted houses with wire screens on doors and windows. Thousands of buildings in Panama City and Colón were fumigated. The results were dramatic: the last case of yellow fever in the Canal Zone was recorded in late 1905, and deaths from malaria fell sharply over the following years."
        },
        {
          "text": "The second decision concerned the design. John Stevens, who became chief engineer in 1905, persuaded the American government to abandon the idea of a sea-level canal. Instead, a huge dam would be built across the Chagres River at Gatun, creating an artificial lake. Ships would be raised to the level of the lake by a series of locks, cross most of the country on the lake itself, and then be lowered again at the other end. When Stevens resigned unexpectedly in 1907, the work was taken over by George Goethals, an army engineer, who saw it through to the end. The greatest challenge was the Culebra Cut, a channel about 13 kilometres long through the mountains, where repeated landslides buried machines and sometimes undid months of digging."
        },
        {
          "text": "The locks themselves were a remarkable achievement. Each chamber is 33.5 metres wide and 305 metres long, and the three sets of locks, one on the Atlantic side and two on the Pacific side, lift ships about 26 metres above sea level. No pumps are needed: water flows into and out of the chambers by gravity from Gatun Lake, which, when it was completed, was the largest artificial lake in the world. Inside the locks, ships are guided by small electric locomotives running on tracks beside the chambers. The canal finally opened on 15 August 1914, when the steamship Ancon made the first official crossing. Its opening attracted far less attention than expected, as the First World War had broken out in Europe only weeks before. The canal remained under American control until 31 December 1999, when it was handed over to Panama."
        }
      ],
      "sections": [
        {
          "instruction": "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          "group": {
            "kind": "tfng",
            "items": [
              {
                "n": 1,
                "text": "Before the canal, ships travelling between the east and west coasts of the United States had to sail around South America.",
                "answer": "TRUE",
                "why": "A ship going from New York to San Francisco had to travel around the southern tip of South America.",
                "quote": "a ship sailing from New York to San Francisco had to travel around the southern tip of South America",
                "para": "\"between the east and west coasts of the United States\" = \"from New York to San Francisco\"",
                "trap": "The survey ordered by Charles V comes later in the paragraph, but it is about a waterway that was never built then.",
                "tip": "Place names in the passage are often replaced by a general description in the statement, such as \"the east coast\"."
              },
              {
                "n": 2,
                "text": "The Panama Railroad made a financial loss.",
                "answer": "FALSE",
                "why": "The passage says the railway was hugely profitable, so it made money, not a loss.",
                "quote": "It was hugely profitable",
                "para": "\"made a financial loss\" contradicts \"hugely profitable\"",
                "trap": "The railway cost thousands of lives and took five years to build, which may make you think it was a failure.",
                "tip": "A high human cost is not the same as a money cost; check which kind of cost the statement means."
              },
              {
                "n": 3,
                "text": "The Panama Railroad was completed sooner than its builders had originally planned.",
                "answer": "NOT GIVEN",
                "why": "The passage says the railway took five years to build, but it never says how long the builders expected it to take.",
                "para": "\"took five years to construct\" is given; the original plan is not.",
                "trap": "Five years for 75 kilometres may sound slow, so you may choose FALSE, but no plan is compared.",
                "tip": "A statement that compares with a plan or expectation needs that plan in the passage; if it is missing, choose NOT GIVEN."
              },
              {
                "n": 4,
                "text": "De Lesseps originally intended the Panama Canal to have locks.",
                "answer": "FALSE",
                "why": "De Lesseps was determined to build a canal at sea level, without locks, as he had done at Suez.",
                "quote": "De Lesseps was determined to build a canal at sea level, without locks",
                "para": "\"intended ... to have locks\" contradicts \"determined to build a canal ... without locks\"",
                "trap": "The company did accept locks in 1887, but that was a later change, not the original plan.",
                "tip": "Words like \"originally\" ask about the first plan; a later change of mind does not make the statement true."
              },
              {
                "n": 5,
                "text": "Yellow fever was a more serious problem than malaria for the French workers.",
                "answer": "NOT GIVEN",
                "why": "Yellow fever and malaria are mentioned together as killers, but the passage never says which one was worse.",
                "para": "\"Yellow fever and malaria killed workers in enormous numbers\" gives no comparison between them.",
                "trap": "Yellow fever is named first and appears again in the American section, which may make it seem more important.",
                "tip": "If two things are listed together, the passage has not compared them; a \"more than\" statement is then often NOT GIVEN."
              },
              {
                "n": 6,
                "text": "Practices in French hospitals accidentally helped mosquitoes to multiply.",
                "answer": "TRUE",
                "why": "Bed legs were stood in bowls of water to keep ants away, which gave mosquitoes ideal places to breed.",
                "quote": "unintentionally providing ideal places for mosquitoes to breed",
                "para": "\"accidentally\" = \"unintentionally\"; \"helped mosquitoes to multiply\" = \"providing ideal places for mosquitoes to breed\"",
                "trap": "The bowls were meant to keep ants away, so the main purpose is not mosquitoes, but the result still matches the statement.",
                "tip": "Separate what people meant to do from what actually happened; the statement may describe either one."
              }
            ]
          }
        },
        {
          "instruction": "Complete the notes below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD AND/OR A NUMBER",
            "title": "The American construction of the canal",
            "lines": [
              "## Fighting disease",
              "- Gorgas's teams spread {7} on standing water to kill the young of mosquitoes",
              "- Doors and windows of houses were fitted with wire {8}",
              "- The last case of yellow fever in the Canal Zone came in late {9}",
              "## Engineering",
              "- A dam across the Chagres River at {10} created an artificial lake",
              "- In the Culebra Cut, {11} buried machines and destroyed months of work",
              "- The locks raise ships about {12} metres above sea level",
              "- In the locks, ships are guided by small electric {13}"
            ],
            "answers": {
              "7": {
                "a": [
                  "oil"
                ],
                "why": "His teams spread oil on standing water to kill mosquito larvae.",
                "quote": "spread oil on standing water to kill mosquito larvae",
                "para": "\"the young of mosquitoes\" = \"mosquito larvae\"",
                "trap": "\"Swamps\" and \"grass\" are in the same list, but they were drained and cut, not spread on water.",
                "tip": "In a list of actions, match the verb in the note (spread) to the same verb in the passage."
              },
              "8": {
                "a": [
                  "screens"
                ],
                "why": "Houses were fitted with wire screens on doors and windows to keep mosquitoes out.",
                "quote": "fitted houses with wire screens on doors and windows",
                "para": "\"Doors and windows ... were fitted with\" = \"fitted houses with ... on doors and windows\"",
                "trap": "The answer must be plural to match the passage; \"screen\" is marked wrong.",
                "tip": "Copy the word exactly as it appears, including a plural -s; check the grammar of the note too."
              },
              "9": {
                "a": [
                  "1905"
                ],
                "why": "The last case of yellow fever in the Canal Zone was recorded in late 1905.",
                "quote": "the last case of yellow fever in the Canal Zone was recorded in late 1905",
                "para": "\"came in late\" = \"was recorded in late\"",
                "trap": "1904 (work began) and 1907 (Stevens resigned) are nearby dates, and 1905 also appears for the outbreak.",
                "tip": "When a passage has many dates, find the event in the note first, then read the date beside it."
              },
              "10": {
                "a": [
                  "Gatun"
                ],
                "why": "The dam was built across the Chagres River at Gatun, creating an artificial lake.",
                "quote": "a huge dam would be built across the Chagres River at Gatun, creating an artificial lake",
                "para": "\"created an artificial lake\" = \"creating an artificial lake\"",
                "trap": "\"Gatun Lake\" is two words and is the lake itself, not the place where the dam was built.",
                "tip": "A place name counts as one word; keep within the word limit by writing only the name the note needs."
              },
              "11": {
                "a": [
                  "landslides"
                ],
                "why": "In the Culebra Cut, repeated landslides buried machines and undid months of digging.",
                "quote": "where repeated landslides buried machines and sometimes undid months of digging",
                "para": "\"destroyed months of work\" = \"undid months of digging\"",
                "trap": "\"Mountains\" is also in the sentence, but the canal was cut through them; they did not bury the machines.",
                "tip": "Ask who or what did the action in the note, and find the subject of the same verb in the passage."
              },
              "12": {
                "a": [
                  "26",
                  "twenty-six",
                  "twenty six"
                ],
                "why": "The locks lift ships about 26 metres above sea level, up to the level of Gatun Lake.",
                "quote": "lift ships about 26 metres above sea level",
                "para": "\"raise ships\" = \"lift ships\"",
                "trap": "33.5 is the width of a chamber and 305 its length; only 26 describes the height above sea level.",
                "tip": "When several measurements appear together, match the unit and the dimension: width, length or height."
              },
              "13": {
                "a": [
                  "locomotives"
                ],
                "why": "Ships inside the locks are guided by small electric locomotives running on tracks.",
                "quote": "ships are guided by small electric locomotives",
                "para": "\"In the locks\" = \"Inside the locks\"; the rest of the note uses the passage's words",
                "trap": "\"Tracks\" follow in the same sentence, but the tracks carry the locomotives; they do not guide ships.",
                "tip": "Use the words before the gap (small electric) to find the exact noun that follows them."
              }
            }
          }
        }
      ]
    },
    {
      "title": "How Sharks Sense Their Prey",
      "subtitle": "A hunting shark uses a series of senses, some of them unknown to humans.",
      "paragraphs": [
        {
          "label": "A",
          "text": "Sharks have a reputation as mindless eating machines, but research over the past half century has revealed that they are among the most sophisticated hunters in the sea. Their success depends less on their famous teeth than on an extraordinary range of senses, some shared with humans and some completely foreign to us. Scientists now believe that a hunting shark uses these senses one after another, each one taking over as the distance to its prey becomes smaller."
        },
        {
          "label": "B",
          "text": "The sense that operates over the greatest distance is usually hearing. Sharks are most sensitive to low-frequency sounds, and they are particularly attracted by irregular, pulsing noises like those made by a struggling or injured fish. In field experiments in which such sounds were played through underwater loudspeakers, sharks arrived from considerable distances, in some cases apparently from several hundred metres away. Steady, regular sounds, by contrast, seemed to interest them very little."
        },
        {
          "label": "C",
          "text": "Smell, too, works over long distances, although its range depends on the strength and direction of the current. A shark's nostrils, which lie on the underside of the snout, are used only for smelling, not for breathing. The popular claim that a shark can detect a single drop of blood in an ocean is an exaggeration, but some species can sense certain chemicals at concentrations as low as one part in a million or even less. Just as important as sensitivity is direction. Experiments in the United States have shown that sharks turn towards the side whose nostril receives an odour first, even when the difference in timing is only a fraction of a second. This may help to explain the unusual shape of the hammerhead shark, whose nostrils are spread far apart at the ends of a wide, flattened head."
        },
        {
          "label": "D",
          "text": "As the shark comes closer, a sense that humans lack entirely becomes important. Running along each side of its body, and branching across its head, is a system of fluid-filled canals known as the lateral line. Tiny groups of sensory hair cells inside these canals respond to movements and pressure changes in the surrounding water. Scientists sometimes describe this as 'touch at a distance', because it allows a shark to feel the disturbance created by another animal without making contact. The lateral line is most useful over short ranges, usually within a few body lengths, and it enables sharks to follow the path of a swimming fish even in cloudy water where there is almost nothing to see."
        },
        {
          "label": "E",
          "text": "Sight is more important to sharks than was once assumed. Their eyes contain a large number of rod cells, which work well in poor light, and behind the retina lies a mirror-like layer called the tapetum lucidum. This reflects light back through the eye and gives the cells a second chance to detect it. The same layer makes a shark's eyes shine when a torch is pointed at them at night. As a result, many sharks see far better than humans in dim conditions. However, studies of the cells responsible for colour vision suggest that most species have only one type, which means they probably see the world in shades of grey. Contrast, rather than colour, seems to matter most: a dark shape against a bright surface is easy for a shark to spot from below."
        },
        {
          "label": "F",
          "text": "The final stage of an attack relies on the most remarkable sense of all. Scattered over a shark's snout are hundreds or, in some species, thousands of small pores, each leading to a jelly-filled canal. These are the ampullae of Lorenzini, named after the Italian doctor who described them in 1678, although their purpose remained a mystery for almost three centuries. We now know that they detect the weak electrical fields produced by the muscles and nerves of living animals, including the beating of a heart. In a classic series of experiments in the 1970s, sharks easily found a flatfish buried in sand, and continued to do so when the fish was covered by a box that blocked its smell but allowed electrical signals to pass through. When the fish was wrapped in a thin plastic sheet that blocked electrical fields, however, the sharks swam straight past it. They even attacked a pair of electrodes buried in the sand that produced a similar field, even though there was no fish there at all. Because these fields are so weak, this sense works only over very short distances, usually less than a metre, but it allows a shark to guide its bite precisely, even at the last moment, when its eyes may be closed or rolled back for protection."
        },
        {
          "label": "G",
          "text": "This knowledge has practical uses. Several devices designed to keep sharks away from swimmers and surfers work by producing strong electrical fields around the user, which are thought to overwhelm the ampullae and cause discomfort at close range. Independent tests have produced mixed results: some devices reduced the number of approaches significantly, while others had little or no measurable effect. Research on the senses of sharks may also help to explain some attacks on people. Since sharks rely heavily on contrast and movement, a surfer lying on a board may, from below, look like the outline of a seal, and many researchers believe that a large proportion of bites are cases of mistaken identity."
        }
      ],
      "sections": [
        {
          "instruction": "Reading Passage 2 has seven paragraphs, A–G. Which paragraph contains the following information? Write the correct letter, A–G.",
          "group": {
            "kind": "match",
            "prompt": "Paragraphs",
            "options": [
              {
                "key": "A",
                "text": "Paragraph A"
              },
              {
                "key": "B",
                "text": "Paragraph B"
              },
              {
                "key": "C",
                "text": "Paragraph C"
              },
              {
                "key": "D",
                "text": "Paragraph D"
              },
              {
                "key": "E",
                "text": "Paragraph E"
              },
              {
                "key": "F",
                "text": "Paragraph F"
              },
              {
                "key": "G",
                "text": "Paragraph G"
              }
            ],
            "items": [
              {
                "n": 14,
                "text": "a popular belief about a shark's ability that goes too far",
                "answer": "C",
                "why": "Paragraph C says the claim that a shark can detect one drop of blood in an ocean is an exaggeration.",
                "quote": "The popular claim that a shark can detect a single drop of blood in an ocean is an exaggeration",
                "para": "\"a popular belief\" = \"The popular claim\"; \"goes too far\" = \"an exaggeration\"",
                "trap": "Paragraph A also corrects a reputation (\"mindless eating machines\"), but that is about intelligence, not a particular ability.",
                "tip": "Words like \"belief\", \"myth\" or \"claim\" in a question often match a paragraph that corrects a common idea."
              },
              {
                "n": 15,
                "text": "a comparison of how well some products performed when tested",
                "answer": "G",
                "why": "Paragraph G says tests of shark-deterrent devices gave mixed results, with some working much better than others.",
                "quote": "some devices reduced the number of approaches significantly, while others had little or no measurable effect",
                "para": "\"products\" = \"devices\"; \"how well ... performed when tested\" = \"Independent tests have produced mixed results\"",
                "trap": "Paragraph F describes tests too, but they were experiments on sharks, not tests of products.",
                "tip": "\"While\" and \"whereas\" often join two results that are being compared."
              },
              {
                "n": 16,
                "text": "the reason why sharks' eyes appear to glow in the dark",
                "answer": "E",
                "why": "Paragraph E explains that the tapetum lucidum makes a shark's eyes shine when a torch is pointed at them.",
                "quote": "The same layer makes a shark's eyes shine when a torch is pointed at them at night",
                "para": "\"appear to glow in the dark\" = \"shine when a torch is pointed at them at night\"",
                "trap": "Paragraph F mentions eyes being closed or rolled back, but it says nothing about them shining.",
                "tip": "Scan for a word from the same family as the question word: glow, shine, bright, light."
              },
              {
                "n": 17,
                "text": "a description of the signals that can attract sharks from far away",
                "answer": "B",
                "why": "Paragraph B describes irregular, pulsing sounds that brought sharks from several hundred metres away.",
                "quote": "they are particularly attracted by irregular, pulsing noises like those made by a struggling or injured fish",
                "para": "\"signals that can attract sharks\" = \"attracted by irregular, pulsing noises\"; \"from far away\" = \"from considerable distances\"",
                "trap": "Paragraph C is also about a long-distance sense, smell, but it describes how direction is found, not what attracts sharks.",
                "tip": "Information questions can be general (\"signals\"); decide what the general word stands for in each paragraph."
              },
              {
                "n": 18,
                "text": "how long it took to discover the purpose of a part of a shark's body",
                "answer": "F",
                "why": "Paragraph F says the purpose of the ampullae of Lorenzini remained a mystery for almost three centuries.",
                "quote": "their purpose remained a mystery for almost three centuries",
                "para": "\"how long it took to discover the purpose\" = \"their purpose remained a mystery for almost three centuries\"",
                "trap": "Paragraph A mentions \"the past half century\" of research, but it is not about one part of the body.",
                "tip": "A time expression such as \"for three centuries\" is easy to scan for when a question asks \"how long\"."
              }
            ]
          }
        },
        {
          "instruction": "Look at the following statements and the list of senses below. Match each statement with the correct sense, A–E.",
          "group": {
            "kind": "match",
            "prompt": "Senses",
            "options": [
              {
                "key": "A",
                "text": "hearing"
              },
              {
                "key": "B",
                "text": "smell"
              },
              {
                "key": "C",
                "text": "the lateral line"
              },
              {
                "key": "D",
                "text": "vision"
              },
              {
                "key": "E",
                "text": "electroreception"
              }
            ],
            "items": [
              {
                "n": 19,
                "text": "It has been described as a kind of touch.",
                "answer": "C",
                "why": "Scientists describe the lateral line as touch at a distance, because the shark feels another animal without contact.",
                "quote": "Scientists sometimes describe this as 'touch at a distance'",
                "para": "\"described as a kind of touch\" = \"describe this as 'touch at a distance'\"",
                "trap": "Electroreception also works at very close range, but only the lateral line is compared to the sense of touch.",
                "tip": "In matching features, look for a phrase that is used for only one feature, not an idea all of them share."
              },
              {
                "n": 20,
                "text": "Its range is affected by the movement of the sea.",
                "answer": "B",
                "why": "The range of smell depends on the strength and direction of the current.",
                "quote": "although its range depends on the strength and direction of the current",
                "para": "\"is affected by the movement of the sea\" = \"depends on the strength and direction of the current\"",
                "trap": "The lateral line responds to \"movements ... in the surrounding water\", but that is what it detects, not what limits its range.",
                "tip": "Check the role of a key word: is it what the sense detects, or what controls how far it works?"
              },
              {
                "n": 21,
                "text": "It helps a shark to aim its bite accurately.",
                "answer": "E",
                "why": "The ampullae of Lorenzini let a shark guide its bite precisely, even at the last moment.",
                "quote": "it allows a shark to guide its bite precisely",
                "para": "\"aim its bite accurately\" = \"guide its bite precisely\"",
                "trap": "Vision might seem the obvious sense for aiming, but the passage says the eyes may be closed at the last moment.",
                "tip": "Don't rely on general knowledge; the passage may say the opposite of what seems obvious."
              },
              {
                "n": 22,
                "text": "It probably cannot tell the difference between most colours.",
                "answer": "D",
                "why": "Most species have only one type of colour cell, so they probably see the world in shades of grey.",
                "quote": "they probably see the world in shades of grey",
                "para": "\"cannot tell the difference between most colours\" = \"see the world in shades of grey\"",
                "trap": "The paragraph begins by praising sharks' sight in dim light, so it is easy to miss the limitation that follows \"However\".",
                "tip": "\"However\" in the middle of a paragraph often introduces a weakness after a strength."
              }
            ]
          }
        },
        {
          "instruction": "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD ONLY",
            "title": "A classic experiment on electroreception",
            "lines": [
              "In the 1970s, researchers hid a {23} under the sand. Sharks found it easily, even when it was covered by a box that hid its {24} but let electrical signals through. However, when it was wrapped in a thin plastic {25}, the sharks failed to notice it. They even attacked buried {26} that gave off a similar field, although there was no animal present."
            ],
            "answers": {
              "23": {
                "a": [
                  "flatfish",
                  "fish"
                ],
                "why": "The sharks easily found a flatfish buried in sand.",
                "quote": "sharks easily found a flatfish buried in sand",
                "para": "\"hid ... under the sand\" = \"buried in sand\"",
                "trap": "\"Shark\" is the animal doing the searching, not the one hidden; \"fish\" is also accepted, as the passage uses it too, but \"flat fish\" is two words.",
                "tip": "Copy the word in the form the passage uses; \"flatfish\" is written as one word, so it keeps within the limit."
              },
              "24": {
                "a": [
                  "smell"
                ],
                "why": "The box blocked the fish's smell but allowed electrical signals to pass through.",
                "quote": "a box that blocked its smell but allowed electrical signals to pass through",
                "para": "\"hid its\" = \"blocked its\"; \"let electrical signals through\" = \"allowed electrical signals to pass through\"",
                "trap": "\"Field\" might seem possible, but the box let the field through; it was the smell that was blocked.",
                "tip": "Look at the word \"but\" in the summary: the gap must be the opposite of what was allowed."
              },
              "25": {
                "a": [
                  "sheet"
                ],
                "why": "When the fish was wrapped in a thin plastic sheet that blocked electrical fields, the sharks swam past it.",
                "quote": "When the fish was wrapped in a thin plastic sheet that blocked electrical fields",
                "para": "\"failed to notice it\" = \"swam straight past it\"",
                "trap": "\"Box\" was the cover in the earlier stage of the experiment, so it does not fit after \"thin plastic\".",
                "tip": "Words around the gap (thin plastic) are often copied from the passage; find them and take the next noun."
              },
              "26": {
                "a": [
                  "electrodes"
                ],
                "why": "The sharks attacked a pair of electrodes buried in the sand, even with no fish there.",
                "quote": "attacked a pair of electrodes buried in the sand that produced a similar field",
                "para": "\"gave off a similar field\" = \"produced a similar field\"; \"no animal present\" = \"no fish there at all\"",
                "trap": "\"Pair\" comes just before \"electrodes\", but \"buried pair\" does not say what was buried.",
                "tip": "Read the whole summary sentence with your answer in it; it should make complete sense."
              }
            }
          }
        }
      ]
    },
    {
      "title": "Do Zoos Still Have a Place?",
      "subtitle": "A writer considers whether keeping wild animals in captivity can still be justified.",
      "paragraphs": [
        {
          "text": "Few institutions provoke such divided opinions as the modern zoo. For its supporters, a good zoo is an ark: a refuge for species that are disappearing in the wild, a centre for scientific research and, for millions of city dwellers, the only chance they will ever have to see a living elephant or tiger. For its critics, it is a prison, an outdated form of entertainment that causes suffering to intelligent animals and does little for wildlife in return. Both pictures contain some truth, but neither, in my view, is adequate. The real question is not whether zoos should exist, but which animals they should keep and why."
        },
        {
          "text": "The case against zoos is strongest when it comes to animal welfare. Visitors who have watched a bear pacing the same route along the edge of its enclosure, or a big cat walking repeatedly up and down beside a fence, have witnessed what scientists call stereotypic behaviour: repetitive movements with no obvious purpose, which are widely regarded as a sign of stress or frustration. A widely cited study published in 2003 found that such behaviour was most common in carnivores that range over very large areas in the wild, such as polar bears, and that these species also suffered higher rates of infant death in captivity. Elephants present similar problems. Research on European zoos has found that the elephants kept there tended to live considerably shorter lives than those in a national park in Kenya or in timber camps in Myanmar. It is difficult to read such evidence and conclude that the animals concerned are thriving."
        },
        {
          "text": "Zoos' defenders point to conservation as their principal justification, and here they can cite genuine successes. The Arabian oryx, a desert antelope, had been hunted to extinction in the wild by the early 1970s; animals bred in captivity were returned to Oman in 1982, and the species now lives wild in several countries. Przewalski's horse, which had disappeared from the wild by the late 1960s, has been reintroduced to Mongolia from zoo populations. The California condor, a giant vulture whose total numbers fell to just 22 birds, survives today largely because the last wild individuals were captured in the 1980s and bred in captivity. Without zoos, these species would almost certainly have been lost."
        },
        {
          "text": "Yet these examples are less representative than they first appear. Only a minority of the species kept in zoos are classified as threatened, and many popular animals, such as meerkats and capybaras, are displayed mainly because visitors enjoy them. Reintroduction, moreover, is expensive, slow and frequently unsuccessful, since animals raised in captivity may lack the skills they need to find food or avoid predators, and their former habitat may no longer be safe. Critics argue that the money spent keeping large animals in cities would achieve far more if it were used to protect habitats directly. I think they are partly right. A zoo that spends millions on a new elephant house while contributing little to field conservation can hardly claim that saving species is its main purpose."
        },
        {
          "text": "Education is the other traditional justification, and here the evidence is mixed. Zoos receive hundreds of millions of visits every year, and some surveys have found modest improvements in visitors' understanding of biodiversity after a visit. However, observational studies show that many visitors spend only a minute or two at each enclosure and read few of the information signs. Some argue that wildlife documentaries, and increasingly virtual reality, can now teach people more about animals' natural behaviour than a zoo ever could. I am not entirely convinced. A film can show a tiger hunting in the forest, but it cannot reproduce the sense of scale, smell and presence that makes many children care about animals in the first place, and many of the conservationists I have met trace their careers back to a childhood visit to a zoo."
        },
        {
          "text": "What, then, should the zoo of the future look like? In my view, it should stop keeping species whose needs it cannot meet. Polar bears, elephants and other animals that naturally travel great distances should be phased out of collections that cannot provide space on an appropriate scale, and moved to larger sanctuaries where possible. In their place, zoos should concentrate on smaller species for which captivity can make a decisive difference. Amphibians are the clearest example. Since the late twentieth century, a fungal disease has spread across the world and driven dozens of frog species to extinction. The Panamanian golden frog has not been seen in the wild for well over a decade, and survives largely in breeding programmes run by zoos and aquariums. Such animals need little space and breed readily in captivity, and although they attract less public attention than large mammals, conserving them is precisely the kind of work that zoos are best equipped to do."
        },
        {
          "text": "Such a change would not be easy. Large animals attract visitors, and visitors provide the income on which most zoos depend. A zoo without elephants or big cats might, at least at first, see fewer people coming through its gates. But the alternative is worse. If zoos continue to justify themselves by conservation while devoting most of their resources to entertainment, they will lose the trust of a public that is increasingly concerned about animal welfare. Zoos still have a place, but only if they are prepared to earn it."
        }
      ],
      "sections": [
        {
          "instruction": "Choose the correct letter, A, B, C or D.",
          "group": {
            "kind": "mcq",
            "items": [
              {
                "n": 27,
                "text": "In the first paragraph, the writer suggests that the debate about zoos should focus on",
                "options": [
                  "whether zoos should be closed altogether.",
                  "which animals zoos keep and for what purpose.",
                  "how zoos can attract more city visitors.",
                  "whether zoos are better at research than at conservation."
                ],
                "answer": "B",
                "why": "The writer says the real question is not whether zoos should exist but which animals they should keep and why.",
                "quote": "The real question is not whether zoos should exist, but which animals they should keep and why.",
                "para": "\"for what purpose\" = \"why\"; \"should focus on\" = \"The real question is\"",
                "trap": "A is the question the writer rejects with \"not whether zoos should exist\".",
                "tip": "In \"not X but Y\" sentences, the writer's real point is Y; X is the idea being set aside."
              },
              {
                "n": 28,
                "text": "What does the writer say about the study published in 2003?",
                "options": [
                  "It was carried out only in European zoos.",
                  "It linked repetitive behaviour to the size of an animal's natural range.",
                  "It found that polar bears suffered more than elephants in captivity.",
                  "It showed that stereotypic behaviour is not caused by stress."
                ],
                "answer": "B",
                "why": "The study found stereotypic behaviour was most common in carnivores that range over very large areas in the wild.",
                "quote": "such behaviour was most common in carnivores that range over very large areas in the wild",
                "para": "\"repetitive behaviour\" = \"such behaviour\" (stereotypic behaviour); \"the size of an animal's natural range\" = \"range over very large areas in the wild\"",
                "trap": "European zoos (A) and elephants (C) belong to different research described after the 2003 study.",
                "tip": "When a paragraph reports two studies, mark where each one starts so that you do not mix their findings."
              },
              {
                "n": 29,
                "text": "The writer mentions the Arabian oryx, Przewalski's horse and the California condor in order to",
                "options": [
                  "show that zoos have achieved real conservation successes.",
                  "argue that all endangered animals should be bred in captivity.",
                  "show that reintroduction is usually successful.",
                  "compare the problems of desert and mountain species."
                ],
                "answer": "A",
                "why": "These three species are examples of the genuine successes that zoos' defenders can point to.",
                "quote": "here they can cite genuine successes",
                "para": "\"real conservation successes\" = \"genuine successes\" in conservation",
                "trap": "C is wrong: in the next paragraph the writer says reintroduction is \"frequently unsuccessful\".",
                "tip": "For \"in order to\" questions, read the sentence before the examples; it usually states their purpose."
              }
            ]
          }
        },
        {
          "instruction": "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          "group": {
            "kind": "ynng",
            "items": [
              {
                "n": 30,
                "text": "Most of the species kept in zoos are threatened in the wild.",
                "answer": "NO",
                "why": "The writer says that only a minority of zoo species are classified as threatened.",
                "quote": "Only a minority of the species kept in zoos are classified as threatened",
                "para": "\"Most\" contradicts \"Only a minority\"",
                "trap": "The success stories of the oryx, horse and condor may give the impression that most zoo animals are endangered.",
                "tip": "Quantity words (most, a minority, few, all) are a common reason for a NO answer."
              },
              {
                "n": 31,
                "text": "A zoo that builds costly facilities for large animals but does little field conservation exaggerates its commitment to saving species.",
                "answer": "YES",
                "why": "The writer says such a zoo can hardly claim that saving species is its main purpose.",
                "quote": "A zoo that spends millions on a new elephant house while contributing little to field conservation can hardly claim that saving species is its main purpose.",
                "para": "\"exaggerates its commitment\" = \"can hardly claim that saving species is its main purpose\"",
                "trap": "\"I think they are partly right\" sounds uncertain, but the next sentence states the writer's view clearly.",
                "tip": "\"Can hardly claim\" means the claim is not believable, so it expresses a firm opinion."
              },
              {
                "n": 32,
                "text": "Wildlife documentaries can completely replace the experience of seeing animals in a zoo.",
                "answer": "NO",
                "why": "The writer is not convinced, saying a film cannot reproduce the sense of scale, smell and presence.",
                "quote": "it cannot reproduce the sense of scale, smell and presence",
                "para": "\"completely replace the experience\" contradicts \"cannot reproduce the sense of scale, smell and presence\"",
                "trap": "The view that films teach more is given, but it belongs to \"Some\" people, not to the writer.",
                "tip": "Separate other people's opinions (\"Some argue\") from the writer's reply (\"I am not entirely convinced\")."
              },
              {
                "n": 33,
                "text": "Elephants and polar bears should be moved to larger sanctuaries when this can be done.",
                "answer": "YES",
                "why": "The writer says such animals should be phased out of unsuitable zoos and moved to larger sanctuaries where possible.",
                "quote": "moved to larger sanctuaries where possible",
                "para": "\"when this can be done\" = \"where possible\"",
                "trap": "The writer does not want all zoos closed, but does want these particular animals moved.",
                "tip": "\"In my view\" at the start of a paragraph tells you that the sentences after it are the writer's own claims."
              },
              {
                "n": 34,
                "text": "The fungal disease affecting amphibians was first spread by animals kept in zoos.",
                "answer": "NOT GIVEN",
                "why": "The writer says a fungal disease has spread across the world but does not say where it came from.",
                "para": "The spread of the disease is described; its origin is not.",
                "trap": "Zoos are mentioned in the same paragraph as the disease, but only as places that now protect frogs.",
                "tip": "Two things in the same paragraph are not necessarily connected; look for a linking word such as \"caused by\"."
              },
              {
                "n": 35,
                "text": "Zoos should reduce their entrance fees so that more families can visit.",
                "answer": "NOT GIVEN",
                "why": "The writer mentions income from visitors but says nothing about the price of tickets.",
                "para": "Visitor numbers and income are discussed; entrance fees are not.",
                "trap": "The last paragraph is about money and visitors, so a statement about fees seems to belong there.",
                "tip": "A topic that is close to the passage (income) is not the same as the exact idea in the statement (fees)."
              }
            ]
          }
        },
        {
          "instruction": "Choose TWO letters, A–E.",
          "group": {
            "kind": "multi",
            "ns": [
              36,
              37
            ],
            "text": "Which TWO reasons does the writer give for zoos to concentrate on amphibians?",
            "options": [
              "They need little space.",
              "They are popular with visitors.",
              "They reproduce easily in captivity.",
              "They are cheap to feed.",
              "They can easily be returned to the wild."
            ],
            "answer": [
              "A",
              "C"
            ],
            "why": "The writer says amphibians need little space and breed readily in captivity.",
            "quote": "Such animals need little space and breed readily in captivity",
            "para": "A = \"need little space\"; C \"reproduce easily\" = \"breed readily\"",
            "trap": "B is the opposite: they attract less public attention. Feeding costs (D) and release to the wild (E) are not mentioned.",
            "tip": "In choose TWO questions, check each option against the text; one wrong option often says the opposite of the passage."
          }
        },
        {
          "instruction": "Complete each sentence with the correct ending, A–F, below.",
          "group": {
            "kind": "match",
            "prompt": "Endings",
            "options": [
              {
                "key": "A",
                "text": "would achieve more if it were used to protect habitats."
              },
              {
                "key": "B",
                "text": "spend only a very short time looking at each animal."
              },
              {
                "key": "C",
                "text": "may lose the confidence of the public."
              },
              {
                "key": "D",
                "text": "may see fewer visitors at first."
              },
              {
                "key": "E",
                "text": "are displayed mainly because visitors like them."
              },
              {
                "key": "F",
                "text": "may lack the skills they need to survive."
              }
            ],
            "items": [
              {
                "n": 38,
                "text": "According to critics, the money spent keeping large animals in cities",
                "answer": "A",
                "why": "Critics argue that this money would achieve far more if it were used to protect habitats directly.",
                "quote": "the money spent keeping large animals in cities would achieve far more if it were used to protect habitats directly",
                "para": "\"would achieve more\" = \"would achieve far more\"",
                "trap": "E is about popular animals such as meerkats, not about the money spent on large animals.",
                "tip": "Find the subject of the sentence (the money) in the passage, then read on to its verb."
              },
              {
                "n": 39,
                "text": "Many zoo visitors may learn little because they",
                "answer": "B",
                "why": "Observational studies show many visitors spend only a minute or two at each enclosure.",
                "quote": "many visitors spend only a minute or two at each enclosure",
                "para": "\"a very short time\" = \"only a minute or two\"; \"each animal\" = \"each enclosure\"",
                "trap": "F also describes something missing, but it is about captive animals released into the wild, not visitors.",
                "tip": "Read each possible ending with the sentence start and check it describes the same people, here visitors rather than animals."
              },
              {
                "n": 40,
                "text": "Zoos that claim to work for conservation but spend most of their resources on entertainment",
                "answer": "C",
                "why": "The writer warns that such zoos will lose the trust of the public.",
                "quote": "they will lose the trust of a public that is increasingly concerned about animal welfare",
                "para": "\"lose the confidence of the public\" = \"lose the trust of a public\"",
                "trap": "D also describes a loss, but fewer visitors is the risk for a zoo without elephants, not for a zoo that puts entertainment first.",
                "tip": "Two endings may both describe a loss; match the exact group of zoos each one refers to."
              }
            ]
          }
        }
      ]
    }
  ]
};
