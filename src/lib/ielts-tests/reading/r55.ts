import type { ReadingTest } from "../types";

/** Academic Reading Test 55. Original passages written for Aenglish. */
export const R55: ReadingTest = {
  "id": "reading-55",
  "skill": "reading",
  "title": "Academic Reading Test 55",
  "topics": [
    "How the Rosetta Stone was deciphered",
    "How birds migrate across oceans",
    "Should public transport be free?"
  ],
  "level": "Band 6–7",
  "passages": [
    {
      "title": "Reading the Rosetta Stone",
      "subtitle": "How a broken slab of stone helped scholars to read a lost writing system.",
      "paragraphs": [
        {
          "text": "For more than a thousand years, nobody could read the writing of ancient Egypt. Hieroglyphs, the picture signs carved on temples and tombs, had been in use for over three thousand years, but as Egypt came under Greek and then Roman rule, fewer and fewer people learned them. The last known hieroglyphic inscription was carved in 394 CE on the temple island of Philae, and after that the knowledge seems to have disappeared completely. Later travellers admired the signs without understanding them. Many European scholars believed that hieroglyphs were not a real script at all but a collection of mystical symbols, each expressing a deep philosophical idea, and this belief made any serious attempt to read them almost impossible."
        },
        {
          "text": "The object that changed this was found by accident. In July 1799, during the French invasion of Egypt, soldiers were rebuilding an old fort near the town of Rashid, which Europeans called Rosetta, in the Nile Delta. Among the stones of a wall they noticed a dark slab covered in writing. The officer in charge recognised that it might be important, and it was sent to the scholars who had travelled to Egypt with the French army. The stone is made of granodiorite, weighs around 760 kilograms and is broken at the top and at one corner, so part of the text is missing."
        },
        {
          "text": "What made the find so exciting was that the stone carried the same text in three different scripts. At the top were fourteen lines of hieroglyphs, the most badly damaged section. In the middle was a script now called Demotic, a fast, joined-up form of writing used for everyday documents. At the bottom was ancient Greek, which scholars could read easily. The Greek section explained that the text was a decree issued by a council of priests in 196 BCE, praising the young king Ptolemy V, and it ended with an instruction that the decree should be written in 'sacred, native and Greek characters'. This told scholars that the three sections were versions of one message, and that the Greek could act as a key to the other two."
        },
        {
          "text": "The stone did not stay with the French for long. After British forces defeated the French army in Egypt, it was handed over under the terms of an agreement signed in 1801, and the following year it went on display at the British Museum in London, where it remains today. Fortunately, the French scholars had already made ink prints of the inscriptions before giving it up, and plaster casts and printed copies were soon sent to universities across Europe. As a result, researchers in several countries were able to work on the problem at the same time, and the effort to decipher the hieroglyphs became an international competition."
        },
        {
          "text": "Early progress came mainly from the Demotic and Greek sections. A Swedish diplomat and a French scholar each identified a few names in the Demotic text by comparing them with the Greek. The most important early contribution, however, came from Thomas Young, an English doctor and scientist with an extraordinary range of interests. Working from 1814 onwards, Young noticed that some hieroglyphs were enclosed in oval rings, now called cartouches, and he correctly argued that one of these contained the name of the king, Ptolemy. He also worked out the sound values of several signs in the name. Yet Young remained convinced that hieroglyphs were used to spell out sounds only when writing foreign names such as Ptolemy, which was Greek, and that ordinary Egyptian words were written with symbols for ideas."
        },
        {
          "text": "The final breakthrough was made by the French scholar Jean-François Champollion. Champollion had studied ancient languages from childhood, and, crucially, he knew Coptic, the latest form of the Egyptian language, which was still used in the services of the Egyptian Christian church. Using the cartouche of Ptolemy, together with another containing the name Cleopatra, copied from an obelisk found at Philae, he was able to match a larger set of signs to sounds. Then, in September 1822, he examined copies of inscriptions from much older temples and recognised the names of the pharaohs Ramesses and Thutmose, written with some of the same sound signs. Since these kings had ruled many centuries before the Greeks arrived, Champollion realised that Egyptians had always used signs for sounds, even when writing their own names. According to a well-known story, he rushed to his brother's office, announced that he had solved the problem, and fainted."
        },
        {
          "text": "Champollion's discovery showed that hieroglyphic writing was a mixed system. Some signs stood for sounds, some for whole words, and others were placed at the end of a word to show what kind of thing it referred to. His knowledge of Coptic allowed him to recognise many of the words once he could sound them out. He published his findings in a famous letter later in 1822 and set out a fuller explanation two years afterwards. Not everyone accepted his ideas at once, and Young, in particular, felt that his own role had been overlooked. Champollion died in 1832, aged only forty-one, before he could finish his dictionary and grammar, but other scholars completed his work. Today the Rosetta Stone is one of the most visited objects in the British Museum, and its name is widely used to mean any key that unlocks a difficult problem."
        }
      ],
      "sections": [
        {
          "instruction": "Complete the notes below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD AND/OR A NUMBER",
            "title": "The Rosetta Stone",
            "lines": [
              "## Before the discovery",
              "- The last known hieroglyphic inscription was carved in {1} CE",
              "- European scholars thought hieroglyphs were mystical {2}, not a real script",
              "## The stone",
              "- found in 1799 by French soldiers who were rebuilding a {3}",
              "- made of {4} and partly broken",
              "- middle script (Demotic): used for everyday {5}",
              "- Greek section: the text was a decree from a council of {6}",
              "## Sharing the inscriptions",
              "- French scholars made ink {7} of the text"
            ],
            "answers": {
              "1": {
                "a": [
                  "394",
                  "three hundred and ninety-four"
                ],
                "why": "The passage gives 394 CE as the date of the last known hieroglyphic inscription, carved at Philae.",
                "quote": "The last known hieroglyphic inscription was carved in 394 CE",
                "para": "\"last known ... inscription was carved in\" is the same; only the number is needed",
                "trap": "196 BCE is the date of the decree on the stone, and 1799 is the date of the discovery, so read the dates in context.",
                "tip": "When a passage has several dates, check which event each one belongs to before you write it."
              },
              "2": {
                "a": [
                  "symbols"
                ],
                "why": "Many scholars believed hieroglyphs were a collection of mystical symbols, not a real script.",
                "quote": "a collection of mystical symbols",
                "para": "\"thought\" = \"believed\"; \"not a real script\" is the same in the passage",
                "trap": "\"Philosophical\" also follows soon after, but it describes the ideas the symbols expressed; it does not fit after \"mystical\" and before the comma.",
                "tip": "Read the words on both sides of the gap: here an adjective comes before it, so you need a noun."
              },
              "3": {
                "a": [
                  "fort"
                ],
                "why": "The soldiers were rebuilding an old fort near Rashid when they found the stone.",
                "quote": "soldiers were rebuilding an old fort near the town of Rashid",
                "para": "\"who were rebuilding a\" = \"were rebuilding an old\"",
                "trap": "\"Wall\" is in the next sentence, but the stone was among the stones of a wall; the building being rebuilt was the fort.",
                "tip": "When two related nouns are close together, check which one matches the exact verb in the notes."
              },
              "4": {
                "a": [
                  "granodiorite"
                ],
                "why": "The stone is made of granodiorite, a dark rock.",
                "quote": "The stone is made of granodiorite",
                "para": "\"made of\" is the same in the passage",
                "trap": "The weight (760 kilograms) is in the same sentence but answers a different question.",
                "tip": "Copy technical words letter by letter; a spelling mistake loses the mark."
              },
              "5": {
                "a": [
                  "documents"
                ],
                "why": "Demotic was a fast, joined-up script used for everyday documents.",
                "quote": "a fast, joined-up form of writing used for everyday documents",
                "para": "\"used for everyday\" is the same in the passage",
                "trap": "\"Writing\" also appears in the phrase, but \"everyday writing\" changes the meaning and is not what the passage says.",
                "tip": "Note completion often keeps the words just before the gap, so find them and take the next word."
              },
              "6": {
                "a": [
                  "priests"
                ],
                "why": "The Greek text explained that the decree was issued by a council of priests.",
                "quote": "a decree issued by a council of priests in 196 BCE",
                "para": "\"a decree from a council of\" = \"a decree issued by a council of\"",
                "trap": "The decree praised the king, Ptolemy V, but he did not issue it.",
                "tip": "Separate who did something from who it was about: the priests issued the decree; the king was praised."
              },
              "7": {
                "a": [
                  "prints"
                ],
                "why": "Before giving the stone up, the French scholars made ink prints of the inscriptions.",
                "quote": "the French scholars had already made ink prints of the inscriptions before giving it up",
                "para": "\"made ink ... of the text\" = \"made ink prints of the inscriptions\"",
                "trap": "Plaster \"casts\" and printed \"copies\" are mentioned next, but they were made and sent out later, and the notes ask what was made with ink.",
                "tip": "A word in the notes such as \"ink\" often points to the exact phrase you need."
              }
            }
          }
        },
        {
          "instruction": "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          "group": {
            "kind": "tfng",
            "items": [
              {
                "n": 8,
                "text": "The soldiers who found the stone were able to read its Greek section.",
                "answer": "NOT GIVEN",
                "why": "The passage says the officer recognised the stone might be important and that scholars could read Greek; it says nothing about whether the soldiers could read it.",
                "para": "Only the scholars are said to read Greek \"easily\"; the soldiers' reading ability is not mentioned.",
                "trap": "Because the officer saw the stone was important, you might guess he read it, but the passage does not say why.",
                "tip": "Do not move a fact from one group of people to another; scholars and soldiers are different groups."
              },
              {
                "n": 9,
                "text": "The stone was taken to London before the French scholars were able to copy its inscriptions.",
                "answer": "FALSE",
                "why": "The French scholars had already made ink prints before the stone was handed over, so it was copied first.",
                "quote": "the French scholars had already made ink prints of the inscriptions before giving it up",
                "para": "\"before the scholars were able to copy\" contradicts \"had already made ink prints ... before giving it up\"",
                "trap": "The stone did go to London, so the first half of the statement is true; the order of events is what makes it false.",
                "tip": "Check the order of events: words like \"before\" and \"already\" often decide TRUE or FALSE."
              },
              {
                "n": 10,
                "text": "Researchers in different countries studied the inscriptions at the same time.",
                "answer": "TRUE",
                "why": "Copies were sent across Europe, so researchers in several countries could work on the problem at the same time.",
                "quote": "researchers in several countries were able to work on the problem at the same time",
                "para": "\"different countries\" = \"several countries\"; \"studied the inscriptions\" = \"work on the problem\"",
                "trap": "\"Competition\" might make you think the researchers worked separately, but they still worked in the same period.",
                "tip": "Look for a paraphrase of the whole statement, not just one key word, before you decide."
              },
              {
                "n": 11,
                "text": "Thomas Young believed that the Egyptians used sound signs to write all of their words.",
                "answer": "FALSE",
                "why": "Young thought sound signs were used only for foreign names, and that ordinary Egyptian words were written with symbols for ideas.",
                "quote": "hieroglyphs were used to spell out sounds only when writing foreign names",
                "para": "\"all of their words\" contradicts \"only when writing foreign names\"",
                "trap": "Young did work out the sound values of several signs, which can make the statement look true.",
                "tip": "Watch for \"all\", \"only\" and \"always\": one small limiting word can make a statement FALSE."
              },
              {
                "n": 12,
                "text": "Thomas Young received payment from the British government for his work on the stone.",
                "answer": "NOT GIVEN",
                "why": "The passage describes Young's profession and his findings but says nothing about who paid for his research.",
                "para": "Young is described as \"an English doctor and scientist\"; money or the government is never mentioned.",
                "trap": "The stone was in a British museum and Young was English, so it is easy to assume government support.",
                "tip": "If you find yourself using your own logic to fill a gap in the passage, the answer is probably NOT GIVEN."
              },
              {
                "n": 13,
                "text": "Coptic was still in use during Champollion's lifetime.",
                "answer": "TRUE",
                "why": "Coptic was still used in the services of the Egyptian Christian church, which is why Champollion could learn it.",
                "quote": "which was still used in the services of the Egyptian Christian church",
                "para": "\"still in use\" = \"was still used\"",
                "trap": "Coptic is called \"the latest form\" of an ancient language, so you may think it had died out.",
                "tip": "Do not let the word \"ancient\" mislead you; check what the passage says about the present of that time."
              }
            ]
          }
        }
      ]
    },
    {
      "title": "Crossing the Ocean",
      "subtitle": "How migrating birds prepare for, survive and find their way on long journeys over open water.",
      "paragraphs": [
        {
          "label": "A",
          "text": "Every year, billions of birds make journeys between the places where they breed and the places where they spend the winter. Most migrating birds travel over land, where they can stop to rest and feed along the way, but some of the most remarkable journeys take place over open ocean, where there is nowhere to land. The bar-tailed godwit, a long-legged wading bird, flies non-stop from Alaska to New Zealand each autumn, covering more than 11,000 kilometres in around nine days without eating, drinking or resting. The Arctic tern, meanwhile, travels from the Arctic to the Antarctic and back every year, a round trip which tracking devices suggest can exceed 70,000 kilometres."
        },
        {
          "label": "B",
          "text": "Flights of this kind demand careful preparation. In the weeks before departure, godwits feed intensively on the mudflats of Alaska, roughly doubling their body weight, so that fat makes up more than half of their mass at take-off. At the same time, their bodies change in other ways. Organs that will not be needed during the flight, such as the stomach, the intestines and the liver, shrink considerably, while the heart and the flight muscles grow larger. When the birds finally arrive in New Zealand, they may have lost almost half their body weight, and they need several weeks to rebuild their strength."
        },
        {
          "label": "C",
          "text": "Timing is just as important as fuel. Godwits do not leave on a fixed date; instead, they wait for the right weather. Satellite tracking has shown that they tend to set off when strong winds blowing towards the south develop behind passing storm systems, giving them a powerful tailwind for the first stage of the journey. Other seabirds make use of the wind in a different way. Albatrosses, which spend most of their lives at sea, can travel huge distances with very little effort by means of a technique known as dynamic soaring. Flying in a repeated curve, they climb into the faster-moving air a few metres above the waves and then turn and glide downwards, gaining energy from the difference in wind speed at each height."
        },
        {
          "label": "D",
          "text": "How birds find their way across featureless water has puzzled scientists for centuries. It is now clear that they rely on several different 'compasses'. Birds that fly by day can use the position of the sun, adjusting for its movement across the sky by means of an internal clock. Many species that fly at night use the stars instead: in experiments carried out in planetariums, young birds kept under an artificial night sky learned to orient themselves by the stars that appeared to rotate around a fixed point, and changed direction when the projected sky was turned. Birds can also detect the Earth's magnetic field. One leading explanation is that special molecules in the bird's eye respond to magnetism, so that the bird may literally see the field as a pattern laid over its vision, although exactly how this works is still being investigated."
        },
        {
          "label": "E",
          "text": "A compass, however, only tells a bird which direction it is facing; it does not tell it where it is. For this, birds appear to use some kind of map, and over the ocean one of the most surprising sources of information may be smell. Seabirds such as shearwaters have an unusually well-developed sense of smell, and some researchers believe that they build up an 'odour map' from the scents carried on the wind, such as the chemicals released by tiny marine plants. In one experiment, shearwaters whose sense of smell had been temporarily blocked were released far out at sea. They were still able to fly in straight lines, but they failed to head towards their nesting colony, whereas birds in a control group, and birds carrying small magnets to disturb their magnetic sense, found their way home normally. This suggests that smell rather than magnetism was guiding them."
        },
        {
          "label": "F",
          "text": "Remarkably, many birds make their first migration alone, without adults to follow. A famous experiment in the Netherlands in the 1950s helped to show how this is possible. Thousands of starlings caught during their autumn migration were transported several hundred kilometres to the south-east and released. Adult birds corrected their course and reached their usual wintering areas, but young birds continued flying in their original direction and ended up somewhere completely new. The results suggested that young birds are born with an inherited direction and distance to fly, while older birds have learned a true map from experience. Another puzzle was how birds cope without sleep on long sea crossings. Recordings of brain activity in frigatebirds, which can stay in the air for weeks, revealed that they sleep for only a few seconds at a time while flying, often with just one half of the brain asleep while the other half stays alert."
        },
        {
          "label": "G",
          "text": "Understanding these journeys has become more urgent as the threats to migrating birds increase. Bright lights on coasts, ships and offshore platforms can confuse birds flying at night, drawing them off course. Changes in climate may alter the winds that species such as the godwit depend on, and the mudflats where many shorebirds stop to feed on their way north are being lost to land reclamation and coastal development. Because a single migrating species may depend on sites in a dozen countries, scientists argue that protecting it requires international agreements as well as local action. Ever smaller tracking devices now allow researchers to follow even small songbirds across oceans, and they show how finely balanced these journeys are."
        }
      ],
      "sections": [
        {
          "instruction": "Reading Passage 2 has seven paragraphs, A–G. Which paragraph contains the following information? You may use any letter more than once.",
          "group": {
            "kind": "match",
            "prompt": "Paragraphs",
            "reuse": true,
            "options": [
              {
                "key": "A",
                "text": ""
              },
              {
                "key": "B",
                "text": ""
              },
              {
                "key": "C",
                "text": ""
              },
              {
                "key": "D",
                "text": ""
              },
              {
                "key": "E",
                "text": ""
              },
              {
                "key": "F",
                "text": ""
              },
              {
                "key": "G",
                "text": ""
              }
            ],
            "items": [
              {
                "n": 14,
                "text": "a description of how some birds gain energy from differences in wind speed",
                "answer": "C",
                "why": "Paragraph C explains dynamic soaring: albatrosses gain energy from the difference in wind speed at different heights.",
                "quote": "gaining energy from the difference in wind speed at each height",
                "para": "\"gain energy from differences in wind speed\" = \"gaining energy from the difference in wind speed\"",
                "trap": "Paragraph C also mentions godwits waiting for tailwinds, but that is about timing, not gaining energy from wind differences.",
                "tip": "In matching-information tasks, one paragraph can hold two ideas; find the exact sentence that fits."
              },
              {
                "n": 15,
                "text": "an account of physical changes in a bird's body before a long flight",
                "answer": "B",
                "why": "Paragraph B describes organs shrinking and the heart and flight muscles growing before the godwit's flight.",
                "quote": "Organs that will not be needed during the flight, such as the stomach, the intestines and the liver, shrink considerably",
                "para": "\"physical changes in a bird's body\" = \"their bodies change in other ways\"; \"before\" = \"In the weeks before departure\"",
                "trap": "Paragraph A also describes the godwit's flight, but it gives distance and time, not changes to the body.",
                "tip": "Words like \"an account of\" mean a description with some detail, so look for several linked facts."
              },
              {
                "n": 16,
                "text": "a reference to a way of resting while in the air",
                "answer": "F",
                "why": "Paragraph F says frigatebirds sleep for a few seconds at a time while flying, with one half of the brain asleep.",
                "quote": "they sleep for only a few seconds at a time while flying",
                "para": "\"resting while in the air\" = \"sleep ... while flying\"",
                "trap": "Paragraph A says godwits fly \"without ... resting\", which mentions rest but not a way of doing it.",
                "tip": "Be careful with a key word that appears in a negative sentence; it may say the opposite of what you need."
              },
              {
                "n": 17,
                "text": "the distance covered by a bird in a yearly journey between two polar regions",
                "answer": "A",
                "why": "Paragraph A says the Arctic tern travels from the Arctic to the Antarctic and back, a trip that can exceed 70,000 kilometres.",
                "quote": "a round trip which tracking devices suggest can exceed 70,000 kilometres",
                "para": "\"two polar regions\" = \"the Arctic\" and \"the Antarctic\"; \"yearly\" = \"every year\"",
                "trap": "Paragraph A also gives the godwit's distance (11,000 kilometres), but that journey is from Alaska to New Zealand, not between two polar regions.",
                "tip": "Turn general words in the question (\"polar regions\") into the specific names you expect to see."
              },
              {
                "n": 18,
                "text": "a reason why knowing direction alone is not enough to navigate",
                "answer": "E",
                "why": "Paragraph E points out that a compass shows direction but not position, so birds also need a kind of map.",
                "quote": "A compass, however, only tells a bird which direction it is facing; it does not tell it where it is.",
                "para": "\"knowing direction alone is not enough\" = \"only tells a bird which direction ... does not tell it where it is\"",
                "trap": "Paragraph D is about the different compasses, so it is tempting, but it does not explain their limits.",
                "tip": "Words like \"however\" at the start of a paragraph often introduce a limitation or a problem."
              }
            ]
          }
        },
        {
          "instruction": "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "NO MORE THAN TWO WORDS",
            "title": "Compasses used by migrating birds",
            "lines": [
              "Birds that travel in daylight can steer by the sun, using an internal {19} to allow for the way it moves across the sky. Night migrants often use the stars: in experiments held in {20}, young birds changed direction when the artificial sky above them was turned. Birds are also sensitive to the Earth's {21}, possibly because certain {22} in their eyes are affected by magnetism."
            ],
            "answers": {
              "19": {
                "a": [
                  "clock"
                ],
                "why": "Day-flying birds adjust for the sun's movement across the sky by means of an internal clock.",
                "quote": "adjusting for its movement across the sky by means of an internal clock",
                "para": "\"to allow for the way it moves\" = \"adjusting for its movement\"",
                "trap": "\"Compass\" is the topic of the paragraph, but the sun itself is the compass; the clock is the tool that corrects for its movement.",
                "tip": "In a summary, the word after an adjective such as \"internal\" is usually the noun you need."
              },
              "20": {
                "a": [
                  "planetariums"
                ],
                "why": "The star experiments were carried out in planetariums, under an artificial night sky.",
                "quote": "in experiments carried out in planetariums",
                "para": "\"in experiments held in ...\" = \"in experiments carried out in\"; \"artificial sky\" = \"artificial night sky\" and \"projected sky\"",
                "trap": "\"Night sky\" is in the same sentence, but the gap needs the place where the experiments were held, not what the birds looked at.",
                "tip": "After a preposition of place such as \"in\", expect a place noun; check the passage for one in the same sentence."
              },
              "21": {
                "a": [
                  "magnetic field"
                ],
                "why": "Birds can detect the Earth's magnetic field.",
                "quote": "Birds can also detect the Earth's magnetic field.",
                "para": "\"are also sensitive to\" = \"can also detect\"",
                "trap": "\"Magnetism\" appears in the next sentence, but the summary already uses that word, and the passage's phrase after \"Earth's\" is \"magnetic field\".",
                "tip": "If the summary repeats a phrase like \"the Earth's\", the answer usually follows it in the passage too."
              },
              "22": {
                "a": [
                  "molecules",
                  "special molecules"
                ],
                "why": "One explanation is that special molecules in the bird's eye respond to magnetism.",
                "quote": "special molecules in the bird's eye respond to magnetism",
                "para": "\"certain ... in their eyes are affected by magnetism\" = \"special molecules in the bird's eye respond to magnetism\"",
                "trap": "\"Pattern\" and \"vision\" come soon after, but they describe what the bird may see, not what responds to magnetism.",
                "tip": "Check that your answer fits the grammar of the summary and does not repeat a word already there."
              }
            }
          }
        },
        {
          "instruction": "Choose TWO letters, A–E.",
          "group": {
            "kind": "multi",
            "ns": [
              23,
              24
            ],
            "text": "Which TWO statements about the bar-tailed godwit are made in the passage?",
            "options": [
              "It stops to feed in Asia on its journey south.",
              "The day it leaves Alaska depends on the weather.",
              "Its heart becomes larger before the journey.",
              "It sleeps with half of its brain during the flight.",
              "It uses its sense of smell to locate New Zealand."
            ],
            "answer": [
              "B",
              "C"
            ],
            "why": "Paragraph C says godwits do not leave on a fixed date but wait for the right weather, and paragraph B says their heart grows larger before departure.",
            "quote": "Godwits do not leave on a fixed date; instead, they wait for the right weather.",
            "para": "\"depends on the weather\" = \"wait for the right weather\"; \"heart becomes larger\" = \"the heart and the flight muscles grow larger\"",
            "trap": "Sleeping with half the brain is about frigatebirds, and smell is about shearwaters. Feeding stops are mentioned for shorebirds going north, while the godwit flies non-stop.",
            "tip": "For choose-TWO questions about one animal, check that each fact is about that animal and not another one in the passage."
          }
        },
        {
          "instruction": "Choose the correct letter, A, B, C or D.",
          "group": {
            "kind": "mcq",
            "items": [
              {
                "n": 25,
                "text": "In the experiment with starlings, the young birds",
                "options": [
                  "returned to the place where they had been caught.",
                  "followed the adult birds to the south-east.",
                  "kept flying in the direction they had started with.",
                  "reached their usual wintering areas."
                ],
                "answer": "C",
                "why": "Young starlings continued flying in their original direction and ended up somewhere new, unlike the adults.",
                "quote": "young birds continued flying in their original direction and ended up somewhere completely new",
                "para": "\"kept flying in the direction they had started with\" = \"continued flying in their original direction\"",
                "trap": "Option D describes the adult birds, which corrected their course and reached their usual wintering areas.",
                "tip": "In an experiment with two groups, note which result belongs to which group before choosing."
              },
              {
                "n": 26,
                "text": "According to paragraph G, scientists believe international agreements are needed because",
                "options": [
                  "bright lights at sea are controlled by several governments.",
                  "climate change affects every country in the same way.",
                  "tracking devices are too expensive for one country.",
                  "one species may use places in many different countries."
                ],
                "answer": "D",
                "why": "Scientists argue for international agreements because a single species may depend on sites in a dozen countries.",
                "quote": "Because a single migrating species may depend on sites in a dozen countries",
                "para": "\"one species uses places in many countries\" = \"a single migrating species may depend on sites in a dozen countries\"",
                "trap": "Lights, climate and mudflats are all threats in the paragraph, but the reason for international agreements is the number of countries involved.",
                "tip": "When a question asks \"because\", look for a cause word such as \"Because\" or \"since\" in the text."
              }
            ]
          }
        }
      ]
    },
    {
      "title": "Should Public Transport Be Free?",
      "subtitle": "A transport writer weighs up one of the most popular ideas in city politics.",
      "paragraphs": [
        {
          "label": "A",
          "text": "In recent years, a growing number of towns and cities have stopped charging passengers to use their buses and trams. The Estonian capital, Tallinn, made public transport free for its registered residents in 2013; the French city of Dunkirk abolished bus fares for everyone in 2018; and in 2020 Luxembourg became the first country to make standard travel on all its buses, trams and trains free nationwide. Supporters present fare-free transport as a simple solution to several problems at once: it would reduce traffic and pollution, help people on low incomes and make cities fairer. It is an attractive idea, and the political appeal is obvious. Yet I believe that, in most places, abolishing fares is not the best way to achieve these goals, and that the money would usually do more good if it were spent elsewhere in the transport system."
        },
        {
          "label": "B",
          "text": "The strongest argument for free transport is about fairness. For a family on a low income, the cost of travelling to work, school or a hospital can take up a significant share of the weekly budget, and fares may discourage some people from looking for jobs further from home. Removing fares also saves time and money in other ways: passengers no longer queue to buy tickets, buses spend less time at each stop because nobody has to pay the driver, and the expense of ticket machines and inspectors disappears. In some smaller towns, where fares cover only a small proportion of the cost of running services, collecting them may cost almost as much as it raises. In such places, I accept that making transport free can be a sensible decision."
        },
        {
          "label": "C",
          "text": "The environmental case, however, is much weaker than its supporters suggest. The aim is to persuade drivers to leave their cars at home, but the evidence from cities that have removed fares indicates that most new passengers are not former drivers. In Tallinn, studies found that passenger numbers increased only moderately, and a large share of the extra journeys were made by people who had previously walked or cycled. In Dunkirk, the number of bus passengers rose sharply, and surveys suggested that some new users had previously travelled by car, but the overall effect on car traffic in the city appears to have been modest. If free buses mainly attract people away from walking and cycling, they may even make residents less healthy while doing little to reduce emissions."
        },
        {
          "label": "D",
          "text": "This should not surprise us. Research on why people choose to drive consistently shows that price is only one factor, and for many drivers it is not the most important one. What matters more is whether the bus or train goes where they need to go, how often it runs, how reliable it is and how long the journey takes compared with the car. A commuter who would have to wait twenty minutes for a crowded bus that may or may not arrive on time is unlikely to change their habits simply because the ticket is free. For most people, convenience counts for far more than cost."
        },
        {
          "label": "E",
          "text": "Then there is the question of money. Fares are a major source of income for most transport systems; in many large European cities they pay for between a third and a half of operating costs. If fares disappear, that money must come from somewhere else, usually local taxes or national government. And because free travel tends to attract more passengers, costs may rise at the same time as income falls, since busy routes need more vehicles and more drivers. There is a real risk that, under financial pressure, authorities will respond by cutting less popular services, raising taxes or delaying investment in new lines. The result could be a system that is free but slower, more crowded and less reliable, which is exactly the kind of service that discourages people from leaving their cars behind."
        },
        {
          "label": "F",
          "text": "A better approach, in my view, is to target help at those who need it. Reduced or free fares for children, students, older people and those on low incomes can protect the people most affected by the cost of travel, without giving the same discount to well-paid professionals who could easily afford to pay. The money saved could then be invested in what passengers actually value: more frequent services, dedicated bus lanes, better connections between routes and reliable real-time information. Cities that have greatly increased the number of public transport users, such as Vienna, have usually done so through a combination of high-quality services and cheap annual passes rather than by abolishing fares altogether."
        },
        {
          "label": "G",
          "text": "None of this means that free transport is always a mistake. Where fares raise little money, or where a city's main aim is to support people on low incomes rather than to reduce car use, removing them may make good sense, and Luxembourg's experience will be closely studied by planners elsewhere. But free fares should not be seen as a cheap shortcut to a greener city. If the real goal is to tempt people out of their cars, then the bus has to be not only cheaper than driving but also better. Until that is true, making it free is likely to change rather less than its supporters hope."
        }
      ],
      "sections": [
        {
          "instruction": "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          "group": {
            "kind": "ynng",
            "items": [
              {
                "n": 27,
                "text": "Fare-free public transport is an idea that is likely to appeal to politicians.",
                "answer": "YES",
                "why": "The writer says that free transport is an attractive idea and that its political appeal is obvious.",
                "quote": "It is an attractive idea, and the political appeal is obvious.",
                "para": "\"likely to appeal to politicians\" = \"the political appeal is obvious\"",
                "trap": "The writer goes on to disagree with free fares, but that does not change the view that the idea is politically attractive.",
                "tip": "A writer can admit a point and still disagree overall; judge each statement against the exact sentence."
              },
              {
                "n": 28,
                "text": "Ticket inspectors who lose their jobs should be offered other work in the transport system.",
                "answer": "NOT GIVEN",
                "why": "The writer says the expense of inspectors disappears but gives no view on what should happen to the inspectors.",
                "para": "Inspectors are mentioned only as a cost that is saved; their future work is not discussed.",
                "trap": "It sounds like a fair suggestion, so you may think the writer would agree, but no opinion is given.",
                "tip": "In YES/NO/NOT GIVEN, ask whether the writer actually states a view, not whether they might hold one."
              },
              {
                "n": 29,
                "text": "There are no situations in which removing fares is a reasonable choice.",
                "answer": "NO",
                "why": "The writer accepts that in some smaller towns making transport free can be sensible.",
                "quote": "In such places, I accept that making transport free can be a sensible decision.",
                "para": "\"no situations ... reasonable\" contradicts \"I accept that ... can be a sensible decision\"",
                "trap": "The writer's overall position is against free fares, which can make you answer YES too quickly.",
                "tip": "Phrases like \"I accept that\" show where a writer agrees in part; they often decide a NO answer."
              },
              {
                "n": 30,
                "text": "Most of the new passengers in Tallinn had previously travelled by car.",
                "answer": "NO",
                "why": "The writer says most new passengers in fare-free cities are not former drivers, and in Tallinn a large share of the extra journeys were made by people who had walked or cycled before.",
                "quote": "a large share of the extra journeys were made by people who had previously walked or cycled",
                "para": "\"previously travelled by car\" contradicts \"previously walked or cycled\"",
                "trap": "Former car users are mentioned for Dunkirk, not Tallinn, so do not mix up the two cities.",
                "tip": "When a paragraph compares two places, underline each place name and keep its facts separate."
              },
              {
                "n": 31,
                "text": "Fare-free schemes could have a negative effect on people's health.",
                "answer": "YES",
                "why": "The writer says that if free buses draw people away from walking and cycling, residents may become less healthy.",
                "quote": "they may even make residents less healthy",
                "para": "\"a negative effect on people's health\" = \"make residents less healthy\"",
                "trap": "The sentence begins with \"If\", but a writer's view can still be YES when it is given as a possibility.",
                "tip": "Modal verbs like \"may\" and \"could\" in the statement can match the same caution in the text."
              },
              {
                "n": 32,
                "text": "Drivers generally care less about the environment than people who use buses.",
                "answer": "NOT GIVEN",
                "why": "The writer discusses why people drive (route, frequency, reliability, time) but never compares drivers' and bus users' attitudes to the environment.",
                "para": "Paragraph D lists reasons for driving; environmental attitudes are not among them.",
                "trap": "Because the passage talks about the environment and drivers, a reader may join the two ideas without support.",
                "tip": "Two topics appearing in the same passage does not mean the writer has linked them."
              }
            ]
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
                "text": "provide a large part of the money needed to run the system."
              },
              {
                "key": "B",
                "text": "costs may rise at the same time as income falls."
              },
              {
                "key": "C",
                "text": "help can reach those who need it without benefiting people who can afford to pay."
              },
              {
                "key": "D",
                "text": "passenger numbers can rise greatly without fares being abolished."
              },
              {
                "key": "E",
                "text": "local taxes will certainly have to be increased."
              },
              {
                "key": "F",
                "text": "most new passengers will be people who used to drive."
              }
            ],
            "items": [
              {
                "n": 33,
                "text": "In many large European cities, fares",
                "answer": "A",
                "why": "Fares pay for between a third and a half of operating costs, a large part of the money needed.",
                "quote": "in many large European cities they pay for between a third and a half of operating costs",
                "para": "\"provide a large part of the money needed to run the system\" = \"pay for between a third and a half of operating costs\"",
                "trap": "Ending E mentions taxes, which the paragraph names as one possible replacement source, but the writer says \"usually\", not \"certainly\".",
                "tip": "Before matching, find the stem's key words (\"large European cities\") in the text and read that sentence closely."
              },
              {
                "n": 34,
                "text": "When free travel attracts more passengers,",
                "answer": "B",
                "why": "More passengers need more vehicles and drivers, so costs may rise while fare income falls.",
                "quote": "costs may rise at the same time as income falls",
                "para": "\"attracts more passengers\" = \"tends to attract more passengers\"; the ending is almost the same words as the text",
                "trap": "Ending F is about who the new passengers are, which the writer says are mostly not former drivers.",
                "tip": "The correct ending must fit both the grammar and the meaning; read the stem and ending as one sentence."
              },
              {
                "n": 35,
                "text": "If reduced fares are offered only to particular groups,",
                "answer": "C",
                "why": "Targeted fares protect those most affected by travel costs without giving the same discount to well-paid professionals.",
                "quote": "can protect the people most affected by the cost of travel, without giving the same discount to well-paid professionals",
                "para": "\"those who need it\" = \"the people most affected\"; \"people who can afford to pay\" = \"well-paid professionals who could easily afford to pay\"",
                "trap": "Ending A is about income from fares, which is a different point from who receives help.",
                "tip": "Look for pairs of paraphrases: here both halves of the ending match two parts of one sentence."
              },
              {
                "n": 36,
                "text": "The example of Vienna suggests that",
                "answer": "D",
                "why": "Vienna greatly increased public transport use through good services and cheap passes rather than by making travel free.",
                "quote": "rather than by abolishing fares altogether",
                "para": "\"passenger numbers can rise greatly\" = \"greatly increased the number of public transport users\"; \"without fares being abolished\" = \"rather than by abolishing fares\"",
                "trap": "Cheap annual passes might suggest Vienna made travel almost free, but fares were not removed.",
                "tip": "\"Rather than\" tells you what did not happen; use it to rule options in or out."
              }
            ]
          }
        },
        {
          "instruction": "Choose the correct letter, A, B, C or D.",
          "group": {
            "kind": "mcq",
            "items": [
              {
                "n": 37,
                "text": "In paragraph B, the writer mentions buses spending less time at each stop as an example of",
                "options": [
                  "a benefit of removing fares.",
                  "a cause of delays on busy routes.",
                  "a reason why fares are needed.",
                  "a problem found only in small towns."
                ],
                "answer": "A",
                "why": "It is one of the ways in which removing fares saves time and money.",
                "quote": "Removing fares also saves time and money in other ways",
                "para": "\"a benefit of removing fares\" = \"Removing fares also saves time and money\"",
                "trap": "Option C is the opposite: the example supports free fares rather than showing why fares are needed.",
                "tip": "To find why a detail is mentioned, read the sentence that introduces the list it belongs to."
              },
              {
                "n": 38,
                "text": "What does the writer say about Dunkirk?",
                "options": [
                  "Car traffic fell sharply in the months after fares were removed.",
                  "No new passengers had previously used a car.",
                  "Free travel was only for people who lived there.",
                  "Bus use rose a lot, but the effect on car traffic was limited."
                ],
                "answer": "D",
                "why": "Bus passengers rose sharply in Dunkirk, but the overall effect on car traffic in the city appears to have been modest.",
                "quote": "the overall effect on car traffic in the city appears to have been modest",
                "para": "\"bus use rose a lot\" = \"the number of bus passengers rose sharply\"; \"the effect on car traffic was limited\" = \"the overall effect on car traffic ... modest\"",
                "trap": "Option C describes Tallinn, where free travel was for registered residents only.",
                "tip": "In multiple choice, eliminate options that belong to a different example in the same paragraph."
              },
              {
                "n": 39,
                "text": "The writer uses the example of a commuter waiting for a crowded bus to show that",
                "options": [
                  "fares are too high for most commuters.",
                  "buses are always more crowded than trains at busy times.",
                  "convenience affects travel choices more than price.",
                  "commuters would rather walk than wait."
                ],
                "answer": "C",
                "why": "The example shows that convenience matters far more than cost when people choose how to travel.",
                "quote": "For most people, convenience counts for far more than cost.",
                "para": "\"convenience affects travel choices more than price\" = \"convenience counts for far more than cost\"",
                "trap": "Option A sounds related, but the writer's point is that a free ticket would not change the commuter's habits.",
                "tip": "When an example is given, the sentence just before or after it usually states the general point."
              },
              {
                "n": 40,
                "text": "What is the writer's main conclusion?",
                "options": [
                  "Free fares should be introduced in every city.",
                  "Luxembourg's national scheme has been an expensive failure.",
                  "Fares should be raised to pay for new lines.",
                  "Free fares will do little to reduce car use unless services improve."
                ],
                "answer": "D",
                "why": "The writer concludes that free buses will not tempt drivers out of their cars unless the service is also better.",
                "quote": "then the bus has to be not only cheaper than driving but also better",
                "para": "\"unless services improve\" = \"has to be not only cheaper than driving but also better\"",
                "trap": "Option B is too strong: the writer says Luxembourg's experience will be studied, not that it has failed.",
                "tip": "For a main-conclusion question, check the final paragraph, and reject options with words stronger than the text."
              }
            ]
          }
        }
      ]
    }
  ]
};
