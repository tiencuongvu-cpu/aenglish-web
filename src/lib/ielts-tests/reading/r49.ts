import type { ReadingTest } from "../types";

/** Academic Reading Test 49. Original passages written for Aenglish. */
export const R49: ReadingTest = {
  "id": "reading-49",
  "skill": "reading",
  "title": "Academic Reading Test 49",
  "topics": [
    "The rise and fall of the electric telegraph",
    "How large volcanic eruptions affect the climate",
    "Should advertising to children be banned?"
  ],
  "level": "Band 6–7",
  "passages": [
    {
      "title": "The Rise and Fall of the Electric Telegraph",
      "subtitle": "How a network of wires changed the speed of news, and why it disappeared.",
      "paragraphs": [
        {
          "label": "A",
          "text": "For most of human history, a message could travel no faster than the person or animal carrying it. In the 1790s, France built the most ambitious system of its time: a chain of towers on hilltops, each fitted with large wooden arms that could be set in different positions to stand for letters or words. This optical telegraph, designed by the engineer Claude Chappe, could carry a short message across France in a fraction of the time a rider would need. However, it was expensive to staff, since the towers had to be within sight of one another, and it was useless at night or whenever fog or rain hid the next tower from view."
        },
        {
          "label": "B",
          "text": "Electricity travels along a wire almost instantly, and many inventors tried to turn this into a means of communication. The first commercial system in Britain was patented in 1837 by William Cooke and Charles Wheatstone. In their design, electric currents moved magnetic needles on a board so that they pointed to letters of the alphabet. The partners' first customers were not members of the public but railway companies, which needed a way to warn stations that a train was coming, and in 1839 a line was opened beside the Great Western Railway west of London. For several years, few people outside the railways paid it much attention. That changed in 1845, when a man suspected of murder boarded a train at Slough. A description of him was sent ahead by telegraph, police were waiting when the train reached London, and he was followed and arrested. Newspapers reported the story widely, and the telegraph suddenly became famous."
        },
        {
          "label": "C",
          "text": "In the United States, Samuel Morse developed a simpler system that needed only a single wire. Its messages were sent in a code of short and long pulses, the dots and dashes that still bear his name, which an operator tapped out on a key. After the government agreed to pay for a test line between Washington and Baltimore, Morse sent the first official message along it in May 1844. At first the receiving machine recorded the pulses as marks on a moving strip of paper, but operators soon discovered that they could understand messages simply by listening to the clicks of the machine, and this proved quicker than reading the tape. Telegraph lines then spread across the country at remarkable speed. In October 1861, a line linking the east and west coasts was completed. Within days, the Pony Express, a mail service that had carried letters across the continent by relays of riders, closed down after only about eighteen months in operation."
        },
        {
          "label": "D",
          "text": "Crossing the sea was a far greater challenge. In 1851, a working cable was laid across the English Channel, and engineers began to plan a link across the Atlantic. The first transatlantic cable was completed in 1858 amid celebrations on both sides of the ocean, but its signals were extremely weak. A greeting from Queen Victoria to the American president took around sixteen hours to transmit, and when one engineer tried to push messages through faster by greatly increasing the voltage, the cable's insulation was damaged. It fell silent after about three weeks. A lasting connection was not achieved until 1866, when the Great Eastern, the largest ship of the age, laid a new and much better cable. News that had once taken ten days to cross the Atlantic by steamship could now arrive in minutes."
        },
        {
          "label": "E",
          "text": "The effects reached far beyond the speed of private messages. Traders could compare prices in London and New York on the same day, and markets in different countries began to move together. The new science of weather forecasting also depended on the telegraph, because observations from many stations could be collected quickly enough to show a storm approaching. The telegraph also changed how people measured time. Towns had traditionally set their clocks by the local position of the sun. Once railway timetables and telegraph signals linked these places, a single standard time became a practical necessity, and observatories began to send exact time signals along the wires."
        },
        {
          "label": "F",
          "text": "Sending a telegram was not cheap, because companies charged for every word. Customers therefore learned to write in a compressed style, leaving out small words such as 'the' and 'and', and businesses bought commercial code books in which a single invented word stood for a whole sentence, such as an instruction to buy goods at a certain price. Telegrams were usually delivered by messenger boys, and for ordinary families their arrival often meant important or urgent news: a birth, a death or a sudden change of plans."
        },
        {
          "label": "G",
          "text": "The decline of the telegraph began with the invention that eventually replaced it. When the telephone was patented in 1876, some in the telegraph business reportedly dismissed it as a toy. Over the following century, telephone networks, then telex machines, fax and finally email took over most of the telegraph's work. Telegrams survived mainly for formal occasions such as weddings, or for messages that needed a written record. Western Union, once the largest telegraph company in the world, ended its telegram service in 2006, and India's national service, which had run for more than 160 years, closed in 2013. Yet the basic idea of the telegraph, that information could travel independently of any person or vehicle, lies behind every network we use today."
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
                "text": "The French optical telegraph could be used in any weather.",
                "answer": "FALSE",
                "why": "The optical telegraph was useless whenever fog or rain hid the next tower, so it could not be used in all weather.",
                "quote": "it was useless at night or whenever fog or rain hid the next tower from view",
                "para": "\"could be used in any weather\" contradicts \"useless ... whenever fog or rain hid the next tower\"",
                "trap": "The paragraph praises its speed (\"a fraction of the time a rider would need\"), which may make the system sound reliable.",
                "tip": "Statements with \"any\", \"all\" or \"always\" are often FALSE; look for an exception in the passage."
              },
              {
                "n": 2,
                "text": "Cooke and Wheatstone received money from the British government to develop their system.",
                "answer": "NOT GIVEN",
                "why": "The passage says Cooke and Wheatstone patented their system and sold it to railway companies, but it never says who paid for its development.",
                "para": "Nothing in paragraph B mentions government money for Cooke and Wheatstone.",
                "trap": "In paragraph C the American government paid for Morse's test line; do not carry this fact over to the British inventors.",
                "tip": "Check that a fact belongs to the right person; a detail about one inventor does not apply to another."
              },
              {
                "n": 3,
                "text": "A criminal case in 1845 made the telegraph well known to the public.",
                "answer": "TRUE",
                "why": "Before 1845 few people outside the railways noticed the telegraph; after a murder suspect was caught with its help, newspapers spread the story and it became famous.",
                "quote": "Newspapers reported the story widely, and the telegraph suddenly became famous.",
                "para": "\"made the telegraph well known to the public\" = \"the telegraph suddenly became famous\"; \"criminal case\" = \"a man suspected of murder\"",
                "trap": "\"suspected of murder\" may make you doubt the word \"criminal\", but the statement is about the case, not about whether he was guilty.",
                "tip": "\"Well known\" is a common paraphrase of \"famous\"; match the meaning, not the exact word."
              },
              {
                "n": 4,
                "text": "Morse's operators found that listening to the machine was faster than reading its paper record.",
                "answer": "TRUE",
                "why": "Operators discovered they could understand messages by listening to the clicks, and this was quicker than reading the paper tape.",
                "quote": "this proved quicker than reading the tape",
                "para": "\"faster\" = \"quicker\"; \"paper record\" = \"marks on a moving strip of paper\" / \"the tape\"",
                "trap": "The paper tape is described first, so you may think it remained the main method.",
                "tip": "Comparatives in a statement (faster, cheaper) must match the same comparison in the passage, in the same direction."
              },
              {
                "n": 5,
                "text": "The Pony Express continued for several years after the coast-to-coast telegraph line opened.",
                "answer": "FALSE",
                "why": "The Pony Express closed within days of the east–west line being completed in October 1861.",
                "quote": "Within days, the Pony Express, a mail service that had carried letters across the continent by relays of riders, closed down",
                "para": "\"several years after\" contradicts \"Within days\"; \"coast-to-coast\" = \"linking the east and west coasts\"",
                "trap": "\"about eighteen months\" is how long the Pony Express operated in total, not how long it lasted after the line opened.",
                "tip": "When a statement gives a length of time, check which event the time in the passage is counted from."
              },
              {
                "n": 6,
                "text": "The 1858 transatlantic cable stopped working in less than a month.",
                "answer": "TRUE",
                "why": "The 1858 cable fell silent after about three weeks, which is less than a month.",
                "quote": "It fell silent after about three weeks.",
                "para": "\"stopped working\" = \"fell silent\"; \"less than a month\" = \"about three weeks\"",
                "trap": "\"sixteen hours\" is how long one message took, not how long the cable worked.",
                "tip": "Convert times when you compare them: three weeks is less than a month, so the statement agrees."
              },
              {
                "n": 7,
                "text": "Commercial code books were published by the telegraph companies.",
                "answer": "NOT GIVEN",
                "why": "The passage says businesses bought commercial code books, but it does not say who produced or published them.",
                "para": "Only the buyers (\"businesses bought\") are mentioned; the publisher is never named.",
                "trap": "Telegraph companies appear in the same paragraph (\"companies charged for every word\"), so it is easy to link them to the code books.",
                "tip": "If the passage tells you who used something but not who made it, a statement about the maker is NOT GIVEN."
              }
            ]
          }
        },
        {
          "instruction": "Complete the notes below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "NO MORE THAN TWO WORDS",
            "title": "The telegraph's wider impact",
            "lines": [
              "## Crossing the Atlantic",
              "- 1866: a lasting cable was laid by the {8}",
              "## Effects on daily life",
              "- traders could compare prices in London and New York on the {9}",
              "- weather forecasters collected {10} from many stations quickly",
              "- before the telegraph, towns set clocks by the local position of the {11}",
              "## Writing telegrams",
              "- customers paid for every {12}",
              "- in code books, one invented word stood for a whole {13}"
            ],
            "answers": {
              "8": {
                "a": [
                  "Great Eastern"
                ],
                "why": "The lasting Atlantic cable of 1866 was laid by the Great Eastern, the largest ship of the age.",
                "quote": "when the Great Eastern, the largest ship of the age, laid a new and much better cable",
                "para": "\"a lasting cable\" = \"A lasting connection\"; \"was laid by\" = \"laid a new and much better cable\"",
                "trap": "\"steamship\" also appears in the paragraph, but it carried news before the cable, and it is not a name.",
                "tip": "When notes ask \"by the ...\", look for a name; two-word names count as two words."
              },
              "9": {
                "a": [
                  "same day"
                ],
                "why": "The telegraph let traders compare prices in London and New York on the same day.",
                "quote": "Traders could compare prices in London and New York on the same day",
                "para": "\"on the\" before the gap is the same in the passage, so the gap is \"same day\"",
                "trap": "\"in minutes\" (paragraph D) is about news crossing the Atlantic, not about traders comparing prices.",
                "tip": "Use the words around the gap (\"traders\", \"prices\") to find the exact sentence before copying."
              },
              "10": {
                "a": [
                  "observations"
                ],
                "why": "Weather forecasting depended on observations from many stations being collected quickly.",
                "quote": "observations from many stations could be collected quickly enough to show a storm approaching",
                "para": "\"collected ... from many stations quickly\" = \"from many stations could be collected quickly enough\"",
                "trap": "\"storm\" is in the same sentence, but forecasters collected observations in order to see a storm coming.",
                "tip": "Check that the noun you choose is the thing that is collected, not the result of collecting it."
              },
              "11": {
                "a": [
                  "sun"
                ],
                "why": "Towns had traditionally set their clocks by the local position of the sun.",
                "quote": "Towns had traditionally set their clocks by the local position of the sun",
                "para": "\"before the telegraph\" = \"traditionally\"; the rest of the phrase is the same as in the passage",
                "trap": "\"standard time\" came later, after the telegraph; it is what replaced the old method.",
                "tip": "Words like \"traditionally\" or \"once\" signal the old situation; time words in notes help you choose the right one."
              },
              "12": {
                "a": [
                  "word"
                ],
                "why": "Telegrams were expensive because the companies charged for every word.",
                "quote": "companies charged for every word",
                "para": "\"customers paid for every\" = \"companies charged for every\"",
                "trap": "\"words\" in the plural does not fit after \"every\"; \"telegram\" is what was sent, not how it was charged.",
                "tip": "After \"every\" or \"each\", the gap needs a singular noun."
              },
              "13": {
                "a": [
                  "sentence"
                ],
                "why": "In commercial code books, a single invented word stood for a whole sentence.",
                "quote": "a single invented word stood for a whole sentence",
                "para": "\"one invented word\" = \"a single invented word\"; the phrase \"stood for a whole\" is the same",
                "trap": "\"instruction\" is an example of such a sentence, not the word that follows \"a whole\".",
                "tip": "When an example follows a gap word (\"such as ...\"), the gap is usually the general word, not the example."
              }
            }
          }
        }
      ]
    },
    {
      "title": "Volcanoes and the Climate",
      "subtitle": "Why a single eruption can cool the whole planet, and why the effect does not last.",
      "paragraphs": [
        {
          "label": "A",
          "text": "In June 1783, a long crack opened in the ground in southern Iceland. For the next eight months, the Laki fissure poured out lava and enormous quantities of gas. A strange haze spread across much of Europe that summer: the sun looked red at midday, and crops failed. In Iceland itself the consequences were catastrophic. Poisonous gases damaged the grass, much of the island's livestock died, and roughly a fifth of the population was lost in the famine that followed. The winter of 1783–84 was one of the harshest on record in Europe and North America. Benjamin Franklin was among the first to suggest that the 'dry fog' and the severe cold might both be connected with a volcanic eruption."
        },
        {
          "label": "B",
          "text": "The main cause of such cooling is not, as many people assume, the clouds of ash. Ash particles are relatively heavy and fall back to the ground within days or weeks, so although they can darken the sky and are a serious danger to aircraft, they rarely have a lasting influence on temperature. The more important ingredient is a gas, sulphur dioxide. If an eruption is powerful enough to carry this gas into the stratosphere, the calm, dry layer of the atmosphere that begins roughly 10 to 15 kilometres above the ground, the gas reacts with water vapour over a period of weeks to form tiny droplets of sulphuric acid. These droplets are very effective at reflecting sunlight back into space, and because there is no rain in the stratosphere to wash them out, they can remain there for between one and three years, slightly cooling the surface below."
        },
        {
          "label": "C",
          "text": "The height a plume reaches is therefore crucial. When sulphur stays in the lower atmosphere, rain removes it within a week or two. Location matters too. Winds in the stratosphere carry material from eruptions in the tropics into both hemispheres, so a large tropical eruption can cool the whole planet, while one at high latitudes mostly affects the hemisphere in which it occurs. The size of the explosion is a poor guide on its own. A violent eruption that releases little sulphur may hardly alter the climate, whereas a less explosive one that is rich in sulphur can have a significant impact. Laki, for example, was not a dramatic explosion, and much of its gas stayed relatively low, so its effects were concentrated in the northern hemisphere."
        },
        {
          "label": "D",
          "text": "The eruption of Mount Pinatubo in the Philippines in June 1991 gave researchers their best opportunity to measure these effects directly. The volcano injected around 15 million tonnes of sulphur dioxide into the stratosphere, and satellites watched the resulting cloud of droplets spread around the Earth within about three weeks. Over the following year, average temperatures at the Earth's surface fell by about half a degree Celsius. What made the event especially valuable for science was that climate researchers had published a forecast of the cooling within months of the eruption, using computer models of the atmosphere. When the temperatures were later measured, they matched the forecast closely, which increased confidence in the models used to project future climate."
        },
        {
          "label": "E",
          "text": "However, the effects of a large eruption are neither simple nor evenly spread. The droplets absorb some heat as well as reflecting sunlight, warming the stratosphere even as the surface cools, and this can alter wind patterns. As a result, northern Europe and Siberia sometimes experience an unusually mild winter immediately after a major tropical eruption, while the global average falls. Rainfall is affected as well. Because land cools more than the ocean, the difference in temperature that drives the monsoons is reduced, and several studies have linked large eruptions to weaker monsoons and drought in parts of Africa and Asia. The droplets also provide surfaces on which chemical reactions destroy ozone, and the protective ozone layer was measurably thinner for a year or two after Pinatubo."
        },
        {
          "label": "F",
          "text": "Despite their power, eruptions cannot explain the long-term warming of recent decades. Volcanoes do release carbon dioxide, but all the world's volcanoes together emit less than one per cent of the amount produced each year by human activity. The cooling they cause is also temporary: once the droplets have fallen out of the stratosphere, temperatures usually return to normal within a few years. Only a series of large eruptions close together can cause a longer cold spell, as appears to have happened in the sixth century. There are also unusual cases. When the underwater volcano Hunga Tonga erupted in the Pacific in 2022, it sent a vast amount of water vapour into the stratosphere. Because water vapour traps heat, scientists initially expected this eruption to have a slight warming effect rather than a cooling one, and its overall influence is still being studied."
        },
        {
          "label": "G",
          "text": "The cooling effect of eruptions such as Pinatubo has led some scientists to propose a deliberate imitation: aircraft could release sulphur particles into the stratosphere to reflect a small fraction of sunlight and slow global warming. Supporters argue that the method could be relatively cheap and fast-acting. Critics point out that the history of real eruptions is itself a warning. The same particles that cool the planet also weaken monsoons and damage the ozone layer, and if the spraying ever stopped suddenly, the warming it had been hiding would return within a few years. For now, most researchers regard the idea as a subject for careful study rather than a solution ready to be used."
        }
      ],
      "sections": [
        {
          "instruction": "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings below.",
          "group": {
            "kind": "headings",
            "options": [
              {
                "key": "i",
                "text": "A deadly eruption and an early explanation"
              },
              {
                "key": "ii",
                "text": "Gas, not dust, is what matters"
              },
              {
                "key": "iii",
                "text": "Why height and position count"
              },
              {
                "key": "iv",
                "text": "A prediction proved correct"
              },
              {
                "key": "v",
                "text": "More than a simple cooling"
              },
              {
                "key": "vi",
                "text": "Short-lived effects and an unusual exception"
              },
              {
                "key": "vii",
                "text": "Copying volcanoes on purpose"
              },
              {
                "key": "viii",
                "text": "Watching eruptions from space"
              },
              {
                "key": "ix",
                "text": "The threat to air travel"
              },
              {
                "key": "x",
                "text": "The main cause of today's warming"
              }
            ],
            "items": [
              {
                "n": 14,
                "text": "Paragraph A",
                "answer": "i",
                "why": "Paragraph A describes the deadly Laki eruption and ends with Franklin's early suggestion that the haze and cold were linked to a volcano.",
                "quote": "was among the first to suggest that the 'dry fog' and the severe cold might both be connected with a volcanic eruption",
                "para": "\"A deadly eruption\" = famine in which \"roughly a fifth of the population was lost\"; \"an early explanation\" = \"among the first to suggest\"",
                "trap": "The haze and red sun are vivid details, but they support the story of the eruption and Franklin's idea.",
                "tip": "A heading may combine a story and its outcome; check that the paragraph has both parts."
              },
              {
                "n": 15,
                "text": "Paragraph B",
                "answer": "ii",
                "why": "Paragraph B explains that ash falls out quickly and that sulphur dioxide gas is the real cause of cooling.",
                "quote": "The more important ingredient is a gas, sulphur dioxide.",
                "para": "\"Gas, not dust, is what matters\" = ash has no \"lasting influence\"; \"The more important ingredient is a gas\"",
                "trap": "Aircraft are mentioned, but only in a short \"although\" clause, so heading ix covers too little.",
                "tip": "A detail inside an \"although\" clause is usually a side point, not the main idea."
              },
              {
                "n": 16,
                "text": "Paragraph C",
                "answer": "iii",
                "why": "Paragraph C shows that the height of the plume and the latitude of the volcano decide how far its effects spread.",
                "quote": "The height a plume reaches is therefore crucial.",
                "para": "\"height\" = \"The height a plume reaches\"; \"position\" = \"Location matters too\"",
                "trap": "Laki appears again, but only as an example of the paragraph's point about height.",
                "tip": "When a paragraph repeats an earlier example, ask what new point the example now supports."
              },
              {
                "n": 17,
                "text": "Paragraph D",
                "answer": "iv",
                "why": "Paragraph D says researchers forecast the cooling after Pinatubo and the measured temperatures matched the forecast closely.",
                "quote": "they matched the forecast closely",
                "para": "\"A prediction proved correct\" = \"a forecast\" that the measured temperatures \"matched ... closely\"",
                "trap": "Satellites tracked the cloud, but that is one detail, so heading viii does not cover the paragraph's main point.",
                "tip": "Look for the sentence that says why the event mattered (\"What made the event especially valuable\")."
              },
              {
                "n": 18,
                "text": "Paragraph E",
                "answer": "v",
                "why": "Paragraph E describes effects other than cooling: milder winters in some places, weaker monsoons and ozone loss.",
                "quote": "the effects of a large eruption are neither simple nor evenly spread",
                "para": "\"More than a simple cooling\" = \"neither simple nor evenly spread\"",
                "trap": "Pinatubo is mentioned at the end, but the paragraph is not about measuring that eruption.",
                "tip": "A paragraph that opens with \"However\" often turns to a new main idea; read that first sentence closely."
              },
              {
                "n": 19,
                "text": "Paragraph F",
                "answer": "vi",
                "why": "Paragraph F explains that volcanic cooling is temporary and describes Hunga Tonga, which may have warmed rather than cooled.",
                "quote": "The cooling they cause is also temporary",
                "para": "\"Short-lived effects\" = \"temporary\"; \"an unusual exception\" = \"There are also unusual cases\"",
                "trap": "Heading x reverses the first sentence: eruptions \"cannot explain the long-term warming of recent decades\".",
                "tip": "Watch for headings that say the opposite of the paragraph; negatives like \"cannot\" decide the meaning."
              },
              {
                "n": 20,
                "text": "Paragraph G",
                "answer": "vii",
                "why": "Paragraph G discusses a proposal to spray sulphur particles into the stratosphere deliberately, imitating eruptions.",
                "quote": "has led some scientists to propose a deliberate imitation",
                "para": "\"Copying volcanoes on purpose\" = \"a deliberate imitation\" of eruptions",
                "trap": "Monsoons and ozone are mentioned again, but as the critics' warnings about the proposal.",
                "tip": "\"Deliberate\" and \"on purpose\" are a common paraphrase pair in headings."
              }
            ]
          }
        },
        {
          "instruction": "Choose TWO letters, A–E.",
          "group": {
            "kind": "multi",
            "ns": [
              21,
              22
            ],
            "text": "Which TWO of the following statements about the eruption of Mount Pinatubo are made in the passage?",
            "options": [
              "It released more sulphur dioxide than any other eruption of the twentieth century.",
              "Its cloud of droplets spread around the world within a few weeks.",
              "It caused the ozone layer to disappear for several years.",
              "It lowered average surface temperatures by roughly half a degree.",
              "It was followed by an unusually cold winter in northern Europe."
            ],
            "answer": [
              "B",
              "D"
            ],
            "why": "Satellites watched Pinatubo's cloud spread around the Earth in about three weeks, and surface temperatures then fell by about half a degree Celsius.",
            "quote": "satellites watched the resulting cloud of droplets spread around the Earth within about three weeks. Over the following year, average temperatures at the Earth's surface fell by about half a degree Celsius",
            "para": "\"within a few weeks\" = \"within about three weeks\"; \"roughly half a degree\" = \"about half a degree Celsius\"",
            "trap": "C exaggerates: the ozone layer was \"thinner for a year or two\", not gone. E reverses paragraph E, which mentions mild winters. A is never compared.",
            "tip": "In choose TWO, check each option's strength: \"disappear\" is much stronger than \"thinner\"."
          }
        },
        {
          "instruction": "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD ONLY",
            "title": "How eruptions cool the Earth",
            "lines": [
              "Ash from an eruption soon falls to the ground, so the main cause of cooling is sulphur dioxide. When this gas is carried up into the {23}, it forms tiny droplets of acid. These droplets reflect {24} away from the Earth and, since there is no {25} at that height to remove them, they may last for up to three years. Eruptions in the {26} can cool the whole planet, because winds in the stratosphere spread the droplets into both hemispheres."
            ],
            "answers": {
              "23": {
                "a": [
                  "stratosphere"
                ],
                "why": "The gas must be carried into the stratosphere, where it reacts with water vapour to form droplets.",
                "quote": "carry this gas into the stratosphere",
                "para": "\"carried up into the\" = \"carry this gas into the\"",
                "trap": "\"atmosphere\" is too general: the passage says sulphur in the lower atmosphere is soon washed out.",
                "tip": "Choose the precise term the passage uses, not a more general word with a similar meaning."
              },
              "24": {
                "a": [
                  "sunlight"
                ],
                "why": "The droplets are very effective at reflecting sunlight back into space.",
                "quote": "These droplets are very effective at reflecting sunlight back into space",
                "para": "\"reflect ... away from the Earth\" = \"reflecting ... back into space\"",
                "trap": "\"heat\" is wrong: paragraph E says the droplets absorb some heat, they do not reflect it.",
                "tip": "Check the verb in the summary: what is reflected and what is absorbed are different things."
              },
              "25": {
                "a": [
                  "rain"
                ],
                "why": "There is no rain in the stratosphere to wash the droplets out, so they last one to three years.",
                "quote": "because there is no rain in the stratosphere to wash them out",
                "para": "\"since there is no ... at that height to remove them\" = \"because there is no rain in the stratosphere to wash them out\"",
                "trap": "\"water\" is not in this phrase; the gas reacts with water vapour, which is a different point.",
                "tip": "Linking words such as \"since\" and \"because\" often mark the same reason in the summary and the passage."
              },
              "26": {
                "a": [
                  "tropics"
                ],
                "why": "Stratospheric winds carry material from eruptions in the tropics into both hemispheres.",
                "quote": "carry material from eruptions in the tropics into both hemispheres",
                "para": "\"Eruptions in the ... can cool the whole planet\" = \"a large tropical eruption can cool the whole planet\"; winds carry material \"from eruptions in the tropics\"",
                "trap": "\"high latitudes\" is the opposite case: those eruptions mostly affect one hemisphere.",
                "tip": "After \"in the\", you need a noun; the adjective \"tropical\" would not fit the gap."
              }
            }
          }
        }
      ]
    },
    {
      "title": "Should Advertising to Children Be Banned?",
      "subtitle": "A writer weighs the evidence for and against one of the toughest rules in consumer law.",
      "paragraphs": [
        {
          "label": "A",
          "text": "Children today are surrounded by advertising. It appears not only between television programmes but on the websites, games and video channels where they spend much of their free time, and companies spend large sums trying to win the loyalty of customers who may stay with a brand for life. A small number of places have chosen to restrict this sharply. Quebec has prohibited commercial advertising aimed at children under thirteen since 1980, and Sweden banned television advertising directed at children under twelve in 1991. Most countries, by contrast, rely largely on voluntary codes drawn up by the advertising industry itself. The question, as I see it, is not whether advertising influences children; it plainly does, or companies would not pay for it. The question is whether a ban is the right response."
        },
        {
          "label": "B",
          "text": "The strongest case for restriction rests on what we know about how children's understanding develops. Studies over several decades have found that until the age of about four or five, many children cannot reliably tell an advertisement apart from the programme around it. Even when they can, most do not grasp until around seven or eight that the purpose of an advertisement is to persuade them rather than simply to tell them about a product. An adult who watches a commercial knows that someone is trying to sell something and can treat the message with suspicion. A young child has no such defence. If a person cannot recognise persuasion for what it is, I find it hard to see how persuading them can be considered fair."
        },
        {
          "label": "C",
          "text": "Opponents of a ban raise two main objections. The first is financial: advertising pays for much children's television, and broadcasters warn that without it they would make fewer and cheaper programmes. The second is a matter of principle. It is parents, they say, not governments, who should decide what their children see and what they may buy, and a child who demands a toy after seeing it advertised is a problem for the family to manage. The funding argument deserves to be taken seriously, but I believe it is overstated; public broadcasters and subscription services have long produced high-quality programmes for children without relying on commercials. The argument from parental responsibility is weaker still. No parent, however careful, can watch over every screen a child looks at, and it seems unreasonable to expect families to defend themselves alone against industries with vast budgets."
        },
        {
          "label": "D",
          "text": "What does the evidence from existing bans show? The picture is mixed, but more encouraging than critics suggest. Research in Quebec found that French-speaking families, who mostly watched local channels covered by the law, bought noticeably less fast food than similar families who were more exposed to advertising from outside the province. Sweden's experience has been less straightforward, because for years Swedish children could watch commercials on satellite channels broadcast from other countries, which the national law could not reach. To my mind, the lesson is not that bans fail but that they must be designed for a world in which media cross borders freely."
        },
        {
          "label": "E",
          "text": "That world has changed the nature of advertising itself. Much of what children now see does not look like an advertisement at all: a popular video presenter opens a parcel of toys sent by a manufacturer, a free game is designed around a brand of breakfast cereal, or a character in an app encourages players to spend money on extra lives. Many of these messages are directed at individual children using information collected about their behaviour online. Rules written for the television era, which focused on commercial breaks and broadcast times, mean little when the advertisement is the content. I am therefore sceptical that an outright ban on all advertising seen by children could ever be enforced online, where an age check can be passed by any child willing to type a false date of birth. More practical would be to forbid the use of children's personal data for targeting, to require that paid promotion is clearly labelled, and to outlaw design features that pressure young players into buying."
        },
        {
          "label": "F",
          "text": "Some argue that the real solution is education: teach children to recognise advertising, and they will be able to resist it. I support media literacy lessons, which help children to think critically about many kinds of messages, but I do not accept that they can replace regulation. Experiments have shown that children who correctly identify a message as an advertisement are often still influenced by it, and their preferences shift towards the product regardless. Knowledge, in other words, does not provide protection. This should not surprise us: adults know perfectly well what advertising is for, yet it continues to shape what they buy."
        },
        {
          "label": "G",
          "text": "Where, then, should the line be drawn? In my view, advertising designed specifically to appeal to children under about eight should be prohibited, since they are least able to understand it, and the promotion of unhealthy food should face strict limits for everyone under sixteen. I would not, however, ban advertising to teenagers altogether. Learning to weigh up commercial messages is part of growing up, and older children need to practise this skill before they become adults with money of their own. A sensible policy, then, combines firm limits for the youngest with rules on data and design that protect every child, and it does not leave parents to carry the burden on their own."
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
                "text": "In paragraph A, the writer says that the main issue to decide is",
                "options": [
                  "whether advertising has any effect on children.",
                  "whether voluntary codes work better than laws.",
                  "whether a ban is the correct way to respond.",
                  "how much companies spend on advertising to children."
                ],
                "answer": "C",
                "why": "The writer says the question is not whether advertising influences children, which it plainly does, but whether a ban is the right response.",
                "quote": "The question is whether a ban is the right response.",
                "para": "\"the correct way to respond\" = \"the right response\"",
                "trap": "A is the question the writer explicitly sets aside: \"not whether advertising influences children; it plainly does\".",
                "tip": "When a writer says \"the question is not X ... the question is Y\", the answer is Y, never X."
              },
              {
                "n": 28,
                "text": "According to paragraph B, a typical six-year-old is likely to",
                "options": [
                  "be unable to tell an advertisement from a programme.",
                  "recognise an advertisement but not understand its purpose.",
                  "understand that advertisements are trying to persuade them.",
                  "be more suspicious of advertisements than adults are."
                ],
                "answer": "B",
                "why": "Most children can tell adverts from programmes after about four or five, but do not grasp that adverts aim to persuade until seven or eight, so a six-year-old is in between.",
                "quote": "Even when they can, most do not grasp until around seven or eight that the purpose of an advertisement is to persuade them",
                "para": "\"not understand its purpose\" = \"do not grasp ... the purpose of an advertisement\"",
                "trap": "A applies to children under about four or five; C applies from about seven or eight.",
                "tip": "When the passage gives age or date ranges, place the question's figure on that scale before choosing."
              },
              {
                "n": 29,
                "text": "What is the writer's opinion of the financial objection to a ban?",
                "options": [
                  "It is the strongest argument against a ban.",
                  "It has some truth but is exaggerated.",
                  "It applies only to subscription services.",
                  "It is weaker than the argument about parents."
                ],
                "answer": "B",
                "why": "The writer says the funding argument deserves to be taken seriously but is overstated.",
                "quote": "The funding argument deserves to be taken seriously, but I believe it is overstated",
                "para": "\"has some truth\" = \"deserves to be taken seriously\"; \"exaggerated\" = \"overstated\"",
                "trap": "D reverses the comparison: the parental argument is \"weaker still\", so the financial one is the stronger of the two.",
                "tip": "In opinion questions, find the writer's own words (\"I believe\") and note both halves of a balanced view."
              },
              {
                "n": 30,
                "text": "The writer refers to research in Quebec in order to",
                "options": [
                  "show that a ban can change what people buy.",
                  "prove that French-speaking families watch less television.",
                  "argue that bans should cover only fast food.",
                  "suggest that other countries have copied Quebec's law."
                ],
                "answer": "A",
                "why": "The Quebec research found that families covered by the ban bought less fast food, which supports the writer's view that the evidence is encouraging.",
                "quote": "bought noticeably less fast food than similar families who were more exposed to advertising",
                "para": "\"change what people buy\" = \"bought noticeably less fast food\"",
                "trap": "B misreads the detail: the families watched local channels, not less television overall.",
                "tip": "For \"in order to\" questions, ask what point the example supports in the writer's argument."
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
                "n": 31,
                "text": "It is unfair to try to persuade people who cannot recognise persuasion.",
                "answer": "YES",
                "why": "The writer finds it hard to see how persuading someone who cannot recognise persuasion can be considered fair.",
                "quote": "If a person cannot recognise persuasion for what it is, I find it hard to see how persuading them can be considered fair.",
                "para": "\"It is unfair\" = \"I find it hard to see how ... can be considered fair\"",
                "trap": "The writer's view is phrased indirectly, which can make it look uncertain or NOT GIVEN.",
                "tip": "\"I find it hard to see how X can be fair\" is a polite way of saying X is unfair."
              },
              {
                "n": 32,
                "text": "Families should be expected to protect their children from advertising without help.",
                "answer": "NO",
                "why": "The writer thinks it is unreasonable to expect families to defend themselves alone against powerful industries.",
                "quote": "it seems unreasonable to expect families to defend themselves alone against industries with vast budgets",
                "para": "\"without help\" = \"alone\"; \"should be expected\" contradicts \"it seems unreasonable to expect\"",
                "trap": "This is the opponents' view (\"It is parents, they say\"), not the writer's.",
                "tip": "Separate reported views (\"they say\") from the writer's own; only the writer's view decides YES or NO."
              },
              {
                "n": 33,
                "text": "Most parents in Sweden support the national ban.",
                "answer": "NOT GIVEN",
                "why": "The writer discusses Sweden's ban and the problem of satellite channels, but says nothing about what Swedish parents think of it.",
                "para": "Sweden appears in paragraphs A and D, but parents' opinions there are never mentioned.",
                "trap": "Parents are discussed in paragraph C, so it is easy to connect them with the Swedish example.",
                "tip": "If a statement joins two topics that the passage only mentions separately, it is often NOT GIVEN."
              },
              {
                "n": 34,
                "text": "Children who know that a message is an advertisement are not affected by it.",
                "answer": "NO",
                "why": "The writer reports that children who correctly identify an advertisement are often still influenced by it.",
                "quote": "children who correctly identify a message as an advertisement are often still influenced by it",
                "para": "\"are not affected\" contradicts \"are often still influenced\"",
                "trap": "The writer supports media literacy lessons, which may suggest that knowledge protects children; it does not.",
                "tip": "A sentence like \"Knowledge ... does not provide protection\" often sums up the writer's view; use it to check."
              },
              {
                "n": 35,
                "text": "Teenagers benefit from some experience of dealing with advertising.",
                "answer": "YES",
                "why": "The writer would not ban advertising to teenagers because they need to practise weighing up commercial messages before adulthood.",
                "quote": "older children need to practise this skill before they become adults with money of their own",
                "para": "\"benefit from some experience\" = \"need to practise this skill\"; \"dealing with advertising\" = \"weigh up commercial messages\"",
                "trap": "The writer wants strict limits on unhealthy food for everyone under sixteen, but that does not mean all advertising to teenagers should stop.",
                "tip": "Look for the reason the writer gives for an exception; it often states the view tested."
              }
            ]
          }
        },
        {
          "instruction": "Complete each sentence with the correct ending, A–G, below.",
          "group": {
            "kind": "match",
            "prompt": "Endings",
            "options": [
              {
                "key": "A",
                "text": "is worthwhile but cannot replace regulation."
              },
              {
                "key": "B",
                "text": "was weakened by channels broadcast from other countries."
              },
              {
                "key": "C",
                "text": "makes little sense when the advertisement is the content itself."
              },
              {
                "key": "D",
                "text": "can be passed by any child who gives a false date of birth."
              },
              {
                "key": "E",
                "text": "should be made illegal."
              },
              {
                "key": "F",
                "text": "has had no effect on what families buy."
              },
              {
                "key": "G",
                "text": "should be left entirely to parents."
              }
            ],
            "items": [
              {
                "n": 36,
                "text": "Sweden's ban on television advertising to children",
                "answer": "B",
                "why": "Sweden's ban was weakened because children could watch commercials on satellite channels broadcast from other countries.",
                "quote": "Swedish children could watch commercials on satellite channels broadcast from other countries, which the national law could not reach",
                "para": "\"was weakened by channels broadcast from other countries\" = \"less straightforward, because ... satellite channels broadcast from other countries, which the national law could not reach\"",
                "trap": "F goes too far: the writer calls Sweden's experience \"less straightforward\", not a failure, and says the lesson is \"not that bans fail\".",
                "tip": "For sentence endings, check the ending against the example the writer gives, not just one matching word."
              },
              {
                "n": 37,
                "text": "Regulation that focuses on commercial breaks and broadcast times",
                "answer": "C",
                "why": "Rules focused on commercial breaks mean little now that advertising is part of the content children watch.",
                "quote": "Rules written for the television era, which focused on commercial breaks and broadcast times, mean little when the advertisement is the content",
                "para": "\"makes little sense\" = \"mean little\"; \"Regulation that focuses on commercial breaks and broadcast times\" = \"Rules ... which focused on commercial breaks and broadcast times\"",
                "trap": "B is also about television, but it describes what happened to Sweden's ban, not why old rules fail in the online world.",
                "tip": "Match the stem's key idea (\"commercial breaks\") to the same phrase in the passage, then read its whole sentence."
              },
              {
                "n": 38,
                "text": "An online age check",
                "answer": "D",
                "why": "The writer says an age check online can be passed by any child willing to type a false date of birth.",
                "quote": "an age check can be passed by any child willing to type a false date of birth",
                "para": "\"gives a false date of birth\" = \"willing to type a false date of birth\"",
                "trap": "B also describes a way round a rule, but it refers to foreign television channels, not checks on websites.",
                "tip": "When two endings describe a weakness, decide which situation each weakness belongs to."
              },
              {
                "n": 39,
                "text": "Using children's personal data to target advertisements",
                "answer": "E",
                "why": "The writer proposes forbidding the use of children's personal data for targeting.",
                "quote": "forbid the use of children's personal data for targeting",
                "para": "\"should be made illegal\" = \"forbid\"; \"to target advertisements\" = \"for targeting\"",
                "trap": "G is the opponents' idea of leaving decisions to parents, which the writer rejects.",
                "tip": "Words like \"forbid\", \"outlaw\" and \"prohibit\" all match \"made illegal\"."
              },
              {
                "n": 40,
                "text": "Teaching children to recognise advertising",
                "answer": "A",
                "why": "The writer supports media literacy lessons but does not accept that they can replace regulation.",
                "quote": "I support media literacy lessons, which help children to think critically about many kinds of messages, but I do not accept that they can replace regulation",
                "para": "\"is worthwhile\" = \"I support\"; \"cannot replace regulation\" = \"I do not accept that they can replace regulation\"",
                "trap": "G may seem possible, since education often happens at home, but the writer never says parents should do this alone.",
                "tip": "Endings with \"but\" test both halves; make sure the passage supports each part."
              }
            ]
          }
        }
      ]
    }
  ]
};
